const cases = [
  {
    id: 'climate-transition', no: '01', label: '헌법 원리 기반 모의사건', badge: '모의 헌법사건', title: '기후위기 대응을 이유로 특정 산업·지역에 더 큰 제한을 둘 수 있을까?', short: '산들시 고배출 산업의 단계적 가동 제한안',
    summary: '환경 보호와 재산권·직업의 자유를 어떻게 조정할까요?',
    intro: '가상의 산들시는 탄소중립 계획을 추진하며 시내 산업단지의 시멘트 공장과 철강 공장에 2028년부터 가동시간을 매년 줄이는 조례안을 검토합니다. 시는 온실가스 감축과 주민의 건강·환경 보호를 이유로 들지만, 해당 지역의 사업자와 노동자는 생업과 재산권에 큰 영향을 준다고 문제를 제기합니다.',
    scene: {"label":"교육용 역할극 · 산들시 탄소전환 공청회","note":"산들시와 조례안, 등장인물은 가상입니다. 각 발언에 대한 반론과 확인할 자료를 찾아보세요.","turns":[["시 환경 담당자","2028년부터 시멘트·철강 공장의 가동시간을 단계적으로 줄이는 안을 검토합니다. 지역 탄소중립 목표를 맞추려면 큰 배출원부터 살펴야 합니다.","시가 제시한 목표와 규제 권한은 어떤 관계인가요?"],["공장 운영자","큰 배출원이라는 이유는 이해합니다. 그런데 이미 투자한 설비와 납품 계약은 어떻게 합니까? 다른 지역 공장으로 생산이 옮겨가면 감축 효과도 달라집니다.","설비·계약 손실과 지역 밖 생산 이전을 구분해 보세요."],["주민 대표","계약 부담은 알지만 공장 주변 주민도 생활환경을 걱정합니다. 가동시간을 그대로 두자는 말이라면 배출을 줄일 다른 방법을 제시해 주세요.","주민이 보호하려는 이익과 사업자의 부담을 비교하세요."],["공장 운영자","가동시간 대신 사업장별 배출량 기준을 적용할 수 있지 않을까요? 설비를 개선한 공장도 같은 시간만큼 줄여야 하는 이유가 궁금합니다.","대안이 같은 감축 효과를 낼 수 있는지 확인하세요."],["시 환경 담당자","사업장별 기준도 검토할 수 있습니다. 다만 시가 가진 감축 예측은 산업단지 전체 수치입니다. 개별 공장의 비용과 감축량은 더 공개해야 합니다.","전체 예측과 사업장별 자료의 차이를 찾으세요."],["노동자 대표","자료를 공개한다면 고용 영향도 포함해 주세요. 공장 운영자만의 손실 문제가 아닙니다. 교대근무와 협력업체 일감도 바뀔 수 있습니다.","누가 어떤 부담을 지게 되는지 살펴보세요."],["주민 대표","고용 지원도 필요합니다. 그렇다고 감축을 계속 미룰 수는 없어요. 전환 기간을 두면 주민이 기다려야 하는 부담은 얼마나 커질까요?","시행 시기와 환경·고용 부담의 관계를 살펴보세요."],["노동자 대표","기한을 없애자는 뜻은 아닙니다. 설비 전환 일정과 재교육 지원을 묶으면 감축 목표를 지키면서 일자리 충격을 줄일 수 있을지 비교해 주세요.","전환 지원이 대안의 효과와 부담에 미치는 영향을 확인하세요."],["공장 운영자","다른 업종에는 같은 제한이 없는데 왜 우리 두 업종만 대상입니까? 배출량이 비슷한 사업장에도 같은 기준이 적용되는지 알고 싶습니다.","비교할 업종과 차이를 정당화할 자료를 찾아보세요."],["시 환경 담당자","대상 선정 이유와 법률상 권한, 예외 기준을 정리해 다시 논의하겠습니다. 오늘 제안된 배출량 기준과 고용 지원도 함께 검토하겠습니다.","조례 권한과 대안 비교에 필요한 자료를 메모하세요."]]},
    type: '모의사건 · 환경권과 경제적 자유', status: '가상 조례안 검토', rights: ['재산권', '직업의 자유', '환경권'], articles: ['23', '15', '35', '37-2'],
    issue: '기후위기 대응을 위해 특정 산업·지역에 더 큰 제한을 둘 수 있을까요? 제한의 법적 근거와 감축 효과, 부담의 형평성, 덜 제한적인 대안은 무엇일까요?',
    fictional: '사건 속 산들시, 산업단지, 사업자, 노동자와 조례안은 모두 가상입니다. 실제 지자체가 특정 산업의 가동시간을 이와 같이 제한하고 있다는 뜻이 아닙니다. 현행 헌법과 기후·환경 법률을 바탕으로 모의 심사를 합니다.',
    facts: [['시의 제안', '산들시는 산업단지 내 시멘트·철강 사업장의 연간 가동시간을 2028년부터 3년에 걸쳐 단계적으로 줄이는 조례안을 검토합니다.'], ['시의 근거', '시는 지역 탄소중립 계획과 온실가스 감축 예측치를 제시하지만, 사업장별 감축량과 비용 산정 자료는 공청회에서 추가 공개하기로 했습니다.'], ['사업자·노동자의 부담', '사업자들은 설비와 계약 손실을 우려하고, 노동자 대표는 고용 전환·지원 대책이 마련되지 않았다고 주장합니다.'], ['주민의 권리와 우려', '주민들은 기후위기와 건강한 환경을 보호할 필요가 있다고 말하지만, 시내 다른 배출원과 타 지역 사업장에는 같은 기준이 적용되지 않는다고 지적합니다.'], ['현행 제도의 배경', '현행 탄소중립·녹색성장 기본법은 지방자치단체가 지역 특성을 반영한 탄소중립 계획을 세우도록 합니다. 계획 수립 의무만으로 모든 종류의 사업장 가동 제한이 자동 허용되는 것은 아니므로, 개별 규제의 법률 근거와 권한을 별도로 살펴야 합니다.'], ['검토 가능한 대안', '사업장별 배출량 기준, 단계적 감축 일정, 저탄소 설비 지원, 배출허용기준 강화, 전환·고용 지원을 비교할 수 있습니다.'] ],
    timeline: [['2027. 3. (가상)', '탄소중립 계획 공개', '산들시가 산업 부문 온실가스 감축안을 포함한 지역계획 초안을 공개합니다.'], ['2027. 6. (가상)', '조례안 공청회', '사업자·노동자·주민이 제한의 필요성과 영향, 대안을 놓고 의견을 냅니다.'], ['2028. 1. (가상)', '시행 예정안', '조례안은 사업장 가동시간을 단계적으로 줄이는 방안을 담았으나, 사업장별 예외·지원 기준은 확정되지 않았습니다.'] ],
    legal: [['헌법 제15조', '모든 국민은 직업선택의 자유를 가집니다. 직업 활동을 과도하게 제한하는지 살펴봅니다.'], ['헌법 제23조', '재산권을 보장하며, 재산권의 내용·한계는 법률로 정하고 행사는 공공복리에 적합해야 합니다.'], ['헌법 제35조', '모든 국민의 건강하고 쾌적한 환경에서 생활할 권리와 환경 보전 노력 의무를 규정합니다.'], ['헌법 제37조 제2항', '기본권 제한은 국가안전보장·질서유지·공공복리를 위해 필요한 경우 법률로 해야 하며, 본질적 내용을 침해할 수 없습니다.'], ['기후위기 대응을 위한 탄소중립·녹색성장 기본법', '국가와 지방자치단체의 탄소중립 계획 수립·시행과 기후위기 대응 책무를 확인합니다.'], ['대기환경보전법 제16조', '법률이 정한 조건에서 시·도 또는 대도시는 조례로 국가 배출허용기준보다 강화된 기준을 정할 수 있습니다. 가상 조례가 어떤 구체적 법률 근거와 절차를 갖추는지 검토하세요.'] ],
    standards: [['목적의 정당성', '온실가스 감축과 환경권 보호는 정당한 목적일까요? 사업장 제한이 실제 기후위기 대응과 연결되는 자료가 있나요?'], ['수단의 적합성', '가동시간 제한이 배출량 감축에 얼마나 기여하나요? 감축량 추정과 다른 지역으로 생산이 옮겨가는 영향도 확인해야 할까요?'], ['침해의 최소성', '사업장별 배출량 기준, 저탄소 설비 지원, 단계적 시행, 예외 기준 등 덜 제한적인 대안이 있나요?'], ['법익의 균형성', '환경 보호의 공익과 사업자 재산권·직업의 자유, 노동자·지역사회의 부담 사이에 균형이 있나요?'] ],
    process: [['계획·조례안 검토', '지방자치단체는 탄소중립 계획과 지역 특성을 고려하되, 규제의 구체적 법률 근거와 권한을 확인합니다.'], ['영향 자료 확인', '사업장별 배출량·감축 효과·비용·고용 영향과 다른 지역·업종의 적용 기준을 확인합니다.'], ['대안과 의견 수렴', '사업자·노동자·주민 의견을 듣고 단계적 시행, 지원, 예외 등 대안을 비교합니다.'], ['헌법적 심사', '헌법 제15조·제23조·제35조와 제37조 제2항을 바탕으로 목적·수단·대안·이익 균형을 판단합니다. 이 사건은 실제 헌법재판소 사건이 아닌 모의사건입니다.'] ],
    options: [['조례안은 정당한 범위의 제한이다', '구체적 법률 근거와 과학적 감축 자료가 있고, 단계적 시행·지원·예외 기준을 갖춰 기본권 부담을 줄였다고 판단한다.'], ['현재 안은 기본권 제한이 과도하다', '사업장별 근거나 전환 대책 없이 일부 산업·지역만 일률적으로 제한해 직업의 자유와 재산권을 필요 이상으로 침해한다고 판단한다.'], ['추가 자료와 법적 근거 확인이 필요하다', '조례 제정 권한, 감축 효과, 배출량·고용 영향, 다른 업종·지역의 기준과 대안을 확인한 뒤 판단한다.'] ],
    resultTitle: '모의사건: 나의 헌법적 판단을 구성해 보세요', actual: '이 사건은 가상의 산들시 조례안에 대한 수업용 모의사건이며, 실제 헌법재판소의 위헌·합헌 판단은 없습니다. 기후 대응의 필요성만으로 제한이 자동 정당화되지는 않습니다. 구체적인 법률 근거, 감축 효과, 규제의 형평성, 대안, 보완 대책을 자료로 심사해야 합니다.',
    after: '모의 판결 뒤에는 지방의회가 조례안의 법률 근거·감축 효과·영향 평가·지원 대책을 보완하고, 주민·사업자·노동자 의견을 반영하는 후속 과정을 구성해 볼 수 있습니다. 실제 법적 분쟁이 발생한다면 구체적 처분과 법률에 따라 권리구제 절차가 달라질 수 있습니다.',
    sources: [{label:'대한민국헌법 제15조·제23조·제35조·제37조', url:'https://www.law.go.kr/법령/대한민국헌법', org:'국가법령정보센터'}, {label:'기후위기 대응을 위한 탄소중립·녹색성장 기본법', url:'https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&lsId=014152', org:'국가법령정보센터'}, {label:'대기환경보전법 제16조(배출허용기준)', url:'https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1028023351', org:'국가법령정보센터'}],
    aiPrompts: ['산들시 조례안의 법적 근거는 어디서 찾아야 할까요?', '가동시간 제한보다 덜 제한적인 대안을 비교해 주세요']
  },
  {
    id: 'school-violence', no: '02', label: '현행 제도 기반 모의사건', badge: '모의 헌법사건', title: '학교폭력 조치사항을 대입에 반영하는 것은 정당할까?', short: '학교폭력 조치사항과 대학 입학전형',
    summary: '피해학생 보호와 입시 공정성, 학생의 교육 기회는 어떻게 조화될까요?',
    intro: '학교폭력대책심의위원회가 한 학생에게 조치를 결정했고, 해당 내용이 학교생활기록부에 기록됐습니다. 학생은 사실관계와 조치가 충분히 검토되지 않았다고 주장합니다. 대학은 입학전형에서 학교폭력 조치사항을 반영합니다. 이 가상 사건에서 학생은 그 반영 기준이 지나치게 넓거나 불공정하다고 다툽니다.',
    scene: {"label":"교육용 역할극 · 입학전형 이의 검토 회의","note":"학생·대학·대화와 감점 기준은 가상입니다. 2026학년도 대입 반영 제도를 바탕으로 구성했습니다.","turns":[["지원 학생 지우","제 학생부에 학교폭력 조치가 기록됐습니다. 사실관계에 이의를 제기했는데 전형 전에 결과가 나올지 모르겠어요. 모든 조치를 같은 점수로 감점하는 건가요?","기록 상태와 불복 절차의 시점을 구분하세요."],["입학사정관","우리 대학은 조치 종류와 관계없이 같은 점수를 감점한다고 미리 공개했습니다. 지원자에게 동일한 기준을 적용해야 공정하다고 생각합니다.","사전 공개와 기준 자체의 공정성을 나누어 보세요."],["피해학생 보호 담당 교사","조치가 입시에 반영된다는 점은 폭력 예방과 피해학생 보호 취지를 알리는 데 중요합니다. 다만 피해학생의 사생활도 보호해야 합니다.","보호 목적과 개인정보 보호를 함께 확인하세요."],["지원 학생 지우","보호가 필요하다는 점은 이해해요. 하지만 조치 종류와 사안의 정도가 다른 학생에게 같은 감점을 주는 게 정말 공정한가요?","같은 대우가 합리적인지 비교할 기준을 찾아보세요."],["입학사정관","조치마다 대학이 다시 사실을 조사하기는 어렵습니다. 공식 기록과 공개된 기준을 활용하려는 이유입니다. 그렇다면 어느 차이를 반영해야 할까요?","대학의 확인 범위와 차등 반영 방식을 비교하세요."],["담임교사","대학이 처음부터 조사할 필요가 있다는 뜻은 아닙니다. 조치가 변경되면 학생부와 전형 자료를 언제 정정할 수 있는지 확인할 수 있을까요?","기록 정정과 전형 일정에 관한 자료를 살펴보세요."],["피해학생 보호 담당 교사","불복 중이라는 이유만으로 기록을 전부 무시하면 보호 취지가 약해질 수 있습니다. 피해학생에게 불필요한 정보 공개를 요구하지 않는 방법도 필요합니다.","불복 절차와 피해학생 보호가 충돌할 지점을 살펴보세요."],["지원 학생 지우","기록을 무조건 빼 달라는 건 아니에요. 조치의 경중과 변경 결과를 반영할 기회가 있는지 묻고 싶습니다.","학생이 요구하는 절차의 범위를 정리하세요."],["입학사정관","공개 기준의 일관성도 중요하지만 기록이 달라진 경우의 처리 방법도 확인해야겠군요. 조치별 차등 기준을 두면 어떤 장단점이 있을까요?","반영 의무와 대학별 구체적 기준을 구분하세요."],["담임교사","전형계획, 조치 종류, 불복 결과가 각각 무엇을 바꾸는지 자료를 모아 보겠습니다. 어느 권리와 공익이 관련되는지도 함께 살펴보죠.","헌법 조항과 사건 자료를 연결해 보세요."]]},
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
    scene: {"label":"판례 기반 역할극 · 공관 인근 집회 제한","note":"2021헌가1의 사실관계를 바탕으로 쟁점을 재구성했습니다. 아래 대사는 실제 당사자나 재판관의 발언을 인용한 것이 아닙니다.","turns":[["사건 기록 낭독자","2019년 12월 18일 국회의장 공관 정문 앞에서 참가자들이 구호를 외치고 피켓을 들었습니다. 당시 법은 공관 경계 100미터 이내 옥외집회를 금지했습니다.","사건의 행동과 당시 법의 제한 범위를 구분하세요."],["집회 참가자 관점","공관 근처라는 이유만으로 집회를 금지하면 의견을 전달할 기회가 줄어듭니다. 헌법은 집회의 자유를 보장하지 않나요?","헌법 제21조가 보장하는 자유를 찾아보세요."],["공관 보호 관점","공관은 국회의장의 직무와 생활이 이뤄지는 장소입니다. 출입과 평온을 보호하려면 일정한 거리 제한이 필요하다고 볼 수 있습니다.","보호 목적과 제한 범위를 따로 살펴보세요."],["집회 참가자 관점","출입을 막는 집회라면 제한을 검토할 수 있겠죠. 하지만 작은 집회도 실제 방해가 있는지 살피지 않고 금지해야 하나요?","집회 규모와 실제 방해 가능성을 확인하세요."],["공관 보호 관점","개별 위험을 미리 판단하기 어렵다는 우려도 있습니다. 시간이나 장소 조건만으로 공관 기능을 충분히 보호할 수 있을까요?","조건부 허용이라는 대안의 효과를 검토하세요."],["사건 기록 낭독자","경찰은 장소 이동을 요청했고 참가자들은 응하지 않았습니다. 이후 집시법 위반으로 기소됐고 법원은 법률 조항의 위헌 여부를 제청했습니다.","형사재판과 위헌법률심판의 관계를 살펴보세요."],["집회 참가자 관점","예방의 필요성은 이해하지만 위험이 낮은 경우의 예외도 검토해야 합니다. 장소만으로 처벌하는 범위가 필요한 정도인지 궁금합니다.","침해의 최소성과 법률 적용 범위를 비교하세요."],["공관 보호 관점","그렇다면 예외를 둘 때 어떤 기준으로 출입과 직무 수행의 위험을 판단할지 살펴봐야겠습니다. 공익과 집회의 자유를 함께 고려할 기준이 필요합니다.","공익과 자유의 균형을 판단할 자료를 정리하세요."]]},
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
    scene: {"label":"판례 기반 역할극 · 대통령 탄핵심판 쟁점 토론","note":"2024헌나8 공개 자료를 토대로 쟁점을 교육용으로 재구성했습니다. 실제 당사자·재판관의 발언을 인용한 대사가 아닙니다.","turns":[["기록관","2024년 12월 3일 비상계엄이 선포됐습니다. 국회는 다음 날 계엄 해제 요구를 의결했고, 12월 14일 대통령 탄핵소추안을 의결했습니다.","선포와 국회의 통제 절차를 시간순으로 정리하세요."],["대통령 측 주장 역할","국회와 정부의 갈등, 탄핵 추진과 예산 문제로 국정 운영이 어려웠다는 입장입니다. 이런 위기에 대응할 필요가 있었다고 설명합니다.","주장된 위기와 헌법 제77조의 요건을 비교하세요."],["국회 측 주장 역할","정치적 갈등이 있다는 사실만으로 국가비상사태의 요건이 충족되나요? 국회에는 계엄 해제를 요구할 헌법상 권한도 있습니다.","비상계엄의 요건과 국회의 권한을 찾아보세요."],["대통령 측 주장 역할","국정의 어려움이 얼마나 심각했는지도 판단해야 합니다. 선포의 목적과 당시 상황을 함께 살펴봐야 한다는 입장입니다.","목적에 관한 설명과 객관적 요건을 구분하세요."],["국회 측 주장 역할","국회 출입과 정치활동에 대한 통제는 국회의 헌법상 기능에 영향을 줍니다. 평상시 절차로 대응할 수 있었는지 살펴야 합니다.","국회 기능과 권력분립 원리를 연결하세요."],["기록관","포고령의 내용과 국회 출입 통제, 국무회의 절차 등이 심판 쟁점으로 제시됐습니다. 각 쟁점에서 확인된 사실과 당사자 설명을 나누어 보겠습니다.","사실 자료와 당사자의 법적 평가를 구분하세요."],["대통령 측 주장 역할","설령 일부 절차에 문제가 있었다고 보더라도 그 점이 곧바로 파면 사유가 되는지는 따로 판단해야 합니다. 위반의 내용과 영향을 살펴야 합니다.","위반 여부와 중대성 판단을 구분하세요."],["국회 측 주장 역할","국회의 통제 기능과 국민주권에 미친 영향은 중대성 판단에서 중요합니다. 개별 절차의 문제만 살펴서는 전체 영향을 놓칠 수 있습니다.","헌법질서에 미친 영향을 판단할 근거를 찾아보세요."],["심사 기준 검토 역할","헌법 제65조의 탄핵소추와 제111조의 탄핵심판을 연결해 봅시다. 어떤 위반이 인정되는지와 공직에서 파면할 정도인지를 어떻게 설명할 수 있을까요?","탄핵심판의 권한과 판단 기준을 정리하세요."],["기록관","양측이 제시한 설명을 헌법 조항과 대조해 보세요. 선포 요건, 국회의 통제, 위반의 중대성에 관해 추가로 확인할 자료를 적어 봅시다.","각 쟁점에 연결되는 자료를 메모하세요."]]},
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
  '15': ['제15조 · 직업의 자유', '모든 국민은 직업선택의 자유를 가집니다. 직업 활동을 제한하는 정도와 공익을 함께 살펴봅니다.'],
  '17': ['제17조 · 사생활의 비밀과 자유', '모든 국민은 사생활의 비밀과 자유를 침해받지 않습니다.'],
  '23': ['제23조 · 재산권', '재산권은 보장되며 그 내용과 한계는 법률로 정합니다. 재산권 행사는 공공복리에 적합해야 합니다.'],
  '21': ['제21조 · 표현·집회·결사의 자유', '모든 국민은 언론·출판의 자유와 집회·결사의 자유를 가집니다.'],
  '27': ['제27조 · 재판청구권', '모든 국민은 헌법과 법률이 정한 법관에 의해 재판을 받을 권리를 가집니다.'],
  '31': ['제31조 · 교육을 받을 권리', '모든 국민은 능력에 따라 균등하게 교육을 받을 권리를 가집니다.'],
  '35': ['제35조 · 환경권', '모든 국민은 건강하고 쾌적한 환경에서 생활할 권리를 가지며, 국가와 국민은 환경 보전을 위해 노력해야 합니다.'],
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

const introDetails = {
  "climate-transition": {
    "background": "가상의 산들시는 2028년부터 산업단지의 시멘트·철강 공장 가동시간을 3년에 걸쳐 줄이는 조례안을 검토합니다. 시는 지역 탄소중립 목표를 이유로 들었습니다. 공장 운영자와 노동자는 계약과 일자리에 미칠 영향을 걱정하고, 주민은 기후와 생활환경 보호를 요구합니다. 공청회 시점에는 사업장별 감축량과 비용 자료, 예외 및 지원 기준이 확정되지 않았습니다.",
    "note": "등장 주체와 조례안은 수업을 위한 가상 설정입니다.",
    "positions": [
      [
        "산들시 · 제한이 필요하다는 입장",
        "온실가스 배출이 큰 사업장의 가동시간을 단계적으로 줄여야 한다고 봅니다.",
        "지역 탄소중립 계획의 감축 목표와 예상 배출 감소량을 근거로 제시합니다. 헌법 제35조의 환경 보호와 공공복리를 강조합니다.",
        "계획만으로 가동 제한 권한이 생기는지, 실제 감축량이 얼마나 되는지 추가 확인이 필요합니다."
      ],
      [
        "공장 운영자 · 부담이 과도하다는 입장",
        "특정 업종과 지역에만 가동시간 제한을 두면 설비 이용과 납품 계약에 큰 손실이 생긴다고 주장합니다.",
        "기존 설비 투자와 납품 일정, 다른 배출원에 적용되는 기준의 차이를 근거로 듭니다. 헌법 제15조와 제23조의 직업의 자유와 재산권을 살펴볼 수 있습니다.",
        "사업장별 배출량 기준이나 저탄소 설비 지원으로도 같은 목표를 달성할 수 있는지 비교할 필요가 있습니다."
      ],
      [
        "노동자 대표 · 전환 대책을 요구하는 입장",
        "감축의 필요성은 인정하면서도 고용과 협력업체에 부담이 집중되는 점이 부당할 수 있다고 봅니다.",
        "가동시간이 줄면 근무와 소득이 영향을 받을 수 있고, 전환·고용 지원 기준이 아직 정해지지 않았다는 점을 듭니다.",
        "유예기간과 재교육·고용 지원이 부담을 얼마나 줄일 수 있을까요?"
      ],
      [
        "인근 주민 · 환경 보호를 요구하는 입장",
        "지역의 환경 부담을 줄일 실질적인 조치가 필요하다고 주장합니다.",
        "폭염과 대기오염을 함께 우려하며 건강하고 쾌적한 환경에서 살 권리를 근거로 듭니다.",
        "온실가스 감축 효과와 지역 대기질 개선 효과를 구분하고 다른 대안도 확인해 보세요."
      ]
    ],
    "question": "제한 권한의 법적 근거가 무엇인지, 같은 감축 효과를 내는 덜 제한적인 방법이 있는지 비교해 보세요."
  },
  "school-violence": {
    "background": "가상의 지원 학생 지우는 학교폭력 조치를 받아 그 내용이 학생부에 기록됐습니다. 지우는 사실관계와 조치의 경중을 다투고 있습니다. 지원한 대학은 사전에 공개한 전형 기준에 따라 조치 종류와 관계없이 같은 점수를 감점하도록 했습니다. 조치에 관한 불복 절차가 입학전형 전에 끝날지는 아직 알 수 없습니다.",
    "note": "2026학년도 대입 반영 제도를 바탕으로 구성한 모의사건입니다. 학생과 대학의 일률적 감점 기준은 가상입니다.",
    "positions": [
      [
        "지원 학생 · 일률적 감점이 부당하다는 입장",
        "피해학생 보호의 필요성은 이해하지만 조치 종류를 구분하지 않는 감점이 교육 기회를 과도하게 제한할 수 있다고 봅니다.",
        "조치의 경중과 사실관계에 다툼이 있고 불복 결과가 전형 전에 반영되지 않을 수 있다는 점을 듭니다. 헌법 제11조와 제31조를 비교할 수 있습니다.",
        "어떤 조치를 같은 점수로 반영하는지, 기록이 바뀌면 어떻게 처리하는지 확인해야 합니다."
      ],
      [
        "대학 · 전형 기준을 적용하는 입장",
        "학교폭력 조치사항을 대입에 반영하고 공개된 기준을 일관되게 적용해야 공정하다고 봅니다.",
        "2026학년도부터 조치사항 반영이 의무화됐고 이 가상 대학은 반영 방식을 미리 공개했다는 점을 듭니다.",
        "사전 공개만으로 조치의 경중을 전혀 구분하지 않는 방식이 정당한지 살펴보세요."
      ],
      [
        "피해학생 보호 관점 · 재발 방지를 중시하는 입장",
        "조치가 실제로 반영되어야 폭력 예방과 피해학생 보호라는 목적을 살릴 수 있다고 봅니다.",
        "학교폭력예방법의 피해학생 보호와 가해학생 선도·교육 취지를 근거로 듭니다.",
        "피해학생의 보호를 유지하면서도 사실 확인과 불복 결과를 반영할 방법이 있을까요?"
      ]
    ],
    "question": "반영 의무와 구체적인 감점 방식은 어떻게 다른가요? 조치 종류와 절차를 고려하면 판단이 달라질까요?"
  },
  "assembly-zone": {
    "background": "2019년 12월 18일 국회의장 공관 정문 앞에서 집회 참가자들이 구호를 외치고 피켓을 들었습니다. 참가자들은 경찰의 장소 이동 요청에 응하지 않았고, 집회 및 시위에 관한 법률 위반으로 기소됐습니다. 당시 법은 공관 경계 100미터 이내의 옥외집회를 예외 없이 금지했습니다. 형사재판을 맡은 법원은 해당 조항의 위헌 여부를 헌법재판소에 제청했습니다.",
    "note": "2021헌가1 사건의 사실을 요약했습니다. 아래 입장은 사건의 쟁점을 이해하기 위한 관점별 정리입니다. 결정 결과는 마지막 단계에서 확인합니다.",
    "positions": [
      [
        "집회 참가자 관점 · 일괄 금지가 부당하다는 입장",
        "공관 근처라는 이유만으로 집회를 금지하면 집회의 자유를 지나치게 제한할 수 있다고 봅니다.",
        "헌법 제21조의 집회의 자유를 근거로, 집회 규모나 실제 업무 방해 가능성을 따지지 않는 당시 법의 범위를 문제 삼을 수 있습니다.",
        "공관 출입이나 업무에 실제로 어떤 위험이 있었는지와 장소 제한의 범위를 구분해 보세요."
      ],
      [
        "공관 보호 관점 · 장소 제한이 필요하다는 입장",
        "국회의장 공관의 기능과 안전, 거주자의 평온을 보호할 필요가 있다고 봅니다.",
        "공관 출입과 직무 수행에 지장을 줄 수 있는 상황을 예방한다는 공익을 근거로 듭니다. 헌법 제37조 제2항의 공공복리를 연결해 볼 수 있습니다.",
        "위험이 낮은 집회에도 같은 금지가 필요한지, 시간·장소 조건을 두는 대안은 없는지 확인해 보세요."
      ]
    ],
    "question": "공관 보호라는 목적과 모든 집회를 금지하는 수단을 각각 평가하면 어떤 차이가 있나요?"
  },
  "impeachment": {
    "background": "2024년 12월 3일 대통령이 비상계엄을 선포했고 계엄사령부 포고령이 발표됐습니다. 국회 출입이 통제된 가운데 12월 4일 국회는 계엄 해제 요구 결의를 가결했습니다. 이후 12월 14일 국회가 대통령 탄핵소추안을 의결했고 헌법재판소에서 탄핵심판이 진행됐습니다. 쟁점은 계엄 선포와 집행이 헌법상 요건과 권한의 한계를 지켰는지, 위반이 인정된다면 그 정도가 파면을 정당화하는지였습니다.",
    "note": "2024헌나8의 공개 기록을 바탕으로 쟁점별 주장을 요약했습니다. 직접 인용문은 아니며, 결정 결과는 마지막 단계에서 확인합니다.",
    "positions": [
      [
        "대통령 측 · 계엄 선포의 필요성을 주장",
        "국회와 정부의 정치적 갈등, 탄핵 추진과 예산 문제 등으로 국정이 어려웠고 비상 대응이 필요했다고 주장했습니다.",
        "국정 운영의 어려움과 선포의 목적을 들어 헌법 제77조의 계엄 권한 행사를 설명했습니다. 이 주장과 법이 정한 객관적 요건이 일치하는지 따져야 합니다.",
        "전시·사변에 준하는 국가비상사태가 실제로 있었는지, 평상시 헌법 절차로 대응할 수 없었는지 확인해 보세요."
      ],
      [
        "국회 측 · 헌법 위반을 주장",
        "계엄 선포와 국회 활동 제한 등이 헌법이 정한 권한의 한계를 벗어났으며 탄핵 사유가 된다고 주장했습니다.",
        "헌법 제77조의 계엄 요건과 국회의 해제 요구권, 제65조의 탄핵소추 절차를 근거로 들었습니다. 국회 활동 통제가 권력분립에 미친 영향을 문제 삼았습니다.",
        "포고령 내용과 국회 활동에 미친 영향, 절차 준수 여부를 자료에서 확인해 보세요."
      ],
      [
        "헌법적 심사 관점 · 파면 기준을 검토",
        "헌법·법률 위반 여부와 파면을 정당화할 정도의 중대성을 차례로 판단해야 합니다.",
        "헌법 제65조와 제111조에 따른 탄핵심판은 공직자의 헌법상 책임을 다루는 절차입니다. 국민주권과 권력분립 원리도 판단과 연결됩니다.",
        "위반의 내용과 헌법질서에 미친 영향을 구분해 보세요. 이 항목은 심사 관점이며 당사자 주장이 아닙니다."
      ]
    ],
    "question": "계엄의 선포 요건과 국회의 통제 권한을 헌법 조항에서 찾아보고 양측 설명과 비교해 보세요."
  }
};

function renderIntro(item) {
  const detail = introDetails[item.id];
  return `${header('01', '사건 소개', '사건의 배경과 당사자의 주장, 그 근거를 살펴보세요.')}
    <section class="intro-context"><span class="section-kicker">사건의 배경</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(detail.background)}</p><p class="intro-note">${escapeHtml(detail.note)}</p></section>
    <div class="intro-section-heading"><h3>각 입장은 무엇을 주장할까요?</h3><p>주장과 근거를 구분해서 읽고, 확인이 필요한 부분을 찾아보세요.</p></div>
    <div class="position-grid">${detail.positions.map(([role, claim, basis, check], index) => `
      <section class="position-card"><span class="position-number">${String(index + 1).padStart(2, '0')}</span><h4>${escapeHtml(role)}</h4>
        <p>${escapeHtml(claim)}</p><div class="position-part"><strong>주장의 근거</strong><p>${escapeHtml(basis)}</p></div>
        <div class="position-part"><strong>더 확인할 점</strong><p>${escapeHtml(check)}</p></div></section>`).join('')}</div>
    <div class="notice-box"><strong>나의 탐구 질문</strong><br>${escapeHtml(detail.question)}</div>
    ${tags(item.rights)}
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
    'climate-transition': [['기후','탄소중립·녹색성장 기본법'], ['배출','대기환경보전법 제16조'], ['헌법','대한민국 헌법']],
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

