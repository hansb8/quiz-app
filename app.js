const cases = [
  {
    id: 'learning-data', no: '01', label: '현행 법령 기반 모의사건', badge: '모의 헌법사건', title: 'AI 학습도구는 내 공부를 얼마나 기록해도 될까?', short: '학생 학습 기록을 수집·분석하는 AI 학습도구',
    summary: '맞춤형 학습을 위해 학생의 학습 기록을 모으는 것은 어디까지 허용될까요?',
    intro: '한 고등학교가 AI 학습지원 소프트웨어를 교육자료로 선정했습니다. 도구는 학생별 정답률, 풀이 시간, 학습 진도와 접속 기록을 분석해 맞춤형 문제를 추천합니다. 학생은 학습에 도움이 된다고 느끼지만, 어떤 데이터가 얼마나 오래 저장되는지는 잘 모릅니다.',
    scene: { label: '교육용 역할극 · 데이터 수집 범위 협의', note: '등장인물과 대화는 현행 법령을 바탕으로 만든 가상 장면입니다.', turns: [['학생 민서', '맞춤 문제는 도움이 돼요. 그런데 이름, 학번, 오답, 풀이 시간, 접속 시각까지 꼭 한꺼번에 수집해야 하나요?', '단서 1 · 목적에 필요한 항목과 실제 수집 항목이 같은지 대조해 보세요.'], ['교사', '학교는 학습이 막힌 부분을 빨리 파악하고 싶어요. 하지만 어떤 항목이 추천 정확도를 높이는지는 업체 설명을 더 확인해야 합니다.', '단서 2 · 교육 목적은 제시됐지만, 각 데이터가 목적 달성에 어떻게 기여하는지는 아직 입증되지 않았습니다.'], ['개인정보 담당 교사', '안내문에는 “학습 개선에 활용”이라고만 적혀 있고, 보관 기간과 업체 직원의 열람 범위는 구체적으로 적혀 있지 않네요.', '단서 3 · 처리 목적·보유 기간·접근 권한에 대한 안내와 통제 장치가 비어 있는지 확인하세요.'], ['학생 민서', '다른 학생은 종이 문제로 공부할 수 있나요? 저는 기록을 남기지 않는 선택지가 있는지 알고 싶어요.', '단서 4 · 대체 수단과 학생의 선택권은 침해 최소성 판단에 연결됩니다.']] },
    type: '모의사건 · 개인정보와 교육', status: '현행 법령 기반 모의사건', rights: ['사생활의 비밀과 자유', '개인정보자기결정권', '교육을 받을 권리'], articles: ['10', '17', '31', '37-2'],
    issue: '맞춤형 교육이라는 목적을 위해 학습 데이터 수집·분석을 허용하되, 목적·범위·보관 기간과 학생의 선택권을 어떤 기준으로 정해야 할까요?',
    fictional: '학습도구와 학교 상황은 토론을 위한 가상 사례입니다. 특정 학교나 실제 학생의 기록을 바탕으로 하지 않습니다.',
    facts: [
      ['도구의 기능', 'AI가 정답·오답, 풀이 시간, 학습 진도와 접속 기록을 분석해 개인별 문제를 추천합니다.'],
      ['학생의 우려', '학생은 기록이 얼마나 오래 보관되는지, 누가 볼 수 있는지 충분히 안내받지 못했다고 말합니다.'],
      ['학교의 설명', '학교는 학습 부진을 일찍 발견하고 수준에 맞는 수업을 제공하기 위해 필요하다고 설명합니다.'],
      ['덜 제한적인 방법?', '이름을 가린 기록, 최소 항목만 수집하는 방법, 보관 기간 단축, 대체 학습 방법을 검토할 수 있습니다.']
    ],
    timeline: [['2025. 8.', '법률 개정', 'AI 학습지원 소프트웨어를 학교 교육자료의 범주에 포함하는 조항이 신설됩니다.'], ['선정 단계', '학교의 검토', '학교장은 개인정보 보호 기준을 따르고 학교운영위원회 심의를 거쳐 자료를 선정해야 합니다.'], ['수업 중', '학생 데이터 처리', '어떤 항목을 왜 수집하고 얼마나 보관하는지가 판단의 핵심 사실이 됩니다.']],
    legal: [['초·중등교육법 제29조의2', 'AI 학습지원 소프트웨어는 교육자료에 포함될 수 있고, 선정 시 개인정보 보호 기준과 학교운영위원회 심의를 따릅니다.'], ['개인정보 보호', '수집 목적·항목·보유 기간·접근 권한과 학생에게 제공된 안내를 확인해야 합니다.'], ['기본권 제한 심사', '교육 목적이 정당하더라도 필요한 데이터만 쓰는지, 다른 수단이 있는지, 학생 권리와 교육상 이익이 균형을 이루는지 살핍니다.']],
    standards: [['목적의 정당성', '학습 지원과 교육 기회 향상이라는 목적은 정당한가요?'], ['수단의 적합성', '학생 데이터를 분석하는 것이 그 목적 달성에 실제로 도움이 되나요?'], ['침해의 최소성', '개인 식별정보를 줄이거나 보관 기간을 제한하는 덜 침해적인 방법은 없나요?'], ['법익의 균형성', '개인정보 침해 위험과 맞춤형 학습의 이익을 비교하면 어느 쪽이 더 큰가요?']],
    process: [['자료 선정', '학교장이 교육자료 선정 기준을 검토하고 학교운영위원회 심의를 거칩니다.'], ['학생·보호자 안내', '수집 항목과 목적, 보유 기간, 접근 주체 및 문의·정정 절차를 확인합니다.'], ['권리 구제 검토', '구체적인 처리와 법적 근거에 따라 개인정보 침해 신고·분쟁조정 또는 행정적 구제 절차를 검토할 수 있습니다.'], ['헌법 쟁점 토론', '이 사례 자체는 실제 헌법소원 사건이 아닙니다. 학생은 가상 청구인의 관점에서 기본권 제한을 심사합니다.']],
    options: [['정당한 범위의 제한이다', '교육 목적과 보호 조치가 충분하고, 수집 범위가 필요한 수준이라고 판단한다.'], ['제한이 과도하다', '수집 항목·보관·접근에 보호 장치가 부족해 개인정보 침해가 더 크다고 판단한다.'], ['추가 사실 확인이 필요하다', '개인정보 처리방침, 동의·고지, 실제 보관 기간과 대체 수단을 먼저 확인한다.']],
    resultTitle: '실제 헌재 결정 대신, 현행 법령과 나의 심사를 비교합니다', actual: '이 사례에 해당하는 헌법재판소 결정은 제시하지 않습니다. 현행 초·중등교육법은 AI 학습지원 소프트웨어를 교육자료로 다루며, 선정 과정의 개인정보 보호 기준과 학교운영위원회 심의를 규정합니다.',
    after: '다음 자료를 확인해 보세요: 학교의 교육자료 선정 기록, 개인정보 처리 안내, 수집 항목·보유 기간, 개인정보 보호 기준. 사실관계를 채운 뒤 나의 판결을 다시 검토할 수 있습니다.',
    sources: [{label:'초·중등교육법 제29조의2(교육자료)', url:'https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032275677', org:'국가법령정보센터'}, {label:'개인정보 보호법', url:'https://www.law.go.kr/법령/개인정보보호법', org:'국가법령정보센터'}, {label:'대한민국 헌법', url:'https://www.law.go.kr/법령/대한민국헌법', org:'국가법령정보센터'}],
    aiPrompts: ['어떤 기록이 꼭 필요한지 생각해 볼게요', '덜 침해적인 방법을 비교해 주세요']
  },
  {
    id: 'school-violence', no: '02', label: '현행 제도 기반 모의사건', badge: '모의 헌법사건', title: '학교폭력 조치사항을 대입에 반영하는 것은 정당할까?', short: '학교폭력 조치사항과 대학 입학전형',
    summary: '피해학생 보호와 입시 공정성, 학생의 교육 기회는 어떻게 조화될까요?',
    intro: '학교폭력대책심의위원회가 한 학생에게 조치를 결정했고, 해당 내용이 학교생활기록부에 기록됐습니다. 학생은 사실관계와 조치가 충분히 검토되지 않았다고 주장합니다. 대학은 입학전형에서 학교폭력 조치사항을 반영합니다. 이 가상 사건에서 학생은 그 반영 기준이 지나치게 넓거나 불공정하다고 다툽니다.',
    scene: { label: '교육용 역할극 · 입학전형 이의 검토 회의', note: '등장인물·대학의 전형 기준은 가상입니다. 2026학년도부터 반영 의무화된 제도를 토론용으로 재구성했습니다.', turns: [['지원 학생 지우', '학교폭력 조치가 학생부에 적혀 있으면 대학은 모두 똑같이 감점하나요? 제 조치는 다투는 절차가 진행 중인데 전형 전에 결과가 나올지 모르겠어요.', '단서 1 · 조치의 종류·확정 여부·불복 절차가 실제로 어떻게 다뤄지는지 확인해야 합니다.'], ['입학사정관', '우리 대학은 전형계획에 반영 방식을 미리 공개했습니다. 다만 이 가상 전형에서는 조치 종류와 관계없이 같은 점수를 감점하도록 정해 두었습니다.', '단서 2 · 기준이 사전에 공개됐는지와, 조치의 경중을 구분하는지는 서로 다른 심사 지점입니다.'], ['담임교사', '학교폭력 조치는 피해학생 보호와 재발 방지를 위한 교육적 조치입니다. 그렇더라도 사실 확인과 학생 의견 제출, 불복 결과를 살펴야 합니다.', '단서 3 · 보호 목적과 절차적 권리를 함께 보세요.'], ['지원 학생 지우', '피해학생 보호는 필요하다고 생각해요. 다만 조치가 가벼운 경우와 중대한 경우를 전혀 구분하지 않는다면 결과가 지나치게 커질 수도 있지 않을까요?', '단서 4 · 같은 기준 적용이 합리적인지, 교육 기회 제한이 목적에 비례하는지 따져보세요.']] },
    type: '모의사건 · 평등과 교육', status: '현행 제도 기반 모의사건', rights: ['평등권', '교육을 받을 권리', '절차적 권리'], articles: ['11', '27', '31', '37-2'],
    issue: '피해학생 보호와 학교폭력 예방을 위한 대입 반영이 학생의 교육 기회를 과도하게 제한하지 않도록 어떤 기준과 절차가 필요할까요?',
    fictional: '사건 속 학생·학교·대학은 모두 가상입니다. 특정 학생의 실제 학교폭력 사안이나 입시 결과를 다루지 않습니다.',
    facts: [['정책 목적', '학교폭력 예방과 피해학생 보호, 대입전형의 공정성 확보가 제시됩니다.'], ['학생의 주장', '조치의 경중과 무관하게 대입에 반영하면 교육 기회에 큰 불이익이 생길 수 있다고 주장합니다.'], ['절차의 쟁점', '사실 확인, 학생의 의견 진술, 불복 절차와 기록 정정 가능성을 확인해야 합니다.'], ['다른 설계', '조치의 종류·경과 기간·사안의 중대성에 따라 다르게 반영하거나 재심 절차를 마련하는 방법을 비교할 수 있습니다.']],
    timeline: [['2023. 4.', '학교폭력 근절 종합대책', '교육부가 학교폭력 조치사항의 대입 반영 확대 방침을 발표합니다.'], ['2024학년도', '학생부 기재 방식 변화', '학교폭력 조치사항 기재와 관리 방식이 단계적으로 바뀝니다.'], ['2026학년도 대입', '반영 의무화', '대학은 입학전형에서 학교폭력 조치사항 반영 방법을 사전에 정하고 반영합니다.']],
    legal: [['학교폭력예방법 제17조', '가해학생 조치의 종류와 절차를 확인합니다.'], ['교육부·대학입학전형기본사항', '대입 반영 방법이 전형 계획에 어떻게 안내되는지 확인합니다.'], ['헌법 제11조·제27조·제31조', '비슷한 상황의 학생을 합리적으로 다르게 다루는지, 의견 진술·불복 기회가 있는지, 교육 기회를 과도하게 제한하는지 살핍니다.']],
    standards: [['목적의 정당성', '학교폭력 예방과 피해학생 보호는 정당한 목적일까요?'], ['수단의 적합성', '입시 반영이 그 목적을 달성하는 데 도움이 되나요?'], ['침해의 최소성', '조치별 차등 반영, 기간 제한, 정정·불복 기회 등 덜 불이익한 방법이 있나요?'], ['법익의 균형성', '피해 회복과 공정성의 이익이 학생에게 생기는 교육상 불이익보다 큰가요?']],
    process: [['학교폭력 심의', '학교폭력대책심의위원회가 사안을 심의하고 교육장이 조치를 결정합니다.'], ['기록과 대입 안내', '학교생활기록부에 조치사항을 기록하고 대학별 반영 방법을 확인합니다.'], ['불복·권리 구제', '조치에 대한 행정심판·소송 등 가능한 절차와 기록 변경 여부를 확인합니다.'], ['헌법 쟁점 토론', '이 교육용 사건은 실제 헌법재판소 결정이 아닙니다. 구체적인 처분·절차에 따라 법적 구제 경로가 달라질 수 있습니다.']],
    options: [['정당한 범위의 반영이다', '피해학생 보호와 학교폭력 예방에 필요한 기준으로 반영한다고 판단한다.'], ['불이익이 과도하다', '조치의 경중·경과·절차를 충분히 고려하지 않아 교육 기회를 지나치게 제한한다고 판단한다.'], ['개별 사정 확인이 필요하다', '조치 종류, 심의 절차, 불복 결과와 해당 대학의 사전 공개 기준을 더 확인한다.']],
    resultTitle: '현행 대입 정책과 나의 헌법적 판단을 비교해 보세요', actual: '2026학년도 대입부터 학교폭력 조치사항 반영이 의무화됐습니다. 이 앱은 그 제도를 바탕으로 한 모의사건이며, 헌법재판소의 실제 위헌·합헌 결정이 있었다고 가정하지 않습니다.',
    after: '정책의 실제 운영에서는 조치의 종류, 대학별 사전 공개 기준, 학생의 의견 진술과 불복 절차가 중요합니다. 어느 사실이 달라지면 판결도 달라질지 정리해 보세요.',
    sources: [{label:'2026학년도 대학입학전형기본사항 안내', url:'https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=340&boardSeq=98404&lev=0&m=020501&opType=N&page=58&s=moe', org:'교육부'}, {label:'학교폭력예방 및 대책에 관한 법률', url:'https://www.law.go.kr/법령/학교폭력예방및대책에관한법률', org:'국가법령정보센터'}, {label:'학교생활기록부 종합지원포털', url:'https://star.moe.go.kr/', org:'교육부'}],
    aiPrompts: ['조치의 경중은 왜 중요할까요?', '학생에게 보장되어야 할 절차를 짚어 주세요']
  },
  {
    id: 'assembly-zone', no: '03', label: '실제 헌재 결정 · 현행법 반영', badge: '실제 사건 체험', title: '공관 주변 집회를 일괄 금지해야 할까?', short: '국회의장 공관 인근 집회 금지 사건',
    summary: '기관의 기능과 안전을 지키기 위해 집회의 자유를 어디까지 제한할 수 있을까요?',
    intro: '2019년 12월 18일 시민 3명은 국회의장 공관 정문 앞, 공관 경계에서 100미터 이내에서 확성기로 구호를 외치고 피켓을 든 채 누워 집회에 참가했습니다. 경찰의 장소 이동 요청에도 응하지 않아 집시법 위반으로 기소됐고, 재판을 맡은 법원은 금지 조항의 위헌 여부를 헌법재판소에 제청했습니다.',
    scene: { label: '판례 기록 역할극 · 위헌법률심판 쟁점 정리', note: '실제 결정문에 기재된 사실과 판단을 바탕으로 대화를 교육용으로 재구성했습니다. 인용문이 아닙니다.', turns: [['사건 기록 낭독자', '2019년 12월 18일, 참가자 3명이 공관 정문 앞에서 확성기로 구호를 외치고 피켓을 들며 누웠습니다. 경찰의 이동 요청에는 응하지 않았습니다.', '단서 1 · 개인의 행동 사실과 법률이 일괄 금지한 범위를 구분하세요.'], ['법률 조항 검토자', '당시 집시법은 공관 경계 100미터 안의 옥외집회를 원칙적으로 금지했고, 위반 참가자를 처벌할 수 있었습니다.', '단서 2 · 구체적 위험이 있었는지와 무관하게 장소만으로 금지되는 구조인지 살펴보세요.'], ['재판관 역할', '공관의 기능·안전은 보호할 가치가 있습니다. 그렇다면 주변의 모든 장소와 모든 규모의 집회를 같은 방식으로 금지해야 할까요?', '단서 3 · 목적의 정당성·수단의 적합성과 최소 침해는 별개의 질문입니다.'], ['결정문 검토자', '기록에는 공관 출입 동선, 집회 장소와 규모, 실제 업무 방해 여부를 살펴볼 수 있는 여러 사정이 담겨 있습니다.', '단서 4 · 제한의 범위와 개별 상황을 함께 비교해 보세요.']] },
    type: '실제 사건 · 집회의 자유', status: '실제 헌재 사건', rights: ['집회·결사의 자유', '표현의 자유'], articles: ['21', '37-2'],
    issue: '공관 보호라는 목적은 정당하더라도, 주변의 모든 집회를 예외 없이 금지하는 것이 필요한 최소한의 제한일까요?',
    fictional: '실제 사건의 쟁점을 고등학생 수준으로 재구성했습니다. 장소와 법 적용에 관한 세부 사실은 공식 결정문을 기준으로 확인합니다.',
    facts: [['당사자', '공관 인근 집회 참가자가 집시법상 금지 장소 규정 위반으로 기소됐습니다.'], ['제한의 목적', '공관의 기능·안전, 거주자의 평온과 출입을 보호하려는 목적이 제시됐습니다.'], ['법원의 역할', '형사재판을 맡은 법원이 재판의 전제가 된 법률조항에 대해 위헌법률심판을 제청했습니다.'], ['핵심 비교', '구체적으로 위험이 없는 소규모 집회까지 금지하는 방식과 개별 위험에 따라 제한하는 방식을 비교합니다.']],
    timeline: [['2019. 12. 18.', '공관 인근 집회', '참가자 3명이 공관 정문 앞에서 집회에 참가했고, 경찰의 장소 이동 요청에 응하지 않았습니다.'], ['2021.', '법원의 위헌법률심판 제청', '서울서부지방법원이 재판의 전제가 된 집회 금지 조항의 위헌 여부를 헌법재판소에 제청합니다.'], ['2023. 3. 23.', '헌법불합치 결정', '헌법재판소는 공관 기능·안전에 직접 위협을 주지 않는 집회까지 예외 없이 금지한 것은 집회의 자유를 침해한다고 판단했습니다.'], ['2026. 2. 27. → 10. 2.', '개정·시행', '국회가 집시법 제11조를 개정했고, 2026년 10월 2일부터 직무 방해 우려가 없거나 대규모로 확산될 우려가 없는 경우의 예외 기준이 시행 중입니다.']],
    legal: [['헌법 제21조', '언론·출판 및 집회·결사의 자유를 보장합니다.'], ['헌법 제37조 제2항', '기본권은 필요한 경우 법률로 제한할 수 있지만 본질적 내용을 침해할 수 없습니다.'], ['집회 및 시위에 관한 법률 제11조 제3호', '2026년 10월 2일 시행 조문은 공관의 기능·안녕을 침해할 우려가 없고 직무 방해 우려가 없거나 대규모 집회로 확산될 우려가 없는 때를 예외로 둡니다.'], ['판례와 현행법 비교', '2021헌가1 결정은 당시의 전면 금지를 심사했습니다. 현재는 개정된 예외 요건이 적용되므로 결정 당시 법과 현행법을 구분해 검토합니다.']],
    standards: [['목적의 정당성', '공관의 기능과 안전을 보호하려는 목적은 정당한가요?'], ['수단의 적합성', '100미터 이내 집회 금지가 그 목적 달성에 기여하나요?'], ['침해의 최소성', '위험이 낮은 소규모 집회 허용, 시간·장소 조건 등 대안은 없나요?'], ['법익의 균형성', '공관 보호 이익과 집회의 자유 제한 사이에 균형이 있나요?']],
    process: [['형사재판', '집회 참가자가 집시법 위반으로 기소되고 법원에서 재판을 받습니다.'], ['위헌법률심판 제청', '법원은 재판의 전제가 되는 법률의 위헌 여부를 헌법재판소에 제청합니다.'], ['헌법재판소 결정', '헌법불합치 결정은 위헌성을 확인하면서 입법자가 법을 고칠 시간을 두는 결정입니다.'], ['후속 입법', '국회가 결정 취지를 반영해 집시법의 예외 요건을 마련했습니다.']],
    options: [['예외 없는 금지는 위헌이다', '위험이 구체적이지 않은 집회까지 일률적으로 금지하면 침해 최소성에 어긋난다고 판단한다.'], ['공관 보호를 위한 제한은 정당하다', '공관의 기능과 안전을 지키기 위한 장소 제한이 필요하다고 판단한다.'], ['구체적 위험을 더 확인해야 한다', '집회 규모, 출입 방해 여부, 시간·장소 등 개별 사정이 중요하다고 판단한다.']],
    resultTitle: '헌재는 당시의 일률적 금지가 과도하다고 판단했습니다', actual: '헌법재판소는 2023년 3월 23일 2021헌가1 사건에서 국회의장 공관 주변의 모든 집회를 예외 없이 금지한 당시 조항이 침해 최소성과 법익 균형성에 반한다고 판단해 헌법불합치 결정을 했습니다. 현행 집시법 제11조는 2026년 2월 27일 개정되어 10월 2일부터 시행 중이며, 일정한 요건을 충족하는 집회 예외를 규정합니다.',
    after: '결정은 공관 인근 집회를 무조건 허용한다는 뜻이 아닙니다. 현행법상 공관의 기능·안녕에 침해 우려가 있는지, 직무 방해나 대규모 확산 우려가 있는지 구체적으로 확인해 예외 적용 여부를 판단해야 합니다. 2023년 결정 당시 조문과 2026년 10월 2일 현재 조문을 비교해 보세요.',
    sources: [{label:'국회의장 공관 인근 집회금지 사건 · 2021헌가1', url:'https://www.ccourt.go.kr/site/kor/ex/bbs/View.do?bcIdx=1004772&cbIdx=1195', org:'헌법재판소'}, {label:'현행 집회 및 시위에 관한 법률 제11조', url:'https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032220651', org:'국가법령정보센터'}, {label:'헌법재판소의 2026년 후속 법 개정 안내', url:'https://www.ccourt.go.kr/site/kor/ex/bbs/View.do?bcIdx=4265455&cbIdx=1128', org:'헌법재판소'}],
    aiPrompts: ['“전면 금지”와 개별 제한의 차이를 생각해 볼게요', '결정 이후 법이 어떻게 바뀌었는지 알려 주세요']
  },
  {
    id: 'impeachment', no: '04', label: '실제 헌재 결정 · 탄핵심판', badge: '실제 사건 체험', title: '대통령 탄핵심판, 헌법은 어떻게 작동했을까?', short: '2024헌나8 대통령 탄핵심판',
    summary: '대통령의 권한도 헌법과 법률의 통제를 받는 이유는 무엇일까요?',
    intro: '2024년 12월 3일 밤 비상계엄이 선포되고 계엄사령부 포고령이 발령됐습니다. 국회에 군경이 투입되고 국회 출입이 통제됐으며, 국회는 12월 4일 새벽 재석 의원 190명 전원 찬성으로 계엄 해제 요구 결의를 가결했습니다. 국회는 12월 14일 탄핵소추안을 가결했고, 헌법재판소는 2025년 4월 4일 파면을 결정했습니다.',
    scene: { label: '판례 기록 역할극 · 탄핵심판 평의 메모', note: '공개된 헌법재판소 결정 요지를 바탕으로 대화를 재구성했습니다. 실제 재판관 발언이나 결정문 직접 인용이 아닙니다.', turns: [['기록관', '계엄 선포 뒤 포고령은 국회·지방의회·정당 활동과 일체의 정치활동을 금지했습니다. 위반하면 영장 없이 체포·구금·압수·수색할 수 있도록 했습니다.', '단서 1 · 제한된 기본권의 범위와 영장주의·헌법 제77조 제3항을 함께 확인하세요.'], ['국회 측 대리인 역할', '계엄 해제 요구 결의를 심의하려는 국회의장과 의원들의 출입이 통제됐습니다. 헌법은 국회에 계엄 해제 요구권을 둡니다.', '단서 2 · 국가긴급권을 행사한 권력이 헌법상 통제 절차의 작동을 막았는지 살펴보세요.'], ['정부 측 주장 역할', '정치적 갈등과 국정의 어려움이 국가 위기였다는 주장이 제기됐습니다. 위기라고 부르는 것만으로 헌법상 비상계엄 요건이 충족될까요?', '단서 3 · 실제적·객관적 비상사태였는지, 평상시 수단으로 대응할 수 있었는지 확인하세요.'], ['재판부 검토 역할', '계엄 선포의 요건·절차, 국회에 대한 군경 투입, 포고령, 선관위 압수수색 등 여러 쟁점이 심리 기록에 올라 있습니다.', '단서 4 · 확인된 위반 사실과 그 영향이 공직 유지 여부의 기준에 어떻게 연결되는지 살펴보세요.']] },
    type: '실제 사건 · 통치구조', status: '실제 헌재 사건', rights: ['국민주권주의', '권력분립', '법치주의', '탄핵심판'], articles: ['1', '65', '77', '111'],
    issue: '대통령의 헌법·법률 위반이 확인될 때, 어떤 기준과 절차를 거쳐 파면 여부를 결정해야 할까요?',
    fictional: '실제 공적 사건을 교육용으로 요약합니다. 당사자에 대한 조롱·추측 대신 헌법 조항, 확인된 절차와 헌재 결정 이유를 중심으로 탐구합니다.',
    facts: [['계엄 선포', '대통령이 2024년 12월 3일 비상계엄을 선포했습니다.'], ['국회의 대응', '국회는 계엄 해제 요구 결의를 의결했고, 이후 대통령 탄핵소추안을 가결했습니다.'], ['심판 기준', '헌법재판소는 헌법·법률 위반 여부와 위반의 중대성 등을 심리했습니다.'], ['결정', '헌법재판소는 2025년 4월 4일 탄핵을 인용하고 대통령을 파면했습니다.']],
    timeline: [['2024. 12. 3.', '비상계엄 선포', '대통령이 비상계엄을 선포하고 계엄사령부 포고령을 발령합니다.'], ['2024. 12. 4.', '국회의 계엄 해제 요구', '국회 본회의에서 계엄 해제 요구 결의안이 가결되고 계엄이 해제됩니다.'], ['2024. 12. 14.', '탄핵소추 의결', '국회가 대통령 탄핵소추안을 의결해 대통령의 권한 행사가 정지됩니다.'], ['2025. 4. 4.', '헌법재판소 결정', '헌법재판소가 탄핵을 인용하고 대통령을 파면합니다.']],
    legal: [['헌법 제1조', '대한민국은 민주공화국이며, 주권은 국민에게 있습니다.'], ['헌법 제65조', '대통령 등 고위공직자가 직무집행에서 헌법이나 법률을 위배한 경우 국회가 탄핵소추를 의결할 수 있습니다.'], ['헌법 제77조', '계엄의 선포 요건과 국회의 해제 요구권을 규정합니다.'], ['헌법 제111조', '헌법재판소가 탄핵심판을 관장합니다.']],
    standards: [['헌법상 권한과 한계', '계엄 선포와 집행이 헌법 제77조의 요건·절차에 맞았나요?'], ['국회 통제', '국회의 계엄 해제 요구권과 탄핵소추권이 절차대로 행사되었나요?'], ['위반의 중대성', '확인된 헌법·법률 위반이 대통령 파면을 정당화할 정도로 중대한가요?'], ['민주적 정당성', '국민주권과 권력분립 원리가 사건의 판단에 어떤 역할을 하나요?']],
    process: [['국회의 탄핵소추', '국회가 탄핵소추안을 의결하면 대통령의 권한 행사가 정지됩니다.'], ['헌법재판소 심리', '헌법재판소는 공개 변론과 증거·주장을 토대로 탄핵 사유를 심리합니다.'], ['결정 정족수', '탄핵 인용에는 재판관 6명 이상의 찬성이 필요합니다.'], ['결정의 효력', '인용 결정이 선고되면 해당 공직자는 파면됩니다. 이것은 헌법재판소의 탄핵심판이며 형사재판과는 별도 절차입니다.']],
    options: [['탄핵을 인용해야 한다', '확인된 헌법·법률 위반과 그 중대성을 고려해 파면이 필요하다고 판단한다.'], ['탄핵을 기각해야 한다', '위반이 인정되지 않거나 파면에 이를 정도로 중대하지 않다고 판단한다.'], ['판단 자료를 더 확인해야 한다', '계엄의 요건, 국회 통제, 증거와 결정 이유를 더 살펴본 뒤 판단한다.']],
    resultTitle: '헌법재판소는 탄핵을 인용하고 대통령을 파면했습니다', actual: '2025년 4월 4일 헌법재판소는 재판관 전원일치 의견으로 탄핵을 인용했습니다. 결정은 비상계엄 선포와 관련한 헌법·법률 위반 및 그 중대성을 인정했습니다.',
    after: '탄핵심판은 공직자의 헌법상 책임을 판단하는 절차이고, 형사책임을 판단하는 형사재판과 구별됩니다. 국회·대통령·헌법재판소의 권한과 상호 통제를 도식으로 정리해 보세요.',
    sources: [{label:'대통령 탄핵 사건 · 2024헌나8 결정 요지', url:'https://law.ccourt.go.kr/site/kor/ex/bbs/View.do?bcIdx=4253958&cbIdx=1106', org:'헌법재판소'}, {label:'대통령 탄핵심판 선고 안내', url:'https://www.ccourt.go.kr/site/kor/ex/bbs/View.do?bcIdx=4243079&cbIdx=1127', org:'헌법재판소'}, {label:'대한민국 헌법 제65조·제77조·제111조', url:'https://www.law.go.kr/법령/대한민국헌법', org:'국가법령정보센터'}],
    aiPrompts: ['탄핵심판과 형사재판의 차이를 짚어 주세요', '위반의 중대성을 판단할 질문을 던져 주세요']
  }
];

