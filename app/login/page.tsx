"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    if (!supabase || !isSupabaseConfigured) {
      setChecking(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (data.session?.user) {
        router.replace(nextPath);
      } else {
        setChecking(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [nextPath, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!supabase || !isSupabaseConfigured) {
      setError("尚未設定 Supabase 環境變數，暫時不能登入後台。");
      return;
    }

    if (!email.trim() || !password) {
      setError("請輸入管理員 email 和密碼。");
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (signInError) {
      setError("登入失敗，請確認 email、密碼及 Supabase Auth 設定。");
      return;
    }

    router.replace(nextPath);
  }

  return (
    <PageContainer className="grid min-h-[calc(100vh-4rem)] items-center py-12 sm:py-16">
      <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            Admin Login
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            管理員登入
          </h1>
          <p className="mt-5 text-lg leading-9 text-muted-foreground">
            保護 Lead 管理、顧問報告、源頭材料庫與認證施工隊後台。公開 demo、客戶報告和開始評估流程維持可瀏覽。
          </p>
          <div className="mt-8 grid gap-3 text-sm font-semibold text-muted-foreground">
            {[
              "使用 Supabase Auth email/password 登入",
              "不使用 service role 或任何 client-side secret",
              "正式版本仍需加入角色權限與更嚴格 RLS",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 text-amber-700" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <Card className="bg-white p-6 sm:p-8">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-amber-100">
            <LockKeyhole className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-normal">
            後台工作區
          </h2>
          <p className="mt-3 text-sm font-semibold leading-7 text-muted-foreground">
            請使用已在 Supabase Auth 建立的管理員帳戶登入。
          </p>

          {!isSupabaseConfigured ? (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold leading-7 text-amber-900">
              尚未設定 Supabase 環境變數。請先建立 `.env.local`，並加入
              `NEXT_PUBLIC_SUPABASE_URL` 和
              `NEXT_PUBLIC_SUPABASE_ANON_KEY`。
            </div>
          ) : null}

          {checking ? (
            <div className="mt-5 rounded-xl border border-border bg-muted/45 px-4 py-3 text-sm font-bold text-muted-foreground">
              正在確認登入狀態...
            </div>
          ) : null}

          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm font-bold">
              管理員 Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                className="h-11 rounded-lg border border-input bg-white px-3 text-sm font-semibold outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/25"
                autoComplete="email"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              密碼
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="輸入密碼"
                className="h-11 rounded-lg border border-input bg-white px-3 text-sm font-semibold outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/25"
                autoComplete="current-password"
              />
            </label>

            {error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold leading-7 text-red-800">
                {error}
              </div>
            ) : null}

            <Button type="submit" size="lg" disabled={loading || checking}>
              {loading ? "登入中..." : "登入後台"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 border-t border-border pt-5">
            <Button asChild variant="ghost" className="w-full">
              <Link href="/demo">返回客戶 Demo</Link>
            </Button>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <PageContainer className="py-16">
          <Card className="bg-white p-8 text-center">
            <p className="text-sm font-bold text-muted-foreground">
              正在載入登入頁...
            </p>
          </Card>
        </PageContainer>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
