"use client";

import { FileCheck2, UploadCloud } from "lucide-react";

import { Card } from "@/components/ui/card";

type UploadDropzoneMockProps = {
  label: string;
  description: string;
  files: File[];
  onFilesChange: (files: File[]) => void;
  error?: string;
};

export function UploadDropzoneMock({
  label,
  description,
  files,
  onFilesChange,
  error,
}: UploadDropzoneMockProps) {
  return (
    <Card className="border-dashed bg-white p-5">
      <label className="block cursor-pointer">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-bold">{label}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {description}
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-amber-100">
            <UploadCloud className="h-5 w-5" />
          </div>
        </div>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,application/pdf"
          className="sr-only"
          onChange={(event) => {
            const selectedFiles = Array.from(event.target.files ?? []);
            onFilesChange(selectedFiles);
            event.target.value = "";
          }}
        />
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm font-semibold text-amber-950">
          選擇檔案
        </div>
      </label>

      {error ? (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold leading-6 text-red-800">
          {error}
        </div>
      ) : null}

      {files.length > 0 ? (
        <div className="mt-4 grid gap-2">
          {files.map((file) => (
            <div
              key={`${file.name}-${file.lastModified}`}
              className="flex items-center gap-2 rounded-lg bg-muted/45 px-3 py-2 text-sm font-semibold"
            >
              <FileCheck2 className="h-4 w-4 text-emerald-900" />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">
                {(file.size / 1024 / 1024).toFixed(1)}MB
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </Card>
  );
}
