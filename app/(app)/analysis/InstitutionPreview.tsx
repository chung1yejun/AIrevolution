"use client";

import { useEffect, useId, useState } from "react";
import { ErrorState, Loading, Tag } from "@/components/ui";
import { institutionTaskTitle } from "@/lib/rules";
import type { AnalysisItem, InstitutionDetailResponse } from "@/lib/types";

type DetailState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; detail: InstitutionDetailResponse };

/** 기관을 펼친 뒤에만 상세(서류, 신청 방법)를 불러와요. */
function InstitutionDetail({ institutionId }: { institutionId: string }) {
  const [state, setState] = useState<DetailState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/institutions/${encodeURIComponent(institutionId)}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Request failed");
        const detail: InstitutionDetailResponse = await response.json();
        if (!controller.signal.aborted) setState({ status: "ready", detail });
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => controller.abort();
  }, [institutionId, attempt]);

  if (state.status === "loading") return <Loading />;
  if (state.status === "error") {
    return (
      <ErrorState
        message="필요 서류를 불러오지 못했어요."
        onRetry={() => {
          setState({ status: "loading" });
          setAttempt((value) => value + 1);
        }}
      />
    );
  }

  const { documents, howToApply, needsExpert } = state.detail;
  return (
    <>
      {needsExpert && <Tag variant="review" />}
      <div>
        <p className="font-semibold">필요 서류</p>
        {documents.length === 0 ? (
          <p className="mt-1">등록된 서류가 없어요. 기관에 직접 확인해 주세요.</p>
        ) : (
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {documents.map((document) => (
              <li key={document.name}>
                {document.name} {document.copies}부
                {document.issuer && <span className="text-[var(--namgim-secondary)]"> · {document.issuer}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      {howToApply && (
        <div>
          <p className="font-semibold">신청 방법</p>
          <p className="mt-1 whitespace-pre-line">{howToApply}</p>
        </div>
      )}
    </>
  );
}

/** 분석 결과 카드에서 '할 일 보기'를 누르면, 추가했을 때 생길 할 일과 필요 서류를 보여줘요 (Q-12). */
export function InstitutionPreview({ item }: { item: AnalysisItem }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-1 border-t border-[var(--namgim-muted)] pt-1">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4"
      >
        {open ? "할 일 접기" : "할 일 보기"}
        <span aria-hidden>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div id={panelId} className="space-y-3 pb-2 text-sm leading-6 break-keep wrap-anywhere">
          <div>
            <p className="font-semibold">추가되는 할 일</p>
            <p className="mt-1">{institutionTaskTitle(item.type, item.name)}</p>
            {item.type === "car" && (
              <p className="mt-1 text-[var(--namgim-secondary)]">기한: 별세일이 속한 달의 말일부터 6개월 안</p>
            )}
          </div>
          {item.institutionId ? (
            <InstitutionDetail institutionId={item.institutionId} />
          ) : (
            <p>남김에 등록되지 않은 기관이라 필요 서류는 기관에 직접 확인해 주세요.</p>
          )}
        </div>
      )}
    </div>
  );
}
