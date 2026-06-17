export type ReportStatus =
  | "草稿"
  | "待顧問審核"
  | "可發送客戶"
  | "已發送"
  | "等待付費顧問跟進";

export type PaymentStatus =
  | "未付款"
  | "等待確認"
  | "已付款"
  | "免費樣本"
  | "已退款";

export type ConsultantReport = {
  id: string;
  created_at: string;
  updated_at: string;
  lead_id: string;
  status: ReportStatus;
  share_token: string | null;
  share_enabled: boolean;
  share_created_at: string | null;
  payment_status: PaymentStatus;
  payment_amount_hkd: number | null;
  payment_method: string | null;
  payment_note: string | null;
  paid_at: string | null;
  budget_analysis: string;
  cost_drivers: string;
  source_material_recommendations: string;
  project_risk_notes: string;
  possible_variation_items: string;
  work_sequence_recommendations: string;
  inspection_priorities: string;
  next_advisor_recommendations: string;
  internal_notes: string | null;
};

export type ConsultantReportInput = Omit<
  ConsultantReport,
  "id" | "created_at" | "updated_at"
>;
