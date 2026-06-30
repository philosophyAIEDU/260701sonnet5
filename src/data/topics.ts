import type { Topic } from "../types";

export const TOPICS: Topic[] = [
  {
    id: "ai-jobs",
    category: "과학기술",
    title: "인공지능이 인간의 일자리를 대체해야 하는가?",
    description: "AI 기술 발전과 노동 시장 변화에 대한 토론입니다.",
  },
  {
    id: "school-uniform",
    category: "교육",
    title: "학교 교복 착용은 폐지되어야 하는가?",
    description: "학생 개성 존중과 학교 질서 유지 사이의 균형을 다룹니다.",
  },
  {
    id: "animal-testing",
    category: "윤리",
    title: "동물 실험은 금지되어야 하는가?",
    description: "과학 발전과 동물 복지 사이의 윤리적 쟁점입니다.",
  },
  {
    id: "social-media-age",
    category: "사회",
    title: "청소년의 SNS 사용을 법으로 제한해야 하는가?",
    description: "청소년 정신 건강과 표현의 자유에 관한 논쟁입니다.",
  },
  {
    id: "basic-income",
    category: "경제",
    title: "전 국민 기본소득을 도입해야 하는가?",
    description: "복지 정책과 경제적 효율성에 대한 토론입니다.",
  },
  {
    id: "nuclear-power",
    category: "환경",
    title: "원자력 발전을 확대해야 하는가?",
    description: "에너지 안보와 환경·안전 문제를 다룹니다.",
  },
  {
    id: "death-penalty",
    category: "윤리",
    title: "사형 제도는 유지되어야 하는가?",
    description: "범죄 억제 효과와 인권 사이의 쟁점입니다.",
  },
  {
    id: "remote-work",
    category: "사회",
    title: "재택근무가 사무실 근무보다 바람직한가?",
    description: "업무 생산성과 일과 삶의 균형에 대한 토론입니다.",
  },
];

export const CATEGORIES = Array.from(new Set(TOPICS.map((t) => t.category)));
