const content = {
  brand: {
    name: '환타',
    descriptor: '환율 타이밍',
  },
  navigation: [
    { label: '서비스 소개', href: '#hero' },
    { label: '환전 고민', href: '#concerns' },
    { label: '주요 기능', href: '#features' },
    { label: '활용 방법', href: '#use-cases' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '안내 사항', href: '#guidance' },
    { label: '출시 소식', href: '#waitlist' },
  ],
  hero: {
    eyebrow: '환율 타이밍을 데이터로',
    title: '환전, 감 말고 데이터로.',
    description:
      '최근 1년 환율 흐름과 앞으로의 예측 범위를 확인하고, 목표 환율 알림으로 환전 계획을 세워보세요.',
    action: '출시 소식 먼저 받기',
    chart: {
      label: '환율 흐름 미리보기',
      demo: '예시 화면',
      history: '최근 1년',
      forecast: '예측 범위',
      current: '현재 위치',
    },
  },
  concerns: {
    eyebrow: '환전할 때의 고민',
    title: '환전 타이밍, 매번 감으로 정하고 있나요?',
    description:
      '언제 환전해야 유리할지 알기 어려워 고민하는 분들을 위해 환율 흐름과 참고 정보를 모았습니다.',
    items: [
      { number: '01', icon: 'search', text: '지금 환율이 낮은 편인지 알기 어려워요.' },
      { number: '02', icon: 'clock', text: '환전 시점을 놓쳐 급하게 바꾸곤 해요.' },
      { number: '03', icon: 'compass', text: '여행이나 투자를 앞두고도 감으로 결정하게 돼요.' },
    ],
  },
  features: {
    eyebrow: '환타가 돕는 방법',
    title: '환율의 현재 위치와 흐름을 한눈에',
    description: '여러 정보를 살펴보고 내 계획에 맞춰 환전 시점을 판단해보세요.',
    items: [
      {
        number: '01',
        icon: 'chart',
        title: '저점 지표',
        description:
          '현재 환율이 최근 1년 범위에서 어디쯤인지 백분위와 이동평균선 대비 위치로 확인해요.',
      },
      {
        number: '02',
        icon: 'spark',
        title: 'AI 예측 밴드',
        description: '향후 2~4주 환율 예측 범위를 신뢰구간과 함께 살펴봐요.',
      },
      {
        number: '03',
        icon: 'bell',
        title: '목표 환율 알림',
        description: '원하는 환율에 도달하면 알림을 받아볼 수 있어요.',
      },
    ],
  },
  useCases: {
    eyebrow: '목적별 활용',
    title: '내 환전 목적에 맞게',
    items: [
      {
        icon: 'plane',
        label: '여행 모드',
        title: '여행 준비를 차근차근',
        description: '출국일과 필요한 금액을 입력하고 분할 환전 일정을 추천받아요.',
      },
      {
        icon: 'trend',
        label: '투자 모드',
        title: '내 목표 환율에 맞춰',
        description: '목표 환율을 설정하고 도달 알림을 받아요.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    items: [
      {
        question: '환율 저점 지표는 어떤 의미인가요?',
        answer:
          '최근 1년 환율 범위에서 현재 위치를 백분위와 이동평균선 대비로 보여주는 참고 지표예요. 최저점을 예측하거나 보장하지 않아요.',
      },
      {
        question: 'AI 예측 밴드는 얼마나 정확한가요?',
        answer:
          '향후 2~4주 환율의 예상 범위를 신뢰구간과 함께 제공해요. 실제 환율은 예측과 다를 수 있으니 판단을 위한 참고 정보로 활용해 주세요.',
      },
      {
        question: '목표 환율 알림은 어떻게 이용하나요?',
        answer: '원하는 환율을 설정하면 해당 환율에 도달했을 때 알림을 받아볼 수 있어요.',
      },
    ],
  },
  guidance: {
    eyebrow: '정보와 예측 안내',
    title: '지표는 참고 정보로, 신중하게 확인하세요',
    items: [
      {
        title: '저점 지표와 예측 밴드',
        description: '과거 통계와 예측 정보를 바탕으로 환율 흐름을 살펴볼 수 있도록 제공해요.',
      },
      {
        title: '면책 안내',
        description: '예측은 참고 정보이며 투자 권유가 아닙니다.',
      },
    ],
  },
  waitlist: {
    eyebrow: '출시 전 사전 신청',
    title: '환타 출시 소식을 가장 먼저 받아보세요',
    description: '이메일 주소를 등록하고 환타의 출시 소식을 가장 먼저 받아보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'name@example.com',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    exists: '이미 등록된 이메일 주소예요.',
    done: '등록이 완료됐어요. 출시 소식을 기다려주세요.',
    storageError: '등록 정보를 저장하지 못했어요. 브라우저 설정을 확인해 주세요.',
    readError: '저장된 등록 정보를 불러오지 못했어요. 표시된 인원과 다를 수 있어요.',
    count: (count) => `이 브라우저에서 등록된 대기자: ${count}명`,
  },
  footer: {
    description: '환전 시점을 판단하는 데 도움이 되는 환율 정보 서비스',
    copyright: '© 환타. All rights reserved.',
    backToTop: '맨 위로',
  },
}

export default content