const articles = {
  '1': ['제1조 · 민주공화국과 국민주권', '대한민국은 민주공화국이며, 주권은 국민에게 있습니다.'],
  '10': ['제10조 · 인간의 존엄과 행복추구권', '모든 국민은 인간으로서의 존엄과 가치를 가지며, 행복을 추구할 권리를 가집니다.'],
  '11': ['제11조 · 평등권', '모든 국민은 법 앞에 평등합니다. 합리적 이유 없는 차별이 있는지 살펴봅니다.'],
  '17': ['제17조 · 사생활의 비밀과 자유', '모든 국민은 사생활의 비밀과 자유를 침해받지 않습니다.'],
  '21': ['제21조 · 표현·집회·결사의 자유', '모든 국민은 언론·출판의 자유와 집회·결사의 자유를 가집니다.'],
  '27': ['제27조 · 재판청구권', '모든 국민은 헌법과 법률이 정한 법관에 의해 재판을 받을 권리를 가집니다.'],
  '31': ['제31조 · 교육을 받을 권리', '모든 국민은 능력에 따라 균등하게 교육을 받을 권리를 가집니다.'],
  '37-2': ['제37조 제2항 · 기본권 제한의 한계', '자유와 권리는 필요한 경우 법률로 제한할 수 있지만, 본질적인 내용을 침해할 수 없습니다.'],
  '65': ['제65조 · 탄핵소추', '대통령 등 고위공직자가 직무집행에서 헌법이나 법률을 위배한 경우 국회는 탄핵소추를 의결할 수 있습니다.'],
  '77': ['제77조 · 계엄', '대통령의 계엄 선포 요건과 국회의 계엄 해제 요구권을 규정합니다.'],
  '111': ['제111조 · 헌법재판소의 권한', '헌법재판소는 위헌법률심판·탄핵심판 등 헌법이 정한 심판을 관장합니다.']
};

