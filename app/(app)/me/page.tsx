import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Card } from "@/components/ui";
import { getUser } from "@/lib/auth-server";
import MeActions from "./MeActions";

// 파트너용 화면은 첫 화면에서 빼고 여기에만 둬요 (Q-10). 주소는 지금처럼 로그인 없이 열려요.
const LINKS = [
  { href: "/guide", label: "가이드 보기" },
  { href: "/about", label: "이용 안내 보기" },
  { href: "/partner", label: "파트너용 화면 보기" },
] as const;

/** 로그인한 구글 이메일. 로그인 정보를 읽는 동안 화면의 나머지는 먼저 보여줘요. */
async function Email() {
  // 로그인 정보는 요청마다 달라서, 미리 그려 두지 않고 요청 때 읽어요.
  await connection();
  const user = await getUser().catch(() => null);
  return <>{user?.email || "이메일을 불러오지 못했어요"}</>;
}

export default function Page() {
  return (
    <main className="pt-6 pb-10">
      <h1 className="font-serif text-[24px] font-bold">내 정보</h1>

      <Card className="mt-5">
        <p className="text-sm font-semibold">로그인한 구글 계정</p>
        <p className="mt-1 text-lg font-bold wrap-anywhere">
          <Suspense fallback={<span className="text-base font-normal">불러오는 중이에요…</span>}>
            <Email />
          </Suspense>
        </p>
      </Card>

      <MeActions />

      <nav aria-label="더 보기" className="mt-8 border-t border-[var(--namgim-secondary)] pt-4">
        <ul className="grid gap-1">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-flex min-h-11 items-center text-[var(--namgim-muted)] underline underline-offset-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
