const QUESTION_COUNT = 10;

const questionBank = [
  { type: 'DRAMA', work: '도깨비', clue: '공유와 김고은이 주연한 판타지 로맨스 드라마', artist: '찬열, 펀치', answer: 'Stay With Me', aliases: ['스테이 위드 미', '스테이 위드미'] },
  { type: 'DRAMA', work: '태양의 후예', clue: '송중기와 송혜교가 출연한 군인·의사 로맨스 드라마', artist: '윤미래', answer: 'Always', aliases: ['올웨이즈'] },
  { type: 'DRAMA', work: '사랑의 불시착', clue: '현빈과 손예진이 함께한 로맨스 드라마', artist: '백예린', answer: '다시 난, 여기', aliases: ['다시 난 여기', 'here i am again', '히어 아이 엠 어게인'] },
  { type: 'DRAMA', work: '이태원 클라쓰', clue: '박서준이 연기한 박새로이의 이야기를 담은 드라마', artist: 'V', answer: 'Sweet Night', aliases: ['스위트 나이트'] },
  { type: 'DRAMA', work: '호텔 델루나', clue: '아이유와 여진구가 출연한 판타지 드라마', artist: '거미', answer: '기억해줘요 내 모든 날과 그때를', aliases: ['기억해줘요 내 모든 날과 그 때를'] },
  { type: 'DRAMA', work: '사내맞선', clue: '안효섭과 김세정이 주연한 로맨틱 코미디 드라마', artist: '멜로망스', answer: '사랑인가 봐', aliases: ['사랑인가봐', 'love, maybe', 'love maybe'] },
  { type: 'DRAMA', work: '눈물의 여왕', clue: '김수현과 김지원이 주연한 부부 로맨스 드라마', artist: 'Crush', answer: '미안해 미워해 사랑해', aliases: ['sorry, hate, love', 'sorry hate love'] },
  { type: 'DRAMA', work: '꽃보다 남자', clue: '구준표와 금잔디가 등장하는 학원 로맨스 드라마', artist: '티맥스', answer: '파라다이스', aliases: ['paradise'] },
  { type: 'DRAMA', work: '시크릿 가든', clue: '현빈과 하지원이 주연한 영혼 체인지 로맨스 드라마', artist: '백지영', answer: '그 여자', aliases: ['that woman'] },
  { type: 'DRAMA', work: '겨울연가', clue: '배용준과 최지우가 주연한 멜로 드라마', artist: '류', answer: '처음부터 지금까지', aliases: ['from the beginning until now'] },
  { type: 'DRAMA', work: '대장금', clue: '궁중 요리와 의녀 장금의 이야기를 그린 사극', artist: '이안', answer: '오나라', aliases: ['onara', '오나라 오나라'] },
  { type: 'DRAMA', work: '선재 업고 튀어', clue: '변우석과 김혜윤이 출연한 타임슬립 로맨스 드라마', artist: '이클립스', answer: '소나기', aliases: ['sudden shower'] },
  { type: 'DRAMA', work: '그 해 우리는', clue: '최우식과 김다미가 출연한 청춘 로맨스 드라마', artist: 'V', answer: 'Christmas Tree', aliases: ['크리스마스 트리'] },
  { type: 'DRAMA', work: '응답하라 1988', clue: '쌍문동 골목 친구들의 이야기를 그린 드라마', artist: '이적', answer: '걱정말아요 그대', aliases: ['걱정 말아요 그대', 'dont worry'] },
  { type: 'DRAMA', work: '슬기로운 의사생활', clue: '다섯 의사의 우정과 일상을 그린 드라마', artist: '전미도', answer: '사랑하게 될 줄 알았어', aliases: ['사랑하게될줄알았어'] },
  { type: 'FILM', work: '엽기적인 그녀', clue: '전지현과 차태현이 주연한 로맨틱 코미디 영화', artist: '신승훈', answer: 'I Believe', aliases: ['아이 빌리브'] },
  { type: 'FILM', work: '라라랜드', clue: '재즈 피아니스트와 배우 지망생의 사랑을 그린 뮤지컬 영화', artist: '라이언 고슬링, 엠마 스톤', answer: 'City of Stars', aliases: ['시티 오브 스타즈'] },
  { type: 'FILM', work: '타이타닉', clue: '레오나르도 디카프리오와 케이트 윈슬렛의 로맨스 영화', artist: '셀린 디온', answer: 'My Heart Will Go On', aliases: ['마이 하트 윌 고 온'] },
  { type: 'FILM', work: '보디가드', clue: '휘트니 휴스턴이 가수 레이첼 마론으로 출연한 영화', artist: '휘트니 휴스턴', answer: 'I Will Always Love You', aliases: ['아이 윌 올웨이즈 러브 유'] },
  { type: 'FILM', work: '스타 이즈 본', clue: '레이디 가가와 브래들리 쿠퍼가 주연한 음악 영화', artist: '레이디 가가, 브래들리 쿠퍼', answer: 'Shallow', aliases: ['섈로우'] },
  { type: 'FILM', work: '겨울왕국', clue: '엘사와 안나 자매가 주인공인 디즈니 애니메이션', artist: '이디나 멘젤', answer: 'Let It Go', aliases: ['렛 잇 고'] },
  { type: 'FILM', work: '코코', clue: '음악을 사랑하는 소년 미겔의 모험을 그린 애니메이션', artist: '미겔', answer: 'Remember Me', aliases: ['리멤버 미'] },
  { type: 'FILM', work: '라이온 킹', clue: '사자 심바의 성장과 귀환을 그린 디즈니 애니메이션', artist: '엘튼 존', answer: 'Can You Feel the Love Tonight', aliases: ['캔 유 필 더 러브 투나잇'] },
  { type: 'FILM', work: '알라딘', clue: '아그라바의 왕자와 자스민 공주의 이야기를 그린 영화', artist: '브래드 케인, 리아 살롱가', answer: 'A Whole New World', aliases: ['어 홀 뉴 월드'] },
  { type: 'FILM', work: '트와일라잇: 브레이킹 던 1부', clue: '벨라와 에드워드의 결혼식 장면이 나오는 판타지 로맨스 영화', artist: '크리스티나 페리', answer: 'A Thousand Years', aliases: ['어 싸우전드 이어스'] },
  { type: 'FILM', work: '탑건', clue: '톰 크루즈가 전투기 조종사 매버릭으로 출연한 영화', artist: '케니 로긴스', answer: 'Danger Zone', aliases: ['데인저 존'] },
  { type: 'FILM', work: '위대한 쇼맨', clue: '휴 잭맨이 쇼 비즈니스의 개척자로 등장하는 뮤지컬 영화', artist: '킬라 세틀', answer: 'This Is Me', aliases: ['디스 이즈 미'] },
  { type: 'FILM', work: '너의 이름은.', clue: '신카이 마코토 감독의 일본 애니메이션 영화', artist: 'RADWIMPS', answer: 'スパークル', aliases: ['sparkle', '스파클'] },
  { type: 'FILM', work: '센과 치히로의 행방불명', clue: '치히로가 신들의 세계에서 부모님을 구하려는 지브리 영화', artist: '키무라 유미', answer: 'いつも何度でも', aliases: ['always with me', '언제나 몇 번이라도'] },
  { type: 'FILM', work: '워크 투 리멤버', clue: '맨디 무어가 출연한 2002년 로맨스 영화', artist: '맨디 무어', answer: 'Only Hope', aliases: ['온리 호프'] },
];

