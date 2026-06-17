type LeadScoringInput = {
  hasFloorPlan: boolean;
  hasExistingQuotation: boolean;
  budgetRange: string;
  expectedStartTime: string;
  advisorNeeds: string[];
  urgencyLevel: string;
};

export function calculateLeadScore({
  hasFloorPlan,
  hasExistingQuotation,
  budgetRange,
  expectedStartTime,
  advisorNeeds,
  urgencyLevel,
}: LeadScoringInput) {
  let score = 0;

  if (hasFloorPlan) score += 20;
  if (hasExistingQuotation) score += 10;
  if (budgetRange.trim()) score += 15;

  if (
    expectedStartTime.includes("立即") ||
    expectedStartTime.includes("1 個月") ||
    expectedStartTime.includes("1–3 個月") ||
    expectedStartTime.includes("3 個月") ||
    expectedStartTime.includes("Within 1") ||
    expectedStartTime.includes("Within 1–3") ||
    urgencyLevel.includes("入伙") ||
    urgencyLevel.includes("高") ||
    urgencyLevel.includes("High")
  ) {
    score += 20;
  }

  const includesNeed = (keywords: string[]) =>
    advisorNeeds.some((need) =>
      keywords.some((keyword) =>
        need.toLowerCase().includes(keyword.toLowerCase()),
      ),
    );

  if (includesNeed(["源頭材料", "source material"])) score += 10;
  if (includesNeed(["驗收", "家居護照", "passport", "inspection"])) score += 10;
  if (includesNeed(["工程管治", "時間線", "project governance", "timeline support"])) {
    score += 10;
  }

  if (urgencyLevel.includes("高") || urgencyLevel.includes("入伙") || urgencyLevel.includes("High")) {
    score += 10;
  }

  return Math.max(0, Math.min(score, 100));
}
