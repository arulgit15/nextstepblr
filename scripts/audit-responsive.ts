import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = process.env.TEST_BASE_URL || "http://127.0.0.1:3099";
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const VIEWPORTS = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
];

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/seo",
  "/work",
  "/blog",
  "/team",
  "/contact",
  "/industries/b2b-saas-and-tech",
  "/locations/bengaluru",
  "/login",
];

class CdpClient {
  private ws: WebSocket;
  private id = 0;
  private pending = new Map<number, { resolve: (v: unknown) => void; reject: (e: Error) => void }>();
  public consoleErrors: string[] = [];
  public pageExceptions: string[] = [];

  private constructor(ws: WebSocket) {
    this.ws = ws;
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const p = this.pending.get(msg.id)!;
        this.pending.delete(msg.id);
        if (msg.error) p.reject(new Error(msg.error.message));
        else p.resolve(msg.result);
      } else if (msg.method === "Runtime.consoleAPICalled" && msg.params?.type === "error") {
        const text = (msg.params.args || []).map((a: { value?: string; description?: string }) => a.value || a.description || "").join(" ");
        this.consoleErrors.push(text);
      } else if (msg.method === "Runtime.exceptionThrown") {
        this.pageExceptions.push(msg.params?.exceptionDetails?.text || "Uncaught exception");
      }
    });
  }

  static async connect(wsUrl: string): Promise<CdpClient> {
    const ws = new WebSocket(wsUrl);
    await new Promise<void>((resolve, reject) => {
      ws.addEventListener("open", () => resolve());
      ws.addEventListener("error", () => reject(new Error("CDP WebSocket failed")));
    });
    const client = new CdpClient(ws);
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    return client;
  }

  send(method: string, params: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    const cid = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(cid, { resolve: resolve as (v: unknown) => void, reject });
      this.ws.send(JSON.stringify({ id: cid, method, params }));
    });
  }

  async evalExpr<T>(expression: string): Promise<T> {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    const r = res.result as { value?: T } | undefined;
    return r?.value as T;
  }

  close() {
    this.ws.close();
  }
}

async function run() {
  assert.ok(fs.existsSync(CHROME_PATH), `Chrome not found at ${CHROME_PATH}`);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "nextstep-cdp-"));
  const chrome = spawn(
    CHROME_PATH,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--user-data-dir=${userDataDir}`,
      "--remote-debugging-port=9229",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let client: CdpClient | null = null;
  try {
    let wsUrl = "";
    for (let i = 0; i < 30; i++) {
      try {
        const targets = (await (await fetch("http://127.0.0.1:9229/json/list")).json()) as {
          type: string;
          webSocketDebuggerUrl: string;
        }[];
        const page = targets.find((t) => t.type === "page");
        if (page?.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      } catch {
        // wait
      }
      await new Promise((r) => setTimeout(r, 300));
    }
    assert.ok(wsUrl, "Timed out waiting for headless Chrome DevTools target");
    client = await CdpClient.connect(wsUrl);

    const overflowIssues: string[] = [];
    const brokenImages: string[] = [];
    const routeErrors: string[] = [];

    for (const route of ROUTES) {
      await client.send("Page.navigate", { url: `${BASE}${route}` });
      await new Promise((r) => setTimeout(r, 900));

      for (const vp of VIEWPORTS) {
        await client.send("Emulation.setDeviceMetricsOverride", {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: vp.width < 768,
        });
        await new Promise((r) => setTimeout(r, 150));

        const metrics = await client.evalExpr<{
          scrollWidth: number;
          innerWidth: number;
          brokenImgs: string[];
        }>(`(() => {
          const imgs = Array.from(document.querySelectorAll('img')).filter(i => {
            const style = getComputedStyle(i);
            return style.display !== 'none' && style.visibility !== 'hidden';
          });
          const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src') || 'unknown');
          return {
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            brokenImgs
          };
        })()`);

        if (metrics.scrollWidth > metrics.innerWidth + 1) {
          overflowIssues.push(`${route} @ ${vp.width}px: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`);
        }
        if (metrics.brokenImgs.length > 0 && vp.width === 1440) {
          brokenImages.push(`${route}: ${metrics.brokenImgs.join(", ")}`);
        }
      }

      if (client.consoleErrors.length > 0) {
        routeErrors.push(`${route} consoleErrors: ${client.consoleErrors.join(" | ")}`);
        client.consoleErrors = [];
      }
      if (client.pageExceptions.length > 0) {
        routeErrors.push(`${route} exceptions: ${client.pageExceptions.join(" | ")}`);
        client.pageExceptions = [];
      }
    }

    console.log(`Checked ${ROUTES.length} routes x ${VIEWPORTS.length} viewports = ${ROUTES.length * VIEWPORTS.length} viewport checks`);
    console.log("Overflow issues:", overflowIssues.length === 0 ? "NONE" : overflowIssues);
    console.log("Broken images:", brokenImages.length === 0 ? "NONE" : brokenImages);
    console.log("Console/Page errors:", routeErrors.length === 0 ? "NONE" : routeErrors);

    assert.equal(overflowIssues.length, 0, `Horizontal overflow detected:\n${overflowIssues.join("\n")}`);
    assert.equal(brokenImages.length, 0, `Broken images detected:\n${brokenImages.join("\n")}`);
    assert.equal(routeErrors.length, 0, `Runtime console/page errors:\n${routeErrors.join("\n")}`);
    console.log("ALL RESPONSIVE & RUNTIME BROWSER CHECKS PASSED!");
  } finally {
    client?.close();
    chrome.kill("SIGKILL");
    await new Promise((r) => setTimeout(r, 400));
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Ignore locked Chrome temp handles on Windows exit
    }
  }
}

run().catch((err) => {
  console.error("RESPONSIVE AUDIT FAILED:", err);
  process.exit(1);
});
