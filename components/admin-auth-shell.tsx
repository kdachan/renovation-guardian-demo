"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";
import type { User } from "@supabase/supabase-js";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const adminLinks = [
  { href: "/admin", label: "營運總覽" },
  { href: "/admin/leads", label: "Lead 管理" },
  { href: "/admin/reports", label: "顧問報告" },
  { href: "/admin/materials", label: "源頭材料庫" },
  { href: "/admin/contractors", label: "認證施工隊" },
];

export function AdminAuthShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    if (!supabase || !isSupabaseConfigured) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const activeUser = data.session?.user ?? null;
      setUser(activeUser);
      setChecking(false);

      if (!activeUser) {
        router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const activeUser = session?.user ?? null;
      setUser(activeUser);
      setChecking(false);

      if (!activeUser) {
        router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [pathname, router]);

  async function handleLogout() {
    if (!supabase) return;
    setSigningOut(true);
    await supabase.auth.signOut();
    setSigningOut(false);
    router.replace("/login");
  }

  if (checking || !user) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl items-center justify-center px-4 py-16">
        <Card className="w-full bg-white p-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-amber-100">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-amber-700">Admin Access</p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-normal">
            正在確認管理員登入狀態
          </h1>
          <p className="mt-3 text-sm font-semibold leading-7 text-muted-foreground">
            未登入的使用者會被導向管理員登入頁。
          </p>
        </Card>
      </main>
    );
  }

  return (
    <>
      <div className="border-b border-border/80 bg-white/72 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-amber-100">
                <LayoutDashboard className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-amber-700">
                  Admin Workspace
                </p>
                <h2 className="text-xl font-extrabold tracking-normal">
                  裝修顧問平台後台
                </h2>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <p className="rounded-lg border border-border bg-muted/45 px-3 py-2 text-xs font-semibold text-muted-foreground">
                {user.email}
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={handleLogout}
                disabled={signingOut}
              >
                <LogOut className="h-4 w-4" />
                {signingOut ? "登出中..." : "登出"}
              </Button>
            </div>
          </div>

          <nav className="flex gap-2 overflow-x-auto pb-1">
            {adminLinks.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-bold transition",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-white text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <p className="text-xs font-semibold leading-6 text-muted-foreground">
            目前為 mock demo 後台，登入只用於保護 admin routes；正式版本仍需加入角色權限、受保護 server routes 及更嚴格 RLS。
          </p>
        </div>
      </div>
      {children}
    </>
  );
}
