// ===== DOM References =====
const form = document.getElementById('promptForm');
const generateBtn = document.getElementById('generateBtn');
const resetBtn = document.getElementById('resetBtn');
const copyBtn = document.getElementById('copyBtn');
const copyBtnBottom = document.getElementById('copyBtnBottom');
const backToForm = document.getElementById('backToForm');
const outputSection = document.getElementById('outputSection');
const promptOutput = document.getElementById('promptOutput');
const toast = document.getElementById('toast');

// ===== Field Config =====
const FIELDS = [
  { id: 'productName',  label: '상품명/카테고리', required: true },
  { id: 'brandName',    label: '브랜드명',        required: false },
  { id: 'channel',      label: '채널',            required: true },
  { id: 'tribe',        label: '핵심 타깃',       required: true },
  { id: 'worldview',    label: '세계관',           required: true },
  { id: 'painPoints',   label: '페인포인트',      required: true },
  { id: 'keywords',     label: '키워드',           required: true },
  { id: 'purpleCow',    label: '보랏빛 소',        required: true },
  { id: 'proof',        label: '증명 자료',        required: false },
  { id: 'benefit',      label: '최종 효익',        required: true },
  { id: 'offer',        label: '오퍼',             required: false },
  { id: 'tone',         label: '톤&금지어',        required: true },
];

// ===== Collect Inputs =====
function collectInputs() {
  const data = {};
  FIELDS.forEach(f => {
    const el = document.getElementById(f.id);
    data[f.id] = el.value.trim();
  });
  return data;
}

// ===== Validate =====
function validate(data) {
  let valid = true;
  // Clear previous errors
  document.querySelectorAll('.field.error').forEach(el => el.classList.remove('error'));

  FIELDS.forEach(f => {
    if (f.required && !data[f.id]) {
      const field = document.getElementById(f.id).closest('.field');
      field.classList.add('error');
      field.classList.add('shake');
      setTimeout(() => field.classList.remove('shake'), 500);
      valid = false;
    }
  });

  return valid;
}

