"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bell,
  CalendarCheck,
  CalendarDays,
  ChartColumn,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Images,
  LayoutDashboard,
  LogIn,
  Menu,
  Scissors,
  Search,
  Settings,
  Star,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/lib/store/demo-store";
import { DEMO_ROLES, ROLE_INFO } from "@/lib/dashboard/roles";
import { motionTokens } from "@/lib/motion-tokens";
import { cn, formatLongDate, formatShortDate, toISODate } from "@/lib/utils";
import { useMounted } from "@/hooks/use-safe-motion";
import { siteConfig } from "@/lib/site-config";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/dashboard/customers", label: "Customers", icon: Users },
  { href: "/dashboard/services", label: "Services", icon: Scissors },
  { href: "/dashboard/stylists", label: "Stylists", icon: UserRound },
  { href: "/dashboard/availability", label: "Availability", icon: Clock },
  { href: "/dashboard/gallery", label: "Gallery", icon: Images },
  { href: "/dashboard/reviews", label: "Reviews", icon: Star },
  { href: "/dashboard/analytics", label: "Analytics", icon: ChartColumn },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
] as const;

/**
 * Console shell: simulated role login, collapsible sidebar, mobile drawer,
 * top bar with breadcrumb, search, notifications and profile menu.
 * The login is a role switch for the demo, not secure authentication.
 */
export function DashboardShell({ children }: { children: ReactNode }) {
  const { hydrated, role } = useDemo();
  const mounted = useMounted();

  if (!mounted || !hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f2ede5]">
        <p className="eyebrow flex items-center gap-3 text-[10px] text-gold-ink" role="status">
          <span aria-hidden="true" className="inline-block size-1.5 animate-pulse rounded-full bg-gold" />
          Opening the atelier console
        </p>
      </div>
    );
  }

  if (!role) return <LoginScreen />;
  return <Console>{children}</Console>;
}

