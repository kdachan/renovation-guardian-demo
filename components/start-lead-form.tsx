"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ClipboardCheck, Save } from "lucide-react";

import { PageContainer } from "@/components/page-container";
import { StartFormSection } from "@/components/start-form-section";
import { SubmittedProjectSummary } from "@/components/submitted-project-summary";
import { UploadDropzoneMock } from "@/components/upload-dropzone-mock";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { calculateLeadScore } from "@/lib/lead-scoring";
import { StartFormInput } from "@/lib/lead-types";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const scopeOptions = [
  "全屋翻新",
  "局部翻新",
  "廚房",
  "浴室",
  "客廳",
  "睡房",
  "訂製家具 / 訂製櫃",
  "只需要驗收清單",
  "只需要報價審核",
];

const advisorNeedOptions = [
  "我想要透明報價拆解",
  "我想要源頭材料建議",
  "我想要報價審核",
  "我想要驗收清單",
  "我想要工程管治支援",
  "我想要家居護照及保養紀錄",
];

const serviceOptions = {
  "site-measurement": {
    title: "實地度尺與方案可行性確認",
    price: "HK$1,500 起",
    description:
      "適合已經有 AI 設計方向，希望確認尺寸、窗位、現場條件和正式報價可行性的屋主。",
  },
} as const;

type ServiceKey = keyof typeof serviceOptions;

const membershipOptions = {
  plus: {
    title: "Plus 付費會員",
    price: "HK$688 起 / 年",
    description:
      "適合普通屋主，解鎖高清、細節修改、家居護照、保養提醒和少量朋友分享 quota。",
  },
  pro: {
    title: "Pro 高次數會員",
    price: "HK$1,988 起 / 年",
    description:
      "適合地產中介、家居推薦人和活躍用戶，解鎖高次數 AI 設計、更多分享 quota 和推薦回饋。",
  },
} as const;

type MembershipKey = keyof typeof membershipOptions;

type UploadState = {
  floorPlan: File[];
  sitePhotos: File[];
  existingQuotation: File[];
};

const initialUploads: UploadState = {
  floorPlan: [],
  sitePhotos: [],
  existingQuotation: [],
};

type FormState = {
  name: string;
  phone: string;
  email: string;
  contactMethod: string;
  location: string;
  propertyType: string;
  area: string;
  rooms: string;
  hasFloorPlan: string;
  hasExistingQuotation: string;
  budgetRange: string;
  expectedStart: string;
  urgency: string;
};

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  contactMethod: "WhatsApp",
  location: "",
  propertyType: "私人住宅",
  area: "",
  rooms: "",
  hasFloorPlan: "yes",
  hasExistingQuotation: "no",
  budgetRange: "HK$300,000–400,000",
  expectedStart: "1–3 個月內",
  urgency: "中",
};

function inputClass(hasError = false) {
  return [
    "h-11 rounded-lg border bg-white px-3 text-sm font-semibold text-foreground shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200",
    hasError ? "border-red-300" : "border-border",
  ].join(" ");
}

