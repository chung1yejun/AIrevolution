// 기한이 지난 할 일에 붙이는 한 줄 안내 (Q-14)
// Task에는 규칙 키가 없어서 lib/rules.ts의 할 일 제목으로 연결해요. 제목을 바꾸면 여기도 같이 바꿔요.
// 법률 내용은 단정하지 않아요(specs/product.md 6장: 법령 다시 확인).
import type { Task } from "@/lib/types";

const TAX_GUIDE = "기한 후 신고는 빨리 할수록 가산세가 줄어들 수 있어요. 세무사에게 확인해 주세요.";

const guides: Record<string, string> = {
  "사망신고": "늦었어도 지금 바로 신고해 주세요. 늦으면 과태료가 나올 수 있어요.",
  "상속포기·한정승인 여부 결정":
    "기간이 지나면 원칙적으로 단순승인(빚까지 물려받음)으로 볼 수 있어요. 빚이 더 많다는 걸 늦게 알았다면 특별한정승인이 가능할 수 있으니 전문가에게 확인해 주세요.",
  "상속세 신고·납부": TAX_GUIDE,
  "상속인끼리 재산 분할 협의 (상속재산분할협의서)": TAX_GUIDE,
  "자동차 상속 이전등록": "늦으면 과태료가 나올 수 있어요. 지금 바로 신청해 주세요.",
};

const DEFAULT_GUIDE = "지금이라도 기관에 문의해 진행해 주세요.";

/** 기한이 지난 할 일에 보여줄 안내 */
export function overdueGuide(title: string): string {
  return guides[title] ?? DEFAULT_GUIDE;
}

/** 끝내지 않았고 기한이 지난 할 일인지 */
export function isOverdue(task: Task): boolean {
  return !task.done && task.dDay !== null && task.dDay < 0;
}
