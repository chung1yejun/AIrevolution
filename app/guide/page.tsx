import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "가이드 | 남김",
  description: "남김을 처음 쓰는 분을 위해 기능별로 어디를 눌러 무엇을 하는지 순서대로 알려 드려요.",
};

type Step = {
  title: string;
  /** 어디에서 하는지 (하단 탭이나 화면 이름) */
  where: string;
  how: ReactNode[];
  tip?: ReactNode;
};

const STEPS: Step[] = [
  {
    title: "구글 계정으로 시작해요",
    where: "첫 화면",
    how: [
      "'Google 계정으로 시작하기'를 눌러 로그인해요.",
      "처음이면 질문 화면으로, 답한 적이 있으면 홈으로 가요.",
    ],
    tip: "진행 상황은 계정에 저장돼요. 다른 기기에서 로그인해도 이어서 쓸 수 있어요.",
  },
  {
    title: "질문 5개에 답해요",
    where: "질문 화면",
    how: [
      "고인과의 관계, 별세일, 고인의 거주 지역, 상속인 수, 유언장 유무를 하나씩 골라요.",
      "확실하지 않으면 '잘 모르겠어요'를 골라도 돼요.",
    ],
    tip: "답은 나중에 홈 아래쪽 '답변 수정'에서 바꿀 수 있어요. 답을 바꾸면 할 일과 기한도 다시 계산돼요.",
  },
  {
    title: "할 일과 기한을 확인해요",
    where: "하단 탭 '홈'",
    how: [
      "가장 급한 기한이 맨 위에 D-day로 보여요.",
      "끝낸 일은 왼쪽 칸을 체크해요. 진행률이 올라가요.",
      "기관 이름이 있는 할 일을 누르면 그 기관의 상세 화면이 열려요.",
    ],
  },
  {
    title: "AI로 놓친 기관을 찾아요",
    where: "하단 탭 'AI 분석'",
    how: [
      "'샘플 조회 결과 불러오기' → 이름·주민번호를 가린 결과 확인 → '분석하기' 순서로 눌러요.",
      "찾은 기관(은행·보험·자동차 등) 중 할 일로 만들 곳을 체크하고 '할 일에 추가'를 눌러요.",
    ],
    tip: "AI 결과는 틀릴 수 있으니 원본과 꼭 비교해 주세요. 계정당 하루 5번까지 분석할 수 있어요.",
  },
  {
    title: "준비할 서류를 모아 봐요",
    where: "하단 탭 '서류'",
    how: [
      "할 일에 있는 기관들이 요구하는 서류를 합쳐서, 서류마다 필요한 부수와 발급처를 보여줘요.",
      "서류를 발급했으면 '발급했어요'를 체크해요.",
      "목록에 없는 기관(예: 통신사)은 '기관 직접 추가'로 골라 넣어요.",
    ],
  },
  {
    title: "기관별로 할 일과 요청서를 확인해요",
    where: "홈에서 할 일 누르기 → 기관 상세",
    how: [
      "그 기관에서 해야 할 일, 필요한 서류, 신청 방법을 한 화면에서 봐요.",
      "은행·보험사·통신사는 이름과 연락처를 넣으면 요청서 PDF를 내려받을 수 있어요.",
    ],
    tip: "요청서에 넣은 이름과 연락처는 휴대폰 안에서만 쓰고 서버로 보내지 않아요.",
  },
  {
    title: "어려운 일은 행정사에게 맡겨요",
    where: "하단 탭 '맡기기'",
    how: [
      "맡길 할 일을 고르고, 행정사의 지역·처리 실적·보수를 비교해 직접 선택해요.",
      "안내를 확인한 뒤 '신청하기'를 누르면 아래 '내 신청 내역'에 저장돼요.",
    ],
    tip: "지금은 샘플 서비스라 실제 행정사에게 전달되지 않아요.",
  },
  {
    title: "내 정보에서 계정을 관리해요",
    where: "오른쪽 위 '내 정보'",
    how: [
      "로그아웃, 탈퇴(모든 기록 삭제), 이용 안내를 볼 수 있어요.",
      "상조사 같은 파트너가 보는 이용 현황은 '파트너용 화면 보기'에서 열어요.",
    ],
  },
];

function StepItem({ step, index }: { step: Step; index: number }) {
  return (
    <li className="border-t border-border py-6">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-[15px] font-bold text-on-primary tabular-nums"
        >
          {index + 1}
        </span>
        <div className="min-w-0 flex-1 space-y-3 break-keep wrap-anywhere">
          <div>
            <h2 className="text-[18px] leading-snug font-bold">{step.title}</h2>
            <p className="mt-1 text-[14px] text-text-sub">{step.where}</p>
          </div>
          <ul className="list-disc space-y-1 pl-5 text-[16px] leading-relaxed">
            {step.how.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          {step.tip && (
            <p className="rounded-xl bg-surface px-4 py-3 text-[15px] leading-relaxed">{step.tip}</p>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Page() {
  return (
    <main className="mobile-frame pb-12">
      <header className="flex h-14 items-center gap-2">
        <Link
          href="/"
          aria-label="첫 화면으로 돌아가기"
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-xl text-[22px] text-primary"
        >
          ←
        </Link>
        <h1 className="font-serif text-[24px] font-bold">가이드</h1>
      </header>

      <p className="mt-4 break-keep text-[16px] leading-relaxed text-text-sub">
        남김을 처음 쓰는 분을 위해 어디를 눌러 무엇을 하는지 순서대로 정리했어요.
      </p>

      <ol aria-label="쓰는 순서" className="mt-4">
        {STEPS.map((step, index) => (
          <StepItem key={step.title} step={step} index={index} />
        ))}
      </ol>

      <section aria-labelledby="guide-tags" className="border-t border-border py-6 break-keep">
        <h2 id="guide-tags" className="text-[18px] font-bold">화면에 붙는 표시</h2>
        <dl className="mt-3 space-y-3 text-[16px] leading-relaxed">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <dt><Tag variant="sample" /></dt>
            <dd>실제 기관·행정사가 아닌 예시 데이터예요.</dd>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <dt><Tag variant="ai" /></dt>
            <dd>AI가 뽑은 결과예요. 원본과 비교해 주세요.</dd>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <dt><Tag variant="review" /></dt>
            <dd>사정마다 판단이 달라 법무사·세무사 등에게 확인하면 좋은 일이에요.</dd>
          </div>
        </dl>
      </section>

      <p className="border-t border-border pt-6 text-[15px] break-keep text-text-sub">
        AI 사용과 개인정보 처리는{" "}
        <Link href="/about" className="underline underline-offset-4">
          이용 안내
        </Link>
        에서 자세히 볼 수 있어요.
      </p>
    </main>
  );
}
