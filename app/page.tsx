import { DemoCaseCard } from "@/components/demo-case-card";
import { HeroSection } from "@/components/hero-section";
import { PageContainer } from "@/components/page-container";
import { PainPointCard } from "@/components/pain-point-card";
import { SectionHeading } from "@/components/section-heading";
import { SolutionCard } from "@/components/solution-card";

const painPoints = [
  {
    title: "報價黑箱",
    text: "不知道材料、人工、利潤去了哪裡，只能靠裝修公司一句總價作決定。",
  },
  {
    title: "工程失控",
    text: "材料遲到、工序延誤、追加費不斷出現，屋主往往到出事後才知道。",
  },
  {
    title: "不懂驗收",
    text: "牆身、去水、防水、電位、櫃體做得好不好，普通屋主根本不知道怎樣判斷。",
  },
];

const solutions = [
  {
    title: "源頭材料直供",
    text: "連接佛山及大灣區源頭工廠，提供更新款、可定制、價格透明的材料方案。",
  },
  {
    title: "AI 裝修顧問",
    text: "根據平面圖、預算、風格和工期，自動生成預算風險、材料策略和工程建議。",
  },
  {
    title: "智能工程管理",
    text: "用時間線追蹤收貨、施工、驗收、延期和保養，讓屋主不再被動。",
  },
];

export default function Home() {
  return (
    <PageContainer>
      <HeroSection />

      <section className="py-14 sm:py-18">
        <SectionHeading
          eyebrow="屋主最常遇到的風險"
          title="問題不在於裝修複雜，而是屋主沒有資訊優勢"
          description="裝修護航先把黑箱拆開，讓每一個決策都有資料、標準和責任依據。"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {painPoints.map((item) => (
            <PainPointCard key={item.title} title={item.title} text={item.text} />
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <SectionHeading
          eyebrow="平台解法"
          title="由材料、顧問到驗收，一條線守住屋主利益"
          description="這不是傳統裝修公司，而是一套讓屋主清楚掌握每一蚊、每一步、每一項責任的顧問式平台。"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {solutions.map((item) => (
            <SolutionCard key={item.title} title={item.title} text={item.text} />
          ))}
        </div>
      </section>

      <section className="pb-20 pt-14 sm:pb-24">
        <SectionHeading
          eyebrow="Investor Preview"
          title="示範個案：480 呎兩房全屋翻新"
          description="第一版 demo 會以單一真實感案例串起產品價值，方便投資者理解未來完整流程。"
        />
        <div className="mt-10">
          <DemoCaseCard />
        </div>
      </section>
    </PageContainer>
  );
}