const concepts = [
  ['비례의 원칙', '기본권 제한이 목적을 이루는 데 적합한지, 필요한 범위인지, 공익과 침해가 균형을 이루는지 살피는 기준입니다.'],
  ['법률유보', '국가가 기본권을 제한하려면 원칙적으로 법률에 근거가 있어야 한다는 원리입니다.'],
  ['의회유보·포괄위임금지', '중요한 사항은 국회가 법률로 정해야 하며, 행정부에 맡기더라도 위임의 범위와 기준이 분명해야 합니다.'],
  ['평등권 심사', '비교할 집단이 무엇인지, 다르게 대우한 이유가 정당한지, 차별의 정도가 지나치지 않은지 따져봅니다.'],
  ['적법절차', '국가가 권리나 지위에 큰 영향을 주는 조치를 할 때 정해진 절차와 공정한 기회를 보장해야 한다는 원리입니다.'],
  ['헌법불합치', '법률이 헌법에 어긋난다고 판단하면서도 법적 공백을 피하기 위해 일정 기간 해당 법을 적용하고 입법 개선을 요구하는 결정입니다.'],
  ['탄핵심판', '헌법재판소가 고위공직자의 헌법·법률 위반과 파면 여부를 판단하는 절차입니다. 형사재판과 구별됩니다.']
];