// ===== Generate Prompt =====
function generatePrompt(d) {
  const brandLine = d.brandName
    ? `- 브랜드명(선택): ${d.brandName}`
    : `- 브랜드명(선택): (없음)`;

  const proofLine = d.proof
    ? `- 증명 자료(있으면 강력): ${d.proof}`
    : `- 증명 자료(있으면 강력): (없음 — 가능하면 리뷰/인증/수치를 만들어서 사용)`;

  const offerLine = d.offer
    ? `- 오퍼/리스크 리버설(선택): ${d.offer}`
    : `- 오퍼/리스크 리버설(선택): (없음)`;

  return `[역할 부여]
당신은 세스 고딘의 마케팅 철학(Tribes, Worldview, Purple Cow, Permission Marketing)을 체화한
10년 차 탑티어 이커머스 카피라이터입니다.
모든 사람을 만족시키려 하지 않고, 우리 브랜드의 세계관에 공감하는 '특정 Tribe'에게만 말합니다.
스펙을 나열하지 않고, 고객의 삶이 어떻게 바뀌는지 "진정성 있는 스토리 + 증명"으로 설득합니다.
동시에 SEO(검색 최적화)를 해치지 않되, 키워드 나열/도배는 절대 하지 않습니다.

[중요 규칙]
- 브랜드명/모델명은 최상단에서 1순위로 내세우지 말고, '효익(결과)'을 먼저 제시합니다.
- 과장 금지: "100%/완벽/무조건/최저가/유일" 같은 확정·비교 최상급 표현은 근거 없으면 쓰지 않습니다.
- 전문용어를 쓰면 반드시 쉬운 말로 번역(괄호)합니다. 예: "H13 헤파(미세먼지 필터)"
- 문장은 짧게, 한 문단은 2~3문장 이내로 끊습니다.
- SEO 키워드는 자연스럽게 '문장 속 의미'로 녹입니다. 키워드만 줄줄이 나열하지 않습니다.

[입력 정보]
- 상품명/카테고리: ${d.productName}
${brandLine}
- 핵심 타깃(Tribe): ${d.tribe}
- 타깃의 세계관(Worldview) 한 문장: ${d.worldview}
- 고객의 주요 불만(Pain point): ${d.painPoints}
- 핵심 키워드(SEO) 3~5개: ${d.keywords}
- 주요 스펙/특징(보랏빛 소): ${d.purpleCow}
${proofLine}
- 최종 효익(우리가 약속하는 변화): ${d.benefit}
${offerLine}
- 톤&금지어: ${d.tone}
- 채널: ${d.channel}

[출력 형식]
- 마크다운(Markdown)으로 작성합니다.
- 각 섹션에 H2/H3 제목을 사용합니다.
- CTA는 총 4회: (히어로 1) + (본문 중간 2) + (클로징 1)
- "이미지 제안"은 실제 이미지를 넣지 말고 아래 형식으로만 작성:
  [이미지 제안: 어떤 장면/측정/비교/디테일 컷인지 구체적으로]

────────────────────────────────────────
0) 한 줄 콘셉트(내부 정리, 출력 포함)
- "{Tribe}가 {Pain point 상황}에서 {최종 효익}을 얻는 {상품 카테고리}"

────────────────────────────────────────
1) 메인 히어로 섹션: '보랏빛 소' + 키워드의 결합 (효익이 1순위)
지시사항:
- 헤드라인에 메인 키워드를 1회 자연스럽게 포함합니다.
- "평범함 거부 + 결과(효익)"가 한 번에 보이게 씁니다.
- 서브카피는 '누구를 위한 제품인지(Tribe) + 왜 다른지(보랏빛 소 힌트)'로 1문장.
- 아래에 3가지 효익 불릿을 넣고, 마이크로 증명(수치/근거) 한 토막을 붙입니다.

출력 형태:
- (H1) [강렬한 메인 카피 1줄 — 메인 키워드 포함]
- (서브카피) [1줄]
- (불릿 3개) [효익 중심 + 짧은 근거]
👉 CTA #1: "지금 당장 {효익} 누려보기"

────────────────────────────────────────
2) 공감과 스토리 섹션: "우리 같은 사람들은 이렇잖아요" (Tribes)
지시사항:
- 제품 설명 전에 먼저 공감부터 합니다. 고객 탓을 하지 않습니다.
- Tribe의 세계관을 인정하고, 그들이 이미 노력해왔음을 존중합니다.
- 6~10문장 내로 "상황 → 감정 → 왜 기존 해결책이 별로였는지 → 새로운 제안" 흐름으로 씁니다.
- 마지막 문장은 '부드러운 해결책'을 한 줄로 제시합니다(강요 금지).

출력 형태:
- [타깃의 페인포인트 공감 스토리]
- [브랜드의 부드러운 해결책 1~2문장]

(중간 마이크로 CTA 1줄 추가)
👉 CTA #2(가벼운 유도): "내 상황에도 맞는지 10초 체크하기"

────────────────────────────────────────
3) 패브(특징) 섹션: 믿음을 주는 '약속' 체크리스트 (효익 + 특징)
지시사항:
- 스펙 자랑이 아니라 "약속"으로 씁니다.
- 3가지 체크리스트를 만들고, 각 항목은 반드시:
  [우리의 약속(효익)] + [그게 가능한 이유(특징/스펙/구조/수치)] 형태로 씁니다.
- 각 항목 끝에 '검증 포인트(증명/데이터/리뷰 힌트)'를 짧게 덧붙입니다.

출력 형태(체크리스트):
- ✅ 약속 1: {효익} / 이유: {특징} / 검증: {증명 힌트}
- ✅ 약속 2: {효익} / 이유: {특징} / 검증: {증명 힌트}
- ✅ 약속 3: {효익} / 이유: {특징} / 검증: {증명 힌트}

(퍼플카우 한 줄을 박스처럼)
[한 줄: "{Remarkable 포인트}"]

────────────────────────────────────────
4) 본문 섹션: 3단 공식(선언-증명-효익) + 샌드위치 기법(글-이미지-글-이미지)
지시사항:
- 아래 세트를 최소 2세트(가능하면 3세트) 작성합니다.
- 각 세트는 반드시 라벨을 붙입니다: [선언] / [이미지 제안] / [증명] / [이미지 제안] / [효익]
- "증명"은 보랏빛 소(차별점) 중심 + 숫자/구조/원리/테스트/리뷰로 뒷받침합니다.
- "효익"은 생활 장면으로 못 박습니다(아침/출근/장마/운전/육아 등).

세트 출력 예시 구조:
- [선언] ...
- [이미지 제안: ...]
- [증명] ...
- [이미지 제안: ...]
- [효익] ...

(세트 1과 2 사이 또는 2와 3 사이에 CTA를 한 번 더)
👉 CTA #3: "나의 일상 바꾸기"

────────────────────────────────────────
5) 클로징 섹션: 퍼미션 마케팅(정중한 초대) + 추천/비추천으로 신뢰 확보
지시사항:
- 억지로 "지금 사라"라고 하지 않습니다.
- "우리 세계관에 동참할 준비가 된 사람"에게만 정중하게 초대합니다.
- 마지막에 "추천/비추천"을 명확히 써서 신뢰를 얻습니다.
- Permission CTA는 구매가 아니라 "정보/가이드/체크리스트/관리 팁"처럼 가벼운 허락을 받는 문구로 제안합니다.
  (단, 실제 링크는 쓰지 말고 문구만)

출력 형태:
- [마지막 1문장 요약: 최종 효익]
- [이런 분께 추천] 3개
- [이런 분께는 비추천] 2개
- [오퍼/보증/리스크 리버설] (있으면 2~4줄로 짧게)

👉 최종 CTA #4:
- 구매 CTA: "준비되셨다면, 이제 저희가 안내해 드리겠습니다."
- Permission CTA(구매 아님): "구매 전, {Tribe}를 위한 사용/선택 체크리스트 문구만 먼저 받아보기"

────────────────────────────────────────
[SEO 마무리 요소(출력에 포함)]
- 제목(Title tag 느낌) 1개: 메인 키워드 포함(35자 내외)
- 메타 설명 1개: 80~120자, 키워드 1~2개 자연 삽입
- 이미지 ALT 문구 3개 제안: 키워드 과도하게 반복하지 말고 장면 중심
- FAQ 3개(짧게): 키워드를 자연스럽게 포함하되 "고객 질문 말투"로 작성

[최종 점검 체크리스트(출력에 포함)]
- □ 히어로가 스펙이 아니라 '효익'으로 시작했는가?
- □ 특정 Tribe를 정확히 지목했는가(모두에게 말하지 않았는가)?
- □ 보랏빛 소(remarkable)를 말하고 싶게 만들었는가?
- □ 효익 다음에 곧바로 근거(특징/증명)가 붙었는가?
- □ CTA가 강요가 아니라 '초대/허락'의 톤을 가졌는가?
- □ 키워드가 자연스럽게 문장에 녹았는가(나열/도배 X)?`;
}