const homeScreen = document.querySelector('#home-screen');
const quizScreen = document.querySelector('#quiz-screen');
const resultScreen = document.querySelector('#result-screen');
const startButton = document.querySelector('#start-button');
const submitButton = document.querySelector('#submit-button');
const nextButton = document.querySelector('#next-button');
const replayButton = document.querySelector('#replay-button');
const homeButton = document.querySelector('#home-button');
const answerInput = document.querySelector('#answer-input');
const feedback = document.querySelector('#feedback');
const inputHint = document.querySelector('#input-hint');
let round = [];
let currentIndex = 0;
let score = 0;
let answered = false;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function normalize(value) {
  return value.normalize('NFKC').toLocaleLowerCase('ko-KR').replace(/[’‘'"`]/g, '').replace(/[^\p{L}\p{N}]+/gu, '');
}

function showScreen(screen) {
  [homeScreen, quizScreen, resultScreen].forEach((item) => item.classList.add('hidden'));
  screen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startGame() {
  round = shuffle(questionBank).slice(0, QUESTION_COUNT);
  currentIndex = 0;
  score = 0;
  answered = false;
  document.querySelector('#live-score').textContent = score;
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const question = round[currentIndex];
  const questionNumber = currentIndex + 1;
  const percent = Math.round((questionNumber / QUESTION_COUNT) * 100);
  document.querySelector('#question-count').innerHTML = `QUESTION ${String(questionNumber).padStart(2, '0')} <span>/ ${QUESTION_COUNT}</span>`;
  document.querySelector('#card-index').textContent = `${String(questionNumber).padStart(2, '0')} / ${QUESTION_COUNT}`;
  document.querySelector('#footer-count').textContent = String(questionNumber).padStart(2, '0');
  document.querySelector('#progress-percent').textContent = `${percent}%`;
  document.querySelector('#progress-fill').style.width = `${percent}%`;
  document.querySelector('#progress-bar').setAttribute('aria-valuenow', questionNumber);
  document.querySelector('#work-type').textContent = question.type === 'DRAMA' ? 'DRAMA OST' : 'FILM OST';
  document.querySelector('#work-title').textContent = question.work;
  document.querySelector('#clue-text').textContent = question.clue;
  document.querySelector('#artist-name').textContent = question.artist;
  answerInput.value = '';
  answerInput.disabled = false;
  submitButton.disabled = false;
  feedback.classList.add('hidden');
  feedback.classList.remove('incorrect');
  inputHint.classList.remove('hidden');
  inputHint.textContent = '곡 제목을 적고 정답을 확인해 보세요.';
  answered = false;
  window.setTimeout(() => answerInput.focus({ preventScroll: true }), 120);
}

function checkAnswer() {
  if (answered) return;
  const typed = answerInput.value.trim();
  if (!typed) {
    inputHint.textContent = '곡 제목을 먼저 입력해 주세요.';
    inputHint.classList.remove('hidden');
    answerInput.focus();
    return;
  }

  const question = round[currentIndex];
  const acceptedAnswers = [question.answer, ...question.aliases].map(normalize);
  const correct = acceptedAnswers.includes(normalize(typed));
  answered = true;
  answerInput.disabled = true;
  submitButton.disabled = true;
  inputHint.classList.add('hidden');
  feedback.classList.remove('hidden');
  feedback.classList.toggle('incorrect', !correct);
  document.querySelector('#feedback-icon').textContent = correct ? '✓' : '↗';
  document.querySelector('#feedback-title').textContent = correct ? '정답이에요!' : '아쉬워요, 다음 곡으로!';
  document.querySelector('#feedback-answer').textContent = correct ? `정답: ${question.answer}` : `정답은 “${question.answer}”입니다.`;
  nextButton.innerHTML = currentIndex === QUESTION_COUNT - 1 ? '결과 보기 <span aria-hidden="true">→</span>' : '다음 문제 <span aria-hidden="true">→</span>';
  if (correct) {
    score += 1;
    document.querySelector('#live-score').textContent = score;
  }
  nextButton.focus({ preventScroll: true });
}

function goToNext() {
  if (!answered) return;
  currentIndex += 1;
  if (currentIndex < QUESTION_COUNT) {
    renderQuestion();
    return;
  }
  showResults();
}

function showResults() {
  document.querySelector('#final-score').textContent = score;
  const message = score === 10 ? '완벽해요! 장면마다 노래를 기억하고 있네요.' : score >= 7 ? '대단해요! 꽤 많은 장면이 떠올랐어요.' : score >= 4 ? '좋은 플레이리스트였어요. 다시 도전해 볼까요?' : '새로운 장면을 만났어요. 한 번 더 들어볼까요?';
  document.querySelector('#result-message').textContent = message;
  showScreen(resultScreen);
  replayButton.focus({ preventScroll: true });
}

startButton.addEventListener('click', startGame);
submitButton.addEventListener('click', checkAnswer);
nextButton.addEventListener('click', goToNext);
replayButton.addEventListener('click', startGame);
homeButton.addEventListener('click', () => showScreen(homeScreen));
answerInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') checkAnswer();
});