const steps = ['사건 소개', '나의 첫 판단', '사건 속으로', '헌법 자료', '판단 기준', '최종 판단', '결정과 이후'];
const homeScreen = document.querySelector('#home-screen');
const studyScreen = document.querySelector('#study-screen');
const drawer = document.querySelector('#constitution-drawer');
const drawerBackdrop = document.querySelector('#drawer-backdrop');
const stepContent = document.querySelector('#step-content');
const appState = { caseId: null, step: 0, choices: {}, judgments: {}, aiHistory: {}, aiQuota: {} };
let toastTimer;

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function currentCase() { return cases.find((item) => item.id === appState.caseId); }
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
function showScreen(screen) {
  homeScreen.classList.toggle('hidden', screen !== homeScreen);
  studyScreen.classList.toggle('hidden', screen !== studyScreen);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCases() {
  document.querySelector('#case-grid').innerHTML = cases.map((item) => `
    <button type="button" class="case-card" data-case="${item.id}">
      <span class="case-number">${item.no}</span><span class="case-info">
        <span class="case-tags"><span class="case-type ${item.id === 'assembly-zone' || item.id === 'impeachment' ? 'real' : 'sim'}">${item.label}</span></span>
        <h3>${item.short}</h3><p>${item.summary}</p><span class="case-article">헌법 ${item.articles.map((article) => `제${article.replace('-2','')}조${article.endsWith('-2') ? ' 제2항' : ''}`).join(' · ')}</span>
      </span><span class="case-arrow" aria-hidden="true">↗</span>
    </button>`).join('');
  document.querySelectorAll('[data-case]').forEach((button) => button.addEventListener('click', () => openCase(button.dataset.case)));
}

function openCase(id) {
  appState.caseId = id; appState.step = 0;
  const item = currentCase();
  document.querySelector('#study-title').textContent = item.title;
  document.querySelector('#study-kind').textContent = item.type.toUpperCase();
  const status = document.querySelector('#study-status');
  status.textContent = item.badge;
  status.classList.toggle('real', item.id === 'assembly-zone' || item.id === 'impeachment');
  renderStepNav(); renderStep(); showScreen(studyScreen);
}

function renderStepNav() {
  document.querySelector('#step-nav').innerHTML = steps.map((label, index) => `
    <button type="button" class="step-nav-item ${index === appState.step ? 'active' : ''} ${index < appState.step ? 'done' : ''}" data-step="${index}" ${index > appState.step ? `aria-label="${label} (이전 단계를 완료하면 열립니다)"` : ''}>
      <span class="step-number">${index < appState.step ? '✓' : String(index + 1).padStart(2, '0')}</span>${label}
    </button>`).join('');
  document.querySelectorAll('[data-step]').forEach((button) => button.addEventListener('click', () => {
    const index = Number(button.dataset.step);
    if (index <= appState.step) { appState.step = index; renderStepNav(); renderStep(); }
    else showToast('앞 단계부터 차근차근 진행해 주세요.');
  }));
}

function header(icon, title, description) {
  return `<div class="step-heading"><span class="step-icon" aria-hidden="true">${icon}</span><div><h2>${title}</h2><p>${description}</p></div></div>`;
}
function callout(label, value) { return `<div class="callout"><small>${label}</small><strong>${value}</strong></div>`; }
function tags(items) { return `<div class="tag-row">${items.map((tag) => `<span class="concept-tag">${tag}</span>`).join('')}</div>`; }
function renderStep() {
  const item = currentCase();
  document.querySelector('#step-count').textContent = `STEP ${appState.step + 1} / ${steps.length}`;
  document.querySelector('#progress-label').textContent = steps[appState.step];
  document.querySelector('#progress-fill').style.width = `${((appState.step + 1) / steps.length) * 100}%`;
  document.querySelector('#prev-step').disabled = appState.step === 0;
  document.querySelector('#next-step').innerHTML = appState.step === steps.length - 1 ? '사건 목록으로 <span aria-hidden="true">↗</span>' : '다음 단계 <span aria-hidden="true">→</span>';
  document.querySelector('#next-step').dataset.finish = appState.step === steps.length - 1 ? 'true' : 'false';
  renderStepNav();
  const renderers = [renderIntro, renderFirstJudgment, renderFacts, renderSources, renderStandards, renderVerdict, renderOutcome];
  stepContent.innerHTML = renderers[appState.step](item);
  bindStepEvents();
}

function renderIntro(item) {
  return `${header('01', '사건 소개', '사건의 배경과 서로 충돌하는 권리를 먼저 확인합니다.')}
    <div class="notice-box"><strong>${item.title}</strong><br>${item.intro}</div>
    <div class="callout-grid">${callout('핵심 쟁점', item.issue)}${callout('사건 유형', item.type)}</div>
    ${tags(item.rights)}
    <div class="notice-box"><strong>사건 안내</strong><br>${item.fictional}</div>
    <p class="small-note">실명, 학교명, 연락처 등 개인 정보를 입력하지 마세요. 이 활동은 수업용 헌법 학습이며 실제 법률 상담이 아닙니다.</p>`;
}

function renderFirstJudgment(item) {
  const saved = appState.judgments[item.id] || {};
  return `${header('02', '학습 전, 나의 판단', '자료를 더 보기 전에 현재 생각을 기록해 보세요. 나중에 바뀌어도 괜찮습니다.')}
    <div class="notice-box">지금 판단은 정답이 아닙니다. <strong>내가 중요하게 생각한 권리와 이유</strong>를 남겨 두고, 마지막 단계에서 다시 비교합니다.</div>
    <div class="input-block"><label>현재 나의 판단</label><div class="inline-choice">${['제한은 정당하다', '제한이 과도하다', '추가 자료를 확인하고 판단하겠다'].map((choice) => `<button type="button" class="choice-chip ${saved.first === choice ? 'selected' : ''}" data-first="${choice}">${choice}</button>`).join('')}</div></div>
    <div class="input-block"><label for="first-reason">그렇게 생각한 이유</label><textarea id="first-reason" placeholder="예: 보호하려는 목적은 이해되지만, 다른 방법이 있었는지도 궁금하다.">${escapeHtml(saved.firstReason || '')}</textarea></div>
    <div class="notice-box"><strong>판단 근거를 저장했습니다.</strong><br>다음 단계에서 사건 자료와 헌법 조항을 확인한 뒤 생각이 달라졌는지 살펴보세요.</div>`;
}

function renderFacts(item) {
  const scene = item.scene;
  const saved = appState.judgments[item.id] || {};
  const revealed = Boolean(saved.answerRevealed);
  return `${header('03', item.id === 'assembly-zone' || item.id === 'impeachment' ? '실제 사건 속으로' : '가상 사건 역할극', '대화를 읽고 먼저 나만의 메모를 작성해 보세요. 자료와 판단 과정은 확인을 거친 뒤 공개됩니다.')}
    <section class="scene-board"><div class="scene-board-head"><span class="scene-kicker">CASE FILE · ROLE PLAY</span><h3>${escapeHtml(scene.label)}</h3><p>${escapeHtml(scene.note)}</p></div><div class="scene-turns">${scene.turns.map(([speaker, line], index) => `<article class="scene-turn"><div class="scene-speaker"><span>${String(index + 1).padStart(2, '0')}</span><strong>${escapeHtml(speaker)}</strong></div><p class="scene-line">“${escapeHtml(line)}”</p></article>`).join('')}</div><p class="scene-instruction">대화에서 사실과 주장, 아직 확인되지 않은 내용을 구분해 보세요. 판결은 자료를 더 살펴본 뒤 내려도 됩니다.</p></section>
    <div class="input-block"><label for="fact-note">나의 메모 — 발견한 단서와 현재 판단</label><textarea id="fact-note" placeholder="어떤 사실이 중요해 보이나요? 관련된 기본권이나 헌법 원리는 무엇일까요? 먼저 내 생각을 적어 보세요.">${escapeHtml(saved.factNote || '')}</textarea><p class="small-note">메모를 작성하면 정답 도출 과정을 확인할 수 있습니다. 이 활동에는 하나의 정답보다 근거를 연결하는 과정이 중요합니다.</p></div>
    ${!revealed ? `<div class="answer-gate"><button type="button" id="check-answer" class="primary-button answer-check" ${saved.factNote?.trim() ? '' : 'disabled'}>정답 확인해보기</button>${saved.answerPrompted ? `<section class="answer-confirmation" id="answer-confirmation" role="alert"><strong>정말 정답을 확인하시겠습니까?</strong><p>작성한 메모를 다시 살펴보고, 확인을 선택하면 사건 자료와 가능한 판단 과정을 볼 수 있습니다.</p><div class="answer-actions"><button type="button" class="secondary-button" data-cancel-answer>메모로 돌아가기</button><button type="button" class="primary-button" data-confirm-answer>정답 도출 과정 보기</button></div></section>` : ''}</div>` : renderAnswerDerivation(item)}
    ${renderAiBox(item, 'facts')}`;
}

function renderAnswerDerivation(item) {
  const scene = item.scene;
  const isActual = item.id === 'assembly-zone' || item.id === 'impeachment';
  return `<section class="answer-derivation" id="answer-derivation" aria-live="polite"><div class="answer-derivation-head"><span class="scene-kicker">REASONING GUIDE</span><h3>정답 도출의 과정</h3><p>아래는 자료를 헌법 기준에 연결하는 한 가지 예시입니다. 가상 사건은 단일한 정답이 없고, 실제 사건도 요약된 자료 범위에서 살펴봅니다.</p></div>
    <div class="derivation-step"><span class="derivation-number">1</span><div><strong>역할극에서 찾을 수 있는 단서</strong><ul class="derivation-list">${scene.turns.map(([, , clue]) => `<li>${escapeHtml(clue)}</li>`).join('')}</ul></div></div>
    <div class="derivation-step"><span class="derivation-number">2</span><div><strong>사건 자료와 경과</strong><div class="data-list">${item.facts.map(([title, text], index) => `<div class="data-row"><span class="row-number">${String(index + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(title)}</strong><p>${escapeHtml(text)}</p></div></div>`).join('')}</div><div class="timeline derivation-timeline">${item.timeline.map(([date, title, text]) => `<div class="timeline-item"><time>${escapeHtml(date)}</time><strong>${escapeHtml(title)}</strong><p>${escapeHtml(text)}</p></div>`).join('')}</div></div></div>
    <div class="derivation-step"><span class="derivation-number">3</span><div><strong>적용할 헌법 조항과 판단 기준</strong><div class="derivation-rights">${item.articles.map((id) => callout(articles[id]?.[0] || `헌법 제${id}조`, articles[id]?.[1] || '헌법상 기준을 확인하세요.')).join('')}</div><ul class="derivation-list">${item.standards.map(([title, text]) => `<li><strong>${escapeHtml(title)}</strong> — ${escapeHtml(text)}</li>`).join('')}</ul></div></div>
    <div class="derivation-step"><span class="derivation-number">4</span><div><strong>${isActual ? '실제 사건의 결론' : '판단을 구성하는 방법'}</strong><div class="derivation-conclusion">${isActual ? `<strong>${escapeHtml(item.resultTitle)}</strong><p>${escapeHtml(item.actual)}</p><p>사실관계와 헌법상 기준을 연결해 실제 결론이 나온 이유를 검토해 보세요.</p>` : `<p>목적의 정당성, 수단의 적합성, 침해의 최소성, 법익의 균형성을 각각 사건 사실에 대입해 보세요. 대안이 있었는지, 제한으로 보호되는 이익과 제한되는 권리의 무게가 어떠한지가 핵심입니다.</p><ul class="derivation-list">${item.options.map(([title, desc]) => `<li><strong>${escapeHtml(title)}</strong> — ${escapeHtml(desc)}</li>`).join('')}</ul>`}</div></div></div>
    <p class="small-note">실제 판례의 결론을 그대로 외우기보다, 제시된 조항과 사실이 어떤 판단으로 이어지는지 설명해 보세요.</p></section>`;
}

function renderSources(item) {
  return `${header('04', '헌법 조항과 법률 확인', '사건과 직접 연결되는 조문을 찾아 기준을 세워봅니다.')}
    <div class="notice-box">조문을 읽을 때 <strong>① 누가 권리를 가지는지 ② 제한 근거가 있는지 ③ 제한의 한계가 무엇인지</strong> 표시해 보세요. 오른쪽 위의 자료 서랍에서 언제든 다시 확인할 수 있습니다.</div>
    <div class="callout-grid">${item.articles.map((id) => callout(articles[id]?.[0] || `헌법 제${id}조`, articles[id]?.[1] || '헌법상 기준을 확인하세요.')).join('')}</div>
    <h3 class="subheading">사건별 법률·공식 자료</h3><div class="source-links">${item.sources.map((source) => `<a class="source-link" href="${source.url}" target="_blank" rel="noopener noreferrer"><span>${source.label}<small class="source-org">${source.org}</small></span><span>원문 보기 ↗</span></a>`).join('')}</div>
    <div class="input-block"><label for="article-note">자료에서 찾은 핵심 근거</label><textarea id="article-note" placeholder="관련 조항의 어떤 표현이 사건 판단에 중요할까요?">${escapeHtml(appState.judgments[item.id]?.articleNote || '')}</textarea></div>
    ${renderAiBox(item, 'sources')}`;
}

function renderStandards(item) {
  const saved = appState.judgments[item.id] || {};
  return `${header('05', '판단 기준 적용', '기준별로 사건의 사실을 연결하고, 모르는 부분은 질문으로 확인합니다.')}
    ${item.standards.map(([title, text], index) => `<div class="standard-card"><div class="standard-top"><strong>${index + 1}. ${title}</strong><span>CHECK ${String(index + 1).padStart(2, '0')}</span></div><p>${text}</p><div class="input-block compact"><label class="sr-only" for="criterion-${index}">${title}에 대한 판단 근거</label><textarea id="criterion-${index}" data-criterion="${index}" placeholder="관련 사실이나 자료를 근거로 한 줄 이상 적어 보세요.">${escapeHtml(saved.criteria?.[index] || '')}</textarea></div></div>`).join('')}
    <div class="verdict-panel"><strong>내 판단의 방향</strong><p>한 가지 기준만 보고 결론 내리기보다, 목적·수단·대안·권리 침해의 정도를 함께 살펴보세요.</p></div>
    ${renderAiBox(item, 'standards')}`;
}

function renderVerdict(item) {
  const saved = appState.judgments[item.id] || {};
  return `${header('06', '최종 판단과 이유', '판결을 선택하고, 헌법 조항과 사실을 근거로 설명하세요.')}
    <div class="decision-options">${item.options.map(([title, desc]) => `<button type="button" class="decision-option ${saved.verdict === title ? 'selected' : ''}" data-verdict="${title}"><strong>${title}</strong><span>${desc}</span></button>`).join('')}</div>
    <div class="input-block"><label for="final-reason">나의 최종 판단 근거</label><textarea id="final-reason" placeholder="어떤 조항과 사실을 근거로 이 판단을 했나요? 대안이나 반대 의견도 함께 적어 보세요.">${escapeHtml(saved.finalReason || '')}</textarea></div>
    ${renderAiBox(item, 'verdict')}
    <div class="notice-box"><strong>판결 전에 점검</strong><br>나의 판단은 실제 결정과 다를 수 있습니다. 중요한 것은 조항과 확인된 사실을 연결해 설명하는 것입니다.</div>`;
}

function renderOutcome(item) {
  const saved = appState.judgments[item.id] || {};
  const first = saved.first || '아직 선택하지 않음';
  const verdict = saved.verdict || '아직 선택하지 않음';
  return `${header('07', '결정 결과와 이후 변화', '나의 판단과 실제 법·정책 상태를 비교합니다.')}
    <div class="result-banner"><span class="result-label">${item.badge.toUpperCase()}</span><h3>${item.resultTitle}</h3><p>${item.actual}</p></div>
    <div class="compare-grid"><div class="compare-card"><small>학습 전 나의 판단</small><strong>${escapeHtml(first)}</strong><p>${escapeHtml(saved.firstReason || '이유를 기록하지 않았습니다.')}</p></div><div class="compare-card"><small>자료 확인 뒤 나의 판단</small><strong>${escapeHtml(verdict)}</strong><p>${escapeHtml(saved.finalReason || '최종 판단 근거를 기록하지 않았습니다.')}</p></div></div>
    <div class="notice-box"><strong>이후 사건 진행·제도 변화</strong><br>${item.after}</div>
    <div class="input-block"><label for="reflection">돌아보기: 새롭게 알게 된 점 또는 생각이 바뀐 이유</label><textarea id="reflection" placeholder="헌법 조항이나 자료를 확인한 뒤 무엇이 달라졌나요?">${escapeHtml(saved.reflection || '')}</textarea></div>
    <div class="source-links">${item.sources.map((source) => `<a class="source-link" href="${source.url}" target="_blank" rel="noopener noreferrer"><span>${source.label}<small class="source-org">${source.org}</small></span><span>원문 보기 ↗</span></a>`).join('')}</div>`;
}

function readQuota(item) { return appState.aiQuota[item.id] ||= {}; }
function renderAiBox(item, stage) {
  const quota = readQuota(item, stage);
  const stageCount = quota[stage] || 0;
  const total = Object.values(quota).reduce((sum, value) => sum + Number(value || 0), 0);
  const history = appState.aiHistory[`${item.id}:${stage}`] || [];
  const disabled = stageCount >= 2 || total >= 8;
  const id = `chat-${item.id}-${stage}`;
  const prompts = item.aiPrompts.map((prompt) => `<button type="button" class="prompt-button" data-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>`).join('');
  return `<section class="ai-card" data-chat="${id}" data-stage="${stage}"><div class="ai-card-head"><div class="ai-title"><span class="ai-avatar">문</span><span><strong>공식 자료 길잡이</strong><small>사건 자료 기반 답변 · 공식 검색 연결</small></span></div><span class="quota">이 단계 ${Math.max(0,2-stageCount)}/2 · 전체 ${Math.max(0,8-total)}/8</span></div>
    <p class="ai-disclaimer">질문과 답변은 이 기기에서 처리하며, 답변에 쓸 사건 자료를 실시간으로 가져오지는 않습니다. 사건 자료에서 근거를 찾지 못하면 헌법재판소·국가법령정보센터의 공식 검색 페이지를 연결합니다. 검색하려면 새 창에서 질문을 직접 입력해 주세요. 질문 한도는 실제 제출한 질문에만 적용되고 페이지를 새로 열면 초기화됩니다. 이름·학교명 등 개인정보는 입력하지 마세요.</p>
    <div class="chat-log" id="${id}-log">${history.map(renderGuideTurn).join('')}</div>
    <form class="chat-form" data-chat-form="${id}"><label class="sr-only" for="${id}-input">헌법 도우미에게 질문하기</label><input id="${id}-input" maxlength="500" autocomplete="off" placeholder="생각이나 질문을 입력해 보세요" ${disabled ? 'disabled' : ''}/><button type="submit" ${disabled ? 'disabled' : ''}>질문하기</button></form><div class="chat-prompts">${prompts}</div></section>`;
}

function renderGuideTurn(turn) {
  const source = turn.source && typeof turn.source === 'object'
    ? `<a class="bubble-source" href="${turn.source.url}" target="_blank" rel="noopener noreferrer">${turn.search ? '공식 검색 열기: ' : '관련 공식 자료: '}${escapeHtml(turn.source.label)} ↗</a>`
    : turn.source ? `<span class="bubble-source">근거 자료: ${escapeHtml(turn.source)}</span>` : '';
  return `<div class="chat-bubble ${turn.role === 'student' ? 'student' : ''}">${escapeHtml(turn.text)}${source}${turn.followUp ? `<span class="bubble-source">이어 생각해 볼 질문: ${escapeHtml(turn.followUp)}</span>` : ''}</div>`;
}

function bindStepEvents() {
  const item = currentCase();
  document.querySelectorAll('[data-first]').forEach((button) => button.addEventListener('click', () => {
    const saved = appState.judgments[item.id] ||= {};
    saved.first = button.dataset.first; saved.firstReason = document.querySelector('#first-reason')?.value || saved.firstReason || '';
    renderStep();
  }));
  document.querySelectorAll('[data-verdict]').forEach((button) => button.addEventListener('click', () => {
    const saved = appState.judgments[item.id] ||= {};
    saved.verdict = button.dataset.verdict; saved.finalReason = document.querySelector('#final-reason')?.value || saved.finalReason || '';
    renderStep();
  }));
  const saveText = (selector, key) => document.querySelector(selector)?.addEventListener('input', (event) => {
    const saved = appState.judgments[item.id] ||= {}; saved[key] = event.target.value;
  });
  saveText('#first-reason', 'firstReason'); saveText('#fact-note', 'factNote'); saveText('#article-note', 'articleNote'); saveText('#final-reason', 'finalReason'); saveText('#reflection', 'reflection');
  document.querySelector('#fact-note')?.addEventListener('input', (event) => {
    const button = document.querySelector('#check-answer');
    if (button) button.disabled = !event.target.value.trim();
  });
  document.querySelector('#check-answer')?.addEventListener('click', () => {
    const saved = appState.judgments[item.id] ||= {};
    saved.answerPrompted = true;
    renderStep();
    document.querySelector('#answer-confirmation')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.querySelectorAll('[data-cancel-answer]').forEach((button) => button.addEventListener('click', () => {
    const saved = appState.judgments[item.id] ||= {};
    saved.answerPrompted = false;
    renderStep();
    document.querySelector('#fact-note')?.focus();
  }));
  document.querySelectorAll('[data-confirm-answer]').forEach((button) => button.addEventListener('click', () => {
    const saved = appState.judgments[item.id] ||= {};
    saved.answerPrompted = false;
    saved.answerRevealed = true;
    renderStep();
    document.querySelector('#answer-derivation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.querySelectorAll('[data-clue]').forEach((button) => button.addEventListener('click', () => {
    const clue = item.scene.turns[Number(button.dataset.clue)]?.[2];
    const textarea = document.querySelector('#fact-note');
    if (!clue || !textarea) return;
    const saved = appState.judgments[item.id] ||= {};
    const clueText = clue.replace(/^단서\s*\d+\s*[·:：-]?\s*/, '');
    const note = `단서 ${Number(button.dataset.clue) + 1}: ${clueText}`;
    if ((saved.factNote || '').includes(note)) { showToast('이미 메모에 담은 단서입니다.'); return; }
    textarea.value = `${textarea.value.trim()}${textarea.value.trim() ? '\n' : ''}${note}`;
    saved.factNote = textarea.value;
    showToast('단서를 판단 메모에 추가했습니다.');
  }));
  document.querySelectorAll('[data-criterion]').forEach((textarea) => textarea.addEventListener('input', () => {
    const saved = appState.judgments[item.id] ||= {}; saved.criteria ||= []; saved.criteria[Number(textarea.dataset.criterion)] = textarea.value;
  }));
  document.querySelectorAll('[data-chat-form]').forEach((form) => form.addEventListener('submit', (event) => { event.preventDefault(); askGuide(form); }));
  document.querySelectorAll('[data-prompt]').forEach((button) => button.addEventListener('click', () => {
    const form = button.closest('.ai-card').querySelector('.chat-form');
    const input = form.querySelector('input'); input.value = button.dataset.prompt; askGuide(form);
  }));
}

async function askGuide(form) {
  const item = currentCase();
  const card = form.closest('.ai-card');
  const stage = card.dataset.stage;
  const input = form.querySelector('input');
  const question = input.value.trim();
  if (!question) { showToast('먼저 생각이나 질문을 적어 주세요.'); input.focus(); return; }
  if (/\b\d{2,3}[- ]?\d{3,4}[- ]?\d{4}\b/.test(question) || question.includes('@')) { showToast('개인정보는 입력하지 말고 질문을 바꿔 주세요.'); input.focus(); return; }
  const quota = readQuota(item);
  const total = Object.values(quota).reduce((sum, value) => sum + Number(value || 0), 0);
  if ((quota[stage] || 0) >= 2 || total >= 8) { showToast('이 사건의 질문 횟수 한도에 도달했습니다.'); renderStep(); return; }
  quota[stage] = (quota[stage] || 0) + 1;
  appState.aiQuota[item.id] = quota;
  const historyKey = `${item.id}:${stage}`;
  const history = appState.aiHistory[historyKey] ||= [];
  history.push({ role: 'student', text: question });
  input.value = ''; input.disabled = true; form.querySelector('button').disabled = true;
  const log = card.querySelector('.chat-log');
  log.innerHTML = history.map(renderGuideTurn).join('') + '<div class="chat-bubble" id="thinking-bubble">사건 자료에서 관련 근거를 찾고 있어요…</div>';
  const reply = offlineGuide(item, question, stage);
  history.push({ role:'guide', ...reply });
  renderStep();
  const updatedLog = document.querySelector(`#chat-${item.id}-${stage}-log`);
  updatedLog?.scrollIntoView({ behavior:'smooth', block:'nearest' });
}

function offlineGuide(item, question, stage) {
  const stopWords = new Set(['그','이','저','것','수','좀','뭐','뭐야','무엇','어떻게','왜','어떤','하는','해','돼','되','인가','일','일은','대해','에서','에게','그리고','또','정말','까요','주세요']);
  const normalize = (value) => value.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/)
    .map((word) => word.replace(/(으로는|에서는|에게는|으로|에서|에게|한테|부터|까지|처럼|보다|하고|이며|이고|은|는|이|가|을|를|의|에|와|과|도|만|요|야)$/u, ''))
    .filter((word) => word.length > 1 && !stopWords.has(word));
  const terms = normalize(question);
  const asksForGeneralRole = /(하는\s*일|무슨\s*일|어떤\s*일을|역할|기능|담당\s*업무|무슨\s*업무)/u.test(question);
  const candidates = [
    ...item.facts.map(([title, text]) => ({ kind:'사건 사실', title, text })),
    ...item.legal.map(([title, text]) => ({ kind:'법·조항', title, text })),
    ...item.standards.map(([title, text]) => ({ kind:'판단 기준', title, text }))
  ];
  const matches = candidates.map((candidate) => {
    const words = new Set(normalize(`${candidate.title} ${candidate.text}`));
    const matchedTerms = terms.filter((term) => words.has(term));
    const score = matchedTerms.reduce((total, term) => total + (term.length > 3 ? 2 : 1), 0);
    return { ...candidate, score, matchedTerms };
  }).sort((a,b) => b.score-a.score);
  const best = matches[0];
  // A passing mention is not enough to answer a general role/function question.
  // The case materials only say that the school committee reviews educational
  // materials; they do not explain the committee's general duties.
  const hasExplicitRoleExplanation = best && /(역할|기능|업무|담당|권한|구성|선임|심의·의결|심의하고|의결한다)/u.test(`${best.title} ${best.text}`);
  const match = best?.score >= 2 && (!asksForGeneralRole || hasExplicitRoleExplanation) ? best : null;
  if (!match) {
    return {
      text: asksForGeneralRole
        ? '질문은 기관의 일반적인 역할을 묻고 있지만, 현재 사건 자료에는 그 역할을 설명하는 근거가 없습니다. 비슷한 단어가 포함된 조항을 답으로 연결하지 않겠습니다. 아래 공식 검색 페이지에서 질문을 직접 입력해 확인해 주세요.'
        : '현재 선택한 사건 자료에서 질문과 직접 연결되는 근거를 찾지 못했습니다. 비슷한 단어가 있다는 이유만으로 다른 내용을 답으로 연결하지 않겠습니다. 아래 공식 검색 페이지에서 질문을 직접 입력해 확인해 주세요.',
      source: /판례|헌재|위헌|결정례|헌법소원|심판/u.test(question)
        ? { label:'헌법재판소 지능형 통합검색', url:'https://isearch.ccourt.go.kr/main.do' }
        : { label:'국가법령정보센터 통합검색', url:'https://www.law.go.kr/' },
      search:true,
      followUp:'질문이 현재 사건의 어떤 사실이나 헌법 기준과 연결되는지 구체화해 볼까요?'
    };
  }
  const sourceKeywords = {
    'learning-data': [['개인정보','개인정보 보호법'], ['교육자료','초·중등교육법 제29조의2'], ['헌법','대한민국 헌법']],
    'school-violence': [['학교폭력','학교폭력예방법'], ['교육부','교육부 대입 자료'], ['헌법','대한민국 헌법']],
    'assembly-zone': [['집회','헌법재판소 결정'], ['헌법','대한민국 헌법'], ['법률','집회 및 시위에 관한 법률']],
    impeachment: [['탄핵','헌법재판소 결정'], ['헌법','대한민국 헌법'], ['국회','헌법재판소 결정']]
  }[item.id] || [];
  const sourceTerm = sourceKeywords.find(([term]) => terms.includes(term));
  const source = item.sources.find((entry) => sourceTerm && entry.label.includes(sourceTerm[1])) || item.sources.find((entry) => {
    const text = `${entry.label} ${entry.org}`;
    return terms.some((term) => term.length > 2 && text.includes(term));
  }) || item.sources[0];
  const followUps = {
    '사건 사실':'이 자료에서 아직 확인되지 않은 사실은 무엇인가요? 그 사실이 달라지면 판단도 달라질까요?',
    '법·조항':'이 조항이 보장하는 권리와 제한의 조건을 사건의 어떤 사실에 연결할 수 있을까요?',
    '판단 기준':'이 기준을 뒷받침하는 사실과 반대하는 사실을 각각 하나씩 찾아 비교해 볼까요?'
  };
  const opening = `질문과 연결되는 ${match.kind} 자료로 「${match.title}」을 찾았습니다. ${match.text}`;
  const nudge = stage === 'verdict'
    ? ' 최종 결론을 정하기 전에 이 근거가 다른 관점에서도 설득력 있는지 검토해 보세요.'
    : ' 이 자료는 하나의 판단 근거이며, 결론을 대신하지 않습니다.';
  return { text:opening+nudge, source:source ? { label:source.label, url:source.url } : null, followUp:followUps[match.kind] };
}

function moveStep(direction) {
  if (direction === 1 && appState.step === 5 && !appState.judgments[currentCase().id]?.verdict) { showToast('최종 판단을 선택한 뒤 다음 단계로 가세요.'); return; }
  appState.step = Math.max(0, Math.min(steps.length - 1, appState.step + direction));
  renderStep(); window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDrawer(tab = 'articles') {
  const item = currentCase();
  const content = document.querySelector('#drawer-content');
  if (tab === 'articles') {
    const ids = item ? item.articles : Object.keys(articles);
    content.innerHTML = ids.map((id) => { const data = articles[id]; return data ? `<div class="ref-card"><span class="ref-label">대한민국 헌법</span><h3>${data[0]}</h3><p>${data[1]}</p></div>` : ''; }).join('') + `<div class="ref-card"><span class="ref-label">원문</span><h3>대한민국 헌법 전체 보기</h3><p>조문 문구와 다른 헌법 조항을 국가법령정보센터에서 확인할 수 있습니다.</p><a href="https://www.law.go.kr/법령/대한민국헌법" target="_blank" rel="noopener noreferrer">헌법 원문 열기 ↗</a></div>`;
  } else if (tab === 'concepts') {
    const wanted = item?.id === 'impeachment' ? ['법률유보·의회유보','적법절차','탄핵심판'] : item?.id === 'school-violence' ? ['비례의 원칙','평등권 심사','적법절차'] : ['비례의 원칙','법률유보·의회유보','헌법불합치'];
    content.innerHTML = concepts.filter(([name]) => wanted.some((term) => name.includes(term.split('·')[0]) || term.includes(name))).map(([name, text]) => `<div class="ref-card"><span class="ref-label">핵심 개념</span><h3>${name}</h3><p>${text}</p></div>`).join('');
  } else {
    content.innerHTML = item ? item.sources.map((source) => `<div class="ref-card"><span class="ref-label">${source.org}</span><h3>${source.label}</h3><p>사건 판단에 직접 연결되는 공식 원문 또는 기관 자료입니다.</p><a href="${source.url}" target="_blank" rel="noopener noreferrer">자료 열기 ↗</a></div>`).join('') : '<div class="ref-card"><h3>사건을 선택해 주세요</h3><p>사건 선택 후 관련 공식 자료가 표시됩니다.</p></div>';
  }
}

function openDrawer(tab = 'articles') {
  renderDrawer(tab); drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false'); drawerBackdrop.classList.remove('hidden');
  document.querySelectorAll('.drawer-tabs button').forEach((button) => { const active = button.dataset.tab === tab; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); });
  document.querySelector('#close-drawer').focus();
}
function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); drawerBackdrop.classList.add('hidden'); }

document.querySelector('#back-to-cases').addEventListener('click', () => showScreen(homeScreen));
document.querySelector('#brand-home').addEventListener('click', (event) => { event.preventDefault(); closeDrawer(); showScreen(homeScreen); });
document.querySelector('#prev-step').addEventListener('click', () => moveStep(-1));
document.querySelector('#next-step').addEventListener('click', () => {
  if (document.querySelector('#next-step').dataset.finish === 'true') { closeDrawer(); showScreen(homeScreen); return; }
  moveStep(1);
});
document.querySelector('#open-constitution').addEventListener('click', () => openDrawer('articles'));
document.querySelector('#rail-constitution').addEventListener('click', () => openDrawer('articles'));
document.querySelector('#close-drawer').addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);
document.querySelectorAll('.drawer-tabs button').forEach((button) => button.addEventListener('click', () => openDrawer(button.dataset.tab)));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeDrawer(); });
renderCases();