export function StartLeadForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const selectedServiceKey =
    serviceParam && serviceParam in serviceOptions
      ? (serviceParam as ServiceKey)
      : null;
  const selectedService = selectedServiceKey
    ? serviceOptions[selectedServiceKey]
    : null;
  const membershipParam = searchParams.get("membership");
  const selectedMembershipKey =
    membershipParam && membershipParam in membershipOptions
      ? (membershipParam as MembershipKey)
      : null;
  const selectedMembership = selectedMembershipKey
    ? membershipOptions[selectedMembershipKey]
    : null;
  const partnerParam = searchParams.get("partner");
  const partnerType = partnerParam === "agent" ? "agent" : null;
  const [form, setForm] = useState<FormState>(initialForm);
  const [scopes, setScopes] = useState<string[]>(["全屋翻新"]);
  const [advisorNeeds, setAdvisorNeeds] = useState<string[]>([
    "我想要透明報價拆解",
    "我想要源頭材料建議",
    "我想要工程管治支援",
  ]);
  const [uploads, setUploads] = useState<UploadState>(initialUploads);
  const [submitted, setSubmitted] = useState(false);
  const [persistenceMode, setPersistenceMode] = useState<"supabase" | "demo">(
    "demo",
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [uploadWarning, setUploadWarning] = useState("");
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadErrors, setUploadErrors] = useState<Record<keyof UploadState, string>>({
    floorPlan: "",
    sitePhotos: "",
    existingQuotation: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedFileCount = useMemo(
    () =>
      uploads.floorPlan.length +
      uploads.sitePhotos.length +
      uploads.existingQuotation.length,
    [uploads],
  );

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function toggleList(value: string, list: string[], setter: (next: string[]) => void) {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value],
    );
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = "請輸入姓名。";
    if (!form.phone.trim()) nextErrors.phone = "請輸入電話號碼。";
    if (!form.location.trim()) nextErrors.location = "請輸入單位地區。";
    if (!form.area.trim()) nextErrors.area = "請輸入實用面積。";
    if (!form.rooms.trim()) nextErrors.rooms = "請輸入房間數量。";
    if (!form.budgetRange.trim()) nextErrors.budgetRange = "請選擇預算範圍。";
    if (!form.expectedStart.trim()) nextErrors.expectedStart = "請選擇預計開工時間。";
    if (scopes.length === 0) nextErrors.scopes = "請至少選擇一項裝修範圍。";
    if (advisorNeeds.length === 0)
      nextErrors.advisorNeeds = "請至少選擇一項顧問需要。";
    return nextErrors;
  }

  function safeFileName(fileName: string) {
    const normalizedName = fileName.normalize("NFKD").replace(/[^\w.\-]+/g, "-");
    return normalizedName.replace(/-+/g, "-").replace(/^-|-$/g, "") || "upload";
  }

  function validateFiles(files: File[]) {
    const acceptedTypes = ["image/jpeg", "image/png", "application/pdf"];
    const maxSize = 10 * 1024 * 1024;
    const invalidType = files.find((file) => !acceptedTypes.includes(file.type));
    if (invalidType) {
      return `「${invalidType.name}」格式不支援。請上傳 JPG、PNG 或 PDF。`;
    }

    const oversized = files.find((file) => file.size > maxSize);
    if (oversized) {
      return `「${oversized.name}」超過 10MB。請壓縮後再上傳。`;
    }

    return "";
  }

  function updateUploadField(name: keyof UploadState, files: File[]) {
    const error = validateFiles(files);
    setUploadErrors((current) => ({ ...current, [name]: error }));
    if (!error) {
      setUploads((current) => ({ ...current, [name]: files }));
    }
  }

  async function uploadLeadFiles(leadId: string) {
    if (!supabase) return { rows: [], failedCount: 0 };

    const uploadGroups: Array<{ fileType: string; files: File[] }> = [
      { fileType: "floor_plan", files: uploads.floorPlan },
      { fileType: "site_photos", files: uploads.sitePhotos },
      { fileType: "existing_quotation", files: uploads.existingQuotation },
    ];

    const rows: Array<{
      lead_id: string;
      file_type: string;
      file_name: string;
      file_url: string | null;
    }> = [];
    let failedCount = 0;
    let completedCount = 0;
    const totalCount = uploadGroups.reduce((count, group) => count + group.files.length, 0);

    for (const group of uploadGroups) {
      for (const file of group.files) {
        const timestamp = Date.now();
        const storagePath = `leads/${leadId}/${group.fileType}/${timestamp}-${safeFileName(file.name)}`;
        setUploadStatus(`正在上傳文件 ${completedCount + 1}/${totalCount}...`);

        const { error } = await supabase.storage
          .from("lead-files")
          .upload(storagePath, file, {
            cacheControl: "3600",
            upsert: false,
            contentType: file.type,
          });

        completedCount += 1;

        if (error) {
          failedCount += 1;
          continue;
        }

        rows.push({
          lead_id: leadId,
          file_type: group.fileType,
          file_name: file.name,
          file_url: storagePath,
        });
      }
    }

    return { rows, failedCount };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");
    setUploadWarning("");
    setUploadStatus("");
    const nextErrors = validate();
    const hasUploadErrors = Object.values(uploadErrors).some(Boolean);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0 && !hasUploadErrors) {
      if (!supabase) {
        setPersistenceMode("demo");
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      setSubmitting(true);
      const hasFloorPlan = form.hasFloorPlan === "yes";
      const hasExistingQuotation = form.hasExistingQuotation === "yes";
      const leadScore = calculateLeadScore({
        hasFloorPlan,
        hasExistingQuotation,
        budgetRange: form.budgetRange,
        expectedStartTime: form.expectedStart,
        advisorNeeds,
        urgencyLevel: form.urgency,
      });

      const usableAreaSqft = Number.parseInt(form.area.replace(/[^\d]/g, ""), 10);
      const startFormInput: StartFormInput = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        preferredContactMethod: form.contactMethod,
        propertyLocation: form.location.trim(),
        propertyType: form.propertyType,
        usableAreaSqft: Number.isFinite(usableAreaSqft) ? usableAreaSqft : 0,
        roomCount: form.rooms.trim(),
        hasFloorPlan,
        hasExistingQuotation,
        renovationScope: scopes,
        budgetRange: form.budgetRange,
        expectedStartTime: form.expectedStart,
        urgencyLevel: form.urgency,
        advisorNeeds,
        selectedService: selectedServiceKey,
        selectedMembership: selectedMembershipKey,
        partnerType,
      };

      const { data: lead, error: leadError } = await supabase
        .from("leads")
        .insert({
          name: startFormInput.name,
          phone: startFormInput.phone,
          email: startFormInput.email ?? null,
          preferred_contact_method: startFormInput.preferredContactMethod,
          property_location: startFormInput.propertyLocation,
          property_type: startFormInput.propertyType,
          usable_area_sqft: startFormInput.usableAreaSqft,
          room_count: startFormInput.roomCount,
          has_floor_plan: startFormInput.hasFloorPlan,
          has_existing_quotation: startFormInput.hasExistingQuotation,
          renovation_scope: startFormInput.renovationScope,
          budget_range: startFormInput.budgetRange,
          expected_start_time: startFormInput.expectedStartTime,
          urgency_level: startFormInput.urgencyLevel,
          advisor_needs: startFormInput.advisorNeeds,
          selected_service: startFormInput.selectedService ?? null,
          selected_membership: startFormInput.selectedMembership ?? null,
          partner_type: startFormInput.partnerType ?? null,
          lead_score: leadScore,
          notes: "Submitted from /start MVP lead flow.",
        })
        .select("id")
        .single();

      if (leadError || !lead) {
        setSubmitting(false);
        setSubmitError(leadError?.message ?? "提交失敗，請稍後再試。");
        return;
      }

      const { rows: fileRows, failedCount } = await uploadLeadFiles(lead.id);

      if (fileRows.length > 0) {
        const { error: fileError } = await supabase.from("lead_files").insert(fileRows);
        if (fileError) {
          setUploadWarning(
            `Lead 已建立，但文件紀錄未能完整保存：${fileError.message}`,
          );
        }
      }

      setSubmitting(false);
      setUploadStatus("");
      if (failedCount > 0) {
        setUploadWarning(
          `Lead 已提交，但有 ${failedCount} 個文件未能上傳到 Storage。你仍可在後台先跟進此個案。`,
        );
      }
      setPersistenceMode("supabase");
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (submitted) {
    return (
      <PageContainer>
        <SubmittedProjectSummary
          name={form.name}
          location={form.location}
          propertyType={form.propertyType}
          area={form.area}
          budgetRange={form.budgetRange}
          expectedStart={form.expectedStart}
          scopes={scopes}
          advisorNeeds={advisorNeeds}
          persistenceMode={persistenceMode}
          uploadWarning={uploadWarning}
          onReset={() => setSubmitted(false)}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-12 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 text-sm font-semibold text-amber-700">
            屋主裝修顧問評估入口
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">
            開始裝修評估
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-muted-foreground">
            提交你的單位資料、預算、裝修範圍和顧問需要。平台會先從屋主角度檢視成本、材料、風險、驗收和保養責任。
          </p>
        </div>
        <Card className="bg-primary p-7 text-primary-foreground">
          <p className="text-sm font-semibold text-amber-100">MVP 查詢流程</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">
            Supabase lead 提交流程
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/72">
            表單會寫入 Supabase leads；檔案會上傳到私有 Storage，後台以臨時 signed URL 查看。
          </p>
          {!isSupabaseConfigured ? (
            <div className="mt-5 rounded-xl border border-amber-100/25 bg-white/10 p-4 text-sm font-semibold leading-7 text-amber-100">
              尚未設定 Supabase env，提交時會顯示錯誤提示。
            </div>
          ) : null}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["顧問需要", advisorNeeds.length],
              ["裝修範圍", scopes.length],
              ["已選檔案", selectedFileCount],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/10 p-4">
                <p className="text-xs font-semibold text-white/60">{label}</p>
                <p className="mt-2 text-2xl font-extrabold text-amber-100">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        {selectedService ? (
          <Card className="border-amber-200 bg-white p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <p className="text-sm font-semibold text-amber-700">
                  已選顧問服務
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-normal">
                  {selectedService.title}
                </h2>
                <p className="mt-2 text-2xl font-extrabold text-amber-700">
                  {selectedService.price}
                </p>
                <p className="mt-3 text-sm font-semibold leading-7 text-muted-foreground">
                  {selectedService.description}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-7 text-amber-950 lg:max-w-sm">
                實際實地度尺與方案確認費會按地區、單位大小和資料完整度確認。
              </div>
            </div>
          </Card>
        ) : (
          <Card className="bg-white p-5">
            <p className="text-sm font-bold text-muted-foreground">
              尚未選擇特定顧問服務，平台會根據你的資料建議合適方案。
            </p>
          </Card>
        )}
        {selectedMembership ? (
          <Card className="border-amber-200 bg-white p-6">
            <div className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-amber-700">
                    已選會員意向
                  </p>
                  {partnerType === "agent" ? (
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-amber-100">
                      地產中介合作意向
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-normal">
                  {selectedMembership.title}
                </h2>
                <p className="mt-2 text-2xl font-extrabold text-amber-700">
                  {selectedMembership.price}
                </p>
                <p className="mt-3 text-sm font-semibold leading-7 text-muted-foreground">
                  {selectedMembership.description}
                </p>
              </div>
              {partnerType === "agent" ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-7 text-amber-950">
                  適合用作買樓後增值服務，將 AI 設計體驗送給客戶，提升中介服務質素和客戶黏性。
                </div>
              ) : null}
            </div>
          </Card>
        ) : null}
      </section>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <StartFormSection title="聯絡資料">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-semibold">姓名 *</span>
                <input
                  className={inputClass(Boolean(errors.name))}
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="例如：陳大文"
                />
                {errors.name ? <span className="text-xs font-semibold text-red-700">{errors.name}</span> : null}
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">電話 *</span>
                <input
                  className={inputClass(Boolean(errors.phone))}
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="+852 9123 4567"
                />
                {errors.phone ? <span className="text-xs font-semibold text-red-700">{errors.phone}</span> : null}
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">電郵（可選）</span>
                <input
                  type="email"
                  className={inputClass()}
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="hello@example.com"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">偏好聯絡方式</span>
                <select
                  className={inputClass()}
                  value={form.contactMethod}
                  onChange={(event) => updateField("contactMethod", event.target.value)}
                >
                  <option>WhatsApp</option>
                  <option>電話</option>
                  <option>電郵</option>
                </select>
              </label>
            </div>
          </StartFormSection>

          <StartFormSection title="單位資料">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-semibold">單位地區 *</span>
                <input
                  className={inputClass(Boolean(errors.location))}
                  value={form.location}
                  onChange={(event) => updateField("location", event.target.value)}
                  placeholder="例如：香港九龍"
                />
                {errors.location ? <span className="text-xs font-semibold text-red-700">{errors.location}</span> : null}
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">單位類型</span>
                <select
                  className={inputClass()}
                  value={form.propertyType}
                  onChange={(event) => updateField("propertyType", event.target.value)}
                >
                  <option>私人住宅</option>
                  <option>公屋</option>
                  <option>居屋</option>
                  <option>村屋</option>
                  <option>其他</option>
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">實用面積（平方呎） *</span>
                <input
                  className={inputClass(Boolean(errors.area))}
                  value={form.area}
                  onChange={(event) => updateField("area", event.target.value)}
                  placeholder="480"
                />
                {errors.area ? <span className="text-xs font-semibold text-red-700">{errors.area}</span> : null}
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">房間數量 *</span>
                <input
                  className={inputClass(Boolean(errors.rooms))}
                  value={form.rooms}
                  onChange={(event) => updateField("rooms", event.target.value)}
                  placeholder="2"
                />
                {errors.rooms ? <span className="text-xs font-semibold text-red-700">{errors.rooms}</span> : null}
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">是否有平面圖</span>
                <select
                  className={inputClass()}
                  value={form.hasFloorPlan}
                  onChange={(event) => updateField("hasFloorPlan", event.target.value)}
                >
                  <option value="yes">有</option>
                  <option value="no">沒有</option>
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">是否已有報價單</span>
                <select
                  className={inputClass()}
                  value={form.hasExistingQuotation}
                  onChange={(event) =>
                    updateField("hasExistingQuotation", event.target.value)
                  }
                >
                  <option value="yes">有</option>
                  <option value="no">沒有</option>
                </select>
              </label>
            </div>
          </StartFormSection>

          <StartFormSection title="裝修範圍">
            <div className="grid gap-3 sm:grid-cols-2">
              {scopeOptions.map((scope) => (
                <label
                  key={scope}
                  className="flex items-center gap-3 rounded-lg border border-border bg-muted/35 px-3 py-2 text-sm font-semibold"
                >
                  <input
                    type="checkbox"
                    checked={scopes.includes(scope)}
                    onChange={() => toggleList(scope, scopes, setScopes)}
                    className="h-4 w-4 accent-emerald-950"
                  />
                  {scope}
                </label>
              ))}
            </div>
            {errors.scopes ? (
              <p className="mt-3 text-xs font-semibold text-red-700">{errors.scopes}</p>
            ) : null}
          </StartFormSection>

          <StartFormSection title="預算與時間">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="grid gap-2">
                <span className="text-sm font-semibold">預算範圍 *</span>
                <select
                  className={inputClass(Boolean(errors.budgetRange))}
                  value={form.budgetRange}
                  onChange={(event) => updateField("budgetRange", event.target.value)}
                >
                  <option>HK$150,000–250,000</option>
                  <option>HK$250,000–300,000</option>
                  <option>HK$300,000–400,000</option>
                  <option>HK$400,000–600,000</option>
                  <option>HK$600,000+</option>
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">預計開工時間 *</span>
                <select
                  className={inputClass(Boolean(errors.expectedStart))}
                  value={form.expectedStart}
                  onChange={(event) => updateField("expectedStart", event.target.value)}
                >
                  <option>立即</option>
                  <option>1 個月內</option>
                  <option>1–3 個月內</option>
                  <option>3 個月後</option>
                  <option>尚未確定</option>
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold">急切程度</span>
                <select
                  className={inputClass()}
                  value={form.urgency}
                  onChange={(event) => updateField("urgency", event.target.value)}
                >
                  <option>低</option>
                  <option>中</option>
                  <option>高</option>
                  <option>入伙日期固定</option>
                </select>
              </label>
            </div>
          </StartFormSection>

          <StartFormSection title="顧問需要">
            <div className="grid gap-3 sm:grid-cols-2">
              {advisorNeedOptions.map((need) => (
                <label
                  key={need}
                  className="flex items-center gap-3 rounded-lg border border-border bg-muted/35 px-3 py-2 text-sm font-semibold"
                >
                  <input
                    type="checkbox"
                    checked={advisorNeeds.includes(need)}
                    onChange={() =>
                      toggleList(need, advisorNeeds, setAdvisorNeeds)
                    }
                    className="h-4 w-4 accent-emerald-950"
                  />
                  {need}
                </label>
              ))}
            </div>
            {errors.advisorNeeds ? (
              <p className="mt-3 text-xs font-semibold text-red-700">
                {errors.advisorNeeds}
              </p>
            ) : null}
          </StartFormSection>

          <StartFormSection title="檔案上傳（mock UI）">
            <div className="grid gap-4 lg:grid-cols-3">
              <UploadDropzoneMock
                label="平面圖"
                description="PDF、JPG 或 PNG。用於初步面積與工程風險評估。"
                files={uploads.floorPlan}
                error={uploadErrors.floorPlan}
                onFilesChange={(files) => updateUploadField("floorPlan", files)}
              />
              <UploadDropzoneMock
                label="現場相片"
                description="協助顧問檢視牆身、地面、廚廁和水電風險。"
                files={uploads.sitePhotos}
                error={uploadErrors.sitePhotos}
                onFilesChange={(files) => updateUploadField("sitePhotos", files)}
              />
              <UploadDropzoneMock
                label="已有報價單"
                description="可選。可用於報價審核和透明報價拆解。"
                files={uploads.existingQuotation}
                error={uploadErrors.existingQuotation}
                onFilesChange={(files) =>
                  updateUploadField("existingQuotation", files)
                }
              />
            </div>
          </StartFormSection>
        </div>

        <aside className="lg:sticky lg:top-24">
          <Card className="bg-primary p-6 text-primary-foreground sm:p-7">
            <p className="text-sm font-semibold text-amber-100">
              顧問初步評估流程
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-normal">
              提交後會發生甚麼
            </h2>
            <div className="mt-6 grid gap-3">
              {[
                "顧問先檢視單位資料與缺漏資訊",
                "預算、源頭材料、透明報價、驗收清單與工程管治需要會被分類",
                "平台整理下一步建議，供屋主確認是否進入顧問分析",
                "Demo 連結仍可用於投資者與合作方展示",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-xl bg-white/10 p-3">
                  <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-100" />
                  <span className="text-sm font-semibold leading-6 text-white/88">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3">
              {submitError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold leading-7 text-red-800">
                  {submitError}
                </div>
              ) : null}
              {uploadStatus ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold leading-7 text-amber-900">
                  {uploadStatus}
                </div>
              ) : null}
              <Button type="submit" size="lg" variant="secondary" disabled={submitting}>
                {submitting ? "正在提交..." : "開始裝修評估"}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
                disabled={submitting}
              >
                <Save className="h-4 w-4" />
                本機儲存草稿
              </Button>
            </div>
            <p className="mt-5 border-t border-white/15 pt-5 text-xs leading-6 text-white/62">
              No auth or payment. Supabase 只用於 MVP lead insert/select；未設定 env 時會以 demo 模式完成流程。
            </p>
          </Card>
        </aside>
      </form>
    </PageContainer>
  );
}
