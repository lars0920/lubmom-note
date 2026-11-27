export const reviewedOn = '2026-11-27';

const government = 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=17410000001&HighCtgCD=A01004';
const maternity = 'https://www.mohw.go.kr/menu.es?mid=a10711020100';
const childAllowance = 'https://www.mohw.go.kr/menu.es?mid=a10711030100';
const parentAllowance = 'https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004657';
const postpartum = 'https://www.e-health.go.kr/gh/heSrvc/selectBbsDtlViewInfo.do?bbsId=U00322&bbsNo=381829&bbsSeCd=Z6&menuId=200040';
const postInsurance = ['우체국보험 상품·가입 안내', 'https://m.epostlife.go.kr/IGDRDM00AT.do?gdsCd=P600149'];
const daegu = 'https://www.daegu.go.kr/woman/index.do?menu_id=00934300';
const daeguMaternityHealth = 'https://www.daegu.go.kr/health/index.do?menu_id=00000644';
const daeguChildAllowance = 'https://www.korea.kr/news/policyNewsView.do?newsId=148961693';

export const sections = [
  {
    id: 'before', title: '출산 전 준비', short: '출산 전 준비', label: 'BEFORE BIRTH', icon: 'heart',
    intro: '임신을 계획할 때부터 출산 예정일까지, 시기에 맞춰 미리 챙겨요.',
    items: [
      ['maternity-card', '국민행복카드 임신·출산 진료비', '단태아 100만 원', '임신이 확인되면 진료비 바우처를 신청할 수 있어요.', '건강보험 가입자·피부양자 기준이에요. 다태아는 요건을 충족하면 태아당 100만 원이 되도록 추가 지급되고, 분만취약지 거주 조건을 충족하면 20만 원이 더해져요. 국민건강보험공단이나 카드사에서 신청할 수 있어요.', [['보건복지부 지원·신청 안내', 'https://www.mohw.go.kr/menu.es?mid=a10705020100']]],
      ['postal-insurance', '우체국 대한민국 엄마보험', '보험료 지원', '태아의 희귀질환과 산모의 일부 임신질환을 보장하는 공익보험이에요.', '산모의 임신질환진단특약은 17~45세, 임신 22주 이내에 가입할 수 있어요. 태아 주계약과 산모 특약의 가입 조건·보장 범위를 각각 확인하세요.', [postInsurance]],
      ['maternity-registration', '보건소 임산부 등록 · 맘편한 임신', '임신 확인 후', '엽산·철분제, 모자보건수첩, 임산부 철도 할인 신청을 챙겨요.', '맘편한 임신은 정부24에서 신청할 수 있어요. 산전검사와 출산교실 등은 거주지 보건소에서 제공 항목과 일정을 확인하세요.', [['맘편한 임신 신청', 'https://www.gov.kr/portal/onestopSvc/fertility']]],
      ['postpartum-care', '산모·신생아 건강관리 바우처', '출산 후 60일까지', '건강관리사가 집에 방문해 산모의 회복과 신생아 돌봄을 도와요.', '일반 신청은 출산예정일 40일 전부터 출산 후 60일까지예요. 기본 소득 기준은 중위소득 150% 이하이며 지역별 예외가 있어요. 임신 16주 이후 유산·사산이나 미숙아 등의 입원은 별도 기한을 확인하세요.', [['e보건소 사업 안내', postpartum]]],
      ['preconception', '임신 사전건강관리 검사비', '여성 13만 원 · 남성 5만 원까지', '임신을 준비할 때 가임력 검사비를 지원받을 수 있어요.', '20~49세 남녀는 결혼·자녀 여부와 관계없이 신청할 수 있어요. 나이 구간별 1회, 최대 3회 지원하며 검사 전에 e보건소나 보건소에 신청해요.', [['e보건소 검사비 안내', 'https://www.e-health.go.kr/gh/heSrvc/selectBbsDtlViewInfo.do?bbsId=U00322&bbsNo=417266&bbsSeCd=Z6&menuId=200040&pageIndex=2']]],
      ['flu-vaccine', '임신부 인플루엔자 예방접종', '절기별 무료 접종', '2026–2027절기 임신부는 지정 의료기관 등에서 무료로 접종할 수 있어요.', '산모수첩 등 임신 여부를 확인할 수 있는 서류를 준비하고 지정 접종기관과 운영 기간을 확인하세요.', [['질병관리청 예방접종도우미', 'https://nip.kdca.go.kr/irhp/infm/goVcntInfo.do?menuCd=134&menuLv=1']]],
      ['workplace', '직장인 임신·출산 제도', '배우자 출산전후휴가 20일', '임신기 근로시간 단축, 출산전후휴가와 육아휴직을 챙겨요.',
        [
          '임신 12주 이내 또는 32주 이후 근로시간 단축을 신청할 수 있고, 법정 고위험 임신에 해당하면 임신 전 기간에 가능해요.',
          '본인의 출산전후휴가는 일반 90일, 요건에 해당하는 미숙아 출산 시 100일, 다태아 임신 시 120일이에요. 고용보험 요건을 충족하면 출산전후휴가 급여와 육아휴직 급여를 고용24에서 신청할 수 있어요.',
          '배우자는 2026년 9월 18일부터 출산예정일 50일 전~출산 후 120일 이내에 출산전후휴가 20일을 쓸 수 있어요. 배우자 유산·사산휴가와 고위험 임신 시 배우자 돌봄을 위한 육아휴직도 확인하세요.',
        ].join('\n'),
        [
          ['배우자 휴가·휴직 안내', 'https://www.korea.kr/news/policyNewsView.do?newsId=148972091'],
          ['임신기 근로시간 단축 안내', 'https://worklife.kr/website_renew/index/workerSupport/reduced_hours_during_pregnancy.asp'],
          ['출산전후휴가 급여 안내', 'https://www.worklife.kr/website_renew/index/workerSupport/maternity_benefit.asp'],
          ['고용24 육아휴직 급여 안내', 'https://www.work24.go.kr/cm/c/f/1100/selecSystInfo.do?systId=SI00000402'],
        ],
      ],
      ['birth-plan', '분만병원 · 산후조리원 확인', '생활 체크리스트', '분만병원, 산후조리원과 응급 시 이동 경로를 미리 알아봐요.', '조리원 예약 시점, 환불 규정, 아기 진료 연계와 응급실 위치를 확인하세요. 응급상황은 119에 연락하세요.', [['응급의료포털', 'https://www.e-gen.or.kr/']]],
    ],
  },
  {
    id: 'after', title: '출생 직후 준비', short: '출생 직후 준비', label: 'AFTER BIRTH', icon: 'baby',
    intro: '출생신고부터 첫 건강검진까지, 기한이 있는 일부터 확인해요.',
    deadlines: [
      ['birth-registration', '출생신고', '출생 후 1개월 이내'],
      ['parent-allowance', '부모급여', '출생일 포함 60일 이내 신청 시 출생월부터 지급'],
      ['checkups', '첫 영유아 검진', '생후 14~35일'],
    ],
    items: [
      ['birth-registration', '출생신고', '출생 후 1개월 이내', '출생증명서와 신고인 신분증 등 필요한 서류를 준비해요.', '방문 신고는 관할 가족관계등록관서에 문의하세요. 온라인 신고 가능 여부는 전자가족관계등록시스템에서 확인할 수 있어요.', [['출생신고 법령', 'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1026221567'], ['전자가족관계등록시스템', 'https://efamily.scourt.go.kr/']]],
      ['one-stop', '행복출산 원스톱서비스', '출생신고와 함께', '첫만남이용권, 부모급여, 아동수당 등을 한 번에 신청해요.', '정부24 또는 주민센터에서 신청할 수 있어요. 출산가구 전기요금 할인과 주소지에서 제공하는 일부 지역 혜택도 함께 확인하세요.', [['정부24 행복출산 신청', government]]],
      ['newborn-insurance', '신생아 건강보험 자격 확인', '출생신고 후', '아기의 건강보험 자격과 피부양자 등재 여부를 확인해요.', '직장가입자의 자녀는 건강보험공단 또는 직장 담당자를 통해 피부양자 등재 상태와 필요한 절차를 확인하세요.', [['국민건강보험공단', 'https://www.nhis.or.kr/'], ['피부양자 자격 기준', 'https://www.law.go.kr/법령/국민건강보험법시행규칙/제2조']]],
      ['childcare-wait', '어린이집 등록대기', '미재원 아동 최대 3곳', '입소를 원하는 어린이집이 있다면 아이사랑에서 미리 신청해요.', '재원 중인 아동은 최대 2곳, 미재원 아동은 최대 3곳을 신청할 수 있어요. 원하는 입소일과 우선순위 조건도 함께 확인하세요.', [['아이사랑 등록대기', 'https://www.childcare.go.kr/?menuno=172']]],
      ['checkups', '영유아 건강검진 · 예방접종', '첫 검진 생후 14~35일', '첫 검진 날짜와 국가예방접종 일정을 챙겨요.', '국민건강보험공단에서 월령별 검진 시기를, 질병관리청 예방접종도우미에서 접종 일정과 위탁의료기관을 확인할 수 있어요.', [['건강보험공단 검진표', 'https://www.nhis.or.kr/renewal_popup/poster/20261013_poster_longdesc_1.html'], ['예방접종도우미', 'https://nip.kdca.go.kr/']]],
      ['after-hours', '우리 동네 소아과와 야간진료', '생활 체크리스트', '밤이나 휴일에 문을 여는 소아 진료기관을 미리 찾아둬요.', '응급의료포털에서 달빛어린이병원 등을 찾을 수 있어요. 방문 전 운영시간을 확인하고, 응급상황은 119에 연락하세요.', [['응급의료포털', 'https://www.e-gen.or.kr/']]],
      ['early-home', '생애초기 건강관리 방문', '출산 후 8주 이내 기본 방문', '참여 보건소 간호사가 가정에 방문해 수유와 영아 발달 등을 상담해요.', '참여 보건소에 등록한 출산 가정을 대상으로 해요. 주소지 보건소의 사업 참여 여부와 신청 방법을 먼저 확인하세요.', [['e보건소 신청 안내', 'https://www.e-health.go.kr/gh/caSrvcGud/selectParSupGudInfo.do?appFlg=06&menuId=200007']]],
    ],
  },
  {
    id: 'benefits', title: '전국 공통 혜택', short: '전국 공통 혜택', label: 'NATIONAL BENEFITS', icon: 'gift',
    intro: '전국에서 신청하는 바우처와 양육 지원을 한눈에 살펴봐요.',
    items: [
      ['first-meeting', '첫만남이용권', '첫째 200만 원 · 둘째 이상 300만 원', '출생아에게 국민행복카드 바우처를 지급해요.', '출생신고 후 주민등록번호를 부여받은 아동이 대상이에요. 2026년 출생아는 출생일부터 2년간 사용할 수 있어요.', [['보건복지부 제도 안내', maternity], ['첫만남이용권 신청', 'https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004656']]],
      ['parent-allowance', '부모급여', '0세 월 100만 원 · 1세 월 50만 원', '0~23개월 아동의 양육을 지원해요.', '가정양육 시 현금으로 지급돼요. 어린이집을 이용하면 보육료 바우처가 적용되고, 부모급여가 보육료보다 큰 경우 차액이 지급돼요. 출생일을 포함해 60일 이내 신청하면 출생월부터 지급받을 수 있어요.', [['부모급여 신청', parentAllowance], ['정부24 행복출산 신청', government]]],
      ['child-allowance', '아동수당', '2026년 만 9세 미만', '거주 지역에 따라 월 10만~12만 원을 지급해요.', '수도권 월 10만 원, 비수도권 월 10만 5천 원, 인구감소 우대지역 월 11만 원, 특별지역 월 12만 원이에요. 인구감소지역에서 지역사랑상품권으로 지급할 때 월 1만 원 상당이 추가될 수 있어요. 부모급여와 함께 받을 수 있어요.', [['보건복지부 지급 안내', childAllowance], ['아동수당신청', 'https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001171']]],
      ['home-allowance', '가정양육수당', '일반 아동 월 10만 원', '24개월 이상~86개월 미만 미취학 아동을 가정에서 돌볼 때 지원해요.', '어린이집·유치원·종일제 아이돌봄 등을 이용하는 경우에는 해당 서비스의 지원을 확인하세요. 장애아동과 농어촌 아동은 지원 단가가 달라질 수 있어요.', [['가정양육수당 신청', 'https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003253']]],
      ['electricity', '출산가구 전기요금 할인', '30% · 월 최대 1만 6천 원', '출생 후 3년 미만 영아가 있는 가구의 주택용 전기요금을 할인해요.', '행복출산이나 한전을 통해 신청할 수 있어요. 공동주택은 관리사무소에 반영 여부를 확인하세요.', [['정부24 행복출산 신청', government], ['할인 요금 문의', 'https://online.kepco.co.kr/']]],
      ['childcare-fee', '어린이집 보육료 지원', '어린이집 이용 아동', '어린이집을 이용하는 0~5세 아동은 연령별 보육료 지원을 확인할 수 있어요.', '가정양육에서 어린이집 이용으로 바뀌면 복지로 또는 주민센터에서 급여 변경 시점과 신청 방법을 확인하세요.', [['2026년 보육사업 안내', 'https://central.childcare.go.kr/ccef/community/common/DownloadBoardFile.jsp?ATCHMNFLSEQ=1&BBSGB=49&BID=107646'], ['어린이집 보육료 신청', 'https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003250']]],
    ],
  },
  {
    id: 'extra', title: '추가 지원', short: '추가 지원', label: 'MORE SUPPORT', icon: 'care',
    intro: '치료나 돌봄이 필요할 때, 우리 가정에 해당하는 지원을 살펴봐요.',
    items: [
      ['high-risk', '고위험 임산부 의료비', '최대 300만 원', '지정 고위험 임신질환으로 입원 치료를 받은 임산부가 대상이에요.', '가구 소득과 관계없이 19개 지정 질환을 대상으로, 지원 범위에 해당하는 비용의 90%를 1인당 최대 300만 원까지 지원해요. 분만일부터 6개월 이내에 신청하세요.', [['고위험 임산부 의료비 신청', 'https://www.e-health.go.kr/gh/caSrvcGud/selectMdclSupGudInfo.do?heBiz=PG00002&menuId=200010']]],
      ['premature', '미숙아·선천성이상아 의료비', '미숙아 최대 2,000만 원', '지원 요건을 충족하는 신생아의 치료비 부담을 덜어줘요.', '가구 소득과 관계없이 미숙아는 출생체중 등에 따라 400만~2,000만 원, 선천성이상아는 최대 700만 원이에요. 36주 출산이라도 신생아집중치료실 입원 시점 등 치료 요건을 확인하세요. 최종 퇴원일부터 6개월 이내에 신청해요.', [['미숙아·선천성이상아 의료비 신청', 'https://www.e-health.go.kr/gh/caSrvcGud/selectMdclSupGudInfo.do?heBiz=IM00001&menuId=200011']]],
      ['teen-maternity', '청소년산모 임신·출산 의료비', '임신 1회당 최대 120만 원', '임신이 확인된 만 19세 이하 산모의 진료비를 지원해요.', '실제로 부담한 임신·출산 관련 의료비를 국민행복카드로 지원해요. 요건을 충족하면 기존 임신·출산 진료비 지원과 함께 받을 수 있어요.', [['복지로 지원·신청 안내', 'https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003246']]],
      ['perinatal-counseling', '난임·임신·산후 심리상담', '예약제 무료 상담', '난임이나 유산·사산을 경험한 부부, 임산부와 출산 후 양육모를 위한 상담이에요.', '권역별 난임·임산부심리상담센터에서 상담 대상과 예약 방법을 확인하세요. 대구권역센터는 053-261-3375로 문의할 수 있어요.', [['국립중앙의료원 상담 안내', 'https://www.nmc.or.kr/nmc/contents/nmc22762276_roles'], ['권역센터 연락처', 'https://22762276.nmc.or.kr/nmc22762276/bbs/B0000107/list.do?menuNo=1600018'], ['대구권역센터 전화', 'tel:053-261-3375']]],
      ['diapers', '저소득층 기저귀·조제분유 지원', '기저귀 월 9만 원 · 조제분유 월 11만 원', '24개월 미만 영아를 둔 대상 가구에 구매 바우처를 지원해요.', '기초생활수급·차상위·한부모가족과 요건에 맞는 장애인 또는 두 자녀 이상 가구가 대상이에요. 2026년 7월부터 장애인·다자녀 가구는 기준 중위소득 100% 이하로 확대됐어요. 조제분유는 모유수유가 어려운 상황 등 추가 조건이 있어요.', [['2026년 7월 확대 공지', 'https://www.icbp.go.kr/bbs/bbsMsgDetail.do?bcd=report&keyfield=title&msg_seq=25017&pgno=9'], ['보건복지부 지원 내용', maternity]]],
      ['home-childcare', '아이돌봄서비스', '정부지원 중위소득 250% 이하', '양육 공백이 있는 가정에 아이돌보미가 방문해요.', '시간제·영아종일제 등 서비스가 있어요. 정부지원 비율은 가구 유형과 소득에 따라 달라져요. 지원 요건에 해당하지 않아도 전액 본인부담으로 이용할 수 있어요.', [['성평등가족부 정부지원 안내', 'https://www.mogef.go.kr/sp/fam/sp_fam_f005.do'], ['아이돌봄서비스', 'https://renewal.idolbom.go.kr/front/srvcGuide']]],
      ['fertility', '난임부부 시술비', '출산당 최대 25회', '체외수정과 인공수정 시술비에 대한 지원을 신청할 수 있어요.', '공통 기준으로 체외수정 20회, 인공수정 5회까지 지원해요. 시술 전 보건소에서 지원결정통지서를 받아야 해요. 대구에 거주한다면 대구형 추가 지원도 확인하세요.', [['난임부부 시술비 신청', 'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=14600000394&tp_seq=01']]],
      ['uninsured-leave', '고용보험 미적용자 출산급여', '총 150만 원', '프리랜서와 1인 사업자 등도 자격에 따라 출산급여를 신청할 수 있어요.', '출산 전 소득활동 증빙 등 유형별 요건이 있어요. 신청은 출산일부터 1년 이내에 고용24 또는 관할 고용센터에서 할 수 있어요.', [['고용보험 미보험자 출산급여 안내', 'https://www.moel.go.kr/news/cardinfo/view.do?bbs_seq=20240500849']]],
      ['crisis-support', '위기임신 상담 1308', '365일 24시간', '임신·출산·양육이 어려울 때 상담과 지역기관 연계를 받을 수 있어요.', '임신 중이거나 분만 후 6개월 미만인 위기임산부에게 지역상담기관이 상담하고 필요한 의료·주거·양육 지원을 연결해요.', [['국가아동권리보장원', 'https://er9.ncrc.or.kr/ncrc/cm/cntnts/cntntsView.do?cntntsId=1464&mi=1536'], ['1308 전화 연결', 'tel:1308']]],
    ],
  },
  {
    id: 'daegu', title: '대구광역시 정책', short: '대구광역시', label: 'DAEGU BENEFITS', icon: 'pin',
    intro: '대구시 혜택과 우리 구·군에서 받을 수 있는 추가 지원을 확인해요.',
    items: [
      ['daegu-birth', '대구시 출생축하금', '둘째 100만 원 · 셋째 이상 200만 원', '대구에 출생신고한 둘째 이상 아동에게 시 출생축하금을 지급해요.', '부 또는 모의 대구 주민등록과 출생아의 대구 출생신고 등 요건이 있어요. 출생신고 시 주소지 행정복지센터에서 확인하세요.', [['대구시 출산지원 안내', daegu]]],
      ['daegu-taxi', '임산부 해피맘콜', '택시비 70% · 월 최대 3만 원', '대구에 주소를 둔 임산부에게 택시 이용요금 일부를 돌려줘요.', '임신 중부터 출산 후 1년까지 이용할 수 있어요. 해피맘콜 앱 등록 후 본인 명의 대구로페이 등 공단이 정한 이용·결제 조건을 확인하세요.', [['대구공공시설관리공단 안내', 'https://nadrihome.dpfc.or.kr/happy_qa.php']]],
      ['daegu-postpartum', '대구형 산후경비', '가구당 최대 20만 원', '기준을 충족하는 가정의 산후조리원 이용료 등 산후경비 일부를 지원해요.', '중위소득 150% 이하, 대구 거주와 출생신고 등의 요건을 충족하고 산모·신생아 건강관리 서비스를 이용하지 않은 가정이 대상이에요. 2026년 출생아는 출산 60일 이후~6개월 이내에 신청해요.', [['대구형 산후경비 안내', daeguMaternityHealth]]],
      ['daegu-prenatal-screening', '대구 태아 기형아 선별검사비', '1차 최대 5만 원 · 2차 최대 3만 원', '대구 보건소에 등록한 중위소득 150% 이하 임신부의 검사비를 지원해요.', '1차 검사는 임신 11~13주, 2차는 16~18주에 받을 수 있어요. 검사 전에 주소지 보건소에서 의뢰서를 발급받고 지정 검사기관을 확인하세요.', [['대구시 검사비 안내', daeguMaternityHealth], ['달성군 검사의뢰서 발급 안내', 'https://www.dalseong.daegu.kr/healthcenter/index.do?menu_id=00002315']]],
      ['daegu-breast-pump', '대구 보건소 유축기 무료 대여', '구·군별 예약', '대구 일부 구·군 보건소에서 유축기를 무료로 빌릴 수 있어요.', '남구의 경우 주민등록을 둔 산모가 출산 후 3개월 이내에 전화 예약을 할 수 있어요. 달서구 등은 거주지와 아기 나이, 예약 기간 기준이 다르므로 관할 보건소에서 확인하세요.', [['남구 유축기 대여', 'https://www.nam.daegu.kr/health/index.do?menu_id=00205280'], ['달서구 유축기 대여', 'https://www.dalseo.daegu.kr/healthcenter/index.do?menu_id=00002631']]],
      ['daegu-fertility', '대구형 난임 시술비', '건강보험 적용 횟수 초과 지원', '대구에 6개월 이상 거주한 난임 여성은 대구형 지원을 확인할 수 있어요.', '2026년 9월 30일부터 건강보험 시술 횟수를 소진한 난임부부도 지정의료기관 의사 소견서 등 조건을 충족하면 건보초과형을 신청할 수 있어요. 시술별 한도와 절차를 확인하세요.', [['대구형 난임 시술비 안내', 'https://www.daegu.go.kr/woman/index.do?menu_id=00000540&menu_link=/icms/bbs/selectBoardArticle.do&bbsId=BBS_00029&nttId=824784&bbsTyCode=BBST03&bbsAttrbCode=BBSA03']]],
      ['daegu-card', '대구아이조아카드', '2자녀 이상 가정', '공영주차장·공공시설과 참여업체 할인 등을 받을 수 있어요.', '시설별 적용 범위가 달라요. 3자녀 이상 가정은 대상 부모·자녀의 대구 도시철도 무임 혜택도 확인할 수 있어요.', [['대구시 다자녀지원', daegu]]],
      ['daegu-districts', '구·군별 출산 지원', '거주지 기준 확인', '동구·남구·달서구·달성군·군위군 등 주소지별 추가 혜택이 있어요.', '동구는 아이사랑통장 10만 원, 남구는 첫째 출생축하금 10만 원과 산후조리비 최대 50만 원을 안내해요. 달서구는 둘째 만 1세 50만 원 등 순위별 지원, 달성군은 거주기간별 출산축하금, 군위군은 출생·첫돌 축하금과 양육지원금을 운영해요. 신청 전에 주소와 거주기간 조건을 확인하세요.', [['대구시 구·군별 현황', daegu], ['남구 산후조리비', 'https://www.nam.daegu.kr/health/index.do?menu_id=00205052'], ['달성군 출산축하금', 'https://www.dalseong.daegu.kr/healthcenter/index.do?menu_id=00002320']]],
      ['daegu-child-allowance', '대구 주소지별 아동수당', '월 10만 5천 원 또는 11만 원', '남구·서구·군위군은 월 11만 원, 나머지 대구 구·군은 월 10만 5천 원이에요.', '전국 아동수당의 연령·주소지 기준에 따라 지급돼요. 아동의 주민등록 주소를 기준으로 지급액을 확인하세요.', [['보건복지부 지역별 지급 안내', daeguChildAllowance]], false],
    ],
  },
].map(section => ({
  ...section,
  items: section.items.map(([id, title, badge, summary, detail, links, checkable = true]) => (
    { id, title, badge, summary, detail, links, checkable }
  )),
}));
