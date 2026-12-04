"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  CreditCard,
  ExternalLink,
  FileText,
  Globe,
  Home,
  Image as ImageIcon,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Palette,
  Settings,
  Users,
  X,
} from "lucide-react";
import type { AdminUser } from "@/types/cms";
import { ToastBanner, type ToastMessage } from "@/components/admin/AdminPrimitives";
import { OverviewModule } from "@/components/admin/OverviewModule";
import { BrandAndSettingsModule } from "@/components/admin/BrandAndSettingsModule";
import { PagesManagerModule } from "@/components/admin/PagesManagerModule";
import { ServicesManagerModule } from "@/components/admin/ServicesManagerModule";
import { PortfolioManagerModule } from "@/components/admin/PortfolioManagerModule";
import { BlogManagerModule } from "@/components/admin/BlogManagerModule";
import { TeamAndPricingModule } from "@/components/admin/TeamAndPricingModule";
import { CrmAndNewsletterModule } from "@/components/admin/CrmAndNewsletterModule";
import { MediaAndSeoModule } from "@/components/admin/MediaAndSeoModule";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "brand", label: "A. Brand Settings", icon: Palette },
  { id: "home", label: "B. Homepage Manager", icon: Home },
  { id: "about", label: "C. About Manager", icon: FileText },
  { id: "contact", label: "C2. Contact & FAQ Page", icon: Mail },
  { id: "services", label: "D. Services Manager", icon: Layers },
  { id: "portfolio", label: "E. Portfolio Manager", icon: Briefcase },
  { id: "blog", label: "E2. Blog Manager", icon: BookOpen },
  { id: "team", label: "F. Team Manager", icon: Users },
  { id: "pricing", label: "G. Pricing Manager", icon: CreditCard },
  { id: "leads", label: "H. Leads CRM", icon: Inbox },
  { id: "newsletter", label: "I. Newsletter", icon: Mail },
  { id: "media", label: "J. Media Library", icon: ImageIcon },
  { id: "seo", label: "K. SEO & Directories", icon: Globe },
  { id: "settings", label: "L. Website Settings", icon: Settings },
] as const;

export function AdminWorkspace({ user }: { user: AdminUser }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  function notify(type: "success" | "error", text: string) {
    setToast({ id: Date.now(), type, text });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  return (
    <div className="flex min-h-screen bg-[#09090B] text-white">
      {/* Sidebar Desktop + Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-800/90 bg-zinc-950 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-zinc-800 px-5">
          <div className="flex items-center gap-2.5">
            <img
              src="/icons/favicon-32x32.png"
              alt="NextStep"
              className="h-8 w-8 rounded-lg border border-ns-accent/40 object-cover"
            />
            <div>
              <div className="text-sm font-semibold text-white">NextStep CMS</div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                Zero-Code Admin
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-zinc-400 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${
                  active
                    ? "bg-ns-accent/15 text-ns-accent border border-ns-accent/30"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white border border-transparent"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-zinc-800 p-4">
          <div className="mb-3 rounded-xl bg-zinc-900/70 px-3 py-2.5">
            <div className="truncate text-xs font-semibold text-white">
              {user.fullName}
            </div>
            <div className="truncate text-[10px] text-zinc-400">
              {user.email} · {user.role}
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-zinc-800 text-xs font-medium text-zinc-300 hover:border-red-500/40 hover:text-red-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-800/90 bg-zinc-950/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded-lg border border-zinc-800 p-2 text-zinc-300 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-base font-semibold text-white">
              {activeNav.label}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/?preview=1"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 px-3 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white"
            >
              <span>Preview Draft</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-xs font-semibold text-black hover:bg-ns-accent"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1240px] flex-1 p-4 sm:p-8">
          {activeTab === "overview" && (
            <OverviewModule onNavigate={(tab) => setActiveTab(tab)} />
          )}
          {activeTab === "brand" && (
            <BrandAndSettingsModule
              mode="brand"
              currentUserRole={user.role}
              notify={notify}
            />
          )}
          {activeTab === "home" && (
            <PagesManagerModule pageSlug="home" notify={notify} />
          )}
          {activeTab === "about" && (
            <PagesManagerModule pageSlug="about" notify={notify} />
          )}
          {activeTab === "contact" && (
            <PagesManagerModule pageSlug="contact" notify={notify} />
          )}
          {activeTab === "services" && (
            <ServicesManagerModule notify={notify} />
          )}
          {activeTab === "portfolio" && (
            <PortfolioManagerModule notify={notify} />
          )}
          {activeTab === "blog" && <BlogManagerModule notify={notify} />}
          {activeTab === "team" && (
            <TeamAndPricingModule mode="team" notify={notify} />
          )}
          {activeTab === "pricing" && (
            <TeamAndPricingModule mode="pricing" notify={notify} />
          )}
          {activeTab === "leads" && (
            <CrmAndNewsletterModule mode="leads" notify={notify} />
          )}
          {activeTab === "newsletter" && (
            <CrmAndNewsletterModule mode="newsletter" notify={notify} />
          )}
          {activeTab === "media" && (
            <MediaAndSeoModule mode="media" notify={notify} />
          )}
          {activeTab === "seo" && (
            <MediaAndSeoModule mode="seo" notify={notify} />
          )}
          {activeTab === "settings" && (
            <BrandAndSettingsModule
              mode="settings"
              currentUserRole={user.role}
              notify={notify}
            />
          )}
        </main>
      </div>

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
