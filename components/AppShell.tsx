"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Dashboard", short: "Home" },
  { href: "/study", label: "Study", short: "Study" },
  { href: "/practice", label: "Practice", short: "Practice" },
  { href: "/test", label: "Tests", short: "Tests" },
  { href: "/flashcards", label: "Flashcards", short: "Cards" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

async function signOut() {
  await fetch("/api/logout", { method: "POST" }).catch(() => null);
  window.location.assign("/login");
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <Link href="/" className="display text-2xl" aria-label="ASVAB Prep home">
            ASVAB<span className="text-accent"> Prep</span>
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-stretch gap-1 self-stretch md:flex">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center border-b-2 px-3 text-sm font-medium transition-colors ${
                    active
                      ? "border-accent text-ink"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button onClick={signOut} className="btn btn-ghost btn-sm ml-auto">
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-28 sm:px-6 md:pb-16">
        {children}
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        {NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex h-14 flex-col items-center justify-center gap-1 text-xs font-medium ${
                active ? "text-ink" : "text-muted"
              }`}
            >
              <span
                aria-hidden
                className={`h-0.5 w-6 rounded-full ${active ? "bg-accent" : "bg-transparent"}`}
              />
              {item.short}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
