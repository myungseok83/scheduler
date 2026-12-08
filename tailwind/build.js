// index.html 의 <style id="tw-prebuilt"> 안에 Tailwind CSS 를 다시 만들어 넣음
//   node build.js          → 다시 만들어 index.html 갱신
//   node build.js --check  → 최신 상태인지 검사만 (다르면 실패)
const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const tailwindcss = require('tailwindcss');
const { transform } = require('lightningcss');

const HTML_PATH = path.join(__dirname, '..', 'index.html');
const START = '<style id="tw-prebuilt">';
const END = '</style><!-- /tw-prebuilt -->';

(async () => {
  const html = fs.readFileSync(HTML_PATH, 'utf8');
  const s = html.indexOf(START), e = html.indexOf(END);
  if (s < 0 || e < 0 || e < s) throw new Error('index.html 에 tw-prebuilt 표시가 없습니다');
  const rest = html.slice(0, s) + html.slice(e + END.length); // 이미 넣어둔 CSS 는 검사 대상에서 제외
  const config = { ...require('./tailwind.config.js'), content: [{ raw: rest, extension: 'html' }] };
  const out = await postcss([tailwindcss(config)]).process('@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined });
  const css = transform({ code: Buffer.from(out.css), minify: true, filename: 'tw.css' }).code.toString();
  const next = html.slice(0, s) + START + '\n' + css + '\n' + html.slice(e);
  if (process.argv.includes('--check')) {
    if (next !== html) { console.error('Tailwind CSS 가 최신이 아닙니다 → node tailwind/build.js 실행 필요'); process.exit(1); }
    console.log('Tailwind CSS 최신 상태'); return;
  }
  if (next !== html) fs.writeFileSync(HTML_PATH, next);
  console.log(`Tailwind CSS ${(css.length / 1024).toFixed(1)}KB ${next !== html ? '갱신' : '변경 없음'}`);
})().catch(err => { console.error(err); process.exit(1); });
