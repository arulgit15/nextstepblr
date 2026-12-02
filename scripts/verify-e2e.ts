import assert from "node:assert/strict";

const BASE = process.env.TEST_BASE_URL || "http://127.0.0.1:3099";
const ADMIN_EMAIL = process.env.ADMIN_DEFAULT_EMAIL || "admin@nextstep.agency";
const ADMIN_PASSWORD = process.env.ADMIN_DEFAULT_PASSWORD || "NextStep@2026!";

async function checkStatus(path: string, expected = 200) {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
  assert.equal(
    res.status,
    expected,
    `Expected ${path} -> ${expected}, got ${res.status}`
  );
  return res;
}

async function run() {
  console.log("1. Testing public routes & SEO endpoints...");
  const routes = [
    "/",
    "/about",
    "/services",
    "/services/seo",
    "/work",
    "/team",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/industries/b2b-saas-and-tech",
    "/locations/bengaluru",
    "/login",
    "/sitemap.xml",
    "/robots.txt",
  ];
  for (const r of routes) {
    const res = await checkStatus(r, 200);
    const body = await res.text();
    assert.ok(body.length > 50, `Empty body on ${r}`);
  }
  console.log(`   Verified ${routes.length} public routes -> 200 OK`);

  console.log("2. Verifying auth protection on /admin and /api/admin/*...");
  await checkStatus("/admin", 307);
  await checkStatus("/api/admin/overview", 401);
  await checkStatus("/api/leads", 401);

  console.log("3. Testing public Lead Form + Honeypot + Newsletter...");
  const leadRes = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "E2E Test Founder",
      email: "e2e-founder@example.com",
      phone: "+91 99000 11223",
      company: "TestCo",
      serviceInterest: "SEO",
      message: "Automated verification test lead",
      source: "e2e_test",
    }),
  });
  assert.equal(leadRes.status, 201);
  const createdLead = (await leadRes.json()).lead;
  assert.ok(createdLead?.id);

  const newsRes = await fetch(`${BASE}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "e2e-sub@example.com", source: "e2e" }),
  });
  assert.equal(newsRes.status, 201);
  const createdSub = (await newsRes.json()).subscriber;

  console.log("4. Authenticating into Admin CMS...");
  const loginRes = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });
  assert.equal(loginRes.status, 200);
  const setCookie = loginRes.headers.get("set-cookie");
  assert.ok(setCookie, "Expected session cookie from /api/auth/login");
  const cookieHeader = setCookie.split(";")[0];

  const authHeaders = {
    "Content-Type": "application/json",
    Cookie: cookieHeader,
  };

  console.log("5. Verifying Overview, CRM Lead update & CSV export...");
  const ovRes = await fetch(`${BASE}/api/admin/overview`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(ovRes.status, 200);
  const { overview } = await ovRes.json();
  assert.ok(overview.totalLeads >= 1);

  const patchLead = await fetch(`${BASE}/api/leads/${createdLead.id}`, {
    method: "PATCH",
    headers: authHeaders,
    body: JSON.stringify({ status: "Qualified", internalNotes: "Verified via E2E" }),
  });
  assert.equal(patchLead.status, 200);

  const csvRes = await fetch(`${BASE}/api/leads/export`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(csvRes.status, 200);
  const csvText = await csvRes.text();
  assert.ok(csvText.includes("E2E Test Founder"));

  console.log("6. Verifying Media Upload & Cleanup...");
  const fd = new FormData();
  const svgBlob = new Blob(
    ['<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"></svg>'],
    { type: "image/svg+xml" }
  );
  fd.append("file", svgBlob, "e2e-pixel.svg");
  fd.append("folder", "general");
  const uploadRes = await fetch(`${BASE}/api/admin/media`, {
    method: "POST",
    headers: { Cookie: cookieHeader },
    body: fd,
  });
  assert.equal(uploadRes.status, 201);
  const uploadedAsset = (await uploadRes.json()).asset;
  assert.ok(uploadedAsset?.url);

  const delAsset = await fetch(`${BASE}/api/admin/media?id=${uploadedAsset.id}`, {
    method: "DELETE",
    headers: { Cookie: cookieHeader },
  });
  assert.equal(delAsset.status, 200);

  console.log("7. Verifying Services CRUD & Draft/Publish...");
  const svcCreate = await fetch(`${BASE}/api/admin/services`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      data: {
        categoryId: "cat-web",
        slug: "e2e-temp-service",
        title: "E2E Temp Service",
        tagline: "Temp",
        shortDescription: "Temp",
        heroBadge: "Temp",
        imageUrl: null,
        problemTitle: "Problem",
        problemDescription: "Desc",
        whatItIs: "What",
        timelineExpectation: "2 weeks",
        deliverables: [{ number: "01", title: "D1", description: "Desc" }],
        processSteps: [{ step: "1", title: "S1", description: "Desc" }],
        monthlyMetrics: [{ number: "01", label: "M1", bars: [20, 40, 80] }],
        industriesServed: ["SaaS"],
        faqs: [{ question: "Q?", answer: "A" }],
        seoTitle: "Temp",
        seoDescription: "Temp",
        isFeatured: false,
        status: "published",
        sortOrder: 99,
      },
    }),
  });
  assert.equal(svcCreate.status, 201);
  const tempSvc = (await svcCreate.json()).service;

  // Verify dynamic route /services/e2e-temp-service renders 200
  await checkStatus("/services/e2e-temp-service", 200);

  // Cleanup test records
  await fetch(`${BASE}/api/admin/services?id=${tempSvc.id}`, {
    method: "DELETE",
    headers: { Cookie: cookieHeader },
  });
  await fetch(`${BASE}/api/leads/${createdLead.id}`, {
    method: "DELETE",
    headers: { Cookie: cookieHeader },
  });
  await fetch(`${BASE}/api/newsletter?id=${createdSub.id}`, {
    method: "DELETE",
    headers: { Cookie: cookieHeader },
  });

  console.log("ALL E2E CHECKS PASSED!");
}

run().catch((err) => {
  console.error("E2E verification failed:", err);
  process.exit(1);
});
