/**
 * 가족 아침 기상 웹페이지 설정 파일
 * - 영상은 web/videos/hs/(고1), web/videos/ms/(중1)에 넣고 아래 각 아이의 videos 목록에 한 줄씩 추가합니다.
 * - 순서는 평일(월~금) 기준으로 셉니다. rotationStartDate(월요일)가 Day1이고, 목록 끝에 닿으면 Day1부터 반복합니다.
 * - 카톡 링크: ?kid=hs(고1), ?kid=ms(중1), ?kid=mom(엄마: 두 영상을 탭으로 모두 보기)
 * - 이 저장소는 공개됩니다. 실명·학교 등 개인 정보를 넣지 마세요.
 */
window.MORNING_CONFIG = {
  familyTitle: "우리집 아침 25초",
  demoMode: false,

  examVideos: {
    "20261206": {
      hs: { id: "exam-h0", title: "일요일 공부를 목요일까지 기억하는 법", file: "./videos/hs/exam-h0.mp4", note: "같은 4시간을 사흘에 나눠 보기" },
      ms: { id: "exam-m0", title: "시험 사흘 전, 오늘은 세 칸", file: "./videos/ms/exam-m0.mp4", note: "몇 시에 뭘 할지 세 칸만 정하기" },
    },
    "20261207": {
      hs: { id: "exam-h1", title: "책 덮고 백지에 딱 3분", file: "./videos/hs/exam-h1.mp4", note: "한 단원이 끝나면 기억나는 핵심을 적어 보기" },
      ms: { id: "exam-m1", title: "어제 틀린 문제부터 다시 풀기", file: "./videos/ms/exam-m1.mp4", note: "답을 가리고 오답 세 문제를 다시 풀어 보기" },
    },
    "20261208": {
      hs: { id: "exam-h2", title: "틀린 문제, 막힌 줄부터 다시 풀기", file: "./videos/hs/exam-h2.mp4", note: "지금 풀기 싫은 문제 세 개를 골라 막힌 줄부터 다시 풀어 보기" },
      ms: { id: "exam-m2", title: "시험 전날, 수면과 기억", file: "./videos/ms/exam-m2.mp4", note: "오늘은 잠을 충분히 자고 내일 시험에 가기" },
    },
    "20261209": {
      hs: { id: "exam-h3", title: "시험 전날, 놓친 것만 세 곳에서 확인하기", file: "./videos/hs/exam-h3.mp4", note: "학교 프린트, 수업 필기, 틀렸던 문제에서 빈틈을 한 번씩 확인해 보기" },
      ms: { id: "exam-m3", title: "막히면 별표 치고 넘기기", file: "./videos/ms/exam-m3.mp4", note: "아는 문제부터 풀고 별표를 쳐둔 문제로 돌아오기" },
    },
    "20261210": {
      hs: { id: "exam-h4", title: "시험 첫날, 아는 문제부터 하나씩", file: "./videos/hs/exam-h4.mp4", note: "아는 문제부터 평소 하던 대로 하나씩 풀어 보기" },
      ms: { id: "exam-m4", title: "문제지 5번, OMR도 5번", file: "./videos/ms/exam-m4.mp4", note: "찍기 전에 문제지와 OMR의 번호가 같은지 확인하기" },
    },
    "20261211": {
      hs: { id: "exam-h5", title: "어제 답은 이따가", file: "./videos/hs/exam-h5.mp4", note: "지금은 오늘 볼 과목만 보고 평소처럼 시작하기" },
      ms: { id: "dec11-after-exam", title: "오늘은 기타부터", file: "./videos/ms/dec11-after-exam.mp4", note: "시험 보는 동안 미뤄 뒀던 일 하나 해 보기" },
    },
    "20261212": {
      hs: { id: "exam-hw1", title: "25분 공부하고 5분 쉬기", file: "./videos/hs/exam-hw1.mp4", note: "책상에 앉으면 할 일 하나부터" },
      ms: { id: "dec14-ms", mode: "regular", title: "지금 하는 건 게임일까, 본전 생각일까", file: "./videos/ms/dec14-ms.mp4", note: "다시 플레이를 누르려는 이유 한 번 생각하기" },
    },
    "20261213": {
      hs: { id: "exam-hw2", title: "내일 시험에 볼 세 가지부터", file: "./videos/hs/exam-hw2.mp4", note: "교과서 요약, 학교 프린트, 오답을 두 번 보기" },
      ms: { id: "dec15-ms", mode: "regular", title: "노래가 시작될 때 내가 한 음을 빼 봤어", file: "./videos/ms/dec15-ms.mp4", note: "친구 첫 음을 듣고 다음 박에 기타를 얹기" },
    },
    "20261214": {
      ms: { id: "math-1", mode: "regular", title: "넌 이미 수학을 하고 있어 ① · 넌 그걸 어떻게 알았어?", file: "./videos/ms/math-1.mp4", note: "게임에서 내가 먼저 확인한 정보 떠올리기" },
      hs: { id: "exam-h6", title: "답을 바꿔도 되는 순간", file: "./videos/hs/exam-h6.mp4", note: "지문에서 분명한 근거를 찾았다면 검토를 믿기" },
    },
    "20261215": {
      ms: { id: "math-2", mode: "regular", title: "넌 이미 수학을 하고 있어 ② · 방금 네가 한 게 수학이야", file: "./videos/ms/math-2.mp4", note: "다음 라운드에 필요한 크레드부터 계산하기" },
      hs: { id: "exam-h7", title: "막히면 아는 문제부터", file: "./videos/hs/exam-h7.mp4", note: "별표를 치고 지금 풀 수 있는 문제부터" },
    },
    "20261216": {
      ms: { id: "dec16-ms", mode: "regular", title: "기타와 드럼이 다시 만나는 순간", file: "./videos/ms/dec16-ms.mp4", note: "기타 3박과 드럼 4박의 첫 음이 다시 맞는 순간 들어 보기" },
      hs: { id: "exam-h8", title: "마지막 종이 울릴 때까지", file: "./videos/hs/exam-h8.mp4", note: "마지막 교시 종이 울리기 전까지 문제 조건과 답안지 번호 확인하기" },
    },
    "20261217": {
      ms: { id: "dec17-ms", mode: "regular", title: "기타를 다시 잡게 만든 한 줄", file: "./videos/ms/dec17-ms.mp4", note: "꿈 옆에 첫 방해물과 그때 할 행동 적어 보기" },
      hs: { id: "dec17-hs", mode: "regular", title: "직업 이름보다 먼저 떠오른 문제", file: "./videos/hs/dec17-hs.mp4", note: "내가 직접 바꿔 보고 싶은 불편함 하나 적어 보기" },
    },
    "20261218": {
      ms: { id: "dec18-ms", mode: "regular", title: "녹음된 내 목소리는 왜 딴사람 같을까?", file: "./videos/ms/dec18-ms.mp4", note: "잠깐 귀를 막고 한마디 말하며 머리뼈 울림 느껴 보기" },
      hs: { id: "dec18-hs", mode: "regular", title: "잔돈인 줄 알았는데, 1년 치를 모으니", file: "./videos/hs/dec18-hs.mp4", note: "습관 소비 1회 가격에 1년을 곱해 진짜 갖고 싶은 물건과 나란히 놓아 보기" },
    },
    "20261221": {
      ms: { id: "dec21-ms", mode: "regular", title: "잘하는 판만 돌면 경험치가 0인 이유", file: "./videos/ms/dec21-ms.mp4", note: "이미 잘 되는 구간 말고, 살짝 막히는 한 칸부터 딱 5분 먼저 해 보기 (Ericsson 등 1993 · Bjork 1994)" },
      hs: { id: "dec21-hs", mode: "regular", title: "시험이 끝나면 공부가 하기 싫어지는 진짜 이유", file: "./videos/hs/dec21-hs.mp4", note: "오늘 펼치는 한 페이지가 내가 살아갈 세상 어디에 쓰일지 내 말로 한 줄 연결해 보기 (Howard 등 2021 · Hulleman & Harackiewicz 2009)" },
    },
    "20261222": {
      ms: { id: "dec22-ms", mode: "regular", title: "주말에 2시간 몰아치기 vs 매일 15분, 누가 더 빨라질까?", file: "./videos/ms/dec22-ms.mp4", note: "주말까지 미루기 전에, 오늘 저녁 딱 15분만 먼저 건드려 보기 (Cepeda 등 2006 · Bjork 1994)" },
      hs: { id: "dec22-hs", mode: "regular", title: "똑같은 화면을 보는데, 누구는 끌려가고 누구는 판을 읽는다", file: "./videos/hs/dec22-hs.mp4", note: "오늘 마주치는 매장·앱 중 딱 하나만 설계자 눈으로 물어보기: 이건 왜 이렇게 만들어 놨을까? (Bryan & Yeager 2016 · Bryan 등 2019)" },
    },
  },
  // 평일 순서 기준일(월요일) = Day1
  rotationStartDate: "2026-11-30",
  // 최소 시청 시간(초). 영상 길이가 이보다 짧으면 영상 길이의 80% 시청 시 완료 버튼이 열립니다.
  minWatchSeconds: 10,
  // true면 영상을 끝까지(95% 이상 실제 재생) 봐야 '영상 봤어요' 버튼이 열립니다. 건너뛴 구간은 세지 않습니다.
  requireFullWatch: true,
  familyKey: "",
  // Google Apps Script 웹앱 배포 URL (비워두면 기록은 각자 폰 브라우저에만 남음)
  sheetsWebhookUrl: "",
  // ?kid=mom 으로 열면 아래 아이들을 탭으로 모두 볼 수 있습니다.
  viewerAll: ["mom"],
  kids: {
    hs: {
      id: "hs",
      name: "고1",
      badge: "고1 아침 루틴",
      goalDays: 5,
      rewardText: "5일 연속 달성 시 약속 보상",
      dailyNote: "눈뜨자마자 물 한 잔 마시고, 오늘 준비물 챙기기",
      videos: [
        { id: "hs01", title: "AI가 3초 만에 답 써줄 때", file: "./videos/hs/day1.mp4", note: "오늘 첫 문제, 네 생각 한 줄 먼저!" },
        { id: "hs02", title: "AI 숙제 = 헬스장 대리 리프팅", file: "./videos/hs/day2.mp4", note: "오늘 네 뇌가 직접 든 무게는?" },
        { id: "hs03", title: "부자 룩 vs 결제 버튼", file: "./videos/hs/day3.mp4", note: "지갑 여는 쪽? 판 짜는 쪽?" },
        { id: "hs04", title: "4,032달러에 팔린 곰", file: "./videos/hs/day4.mp4", note: "가격표를 가려도 어느 쪽인지 보이지?" },
        { id: "hs06", title: "옷장에 걸린 재킷", file: "./videos/hs/day6.mp4", note: "집에 와서도 이 재킷을 입고 싶을까?" },
      ],
    },
    ms: {
      id: "ms",
      name: "중1",
      badge: "중1 아침 루틴",
      goalDays: 5,
      rewardText: "5일 연속 달성 시 약속 보상",
      dailyNote: "세수하고 가방 챙기기, 오늘도 힘내자",
      videos: [
        { id: "ms01", title: "아침 3분, 무료 알바", file: "./videos/ms/day1.mp4", note: "첫 3분은 네가 먼저 챙기기!" },
        { id: "ms02", title: "기타 F코드 지직 소리의 비밀", file: "./videos/ms/day2.mp4", note: "막히는 소리 = 전선 깔리는 소리" },
        { id: "ms03", title: "쪽팔린 3초 리플레이", file: "./videos/ms/day3.mp4", note: "3초만 뜯어보고 다음 판 이기기" },
        { id: "ms04", title: "몸통 없는 기타", file: "./videos/ms/day4.mp4?v=live-riff", note: "기타 몸통 없이도 소리가 날까?" },
        { id: "ms06", title: "프라임 밴달과 타이머", file: "./videos/ms/day6.mp4", note: "타이머가 줄어들 때 무기 스펙도 달라질까?" },
      ],
    },
  },
  // 아이별 videos가 없을 때 쓰는 공통 목록
  videos: [],
};