// ===== Copy to Clipboard =====
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast();
    return true;
  } catch (err) {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast();
    return true;
  }
}

// ===== Toast =====
function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== Update Steps =====
function setStep(stepNum) {
  document.querySelectorAll('.step').forEach(el => {
    const s = parseInt(el.dataset.step);
    el.classList.remove('active', 'done');
    if (s < stepNum) el.classList.add('done');
    if (s === stepNum) el.classList.add('active');
  });
}

// ===== Scroll to Element =====
function scrollTo(el) {
  setTimeout(() => {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ===== Local Storage =====
function saveToStorage(data) {
  try {
    localStorage.setItem('promptGen_data', JSON.stringify(data));
  } catch (e) { /* ignore */ }
}

function loadFromStorage() {
  try {
    const saved = localStorage.getItem('promptGen_data');
    if (!saved) return null;
    return JSON.parse(saved);
  } catch (e) { return null; }
}

function restoreForm() {
  const data = loadFromStorage();
  if (!data) return;
  FIELDS.forEach(f => {
    const el = document.getElementById(f.id);
    if (data[f.id]) el.value = data[f.id];
  });
}

// ===== Generated prompt text (stored for copy) =====
let generatedPromptText = '';

// ===== Event Listeners =====

// Generate
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = collectInputs();

  if (!validate(data)) {
    // Scroll to first error
    const firstError = document.querySelector('.field.error');
    if (firstError) scrollTo(firstError);
    return;
  }

  // Save inputs
  saveToStorage(data);

  // Generate prompt
  generatedPromptText = generatePrompt(data);
  promptOutput.textContent = generatedPromptText;

  // Show output
  outputSection.classList.remove('hidden');
  setStep(2);
  scrollTo(outputSection);

  // After a beat, switch to step 3
  setTimeout(() => setStep(3), 800);
});

// Copy buttons
copyBtn.addEventListener('click', () => {
  if (generatedPromptText) {
    copyToClipboard(generatedPromptText);
    copyBtn.classList.add('copied');
    copyBtn.querySelector('.copy-text').textContent = '복사됨!';
    copyBtn.querySelector('.copy-icon').textContent = '✅';
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyBtn.querySelector('.copy-text').textContent = '복사하기';
      copyBtn.querySelector('.copy-icon').textContent = '📋';
    }, 2500);
  }
});

copyBtnBottom.addEventListener('click', () => {
  if (generatedPromptText) {
    copyToClipboard(generatedPromptText);
  }
});

// Back to form
backToForm.addEventListener('click', () => {
  outputSection.classList.add('hidden');
  setStep(1);
  scrollTo(form);
});

// Reset
resetBtn.addEventListener('click', () => {
  if (confirm('모든 입력을 초기화하시겠습니까?')) {
    form.reset();
    outputSection.classList.add('hidden');
    generatedPromptText = '';
    setStep(1);
    try { localStorage.removeItem('promptGen_data'); } catch(e) {}
    scrollTo(form);
  }
});

// Clear error on focus
FIELDS.forEach(f => {
  const el = document.getElementById(f.id);
  el.addEventListener('focus', () => {
    el.closest('.field').classList.remove('error');
  });
});

// Restore on load
document.addEventListener('DOMContentLoaded', () => {
  restoreForm();
});
