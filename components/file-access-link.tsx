"use client";

import { useEffect, useState } from "react";

import { getDisplayFileHref, isProbablyPublicUrl } from "@/lib/storage";

type FileAccessLinkProps = {
  fileUrl?: string | null;
  className?: string;
};

export function FileAccessLink({ fileUrl, className }: FileAccessLinkProps) {
  const [href, setHref] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const isPrivatePath = Boolean(fileUrl && !isProbablyPublicUrl(fileUrl));

  useEffect(() => {
    let mounted = true;

    async function loadHref() {
      setHref(null);
      setFailed(false);

      if (!fileUrl) return;

      const nextHref = await getDisplayFileHref(fileUrl);
      if (!mounted) return;

      if (nextHref) {
        setHref(nextHref);
      } else {
        setFailed(true);
      }
    }

    loadHref();

    return () => {
      mounted = false;
    };
  }, [fileUrl]);

  if (!fileUrl) return null;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className ?? "text-xs font-bold text-amber-800 underline-offset-4 hover:underline"}
      >
        查看文件
      </a>
    );
  }

  if (failed) {
    return (
      <span className="text-xs font-semibold leading-5 text-muted-foreground">
        文件已儲存於私有空間，請聯絡顧問查看。
      </span>
    );
  }

  return (
    <span className="text-xs font-semibold text-muted-foreground">
      {isPrivatePath ? "正在產生安全連結..." : "正在準備文件連結..."}
    </span>
  );
}
