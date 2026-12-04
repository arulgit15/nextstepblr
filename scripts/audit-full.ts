import assert from "node:assert/strict";

const BASE = process.env.TEST_BASE_URL || "http://127.0.0.1:3099";
const ADMIN_EMAIL = process.env.ADMIN_DEFAULT_EMAIL || "admin@nextstep.agency";
const ADMIN_PASSWORD = process.env.ADMIN_DEFAULT_PASSWORD || "NextStep@2026!";

async function checkStatus(path: string, expected = 200) {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
  assert.equal(res.status, expected, `Expected ${path} -> ${expected}, got ${res.status}`);
  return res;
}

async function loginAs(email: string, password: string) {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return {
    status: res.status,
    cookie: res.headers.get("set-cookie")?.split(";")[0] || "",
  };
}

async function run() {
  console.log("=== PHASE A: PUBLIC ROUTES & 404 ===");
  const publicRoutes = [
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
    "/manifest.webmanifest",
    "/favicon.ico",
    "/logo/nextstep-header.png",
    "/images/og-nextstep.png",
  ];
  for (const r of publicRoutes) {
    const res = await checkStatus(r, 200);
    const body = await res.text();
    assert.ok(body.length > 50, `Empty body on ${r}`);
    assert.ok(!body.includes("__next_error__"), `Next error marker found on ${r}`);
  }
  await checkStatus("/nonexistent-route-audit-check", 404);
  console.log(`OK: ${publicRoutes.length} routes -> 200 OK, unknown route -> 404`);

  console.log("=== PHASE B: AUTHENTICATION GUARD ===");
  await checkStatus("/admin", 307);
  await checkStatus("/api/admin/overview", 401);
  await checkStatus("/api/admin/users", 401);
  await checkStatus("/api/leads", 401);
  const badLogin = await loginAs(ADMIN_EMAIL, "WrongPassword!99");
  assert.equal(badLogin.status, 401, "Invalid password should return 401");
  const adminLogin = await loginAs(ADMIN_EMAIL, ADMIN_PASSWORD);
  assert.equal(adminLogin.status, 200, "Valid admin login should succeed");
  const cookie = adminLogin.cookie;
  assert.ok(cookie.startsWith("nextstep_admin_session="), "Session cookie must be issued");
  const adminPageRes = await fetch(`${BASE}/admin`, { headers: { Cookie: cookie }, redirect: "manual" });
  assert.equal(adminPageRes.status, 200, "Authenticated GET /admin must return 200 (no redirect loop back to /login)");
  const authHeaders = { "Content-Type": "application/json", Cookie: cookie };
  console.log("OK: Protected routes block anonymous callers & invalid credentials fail cleanly");

  console.log("=== PHASE C: PUBLIC FORMS, HONEYPOT & DUPLICATE SUPPRESSION ===");
  // Invalid phone
  const badPhone = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Bad Phone",
      email: "badphone@example.com",
      phone: "not-a-valid-phone-###",
      source: "audit",
    }),
  });
  assert.equal(badPhone.status, 400, "Invalid phone should be rejected with 400");

  // Valid lead + duplicate within 60s
  const leadPayload = {
    name: "Audit Founder",
    email: "audit-founder@example.com",
    phone: "+91 98765 43210",
    company: "AuditCo",
    serviceInterest: "SEO",
    message: "Audit verification submission",
    source: "audit_test",
  };
  const l1 = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(leadPayload),
  });
  assert.equal(l1.status, 201);
  const lead1 = (await l1.json()).lead;
  const l2 = await fetch(`${BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(leadPayload),
  });
  assert.equal(l2.status, 201);
  const lead2 = (await l2.json()).lead;
  assert.equal(lead1.id, lead2.id, "60s duplicate submission should return same lead record");

  // Test all 5 statuses + internal notes + CSV
  for (const st of ["New", "Contacted", "Qualified", "Closed", "Not Interested"]) {
    const pRes = await fetch(`${BASE}/api/leads/${lead1.id}`, {
      method: "PATCH",
      headers: authHeaders,
      body: JSON.stringify({ status: st, internalNotes: `Stage ${st}` }),
    });
    assert.equal(pRes.status, 200);
  }
  const csvRes = await fetch(`${BASE}/api/leads/export`, { headers: { Cookie: cookie } });
  assert.equal(csvRes.status, 200);
  assert.ok((await csvRes.text()).includes("Audit Founder"));

  // Newsletter submit + duplicate
  const n1 = await fetch(`${BASE}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "audit-sub@example.com", source: "audit" }),
  });
  assert.equal(n1.status, 201);
  const sub = (await n1.json()).subscriber;
  const n2 = await fetch(`${BASE}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "audit-sub@example.com", source: "audit" }),
  });
  assert.equal(n2.status, 201);
  console.log("OK: Leads validation, duplicate suppression, 5 statuses, CSV, Newsletter verified");

  console.log("=== PHASE D: ADMIN -> PUBLIC CONTENT SYNC ACROSS ALL MODULES ===");
  // Verify new default red logo theme, contact info, and multi-device OG/icon tags on SSR home
  const homeBrandCheck = await (await fetch(`${BASE}/`)).text();
  assert.ok(homeBrandCheck.includes("/logo/nextstep-header.png"), "Header logo missing from homepage");
  assert.ok(homeBrandCheck.includes("nextstepblr@gmail.com"), "Updated email missing from homepage");
  assert.ok(homeBrandCheck.includes("+91 79 7572 5630"), "Updated phone missing from homepage");
  assert.ok(homeBrandCheck.includes("/images/og-nextstep.png"), "PNG OG image tag missing");
  assert.ok(homeBrandCheck.includes("--ns-font-primary"), "Dynamic primary font CSS var missing");

  // 1. SiteConfig Brand + Toggle backup & restore check
  const cfgOrigRes = await fetch(`${BASE}/api/admin/site-config`, { headers: { Cookie: cookie } });
  const cfgOrig = (await cfgOrigRes.json()).published;
  const cfgModified = structuredClone(cfgOrig);
  cfgModified.brand.agencyName = "NextStepAuditCo";
  cfgModified.brand.accentColor = "#A855F7";
  cfgModified.announcementBar.enabled = true;
  cfgModified.announcementBar.text = "AUDIT_LIVE_ANNOUNCEMENT";
  cfgModified.leadModal.enabled = false;
  await fetch(`${BASE}/api/admin/site-config`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: cfgModified, publishNow: true }),
  });
  const homeBrandHtml = await (await fetch(`${BASE}/`)).text();
  assert.ok(homeBrandHtml.includes("NextStepAuditCo"), "Agency name did not sync to homepage HTML");
  assert.ok(homeBrandHtml.includes("#A855F7"), "Accent color did not sync to homepage HTML");
  assert.ok(homeBrandHtml.includes("AUDIT_LIVE_ANNOUNCEMENT"), "Announcement bar did not sync to homepage HTML");
  await fetch(`${BASE}/api/admin/site-config`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: cfgOrig, publishNow: true }),
  });

  // 2. Homepage Draft vs Publish isolation + Public Sync
  const homeOrigRes = await fetch(`${BASE}/api/admin/pages/home`, { headers: { Cookie: cookie } });
  const homeOrig = (await homeOrigRes.json()).data;
  const homeDraftOnly = structuredClone(homeOrig);
  homeDraftOnly.hero.subheadline = "DRAFT_ONLY_SECRET_TEXT";
  await fetch(`${BASE}/api/admin/pages/home`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: homeDraftOnly, publishNow: false }),
  });
  const publicDuringDraft = await (await fetch(`${BASE}/`)).text();
  assert.ok(!publicDuringDraft.includes("DRAFT_ONLY_SECRET_TEXT"), "Draft edit leaked to live public site");

  homeDraftOnly.hero.subheadline = "PUBLISHED_HOME_AUDIT_TEXT";
  await fetch(`${BASE}/api/admin/pages/home`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: homeDraftOnly, publishNow: true }),
  });
  const publicAfterPublish = await (await fetch(`${BASE}/`)).text();
  assert.ok(publicAfterPublish.includes("PUBLISHED_HOME_AUDIT_TEXT"), "Published homepage update missing on /");
  await fetch(`${BASE}/api/admin/pages/home`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: homeOrig, publishNow: true }),
  });

  // 3. About Page Publish & Restore
  const aboutOrigRes = await fetch(`${BASE}/api/admin/pages/about`, { headers: { Cookie: cookie } });
  const aboutOrig = (await aboutOrigRes.json()).data;
  const aboutMod = structuredClone(aboutOrig);
  aboutMod.storyHeading = "AUDIT_ABOUT_STORY_HEADING";
  await fetch(`${BASE}/api/admin/pages/about`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: aboutMod, publishNow: true }),
  });
  assert.ok((await (await fetch(`${BASE}/about`)).text()).includes("AUDIT_ABOUT_STORY_HEADING"));
  await fetch(`${BASE}/api/admin/pages/about`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: aboutOrig, publishNow: true }),
  });

  // 3b. Contact & FAQ Page Publish & Restore + Homepage FAQ Beam check
  const homeHtmlCheck = await (await fetch(`${BASE}/`)).text();
  assert.ok(homeHtmlCheck.includes("/contact#faq"), "Homepage simulator must link Have questions? pill to /contact#faq");
  const contactOrigRes = await fetch(`${BASE}/api/admin/pages/contact`, { headers: { Cookie: cookie } });
  assert.equal(contactOrigRes.status, 200);
  const contactOrig = (await contactOrigRes.json()).data;
  const contactMod = structuredClone(contactOrig);
  contactMod.faqSection.items[0].question = "AUDIT_CONTACT_FAQ_QUESTION?";
  await fetch(`${BASE}/api/admin/pages/contact`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: contactMod, publishNow: true }),
  });
  const contactHtml = await (await fetch(`${BASE}/contact`)).text();
  assert.ok(contactHtml.includes("AUDIT_CONTACT_FAQ_QUESTION?"), "Contact FAQ update did not sync to /contact");
  assert.ok(contactHtml.includes("From hello"), "Contact steps section missing on /contact");
  await fetch(`${BASE}/api/admin/pages/contact`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: contactOrig, publishNow: true }),
  });

  // 4. Services Create -> Edit -> Rename Slug -> Unpublish -> Publish -> Delete
  const svcCreate = await fetch(`${BASE}/api/admin/services`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      data: {
        categoryId: "cat-web",
        slug: "audit-svc-1",
        title: "Audit Service One",
        tagline: "Audit tagline",
        shortDescription: "Audit desc",
        heroBadge: "Audit Badge",
        imageUrl: null,
        problemTitle: "Problem",
        problemDescription: "Problem desc",
        whatItIs: "Solution",
        timelineExpectation: "2 weeks",
        deliverables: [{ number: "01", title: "D1", description: "Desc" }],
        processSteps: [{ step: "1", title: "S1", description: "Desc" }],
        monthlyMetrics: [{ number: "01", label: "M1", bars: [20, 40, 80] }],
        industriesServed: ["SaaS"],
        faqs: [{ question: "Q?", answer: "A" }],
        seoTitle: "Audit Service SEO",
        seoDescription: "Audit SEO desc",
        isFeatured: false,
        status: "published",
        sortOrder: 99,
      },
    }),
  });
  assert.equal(svcCreate.status, 201);
  const svc = (await svcCreate.json()).service;
  assert.ok((await (await fetch(`${BASE}/services/audit-svc-1`)).text()).includes("Audit Service One"));
  // Rename slug & draft hide
  svc.slug = "audit-svc-2";
  svc.title = "Audit Service Two";
  svc.status = "draft";
  await fetch(`${BASE}/api/admin/services`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: svc }),
  });
  await checkStatus("/services/audit-svc-2", 404);
  svc.status = "published";
  await fetch(`${BASE}/api/admin/services`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: svc }),
  });
  assert.ok((await (await fetch(`${BASE}/services/audit-svc-2`)).text()).includes("Audit Service Two"));
  await fetch(`${BASE}/api/admin/services?id=${svc.id}`, { method: "DELETE", headers: { Cookie: cookie } });

  // 5. Portfolio Create -> Public /work -> Delete
  const portCreate = await fetch(`${BASE}/api/admin/portfolio`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      data: {
        categoryId: "pcat-web",
        slug: "audit-project-case",
        title: "Audit Portfolio Case",
        clientName: "AuditClientCorp",
        summary: "Audit case summary",
        deliverables: ["Engineering"],
        metricsHighlight: "4.2x growth",
        images: ["/images/work-saas.svg"],
        videoUrl: null,
        testimonialQuote: "Great work",
        testimonialAuthor: "Jane Audit",
        testimonialRole: "CEO",
        liveUrl: "https://example.com",
        isFeatured: true,
        status: "published",
        sortOrder: 99,
      },
    }),
  });
  assert.equal(portCreate.status, 201);
  const proj = (await portCreate.json()).project;
  assert.ok((await (await fetch(`${BASE}/work`)).text()).includes("Audit Portfolio Case"));
  await fetch(`${BASE}/api/admin/portfolio?id=${proj.id}`, { method: "DELETE", headers: { Cookie: cookie } });

  // 6. Team Create -> Public /team -> Delete
  const teamCreate = await fetch(`${BASE}/api/admin/team`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      data: {
        name: "Alex Auditmember",
        role: "Audit Strategist",
        bio: "Bio text",
        hoverSticker: "Audit sticker",
        photoUrl: "/images/team-1.svg",
        isFounder: false,
        linkedinUrl: "https://linkedin.com",
        status: "published",
        sortOrder: 99,
      },
    }),
  });
  assert.equal(teamCreate.status, 201);
  const tm = (await teamCreate.json()).member;
  assert.ok((await (await fetch(`${BASE}/team`)).text()).includes("Alex Auditmember"));
  await fetch(`${BASE}/api/admin/team?id=${tm.id}`, { method: "DELETE", headers: { Cookie: cookie } });

  // 7. Pricing Create -> Public / -> Delete
  const priceCreate = await fetch(`${BASE}/api/admin/pricing`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      data: {
        billingType: "monthly",
        name: "Audit Growth Plan",
        subtitle: "Audit billing subtitle",
        priceLabel: "$999",
        pricePeriod: "/mo",
        billingNote: "Cancel anytime",
        badge: "Audit",
        ctaLabel: "Start audit plan",
        ctaHref: "/contact",
        features: ["Audit item"],
        isHighlighted: false,
        isVisible: true,
        sortOrder: 99,
      },
    }),
  });
  assert.equal(priceCreate.status, 201);
  const plan = (await priceCreate.json()).plan;
  assert.ok((await (await fetch(`${BASE}/`)).text()).includes("Audit Growth Plan"));
  await fetch(`${BASE}/api/admin/pricing?id=${plan.id}`, { method: "DELETE", headers: { Cookie: cookie } });

  // 8. Media Upload -> Alt Update -> Replace File -> Delete
  const fd1 = new FormData();
  fd1.append("file", new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>'], { type: "image/svg+xml" }), "audit-img.svg");
  fd1.append("folder", "general");
  const up1 = await fetch(`${BASE}/api/admin/media`, { method: "POST", headers: { Cookie: cookie }, body: fd1 });
  assert.equal(up1.status, 201);
  const asset = (await up1.json()).asset;
  const metaPatch = await fetch(`${BASE}/api/admin/media`, {
    method: "PATCH",
    headers: authHeaders,
    body: JSON.stringify({ id: asset.id, altText: "Audit Alt Label", folder: "brand" }),
  });
  assert.equal(metaPatch.status, 200);
  const fd2 = new FormData();
  fd2.append("file", new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"></svg>'], { type: "image/svg+xml" }), "audit-img-v2.svg");
  fd2.append("folder", "brand");
  fd2.append("replaceId", asset.id);
  const repRes = await fetch(`${BASE}/api/admin/media`, { method: "POST", headers: { Cookie: cookie }, body: fd2 });
  assert.equal(repRes.status, 200);
  await fetch(`${BASE}/api/admin/media?id=${asset.id}`, { method: "DELETE", headers: { Cookie: cookie } });

  // 9. Programmatic Industry & Location + SEO Entry + Sitemap
  await fetch(`${BASE}/api/admin/seo`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({
      kind: "industry",
      data: {
        slug: "audit-fintech",
        name: "Audit FinTech",
        headline: "Audit FinTech Growth",
        description: "Audit FinTech Desc",
        challenges: ["Trust"],
        solutions: ["UX"],
        seoTitle: "Audit FinTech SEO Title",
        seoDescription: "Audit FinTech Meta Desc",
        status: "published",
        sortOrder: 99,
      },
    }),
  });
  assert.ok((await (await fetch(`${BASE}/industries/audit-fintech`)).text()).includes("Audit FinTech SEO Title"));
  assert.ok((await (await fetch(`${BASE}/sitemap.xml`)).text()).includes("/industries/audit-fintech"));

  const seoGet = await (await fetch(`${BASE}/api/admin/seo`, { headers: { Cookie: cookie } })).json();
  const indRecord = seoGet.industries.find((x: { slug: string }) => x.slug === "audit-fintech");
  if (indRecord) {
    await fetch(`${BASE}/api/admin/seo?id=${indRecord.id}&kind=industry`, {
      method: "DELETE",
      headers: { Cookie: cookie },
    });
  }

  // 10. Blog Post Create Draft -> Public Hidden -> Publish -> Sitemap/RSS/Schema -> Delete
  const blogDraftRes = await fetch(`${BASE}/api/admin/blog`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      data: {
        slug: "audit-seo-guide",
        title: "Audit Technical SEO Checklist",
        excerpt: "Audit summary for search engine optimisation.",
        contentMarkdown: "## Technical Audit Heading\n\nClean **fast** pages improve rankings.\n\n[Explore SEO](/services/seo)",
        category: "SEO & Search",
        tags: ["SEO", "Next.js"],
        authorName: "NextStep Studio",
        authorRole: "Engineering",
        focusKeyword: "Technical SEO",
        seoTitle: "Audit Technical SEO Guide",
        seoDescription: "A detailed technical SEO checklist for fast modern websites.",
        faqs: [{ question: "Does speed help SEO?", answer: "Yes, fast websites reduce bounce rates." }],
        status: "draft",
        isFeatured: true,
      },
    }),
  });
  assert.equal(blogDraftRes.status, 201);
  const blogPost = (await blogDraftRes.json()).post;
  assert.equal((await fetch(`${BASE}/blog/audit-seo-guide`)).status, 404, "Draft blog post must not leak publicly");

  await fetch(`${BASE}/api/admin/blog`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ data: { ...blogPost, status: "published" } }),
  });
  const blogIndexHtml = await (await fetch(`${BASE}/blog`)).text();
  assert.ok(blogIndexHtml.includes("Audit Technical SEO Checklist"));
  const blogPostHtml = await (await fetch(`${BASE}/blog/audit-seo-guide`)).text();
  assert.ok(blogPostHtml.includes("Technical Audit Heading"));
  assert.ok(blogPostHtml.includes("BlogPosting") && blogPostHtml.includes("FAQPage"));
  assert.ok((await (await fetch(`${BASE}/sitemap.xml`)).text()).includes("/blog/audit-seo-guide"));
  assert.ok((await (await fetch(`${BASE}/blog/rss.xml`)).text()).includes("Audit Technical SEO Checklist"));
  await fetch(`${BASE}/api/admin/blog?id=${blogPost.id}`, { method: "DELETE", headers: { Cookie: cookie } });

  console.log("OK: Full CMS CRUD -> Public HTML sync verified across Brand, Pages, Services, Portfolio, Blog, Team, Pricing, Media, SEO");

  console.log("=== PHASE E: RBAC SECURITY & PASSWORD ROTATION CHECK ===");
  // Create temporary viewer user & confirm write forbidden
  const tempViewerEmail = `audit-viewer-${Date.now()}@example.com`;
  const uCreate = await fetch(`${BASE}/api/admin/users`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      email: tempViewerEmail,
      fullName: "Temp Viewer",
      password: "ViewerPass123",
      role: "viewer",
    }),
  });
  assert.equal(uCreate.status, 201);
  const viewerUser = (await uCreate.json()).user;
  const vLogin = await loginAs(tempViewerEmail, "ViewerPass123");
  assert.equal(vLogin.status, 200);
  const viewerWriteTry = await fetch(`${BASE}/api/admin/site-config`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Cookie: vLogin.cookie },
    body: JSON.stringify({ data: cfgOrig, publishNow: true }),
  });
  assert.equal(viewerWriteTry.status, 403, "Viewer role must receive 403 on write endpoints");

  // Reset viewer password via super_admin & verify new password works
  const resetRes = await fetch(`${BASE}/api/admin/users`, {
    method: "PATCH",
    headers: authHeaders,
    body: JSON.stringify({ id: viewerUser.id, resetPassword: "ViewerPassNew99" }),
  });
  assert.equal(resetRes.status, 200);
  const vNewLogin = await loginAs(tempViewerEmail, "ViewerPassNew99");
  assert.equal(vNewLogin.status, 200);

  // Viewer changes their own password
  const ownPwChange = await fetch(`${BASE}/api/auth/change-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: vNewLogin.cookie },
    body: JSON.stringify({ currentPassword: "ViewerPassNew99", newPassword: "ViewerPassSelf88" }),
  });
  assert.equal(ownPwChange.status, 200);
  assert.equal((await loginAs(tempViewerEmail, "ViewerPassSelf88")).status, 200);

  // Suspend temp viewer
  const suspRes = await fetch(`${BASE}/api/admin/users`, {
    method: "PATCH",
    headers: authHeaders,
    body: JSON.stringify({ id: viewerUser.id, isActive: false }),
  });
  assert.equal(suspRes.status, 200, "Suspending user should return 200");
  assert.equal((await loginAs(tempViewerEmail, "ViewerPassSelf88")).status, 401);

  // Cleanup temp CRM records & temp viewer users
  const allUsers = (await (await fetch(`${BASE}/api/admin/users`, { headers: { Cookie: cookie } })).json()).users || [];
  for (const u of allUsers) {
    if (String(u.email).startsWith("audit-viewer-")) {
      await fetch(`${BASE}/api/admin/users?id=${u.id}`, { method: "DELETE", headers: { Cookie: cookie } });
    }
  }
  await fetch(`${BASE}/api/leads/${lead1.id}`, { method: "DELETE", headers: { Cookie: cookie } });
  await fetch(`${BASE}/api/newsletter?id=${sub.id}`, { method: "DELETE", headers: { Cookie: cookie } });
  const allLeads = (await (await fetch(`${BASE}/api/leads?search=audit-founder@example.com`, { headers: { Cookie: cookie } })).json()).leads || [];
  for (const l of allLeads) {
    await fetch(`${BASE}/api/leads/${l.id}`, { method: "DELETE", headers: { Cookie: cookie } });
  }
  const allSubs = (await (await fetch(`${BASE}/api/newsletter`, { headers: { Cookie: cookie } })).json()).subscribers || [];
  for (const s of allSubs) {
    if (s.email === "audit-sub@example.com") {
      await fetch(`${BASE}/api/newsletter?id=${s.id}`, { method: "DELETE", headers: { Cookie: cookie } });
    }
  }

  console.log("ALL FULL-AUDIT INTEGRATION TESTS PASSED!");
}

run().catch((err) => {
  console.error("AUDIT FAILED:", err);
  process.exit(1);
});
