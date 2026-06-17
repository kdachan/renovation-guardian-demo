"use client";

import Link from "next/link";
import { Menu, ShieldCheck, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "首頁" },
  { href: "/app-demo", label: "App 功能 Demo" },
  { href: "/services", label: "顧問服務" },
  { href: "/membership", label: "會員方案" },
  { href: "/demo/consultant", label: "顧問平台" },
  { href: "/demo/report", label: "顧問分析" },
  { href: "/demo/materials", label: "源頭材料" },
  { href: "/demo/timeline", label: "工程管治" },
  { href: "/demo/inspection-passport", label: "驗收清單與家居護照" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (pathname === "/app-demo") {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-crisp">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-lg font-extrabold tracking-normal">
              裝修護航
            </span>
            <span className="hidden text-xs font-medium text-muted-foreground sm:block">
              Renovation Guardian
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-white/70 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Badge variant="gold" className="hidden px-3 py-1.5 xl:inline-flex">
            Demo 模式｜480 呎兩房全屋翻新
          </Badge>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="border-amber-200 bg-white/70 text-primary hover:bg-amber-50"
          >
            <Link href="/demo">Demo 總覽</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/start">開始裝修評估</Link>
          </Button>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="切換導覽"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      <div
        className={cn(
          "grid border-t border-border/80 bg-background/96 transition-all lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-white hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Badge variant="gold" className="mt-2 w-fit px-3 py-1.5">
              Demo 模式｜480 呎兩房全屋翻新
            </Badge>
            <Button
              asChild
              variant="outline"
              className="mt-2 w-full border-amber-200 bg-white/70 text-primary hover:bg-amber-50"
              onClick={() => setOpen(false)}
            >
              <Link href="/demo">Demo 總覽</Link>
            </Button>
            <Button asChild className="mt-2 w-full" onClick={() => setOpen(false)}>
              <Link href="/start">開始裝修評估</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
