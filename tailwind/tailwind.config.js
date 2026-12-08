// 시험 스케줄러 — Tailwind 미리 만들기 설정
// 기존 cdn.tailwindcss.com(접속 때마다 즉석 생성)과 같은 결과가 나오도록 기본값 그대로 사용
module.exports = {
  darkMode: 'media', // CDN 기본값과 동일 (앱 다크모드는 자체 CSS로 처리)
  // ⚠️ 클래스 이름을 조합해서 쓰는 곳은 파일 검사로 못 찾으므로 여기에 직접 적어둠
  //  - 근태 글자색: `text-${meta.colorKey}-600` (ATTENDANCE_COLOR_PALETTE 색상들)
  safelist: ['rose','amber','indigo','purple','emerald','sky','orange','slate'].map(c => `text-${c}-600`),
  theme: { extend: {} },
  plugins: [],
};