function LoginScreen() {
  const { setRole } = useDemo();
  const { toast } = useToast();
  const [choice, setChoice] = useState<(typeof DEMO_ROLES)[number]>("owner");

  const signIn = () => {
    setRole(choice);
    toast({
      title: `Signed in as ${ROLE_INFO[choice].label}`,
      description: "Simulated role switch — not real authentication.",
      tone: "success",
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f2ede5] px-5 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-line bg-surface shadow-lift lg:grid-cols-[1.05fr_1fr]">
        <div className="relative hidden min-h-[560px] lg:block">
          <Image src="/images/editorial/g-mirror.webp" alt="" fill sizes="50vw" className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/55 to-obsidian/20" />
          <div className="absolute inset-x-0 bottom-0 p-9 text-ivory">
            <p className="font-display text-[2.2rem] leading-none">{siteConfig.name}</p>
            <p className="eyebrow mt-2 text-[9.5px] text-gold">Atelier Console</p>
            <p className="mt-6 max-w-sm font-display text-[1.7rem] font-light italic leading-snug text-champagne">
              “The house runs on calm. The console should too.”
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-champagne/75">
              A fictional portfolio demonstration. All bookings, customers and figures are sample
              data stored in this browser.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="eyebrow text-gold-ink">Management dashboard</p>
          <h1 className="mt-3 font-display text-[clamp(2rem,4vw,2.8rem)] font-medium leading-tight text-ink">
            Enter the atelier console.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Choose a sample role to explore the dashboard. There is no password: this is a simulated
            sign-in for demonstration, not secure authentication.
          </p>

          <fieldset className="mt-7">
            <legend className="text-sm font-medium text-ink">Sign in as</legend>
            <div className="mt-3 flex flex-col gap-2.5">
              {DEMO_ROLES.map((r) => {
                const info = ROLE_INFO[r];
                const active = choice === r;
                return (
                  <label
                    key={r}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold",
                      active ? "border-obsidian bg-ivory shadow-[var(--shadow-soft)]" : "border-line hover:border-line-strong",
                    )}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={r}
                      checked={active}
                      onChange={() => setChoice(r)}
                      className="mt-1 size-4 accent-[#211c19]"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-ink">
                        {info.label} <span className="font-normal text-ink-muted">· {info.name}</span>
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-ink-soft">{info.summary}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <Button className="mt-7" size="lg" fullWidth onClick={signIn} iconRight={<LogIn aria-hidden="true" className="size-4" />}>
            Enter as {ROLE_INFO[choice].label}
          </Button>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-1.5 self-center text-sm text-ink-soft underline decoration-gold/70 underline-offset-4 hover:text-ink"
          >
            <ExternalLink aria-hidden="true" className="size-3.5" />
            Back to the public website
          </Link>
        </div>
      </div>
    </div>
  );
}

function Console({ children }: { children: ReactNode }) {
  const { data, role, setRole, resetDemo } = useDemo();
  const { toast } = useToast();
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const mounted = useMounted();
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [query, setQuery] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const drawerButtonRef = useRef<HTMLButtonElement>(null);

  const info = role ? ROLE_INFO[role] : ROLE_INFO.owner;

  useEffect(() => {
    if (!mounted) return;
    const timer = window.setTimeout(() => {
      try {
        setCollapsed(window.localStorage.getItem("maison-console-collapsed") === "1");
      } catch {
        /* ignore */
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [mounted]);

  // Close menus on navigation and outside clicks.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDrawerOpen(false);
      setProfileOpen(false);
      setNotifOpen(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!profileOpen && !notifOpen && !drawerOpen) return;
    const onDown = (event: MouseEvent) => {
      const t = event.target as Node;
      if (profileOpen && profileRef.current && !profileRef.current.contains(t)) setProfileOpen(false);
      if (notifOpen && notifRef.current && !notifRef.current.contains(t)) setNotifOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setNotifOpen(false);
        if (drawerOpen) {
          setDrawerOpen(false);
          drawerButtonRef.current?.focus();
        }
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [profileOpen, notifOpen, drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const toggleCollapsed = () => {
    setCollapsed((c) => {
      const next = !c;
      try {
        window.localStorage.setItem("maison-console-collapsed", next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const activeItem = useMemo(() => {
    return (
      [...NAV].sort((a, b) => b.href.length - a.href.length).find((n) =>
        "exact" in n && n.exact ? pathname === n.href : pathname === n.href || pathname.startsWith(`${n.href}/`),
      ) ?? NAV[0]
    );
  }, [pathname]);

  const today = mounted ? toISODate(new Date()) : "2026-12-29";
  const notifications = useMemo(() => {
    const pending = data.bookings
      .filter((b) => b.status === "pending")
      .map((b) => ({
        id: `p-${b.id}`,
        title: `Pending confirmation · ${b.reference}`,
        body: `${b.customer.name} · ${formatShortDate(b.date)} at ${b.time}`,
        href: `/dashboard/appointments?q=${encodeURIComponent(b.reference)}`,
      }));
    const todayItems = data.bookings
      .filter((b) => b.date === today && (b.status === "confirmed" || b.status === "pending"))
      .map((b) => ({
        id: `t-${b.id}`,
        title: `Today at ${b.time} · ${b.customer.name}`,
        body: `${formatLongDate(b.date)} · ${data.services.find((s) => s.id === b.serviceIds[0])?.name ?? "Service"}`,
        href: `/dashboard/calendar?date=${today}`,
      }));
    return [...pending, ...todayItems].slice(0, 8);
  }, [data.bookings, data.services, today]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/dashboard/appointments?q=${encodeURIComponent(q)}` : "/dashboard/appointments");
  };

  const navList = (onNavigate?: () => void) => (
    <ul className="flex flex-col gap-1">
      {NAV.map((item) => {
        const active =
          "exact" in item && item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              title={collapsed ? item.label : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                active
                  ? "bg-obsidian text-ivory shadow-[var(--shadow-soft)]"
                  : "text-ink-soft hover:bg-champagne/60 hover:text-ink",
                collapsed && "justify-center px-0",
              )}
            >
              <Icon aria-hidden="true" className={cn("size-4 shrink-0", active ? "text-gold" : "text-gold-ink")} />
              <span className={cn(collapsed && "sr-only")}>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-screen bg-[#f2ede5] text-ink">
      <a
        href="#console-main"
        className="sr-only z-[100] rounded-sm bg-obsidian px-4 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to dashboard content
      </a>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-line bg-surface transition-[width] duration-200 lg:flex",
          collapsed ? "w-[76px]" : "w-64",
        )}
        aria-label="Dashboard navigation"
      >
        <div className={cn("flex h-16 items-center border-b border-line px-4", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed && (
            <Link href="/dashboard" className="flex items-baseline gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
              <span className="font-display text-2xl leading-none text-ink">{siteConfig.name}</span>
            </Link>
          )}
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className="inline-flex size-9 items-center justify-center rounded-md border border-line text-ink-soft transition-colors hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {collapsed ? <ChevronRight aria-hidden="true" className="size-4" /> : <ChevronLeft aria-hidden="true" className="size-4" />}
          </button>
        </div>
        {!collapsed && <p className="eyebrow px-5 pb-1 pt-4 text-[9px] text-gold-ink">Atelier Console</p>}
        <nav className="flex-1 overflow-y-auto px-3 py-3">{navList()}</nav>
        <div className={cn("border-t border-line p-3", collapsed && "px-2")}>
          <div className={cn("rounded-md bg-champagne/50 p-3", collapsed && "hidden")}>
            <p className="text-xs font-semibold text-ink">{data.bookings.filter((b) => b.status === "pending").length} pending</p>
            <p className="mt-0.5 text-[11px] leading-snug text-ink-soft">Sample demo data · resets from Settings.</p>
          </div>
          <Link
            href="/"
            className={cn(
              "mt-2 flex items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-ink-soft transition-colors hover:bg-champagne hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              collapsed && "justify-center px-0",
            )}
          >
            <ExternalLink aria-hidden="true" className="size-3.5 text-gold-ink" />
            <span className={cn(collapsed && "sr-only")}>Public website</span>
          </Link>
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="drawer"
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.1 : 0.2 }}
          >
            <div aria-hidden="true" className="absolute inset-0 bg-obsidian/50 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
            <motion.nav
              aria-label="Dashboard navigation"
              className="absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col border-r border-line bg-surface shadow-lift"
              initial={{ x: reduce ? 0 : -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: reduce ? 0 : -24, opacity: 0 }}
              transition={{ duration: reduce ? 0.1 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-4">
                <span className="font-display text-2xl leading-none text-ink">{siteConfig.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    drawerButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation"
                  className="inline-flex size-10 items-center justify-center rounded-md border border-line text-ink"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
              <div className="px-3 pb-2 pt-3">
                <p className="eyebrow px-1 pb-1 text-[9px] text-gold-ink">Switch role</p>
                <div className="flex flex-wrap gap-1.5">
                  {DEMO_ROLES.map((r) => {
                    const active = role === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setRole(r);
                          setDrawerOpen(false);
                          toast({ title: `Now viewing as ${ROLE_INFO[r].label}`, description: "The dashboard view changed for this role." });
                        }}
                        aria-pressed={active}
                        className={cn(
                          "inline-flex h-8 items-center rounded-pill border px-3 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                          active
                            ? "border-obsidian bg-obsidian text-ivory"
                            : "border-line bg-surface text-ink-soft hover:bg-champagne hover:text-ink",
                        )}
                      >
                        {ROLE_INFO[r].label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-3">{navList(() => setDrawerOpen(false))}</div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className={cn("flex min-h-screen flex-col transition-[padding] duration-200", collapsed ? "lg:pl-[76px]" : "lg:pl-64")}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-line bg-[#f7f3ed]/90 backdrop-blur-md">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              ref={drawerButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation"
              aria-expanded={drawerOpen}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
            >
              <Menu aria-hidden="true" className="size-4" />
            </button>

            <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
              <ol className="flex items-center gap-2 truncate text-sm">
                <li>
                  <Link href="/dashboard" className="text-ink-muted transition-colors hover:text-ink">
                    Console
                  </Link>
                </li>
                {activeItem.href !== "/dashboard" && (
                  <>
                    <li aria-hidden="true" className="text-ink-muted/60">/</li>
                    <li className="truncate font-medium text-ink" aria-current="page">
                      {activeItem.label}
                    </li>
                  </>
                )}
              </ol>
            </nav>

            <form onSubmit={submitSearch} role="search" className="relative hidden md:block">
              <label htmlFor="console-search" className="sr-only">
                Search appointments
              </label>
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="console-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search appointments…"
                className="h-10 w-56 rounded-pill border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 lg:w-64"
              />
            </form>

            <div className="hidden items-center gap-1.5 sm:flex" aria-label="Switch demo role">
              {DEMO_ROLES.map((r) => {
                const active = role === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      toast({ title: `Now viewing as ${ROLE_INFO[r].label}`, description: "The dashboard view changed for this role." });
                    }}
                    aria-pressed={active}
                    className={cn(
                      "inline-flex h-9 items-center rounded-pill border px-3 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                      active
                        ? "border-obsidian bg-obsidian text-ivory"
                        : "border-line bg-surface text-ink-soft hover:bg-champagne hover:text-ink",
                    )}
                  >
                    {ROLE_INFO[r].label}
                  </button>
                );
              })}
            </div>

            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-expanded={notifOpen}
                aria-haspopup="true"
                aria-label={`Notifications, ${notifications.length} new`}
                className="relative inline-flex size-10 items-center justify-center rounded-md border border-line bg-surface text-ink-soft transition-colors hover:bg-champagne hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Bell aria-hidden="true" className="size-4" />
                {notifications.length > 0 && (
                  <span aria-hidden="true" className="absolute -right-1 -top-1 inline-flex min-w-4 items-center justify-center rounded-full bg-obsidian px-1 text-[10px] font-semibold leading-4 text-ivory">
                    {notifications.length}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: reduce ? 0.08 : 0.16 }}
                    className="absolute right-0 top-12 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-md border border-line bg-surface shadow-lift"
                  >
                    <div className="border-b border-line px-4 py-3">
                      <p className="text-sm font-semibold text-ink">Notifications</p>
                      <p className="text-xs text-ink-muted">Sample data derived from current bookings</p>
                    </div>
                    {notifications.length === 0 ? (
                      <p className="px-4 py-6 text-center text-sm text-ink-soft">You are all caught up.</p>
                    ) : (
                      <ul className="max-h-80 divide-y divide-line overflow-y-auto">
                        {notifications.map((n) => (
                          <li key={n.id}>
                            <Link
                              href={n.href}
                              onClick={() => setNotifOpen(false)}
                              className="block px-4 py-3 transition-colors hover:bg-champagne/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                            >
                              <p className="text-sm font-medium text-ink">{n.title}</p>
                              <p className="mt-0.5 text-xs text-ink-soft">{n.body}</p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                aria-expanded={profileOpen}
                aria-haspopup="true"
                className="inline-flex h-10 items-center gap-2 rounded-pill border border-line bg-surface pl-1 pr-3 text-sm transition-colors hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span aria-hidden="true" className="inline-flex size-8 items-center justify-center rounded-full bg-obsidian font-display text-sm text-ivory">
                  {info.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block text-xs font-semibold leading-tight text-ink">{info.name}</span>
                  <span className="block text-[10px] uppercase tracking-[0.1em] text-gold-ink">{info.label}</span>
                </span>
                <ChevronDown aria-hidden="true" className="size-3.5 text-ink-muted" />
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: reduce ? 0.08 : 0.16 }}
                    className="absolute right-0 top-12 w-64 overflow-hidden rounded-md border border-line bg-surface shadow-lift"
                  >
                    <div className="border-b border-line px-4 py-3">
                      <p className="text-sm font-semibold text-ink">{info.name}</p>
                      <p className="text-xs text-ink-soft">{info.label} · simulated session</p>
                    </div>
                    <div className="px-2 py-2">
                      <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Switch role</p>
                      {DEMO_ROLES.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setRole(r);
                            setProfileOpen(false);
                            toast({ title: `Now viewing as ${ROLE_INFO[r].label}`, description: "Permissions update across the console." });
                          }}
                          className={cn(
                            "flex w-full items-center justify-between rounded-sm px-2 py-2 text-left text-sm transition-colors hover:bg-champagne focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold",
                            role === r ? "font-semibold text-ink" : "text-ink-soft",
                          )}
                        >
                          {ROLE_INFO[r].label}
                          {role === r && <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />}
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-line px-2 py-2">
                      <Link
                        href="/"
                        className="flex items-center gap-2 rounded-sm px-2 py-2 text-sm text-ink-soft transition-colors hover:bg-champagne hover:text-ink"
                      >
                        <ExternalLink aria-hidden="true" className="size-3.5" />
                        View public website
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setRole(null);
                          toast({ title: "Signed out of the demo console" });
                        }}
                        className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-sm text-ink-soft transition-colors hover:bg-champagne hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                      >
                        <LogIn aria-hidden="true" className="size-3.5 rotate-180" />
                        Sign out
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetDemo();
                          setProfileOpen(false);
                          toast({ title: "Demo data reset", description: "The original sample records are back.", tone: "success" });
                        }}
                        className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-sm text-[#7d281c] transition-colors hover:bg-[#9a3324]/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                      >
                        Reset demo data
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main id="console-main" tabIndex={-1} className="flex-1 px-4 py-6 outline-none sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto w-full max-w-[90rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: reduce ? 0 : 10, filter: reduce ? "blur(0px)" : "blur(3px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: reduce ? 0 : -8, filter: reduce ? "blur(0px)" : "blur(2px)" }}
                transition={{
                  duration: reduce ? motionTokens.duration.fast : 0.38,
                  ease: motionTokens.easing.smooth,
                }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
