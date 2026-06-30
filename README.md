# 토론 메이트 (Discussion Mate)

학생들이 다양한 주제로 AI와 토론하며 사고력과 비판적 사고력을 기르는 웹 앱입니다.

## 주요 기능

- 사회/과학기술/윤리/교육/경제/환경 등 분야별 토론 주제 제공 (직접 주제 입력도 가능)
- 찬성/반대 입장을 선택하면 AI가 반대 입장에서 토론 상대가 되어 줍니다
- 토론이 끝나면 AI가 논리적 강점과 보완점, 비판적 사고 팁을 담은 평가를 제공합니다
- 텍스트 생성 모델: Google `gemini-3.1-flash-lite`
- 사용자가 직접 발급받은 Gemini API 키를 입력해서 사용하며, 키는 브라우저 `localStorage`에만 저장되고 외부 서버로 전송되지 않습니다

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [Google AI Studio](https://aistudio.google.com/app/apikey)에서 발급받은 API 키를 입력하면 바로 사용할 수 있습니다.

## 빌드

```bash
npm run build
```
