(()=>{'use strict';
const $=id=>document.getElementById(id), cv=$('world'),T=42,KEY='deepmine_site_v4',VERSION='0.36.0',DASH_COOLDOWN=6,DASH_DAMAGE=2,RESCUE_CHARGE=55;let c=cv.getContext('2d'),townCache=null;
const ores=[{name:'구리',value:14,hp:3,color:'#ce9066',min:1},{name:'철',value:32,hp:5,color:'#b1c8cb',min:1},{name:'은',value:85,hp:8,color:'#91d7d5',min:2},{name:'금',value:185,hp:12,color:'#eec46c',min:3},{name:'루비',value:430,hp:19,color:'#ee8496',min:5},{name:'다이아',value:890,hp:28,color:'#b7a0ed',min:7},{name:'에메랄드',value:1700,hp:40,color:'#78dab4',min:10},{name:'숲호박',value:55,hp:5,color:'#efb46e',min:1},{name:'이끼보석',value:135,hp:9,color:'#a7ca83',min:2},{name:'수정조각',value:115,hp:8,color:'#a5d9ed',min:1},{name:'자수정',value:330,hp:15,color:'#bc9be5',min:2},{name:'산호석',value:210,hp:11,color:'#f3a7a2',min:1},{name:'진주',value:620,hp:22,color:'#e9d8ef',min:2},{name:'눈꽃석',value:285,hp:13,color:'#badfea',min:1},{name:'얼음보석',value:840,hp:27,color:'#9db8ed',min:2},{name:'별조각',value:740,hp:25,color:'#f5d78c',min:1},{name:'달빛보석',value:2050,hp:46,color:'#b8a6ec',min:3},
 {name:'자철석',value:310,hp:15,color:'#91b9be',min:1},
 {name:'흑요석',value:560,hp:22,color:'#a28ece',min:1},
 {name:'고대 화석',value:980,hp:30,color:'#e4c593',min:1},
 {name:'공명석',value:760,hp:24,color:'#7cd8e7',min:1},
 {name:'청수석',value:145,hp:9,color:'#72c6b9',min:1,mine:'canal'},
 {name:'반딧불석',value:685,hp:21,color:'#d6db83',min:1,mine:'lantern'},
 {name:'심철석',value:1420,hp:35,color:'#c5919f',min:1,mine:'crown'},
 {name:'홍옥수',value:92,hp:7,color:'#e49473',min:1,mine:'clay'},
 {name:'황철석',value:415,hp:18,color:'#e5ba67',min:1,mine:'vault'},
 {name:'청옥',value:2140,hp:43,color:'#72ccbe',min:1,mine:'jade'},
 {name:'꽃소금 결정',value:125,hp:9,color:'#f2c6b2',min:1,mine:'salt'},
 {name:'뇌전석',value:1130,hp:34,color:'#8fcaf8',min:1,mine:'storm'},
 {name:'불꽃 오팔',value:2590,hp:49,color:'#f0a489',min:1,mine:'opal'}
];
const mines=[
{id:'meadow',name:'햇살 뒷산',label:'처음 만나는 작은 광산',level:1,total:0,pool:[0,1,2,3,4,5,6],theme:['#d5d3ac','#b5c59b','#e2d7ad'],icon:'hill',special:'부드러운 흙과 구리 광맥',rich:.035,treasure:1,drain:1,rooms:2},
{id:'grove',name:'버섯 숲',label:'포근한 초록빛 숲속',level:2,total:12,pool:[0,7,8,2],theme:['#c1d9ba','#91bd93','#c7d9aa'],icon:'mushroom',special:'충전석 회복량 35%',rich:.045,treasure:1,drain:1,rooms:3},
{id:'crystal',name:'수정 동굴',label:'반짝임이 가득한 동굴',level:3,total:35,pool:[1,9,10,3,5],theme:['#d8d5e9','#b1a7d1','#dfd9ee'],icon:'crystal',special:'고품질 광맥 출현 확률 8%',rich:.08,treasure:1,drain:1,rooms:2},
{id:'tide',name:'산호 바다',label:'조개와 산호가 잠든 바닷길',level:5,total:70,pool:[0,11,12,2,3],theme:['#c4e2df','#93c3c5','#d1e5df'],icon:'shell',special:'보물 상자 수익 50% 증가',rich:.045,treasure:1.5,drain:1,rooms:3},
{id:'frost',name:'설원 광산',label:'눈송이가 내려앉은 겨울산',level:7,total:120,pool:[1,13,14,5],theme:['#e3edf0','#bdcedd','#f2f3eb'],icon:'snow',special:'배터리 소모 20% 감소',rich:.05,treasure:1,drain:.8,rooms:3},
{id:'astral',name:'별빛 유적',label:'달빛 아래 숨겨진 보석 정원',level:9,total:200,pool:[3,10,15,16,6],theme:['#d6d3e8','#a6a1c8','#e1d6e8'],icon:'star',special:'채굴 경험치 30% 증가',rich:.06,treasure:1.2,drain:1,rooms:2},
{id:'rail',name:'폐철도 갱도',label:'끊어진 운반 철로와 폐쇄된 갱도',level:6,total:100,pool:[1,17,2,3],theme:['#969da0','#798d91','#bcc6c3'],icon:'rail',special:'층마다 운반 카트 1회 / 보물 상자 수익 +25%',rich:.055,treasure:1.25,drain:1,rooms:2,gate:1},
{id:'ember',name:'잿빛 화구',label:'붉은 균열을 따라 이어진 현무암 터널',level:8,total:160,pool:[0,18,3,4,6],theme:['#e1be9d','#c48268','#e9c5a2'],icon:'ember',special:'고품질 광맥 확률 12% / 열기 분출구와 빠른 배터리 소모',rich:.12,treasure:1.15,drain:1.15,rooms:2,gate:1},
{id:'fossil',name:'고대 화석층',label:'석회암 공동과 오래된 화석의 흔적',level:11,total:300,pool:[1,19,2,3,5],theme:['#d9c9a9','#b8a27e','#e4d8ba'],icon:'fossil',special:'보물 상자 수익 80% 증가',rich:.065,treasure:1.8,drain:1,rooms:4,gate:2},
{id:'fault',name:'공명 단층',label:'푸른 공명석이 박힌 두 갈래 단층',level:12,total:400,pool:[1,20,2,3,6],theme:['#a9cecd','#739ba6','#bbd9e0'],icon:'fault',special:'3칸 이상 이어진 공명석 광맥을 끝까지 채굴하면 배터리 최대 8% 회복',rich:.06,treasure:1,drain:1,rooms:2,gate:2},
{id:'canal',economyRank:2.5,name:'청동 수로',label:'마른 제방과 물에 잠긴 갈림길',level:4,total:52,pool:[1,21,2,3],theme:['#80b6ac','#568b90','#b2c4a8'],icon:'canal',special:'침수 구간 이동 속도 35% 감소 / 마른 제방으로 우회 가능',rich:.05,treasure:1,drain:1,rooms:2,stations:[14,28],sample:21,sampleSize:3},
{id:'lantern',economyRank:7.5,name:'반딧불 동굴',label:'버려진 등불과 어두운 석굴',level:10,total:255,pool:[1,22,2,3,5],theme:['#8d9c80','#80895d','#b4bd86'],icon:'lantern',special:'탐사 등불을 켜면 45초간 시야 +80',rich:.055,treasure:1,drain:1,rooms:3,gate:1,stations:[16,30],sample:22,sampleSize:3},
{id:'crown',economyRank:10,name:'왕관 암반층',label:'붉은 심철석을 두른 왕관 모양 암반',level:15,total:650,pool:[1,23,3,5,6],theme:['#a57f83','#916c7e','#c5a9a0'],icon:'crown',special:'일반 암반 내구도 +30% / 5칸 이상의 심철석 광맥 완전 채굴 시 골드 보상',rich:.065,treasure:1,drain:1.05,rooms:2,gate:2,stations:[17,31],sample:23,sampleSize:5},
{id:'clay',economyRank:1.5,name:'붉은 점토굴',label:'무른 적갈색 층 사이로 이어진 홍옥수 광맥',level:3,total:24,pool:[0,24,1,2],theme:['#ae7d67','#b36d58','#e7ae8b'],icon:'clay',special:'흙벽이 무릅니다. 홍옥수를 캐면 같은 광맥의 옆 칸에 균열이 생깁니다.',rich:.035,treasure:1,drain:1,rooms:2,stations:[9,22],sample:24,sampleSize:3},
{id:'vault',economyRank:6.5,name:'금빛 폐갱',label:'황철석을 둘러싸고 남겨진 작은 보급실',level:9,total:184,pool:[1,25,2,3,4],theme:['#b39b68','#b58c49','#e7cc8f'],icon:'vault',special:'보급실 옆 황철석 광맥을 끝까지 캐면 잠긴 상자가 열립니다.',rich:.045,treasure:1,drain:1,rooms:2,gate:1,stations:[12,27],sample:25,sampleSize:4},
{id:'jade',economyRank:11,name:'청옥 협곡',label:'짙은 녹색 암벽 사이로 이어진 깊은 계곡',level:16,total:850,pool:[1,26,3,5,6],theme:['#719293','#579991','#a6d6c2'],icon:'jade',special:'6칸 이상 이어진 청옥 광맥을 전부 캐면 기본 8초 동안 피버가 발동합니다.',rich:.055,treasure:1.1,drain:1.08,rooms:3,gate:3,stations:[16,30],sample:26,sampleSize:6},
{id:'salt',economyRank:2.25,name:'소금꽃 동굴',label:'계단식 소금 연못과 분홍빛 결정',level:4,total:44,pool:[0,27,1,2],theme:['#9b8386','#c38f89','#ffe2c5'],icon:'salt',special:'3칸 이상 꽃소금 광맥을 끝까지 캐면 마지막 칸에서 결정 2개를 더 얻습니다.',rich:.035,treasure:1,drain:1,rooms:2,stations:[10,23],sample:27,sampleSize:3},
{id:'storm',economyRank:9.5,name:'천둥 갱도',label:'푸른 전류가 흐르는 교차 갱도',level:13,total:510,pool:[1,28,2,3,5],theme:['#556079','#6278af','#b5e4ff'],icon:'storm',special:'4칸 이상 뇌전석 광맥을 끝까지 캐면 집중 굴착이 완충되고 돌진 대기 시간이 초기화됩니다.',rich:.05,treasure:1,drain:1,rooms:2,gate:2,stations:[11,25],sample:28,sampleSize:4},
{id:'opal',economyRank:12,name:'노을 오팔층',label:'붉은 빛이 번지는 이중 석실',level:18,total:1100,pool:[1,29,3,4,5],theme:['#884d62','#bb6b61','#ffcc81'],icon:'opal',special:'5칸 이상 불꽃 오팔 광맥을 끝까지 캐면 피버가 시작됩니다. 이곳에서는 피버 중 광물 채굴 경험치가 2배입니다.',rich:.06,treasure:1,drain:1,rooms:3,gate:4,stations:[13,28],sample:29,sampleSize:5}
];
const statDefs=[{key:'strength',name:'힘',desc:'포인트당 채굴 피해 +1',color:'#e8a89b'},{key:'dexterity',name:'집중',desc:'포인트당 채굴 경험치와 속도 +2% (각각 최대 60%)',color:'#99c8b3'},{key:'endurance',name:'체력',desc:'포인트당 탐험 시간 +18초, 가방 +1칸',color:'#efcf8a'},{key:'luck',name:'행운',desc:'포인트당 치명타 확률 +0.5%, 추가 광물 확률 +0.5%',color:'#b6a2d2'}];
const minerRanks=[
 {id:'trainee',name:'견습 광부',level:1,total:0,desc:'기본 채굴 자격'},
 {id:'miner',name:'숙련 광부',level:4,total:80,time:15,desc:'탐험 시간 +15초'},
 {id:'foreman',name:'광맥 반장',level:8,total:350,sale:.05,desc:'광물 판매액 +5%'},
 {id:'engineer',name:'심층 기술자',level:12,total:900,bag:8,desc:'가방 +8칸'},
 {id:'master',name:'깊은산 명인',level:18,total:2500,crit:.03,idle:.1,desc:'치명타 +3%, 방치 수익 +10%'}
];
const gear=[{key:'power',name:'곡괭이',desc:'채굴 피해',base:80,rate:1.55,max:25},{key:'speed',name:'작업 장갑',desc:'채굴 간격',base:100,rate:1.55,max:15},{key:'bag',name:'배낭',desc:'적재 용량',base:70,rate:1.5,max:20},{key:'battery',name:'배터리',desc:'탐험 가능 시간',base:100,rate:1.5,max:15},{key:'light',name:'랜턴',desc:'광산 탐색 반경',base:120,rate:1.65,max:8},{key:'refine',name:'정제 도구',desc:'판매 수익',base:130,rate:1.65,max:15}];

const items=[
{id:'pick',slot:'tool',name:'기본 곡괭이',cost:0,power:0,haste:0,icon:'pick',desc:'기본 도구 / 균형 잡힌 한 타'},
{id:'ironpick',slot:'tool',name:'강철 곡괭이',cost:180,power:4,haste:0,icon:'pick',desc:'채굴 피해 +4 / 주 대상과 인접 최대 2개'},
{id:'hammer',slot:'tool',name:'바위 망치',cost:480,power:12,haste:-.2,icon:'hammer',desc:'채굴 피해 +12 / 채굴 속도 −20% / 인접 최대 3개'},
{id:'drill',slot:'tool',name:'전동 드릴',cost:650,power:2,haste:.65,icon:'drill',desc:'채굴 피해 +2 / 채굴 속도 +65% / 전방 최대 3개'},
{id:'diamondpick',slot:'tool',name:'다이아 곡괭이',cost:1800,power:18,haste:.15,icon:'pick',desc:'채굴 피해 +18 / 채굴 속도 +15% / 인접 최대 2개'},
{id:'stardrill',slot:'tool',name:'별빛 터보 드릴',cost:3800,power:10,haste:1.1,icon:'drill',desc:'채굴 피해 +10 / 채굴 속도 +110% / 전방 최대 3개'},
{id:'excavator',slot:'tool',name:'전방 굴착기',cost:12000,power:20,haste:-.15,icon:'drill',desc:'전방 최대 5개 / 채굴 피해 +20 / 채굴 속도 −15%'},
{id:'laser',slot:'tool',name:'집속 레이저',cost:22000,power:28,haste:.35,icon:'drill',desc:'짧은 직선 최대 3개 / 암석과 광맥 원석 피해 +50%'},
{id:'workgloves',slot:'hands',name:'정밀 작업장갑',cost:2200,haste:.2,icon:'glove',desc:'채굴 속도 +20%'},
{id:'cargo',slot:'pack',name:'운반 카트 배낭',cost:6500,bag:110,icon:'bag',desc:'가방 +110칸'},
{id:'boots',slot:'feet',name:'산책 운동화',cost:140,move:.15,icon:'boot',desc:'이동 속도 +15%'},
{id:'wingboots',slot:'feet',name:'날개 장화',cost:950,move:.4,icon:'boot',desc:'이동 속도 +40%'},
{id:'pouch',slot:'pack',name:'소형 배낭',cost:160,bag:15,icon:'bag',desc:'가방 +15칸'},
{id:'cartpack',slot:'pack',name:'탐험가 배낭',cost:900,bag:45,icon:'bag',desc:'가방 +45칸'},
{id:'lamp',slot:'head',name:'반딧불 랜턴',cost:200,light:60,icon:'lamp',desc:'시야 +60'},
{id:'sunlamp',slot:'head',name:'햇살 헤드램프',cost:1100,light:125,crit:.03,icon:'lamp',desc:'시야 +125 / 치명타 +3%p'},
{id:'cell',slot:'charm',name:'보조 배터리',cost:220,time:120,icon:'battery',desc:'탐험 시간 +120초'},
{id:'clover',slot:'charm',name:'네잎클로버 부적',cost:800,bonus:.08,icon:'clover',desc:'추가 광물 확률 +8%p'},
{id:'merchant',slot:'charm',name:'상인의 저울',cost:1200,sale:.2,icon:'coin',desc:'광물 판매액 +20%'},
{id:'basic',slot:'skin',name:'기본 작업복',cost:0,color:'#efc15b',body:'#eeaa68',icon:'skin',desc:'기본 스킨 / 추가 효과 없음'},
{id:'bunny',slot:'skin',name:'정찰 작업복',price:3,color:'#f2b9cb',body:'#ecc1d3',move:.12,icon:'skin',desc:'경량 장비 / 이동 속도 +12%'},
{id:'mole',slot:'skin',name:'중장비 작업복',price:4,color:'#bb9477',body:'#c2a18c',power:5,icon:'skin',desc:'강화 장비 / 채굴 피해 +5'},
{id:'robot',slot:'skin',name:'기술자 작업복',price:5,color:'#73c8bb',body:'#99d9d0',haste:.2,icon:'skin',desc:'기술 장비 / 채굴 속도 +20%'},
{id:'star',slot:'skin',name:'광맥 조사복',price:7,color:'#b49ce5',body:'#c7b7eb',bonus:.05,idle:.25,icon:'skin',desc:'탐사 장비 / 추가 광물 +5%p / 방치 수익 +25%'},
{id:'prospectpick',slot:'tool',name:'탐광 곡괭이',cost:320,power:3,crit:.07,icon:'pick',desc:'채굴 피해 +3 / 치명타 +7%p / 인접 최대 2개'},
{id:'tunnelhammer',slot:'tool',name:'갱도 파쇄망치',cost:8400,power:23,haste:-.25,rockDamage:.35,icon:'hammer',desc:'채굴 피해 +23 / 채굴 속도 25% 감소 / 암반 피해 +35% / 인접 최대 3개'},
{id:'coraldrill',slot:'tool',name:'산호 정밀 드릴',cost:6200,power:13,haste:.72,bonus:.06,icon:'drill',desc:'채굴 피해 +13 / 채굴 속도 +72% / 추가 광물 +6%p / 전방 최대 3개'},
{id:'riggloves',slot:'hands',name:'충격 방지 장갑',cost:980,power:2,rockDamage:.10,icon:'glove',desc:'채굴 피해 +2 / 암반 피해 +10%'},
{id:'gripgloves',slot:'hands',name:'광맥 절개 장갑',cost:3600,haste:.11,crit:.05,icon:'glove',desc:'채굴 속도 +11% / 치명타 +5%p'},
{id:'dashboots',slot:'feet',name:'추진 안전화',cost:420,move:.12,dash:true,icon:'boot',desc:`이동 속도 +12% / 광산에서 최대 3칸 돌진 / 첫 벽에 채굴 피해 ${DASH_DAMAGE}배 / 재사용 ${DASH_COOLDOWN}초`},
{id:'trailboots',slot:'feet',name:'갱도 안전화',cost:520,move:.21,time:30,icon:'boot',desc:'이동 속도 +21% / 탐험 시간 +30초'},
{id:'surveybag',slot:'pack',name:'표본 채집 배낭',cost:2400,bag:30,bonus:.05,icon:'bag',desc:'가방 +30칸 / 추가 광물 +5%p'},
{id:'cavelight',slot:'head',name:'청록 탐사등',cost:1700,light:150,icon:'lamp',desc:'시야 +150'},
{id:'chip',slot:'charm',name:'진동 보정기',cost:1950,haste:.10,rockDamage:.15,icon:'battery',desc:'채굴 속도 +10% / 암반 피해 +15%'},
{id:'lens',slot:'head',name:'광맥 조준경',cost:2900,light:85,crit:.055,icon:'lamp',desc:'시야 +85 / 치명타 +5.5%p'},
{id:'granite',slot:'skin',name:'암반 파쇄복',price:6,power:3,move:-.08,rockDamage:.25,icon:'skin',color:'#9ba8b4',desc:'채굴 피해 +3 / 암반 피해 +25% / 이동 속도 8% 감소'},
{id:'spelunker',slot:'skin',name:'심층 길잡이복',price:5,move:.08,light:100,icon:'skin',color:'#80a99b',desc:'이동 속도 +8% / 시야 +100'},
{id:'quartermaster',slot:'skin',name:'장거리 운반복',price:6,bag:20,time:60,icon:'skin',color:'#c3a484',desc:'가방 +20칸 / 탐험 시간 +60초'},
{id:'riftgrip',slot:'hands',name:'결정 장갑',icon:'glove',craft:4,cores:0,cost:320,charge:4,rockDamage:.15,desc:'굴착 충전량 +4%p / 암반 피해 +15%'},
{id:'riftstep',slot:'feet',name:'결정 장화',icon:'boot',craft:6,cores:0,cost:620,dash:true,move:.16,dashReduction:1,desc:'이동 속도 +16% / 3칸 돌진 / 재사용 5초'},
{id:'sungrip',base:'riftgrip',slot:'hands',name:'여명 결정 장갑',icon:'glove',craft:12,cores:3,cost:4600,charge:8,rockDamage:.35,desc:'굴착 충전량 +8%p / 암반 피해 +35%'},
{id:'sunstep',base:'riftstep',slot:'feet',name:'여명 결정 장화',icon:'boot',craft:16,cores:5,cost:6500,dash:true,move:.24,dashReduction:2,desc:'이동 속도 +24% / 3칸 돌진 / 재사용 4초'},
{id:'pulsegloves',slot:'hands',name:'축전 장갑',cost:1250,charge:6,icon:'glove',desc:'광석 한 칸당 채굴 스킬 충전량 +6%p'},
{id:'springboots',slot:'feet',name:'반동 추진화',cost:4800,move:.18,dash:true,dashReduction:2,icon:'boot',desc:'이동 속도 +18% / 3칸 돌진 / 첫 벽 피해 2배 / 재사용 4초'},
{id:'fieldpack',slot:'pack',name:'장거리 탐사낭',cost:5400,bag:60,time:90,icon:'bag',desc:'가방 +60칸 / 탐험 시간 +90초'},
{id:'firepick',slot:'tool',name:'오팔 곡괭이',cost:28000,power:26,haste:.25,feverPower:12,icon:'pick',desc:'채굴 피해 +26 / 속도 +25% / 피버 중 피해 +12 / 주 대상 포함 최대 2칸'},
{id:'juice',slot:'supply',name:'충전 주스',cost:45,icon:'battery',desc:'탐험 중 배터리 35% 회복'},
{id:'bomb',slot:'supply',name:'굴착 폭탄',cost:65,icon:'bomb',desc:'주변 8칸에 채굴 피해 4배 / 정상 광물 획득'},
{id:'snack',slot:'supply',name:'집중 쿠키',cost:50,icon:'cookie',desc:'현재 탐험에서 60초간 채굴 속도 +50%'}];
items.push(
{id:'saltcharm',slot:'relic',name:'소금꽃 부적',cost:0,bonus:.06,bag:12,icon:'clover',desc:'소금꽃 동굴 3층 도달과 꽃소금 결정 12개 수집 / 가방 +12칸 / 추가 광물 확률 +6%p'},
{id:'opalheart',slot:'relic',name:'노을의 심장',cost:0,feverTime:2,crit:.04,icon:'lamp',desc:'노을 오팔층 5층 도달과 불꽃 오팔 20개 수집 / 피버 2초 연장 / 치명타 +4%p'},
{id:'earthseal',slot:'relic',name:'지층의 인장',cost:0,power:4,icon:'clover',desc:'누적 채굴 300개 발견 보상 / 채굴 피해 +4'},
{id:'moonlens',slot:'relic',name:'달빛 탐사경',cost:0,light:70,bonus:.03,icon:'lamp',desc:'광물 10종 발견 보상 / 시야 +70 / 추가 광물 +3%p'},
{id:'ancientgear',slot:'relic',name:'고대 동력핵',cost:0,idle:.2,time:60,icon:'battery',desc:'별빛 유적 5층 보상 / 방치 +20% / 탐험 +60초'},
{id:'faultcore',slot:'relic',name:'공명 동력핵',cost:0,rockDamage:.2,time:30,icon:'battery',desc:'공명 단층 5층 도달 및 공명석 12개 발견 / 암반 피해 +20% / 탐험 +30초'}
);
const mineDisplayOrder=[...mines].sort((a,b)=>a.level-b.level||a.total-b.total);
const previousTotals=[0,60,130,220,340,500,700,950,1250,1600,2000,2450,2950,3500,4100,4800,5600,6500,7500];
const thresholds=[0,160,360,640,1000,1450,2050,2800,3700,4750,5950,7300,8800,10450,12250,14350,16750,19450,22500];
mineDisplayOrder.forEach((m,n)=>{
 m.oldTotal=m.total;m.previous=mineDisplayOrder[n-1]?.id;
 m.previousDepth=n===1?3:n<5?4:n<11?5:6;
 m.oldDepth=n===1?5:n<5?6:n<11?7:n<15?8:10;

 m.oldVeins=n===0?0:n===1?4:n<5?6:n<11?8:n<15?10:12;

 m.defense=[0,15,22,29,36,42,49,56,63,70,77,84,92,100,108,116,124,132,140][n];
 if(n)m.defense+=Math.round(4+2*n+n*n/2);
 m.oldHP=n?90+27*n+3*n*n:0;
 m.sealHP=Math.round(m.oldHP*(1.5+n/6));
});
items.push(
 {id:'wingpick',slot:'tool',name:'쌍날 곡괭이',cost:900,power:10,icon:'pick',desc:'피해 +10 / 타격 방향 기준 중앙과 좌우 한 칸씩 동시 채굴'},
 {id:'windstep',slot:'feet',name:'질풍 추진화',cost:1200,move:.14,dash:true,dashReduction:1,icon:'boot',desc:'이동 속도 +14% / 3칸 돌진 / 첫 벽 피해 2배 / 재사용 5초'}
);
// Preserve the old shop multipliers and mining behavior independently of purchase rules.
const restrictedTools=new Set(['stardrill','excavator','laser','firepick']);
for(const i of items){
 if(i.craft||!i.cost)continue;
 const tier=i.slot!=='supply'&&i.id!=='dashboots'&&[[20000,16,3200,12],[10000,14,1600,9],[3500,10,650,6],[1500,7,250,4],[800,5,100,3],[450,3,40,2],[300,2,15,1]].find(([price])=>i.cost>=price);
 if(tier){
  i.swift=tier[1]>=7;
  if(restrictedTools.has(i.id)){i.minLevel=tier[1];i.minTotal=tier[2]*3}
  i.cost*=tier[3];
 }
 i.cost*=10;
}
// New stock uses final gold prices.
items.push(
 {id:'flintpick',slot:'tool',icon:'pick',name:'부싯돌 곡괭이',cost:5200,power:5,crit:.08,desc:'피해 +5 / 치명타 +8%p / 인접 한 칸 추가 타격'},
 {id:'shaftdrill',slot:'tool',icon:'drill',name:'터널 관통 드릴',cost:32000,power:8,rockDamage:.65,desc:'피해 +8 / 암반 피해 +65% / 전방 세 칸 관통'},
 {id:'crescent',slot:'tool',icon:'pick',name:'초승달 쌍날',cost:128000,power:15,haste:.22,swift:true,desc:'피해 +15 / 채굴 속도 +22% / 중앙과 좌우 동시 타격'},
 {id:'faultmaul',slot:'tool',icon:'hammer',name:'단층 분쇄추',cost:760000,power:24,rockDamage:1.2,swift:true,desc:'피해 +24 / 암반 피해 +120% / 상하좌우 네 칸 동시 타격'},
 {id:'ambergrip',slot:'hands',icon:'glove',name:'호박석 장갑',cost:3600,power:1,haste:.05,desc:'채굴 피해 +1 / 채굴 속도 +5%'},
 {id:'coilgrip',slot:'hands',icon:'glove',name:'자력 코일 장갑',cost:148000,charge:9,bonus:.04,desc:'광석당 스킬 충전 +9%p / 추가 광물 확률 +4%p'},
 {id:'swiftstep',slot:'feet',icon:'boot',name:'번개 추진화',cost:350000,dash:true,dashReduction:3,move:.24,desc:'이동 속도 +24% / 세 칸 돌진 / 첫 벽 피해 2배 / 재사용 3초'},
 {id:'courierpack',slot:'pack',icon:'bag',name:'배달부 배낭',cost:11800,bag:22,move:.09,desc:'가방 +22칸 / 이동 속도 +9%'},
 {id:'vaultpack',slot:'pack',icon:'bag',name:'금고 배낭',cost:495000,bag:85,sale:.12,desc:'가방 +85칸 / 광물 판매가 +12%'},
 {id:'emberlamp',slot:'head',icon:'lamp',name:'불씨 탐사등',cost:16500,light:90,time:65,desc:'시야 +90 / 탐험 시간 +65초'},
 {id:'steamclock',slot:'charm',icon:'coin',name:'태엽 회중시계',cost:22000,idle:.35,time:45,desc:'방치 수익 +35% / 탐험 시간 +45초'},
 {id:'geodebrooch',slot:'charm',icon:'clover',name:'자수정 브로치',cost:198000,bonus:.10,crit:.06,desc:'추가 광물 확률 +10%p / 치명타 +6%p'}
);
function itemGap(i){
 if(save.owned.includes(i.id)||!i.minLevel)return '';
 return [level()<i.minLevel?'Lv.'+i.minLevel:'',save.total<i.minTotal?'채굴 '+num(save.total)+'/'+num(i.minTotal)+'개':''].filter(Boolean).join(' / ');
}
const surveys={
 salt:{title:'소금꽃 표본',depth:3,ore:27,target:12,reward:{juice:2,snack:1}},
 storm:{title:'갱도 재충전',depth:5,event:'stormVein',action:'4칸 이상 뇌전석 광맥 완전 채굴',target:3,reward:{snack:3,bomb:3}},
 opal:{title:'노을 속 채굴',depth:6,event:'feverOre',action:'피버 중 광석 채굴',target:12,reward:{juice:3,snack:4,bomb:3}},
 meadow:{title:'초입 지질 조사',depth:3,ore:1,target:5,reward:{juice:1,snack:1}},
 grove:{title:'버섯 숲의 충전석',depth:3,event:'charge',action:'충전석 사용',target:2,reward:{juice:2}},
 crystal:{title:'수정 광맥 표본',depth:4,ore:9,target:10,reward:{bomb:2}},
 tide:{title:'가라앉은 보급품',depth:4,event:'chest',action:'보물 상자 발견',target:3,reward:{juice:1,bomb:2}},
 rail:{title:'끊긴 철로의 물류',depth:4,event:'cart',action:'운반 카트로 광물 보내기',target:10,reward:{snack:2,bomb:1}},
 frost:{title:'설원 결정 채집',depth:5,ore:13,target:14,reward:{juice:2,bomb:1}},
 ember:{title:'분출구 너머의 고품질 광석',depth:5,event:'rich',action:'고품질 광석 채굴',target:3,reward:{juice:3}},
 astral:{title:'별빛 표본 수집',depth:5,ore:15,target:10,reward:{snack:3}},
 fossil:{title:'화석층 발굴 일지',depth:6,ore:19,target:10,reward:{bomb:3}},
 fault:{title:'두 번의 공명',depth:6,event:'resonance',action:'공명석 광맥 완전 채굴',target:2,reward:{juice:2,snack:2,bomb:1}},
 canal:{title:'제방의 푸른 표본',depth:3,ore:21,target:8,reward:{juice:2,snack:1}},
 lantern:{title:'어둠 속 등불',depth:5,event:'lamp',action:'탐사 등불 켜기',target:3,reward:{juice:2,snack:2}},
 crown:{title:'왕관의 두 심장',depth:6,event:'crownVein',action:'대형 심철석 광맥 완전 채굴',target:2,reward:{juice:3,bomb:2}},
 clay:{title:'붉은 결 따라가기',depth:3,ore:24,target:9,reward:{juice:1,snack:2}},
 vault:{title:'남겨진 보급품',depth:4,event:'veinCache',action:'황철석 보급 상자 열기',target:2,reward:{juice:2,bomb:2}},
 jade:{title:'협곡의 푸른 결',depth:6,event:'jadeVein',action:'대형 청옥 광맥 완전 채굴',target:2,reward:{juice:2,snack:3,bomb:2}}
};
const surveyThresholds=[3,6,10,13,16,19];
function surveysCompleted(claims){
 return Array.isArray(claims)?mines.filter(m=>claims.includes('survey:'+m.id)).length:0;
}
function surveyPoints(claims){
 const count=surveysCompleted(claims);
 return surveyThresholds.filter(n=>count>=n).length;
}
function normalizeSurveyCounts(counts){
 return Object.fromEntries(Object.entries(surveys).filter(([id,q])=>
  q.event&&Number.isSafeInteger(counts?.[id])&&counts[id]>0).map(([id,q])=>[id,Math.min(q.target,counts[id])]));
}
function countSurveyEvent(event,amount=1){
 const q=surveys[area];
 if(mode!=='mine'||q?.event!==event)return;
 save.surveyCounts[area]=Math.min(q.target,(save.surveyCounts[area]||0)+amount);
}
function surveyStatus(m){
 const q=surveys[m.id];
 const progress=Math.min(q.target,q.event?(save.surveyCounts[m.id]||0):(save.collection[ores[q.ore].name]||0));
 const depth=Math.min(q.depth,depthFor(m.id));
 return {progress,depth,claimed:save.claims.includes('survey:'+m.id),ready:progress>=q.target&&depth>=q.depth&&mineUnlocked(m)};
}
function surveyReward(q){
 return Object.entries(q.reward).map(([id,count])=>items.find(i=>i.id===id).name+' '+count+'개').join(' / ');
}
function claimSurvey(id){
 const m=mines.find(m=>m.id===id);
 if(mode!=='town'||!m)return false;
 const status=surveyStatus(m),q=surveys[id];
 if(!status.ready||status.claimed)return false;
 if(Object.entries(q.reward).some(([key,n])=>save.supplies[key]+n>999)){
  toast('소모품 수량 한도에 가까워 보급품을 받지 못했습니다. 여유를 확보해 주세요.');
  return false;
 }
 for(const [key,n] of Object.entries(q.reward))save.supplies[key]+=n;
 const before=surveyPoints(save.claims);
 save.claims.push('survey:'+id);
 const gained=surveyPoints(save.claims)-before;
 record(`${m.name} 조사 완료: ${q.title}`);
 persist();updateUI();tone('upgrade');
 if(openPanel==='result'&&returnSummary)showReturnResult();
 else showMine();
 toast(`${m.name} 조사 보급품을 받았습니다.${gained?' 스탯 포인트 +'+gained:''}`);
 return true;
}
function surveyHTML(m){
 const q=surveys[m.id],status=surveyStatus(m);
 const action=q.event?q.action:ores[q.ore].name+' 수집';
 const claimable=status.ready&&!status.claimed&&mode==='town';
 return `<section class="card survey-card"><h3>${q.title}</h3>
  <div class="survey-line"><span>${action}</span><b>${status.progress} / ${q.target}${['charge','resonance','lamp','crownVein','veinCache','jadeVein','stormVein','feverOre'].includes(q.event)?'회':'개'}</b></div>
  <div class="survey-line"><span>최고 도달 층</span><b>${status.depth} / ${q.depth}층</b></div>
  <progress class="survey-progress" aria-label="${action}" max="${q.target}" value="${status.progress}"></progress>
  <p>${status.claimed?'보급품 수령 완료':'보급품 '+surveyReward(q)}</p>
  ${claimable?`<button class="secondary" data-survey="${m.id}">조사 보급품 받기</button>`:status.ready&&!status.claimed?'<p>마을로 귀환한 뒤 받을 수 있습니다.</p>':''}</section>`;
}
const slots={tool:'채굴 도구',skin:'스킨',head:'조명',pack:'배낭',hands:'작업 장갑',feet:'신발',charm:'보조 장비',relic:'유물'};
function inventoryDefaults(){return{shards:0,hearts:0,veinSkills:{},owned:['pick','basic'],equipped:{tool:'pick',skin:'basic'},supplies:{juice:2,bomb:1,snack:1},idle:null,toolMastery:{},revision:6}}
function normalizeInventory(s){const d=inventoryDefaults();
 const validCount=n=>Number.isSafeInteger(n)&&n>0?Math.min(9999999,n):0;
 s.shards=validCount(s.shards);s.hearts=validCount(s.hearts);
 s.veinSkills=Object.fromEntries(mines.map(m=>[m.id,validCount(s.veinSkills?.[m.id])]));
 s.owned=[...new Set([...d.owned,...(Array.isArray(s.owned)?s.owned:[])])].filter(id=>items.some(i=>i.id===id&&i.slot!=='supply'));s.equipped={...d.equipped,...s.equipped};for(const slot of Object.keys(s.equipped))if(!items.some(i=>i.id===s.equipped[slot]&&i.slot===slot&&s.owned.includes(i.id)))delete s.equipped[slot];s.equipped.tool ||= 'pick';s.equipped.skin ||= 'basic';s.supplies=Object.fromEntries(items.filter(i=>i.slot==='supply').map(i=>[i.id,Math.max(0,Math.min(999,Math.floor(Number(s.supplies?.[i.id]??d.supplies[i.id])||0)))]));s.revision=6;if(!s.idle||!Number.isFinite(s.idle.at)||!Number.isFinite(s.idle.rate)||s.idle.rate<0||!mines.some(m=>m.id===s.idle.mine))s.idle=null;return s}
const equipItem=slot=>items.find(i=>i.id===save.equipped[slot]);
const masteryThresholds=[15,45,100,220,360,550,800,1200];
function toolMasteryLevel(id=save.equipped.tool){
 const experience=save.toolMastery[id]||0;
 return masteryThresholds.filter(threshold=>experience>=threshold).length;
}
function trainTool(){
 const tool=save.equipped.tool,experience=save.toolMastery[tool]||0;
 if(experience>=masteryThresholds.at(-1))return false;
 save.toolMastery[tool]=experience+1;
 return masteryThresholds.includes(experience+1);
}
function masteryHTML(){
 const tool=equipItem('tool'),level=toolMasteryLevel(),count=save.toolMastery[tool.id]||0,next=masteryThresholds[level];
 return `<section class="card mastery-card"><h3>${tool.name} 숙련 ${level}단계</h3><p>이 도구로 광석을 캐면 숙련이 오릅니다. 단계마다 채굴 피해 +1</p>${next?`<progress max="${next}" value="${count}" aria-label="도구 숙련 진행률"></progress><small>다음 단계까지 ${next-count}곳 채굴</small>`:'<small>최고 숙련 달성</small>'}</section>`;
}
// Older saves already earned three points for each completed rebirth.
// Only the additional points from known pre-rebirth levels need storing.
const rpReward=lv=>3+Math.max(0,lv-10);
const rpGoods=[
 {id:'power',name:'대지의 힘',icon:'faultmaul',step:2,label:'채굴 피해',unit:''},
 {id:'haste',name:'바람의 리듬',icon:'swiftstep',step:.05,label:'채굴 속도',unit:'%'},
 {id:'bag',name:'공간 확장',icon:'vaultpack',step:8,label:'가방',unit:'칸'},
 {id:'charge',name:'전류 증폭',icon:'coilgrip',step:2,label:'광석당 충전과 저장 한도',unit:'%p'},
 {id:'time',name:'영구 동력',icon:'steamclock',step:45,label:'탐험 시간',unit:'초'}
];
const rpArtifacts=[
 {id:'sparkCore',name:'여명의 심장',icon:'emberlamp',price:5,desc:'새 탐험을 시작할 때 스킨 스킬이 100% 충전됩니다.'},
 {id:'pulseRune',name:'공명 각인',icon:'geodebrooch',price:8,desc:'모든 스킨의 채굴 스킬 피해가 50% 증가합니다.'},
 {id:'breath',name:'광맥의 숨결',icon:'coilgrip',price:6,desc:'정밀 강타에 성공할 때마다 배터리가 3% 회복됩니다.'}
];
const rpSkins=items.filter(i=>i.slot==='skin'&&i.id!=='basic');
const rpSingles=[...rpSkins,...rpArtifacts];
function rpBalance(state=save){
 const ranks=state.rpRanks||{};
 const spent=rpGoods.reduce((sum,g)=>{
  const n=ranks[g.id]||0;
  return sum+n*(n+1)/2;
 },0);
 return state.rebirths*3+(state.rpExtra||0)-spent-(state.rpPaid||[]).reduce((sum,id)=>sum+rpSingles.find(g=>g.id===id).price,0);
}
function loadRP(s,rebirths){
 const rpRanks={},rpExtra=s.rpExtra??0,rpPaid=s.rpPaid??[];
 if(!Number.isSafeInteger(rpExtra)||rpExtra<0||(!rebirths&&rpExtra)||!Array.isArray(rpPaid)||
    new Set(rpPaid).size!==rpPaid.length||rpPaid.some(id=>!rpSingles.some(g=>g.id===id)))throw Error('invalid RP');
 for(const g of rpGoods){
  const rank=s.rpRanks?.[g.id]??0;
  if(!Number.isSafeInteger(rank)||rank<0)throw Error('invalid perk');
  if(rank)rpRanks[g.id]=rank;
 }
 const data={rebirths,rpRanks,rpExtra,rpPaid:[...rpPaid]};
 const left=rpBalance(data);
 if(!Number.isSafeInteger(left)||left<0)throw Error('invalid RP');
 return data;
}
const hasArtifact=id=>save.rpPaid.includes(id);
function rpBonus(key){
 const rank=save.rpRanks?.[key];
 return rank?rank*rpGoods.find(g=>g.id===key).step:0;
}
function rpLink(){
 return `<button class="rp-link" data-act="rpStore">환생 포인트 상점 <b>${rpBalance()} RP ›</b></button>`;
}
let rpOffer=null,rpTab='perks';
const rpTabs={perks:'영구 강화',skins:'스킨',artifacts:'환생 유물'};
const rpStock=()=>rpTab==='skins'?rpSkins:rpTab==='artifacts'?rpArtifacts:rpGoods;
function rpPrice(g){
 if(g.step)return (save.rpRanks[g.id]||0)+1;
 return (g.slot==='skin'?save.owned.includes(g.id):hasArtifact(g.id))?0:g.price;
}
function showRP(id='',tab=rpTab){
 if(!Object.hasOwn(rpTabs,tab))return;
 if(tab!==rpTab)$('sheet').scrollTop=0;
 rpTab=tab;
 const available=rpBalance(),town=mode==='town';
 rpOffer=null;
 const cards=rpStock().map(g=>{
  const rank=save.rpRanks[g.id]||0,cost=rpPrice(g),skin=g.slot==='skin';
  const value=n=>'+'+Math.round(n*g.step*(g.unit==='%'?100:1))+g.unit;
  const enabled=town&&cost>0&&cost<=available;
  const confirm=id===g.id&&enabled;
  if(confirm)rpOffer={id,cost};
  const detail=g.step?g.label+'<br>'+value(rank)+' → '+value(rank+1):
   skin?g.desc.replace(' : ',' / '):g.desc;
  const status=skin?(save.equipped.skin===g.id?'장착 중':'보유 중'):'적용 중';
  return `<article class="item-row rp-good">${itemIcon(skin?g:items.find(i=>i.id===g.icon))}
   <div><h3>${g.name} ${g.step?'<small>'+rank+'단계</small>':''}</h3>
   <p>${detail}</p>
   ${confirm?`<small>구매 후 ${available-cost} RP</small>`:''}</div>
   <div class="rp-action">${!cost&&skin&&town&&save.equipped.skin!==g.id?
    `<button class="secondary" data-equip="${g.id}">장착<small>보유 중</small></button>`:
    `<button class="secondary" ${enabled?'':'disabled'} data-${confirm?'rp-buy':'rp-select'}="${g.id}">${cost?cost+' RP':status}
    <small>${!cost?'':!town?'마을 전용':!enabled?'잔액 부족':confirm?'구매 확정':'선택'}</small></button>`}
   ${confirm?'<button class="secondary" data-act="rpStore">취소</button>':''}</div></article>`;
 }).join('');
 openSheet('rpStore','환생 포인트 상점',`
  <section class="rp-head"><span>환생 ${save.rebirths}회</span><strong>보유 ${available} RP</strong>
  <p>환생 직전 10레벨 기준 3 RP, 이후 레벨마다 1 RP 추가<br>${level()>=10?'현재 '+level()+'레벨 기준 '+rpReward(level())+' RP 지급':'10레벨부터 환생 조건을 확인하세요.'}</p></section>
  <div class="tabs rp-tabs">${Object.entries(rpTabs).map(([k,v])=>`<button data-rp-tab="${k}" class="${rpTab===k?'selected':''}">${v}</button>`).join('')}</div>
  <p class="note">${rpTab==='perks'?'단계 제한 없이 강화할 수 있습니다. 다음 단계 숫자만큼 RP가 필요합니다.':rpTab==='skins'?'스킨은 RP로만 구매하며 구매 즉시 장착합니다.':'한 번 구매하면 장착 없이 영구 적용됩니다.'} ${town?'확정 후에는 취소할 수 없습니다.':'마을에서 구매할 수 있습니다.'}</p>
  ${cards}<button class="primary secondary" data-act="rebirth">환생 제단 보기</button>`);
}
function buyRP(id){
 if(restarting||mode!=='town'||openPanel!=='rpStore'||rpOffer?.id!==id)return;
 const good=rpStock().find(g=>g.id===id);
 if(!good)return;
 const cost=rpPrice(good);
 if(!cost||cost!==rpOffer.cost||rpBalance()<cost)return;
 rpOffer=null;
 const prior=save;
 save={...save};
 if(good.step)save.rpRanks={...save.rpRanks,[id]:cost};
 else{
  save.rpPaid=[...save.rpPaid,id];
  if(good.slot==='skin'){
   save.owned=[...save.owned,id];
   save.equipped={...save.equipped,skin:id};
  }
 }
 persist();
 if(saveFailed||restarting){
  save=prior;
  showRP();toast('저장하지 못해 구매를 취소했습니다. 포인트는 유지됩니다.');return;
 }
 updateUI();showRP();tone('upgrade');toast(good.name+(good.step?' '+cost+'단계':'')+' 적용 / 남은 '+rpBalance()+' RP');
}
function bonus(key,replacement){
 const removed=replacement&&save.equipped[replacement.slot];
 const tool=replacement?.slot==='tool'?replacement.id:save.equipped.tool;
 const trained=key==='power'?(save.toolLevels?.[tool]||0)*2+toolMasteryLevel(tool):0;
 return Object.values(save.equipped).reduce((sum,id)=>{
  return id===removed?sum:sum+(items.find(i=>i.id===id)?.[key]||0);
 },trained+rpBonus(key)+(replacement?.[key]||0));
}
let growthTab='equipment',equipmentSlot='tool',shopTab='tool',shopSlot='all',snackUntil=0,blast=false;
const MAX_COMBO_SECONDS=25;
const feverDuration=()=>8+(equipItem('relic')?.feverTime||0);
const skinSkills={
 basic:['집중 굴착','주변 8칸에 2배 피해',2,'#ffd478'],
 bunny:['섬광 굴착','가까운 벽 방향으로 4칸 관통, 3배 피해',3,'#ffabd2'],
 mole:['지진','인접한 한 곳에 9배 피해, 광석 우선',9,'#f3b07a'],
 robot:['십자 빔','상하좌우 두 칸씩 3배 피해',3,'#66f7ef'],
 star:['별똥비','반경 3칸의 보이는 광석 최대 5개에 3배 피해',3,'#cfacff'],
 granite:['암반 붕괴','주변 8칸에 2배, 바위와 핵심 광석에 6배 피해',2,'#ff946d'],
 spelunker:['빛의 파동','주변 8칸에 2배 피해, 30초간 시야 확대',2,'#96dfff'],
 quartermaster:['동력 회수','주변 8칸에 2배 피해, 배터리 12% 회복',2,'#b9f291']
};
for(const i of items.filter(i=>i.slot==='skin')){
 const [name,desc]=skinSkills[i.id];
 i.desc=(i.id==='basic'?'기본 작업복':i.desc)+' / '+name+' : '+desc;
}
const skillInfo=()=>skinSkills[save.equipped.skin]||skinSkills.basic;
const chargeCapacity=()=>100+rpBonus('charge');
const skillGain=()=>12+rpBonus('charge')+(equipItem('hands')?.charge||0);
let combo=0,comboLeft=0,feverLeft=0,hitStop=0,impactRings=[],lootFlights=[],lastHit={dx:0,dy:0,push:0,at:-10};
const comboBoost=()=>feverLeft>0?1.35:1+Math.min(.2,Math.floor(combo/5)*.02);

const toolIconColors={
 flintpick:'#efa060',shaftdrill:'#68d9d3',faultmaul:'#ca8d77',
 pick:'#96a6ac',ironpick:'#c2d7df',prospectpick:'#daaa68',diamondpick:'#73ddd7',
 hammer:'#aabccc',tunnelhammer:'#b489ab',drill:'#e6bd64',stardrill:'#b4a5f4',coraldrill:'#e9988b'
};
function forgeIcon(boot,gold){
 const trim=gold?'#ffd587':'#93f4dd',base=gold?'#874b48':'#275674';
 const body=boot?'M12 10h29l-1 21 16 11v12H13V33z':'M16 42 8 29q0-9 9-3l5 4V13q0-6 7-4l2 13V8q3-6 8 0l1 13 2-11q6-3 7 3l-1 14 4-8q7-1 6 6l-6 17-5 14H19z';
 return `<path d="${body}" fill="${base}" stroke="#15283b"/><path fill="${trim}" d="M15 46h35v7H15zM29 18l11 13-11 13-11-13z"/><path d="M29 18v25l11-12z" fill="#518caa" stroke="none"/><path d="M21 30l8-10" stroke="#fff6d9"/>${gold?'<path fill="#fff1b8" d="M5 15l6-3 3-8 3 8 7 3-7 3-3 8-3-8z"/>':''}`;
}
const distinctItemIcons={
 crescent:'<path fill="#906341" d="m12 49 32-32 5 5-32 32z"/><path fill="#afabfa" d="M7 8Q45 2 59 53L42 39 32 23 19 21Zm3 11 20 9 8 17-12-9Z"/>',
 ambergrip:forgeIcon(false,true)+'<path fill="#ffc55e" d="M33 24l8 10-8 10-8-10z"/>',
 coilgrip:forgeIcon(false,false)+'<path stroke="#fff2af" d="M19 34h30m-30 5h30m-30 5h28"/>',
 swiftstep:forgeIcon(true,false)+'<path fill="#fff690" d="M30 7 11 33h11l-6 17 23-27H27z"/>',
 courierpack:'<path fill="#cd7950" d="M9 19h48v34H9z"/><path fill="#ffd387" d="M9 19h48L34 39z"/><path d="M23 19v-7h21v7"/>',
 vaultpack:'<path fill="#618898" d="M12 13h44v43H12z"/><circle cx="34" cy="34" r="14" fill="#dca95e"/><path d="M34 24v20M24 34h20"/>',
 emberlamp:'<path fill="#d58a48" d="M22 12h24v10l6 31H16l6-31Z"/><path fill="#fff7a6" d="m34 21 9 17-9 10-9-10Z"/>',
 steamclock:'<circle cx="34" cy="12" r="7" fill="#ad7433"/><circle cx="34" cy="36" r="22" fill="#f9cd7d"/><path d="M34 21v15l10 4"/>',
 geodebrooch:'<path fill="#b491ef" d="m34 5 21 23-21 31-21-31z"/><path d="M13 28h42L34 44 13 28M34 5v39"/>',
 wingpick:'<path d="M9 50L43 16l5 5L14 55z" fill="#ba8651"/><path d="M8 12Q40 4 53 46L37 34l-3-10-12 1z" fill="#73e6d7"/><path d="M10 13Q42 7 52 45L36 19z" fill="#e5fff1"/><path d="M28 17l9-2 6 11-9 4z" fill="#ffc561"/>',
 windstep:'<path d="M24 9h22v26l12 8v9H17V39l7-8z" fill="#389e9a"/><path d="M9 15l25 10-5 14-15-6 9-2-12-6 10-1z" fill="#defff4"/>',
 riftgrip:forgeIcon(false,false),riftstep:forgeIcon(true,false),
 sungrip:forgeIcon(false,true),sunstep:forgeIcon(true,true),
 pulsegloves:'<path fill="#48758c" d="M15 36V18h8v10-17h8v16-20h8v20-14h8v20l8-5 4 6-13 16H22z"/><path fill="#85ddec" d="M21 46h26v10H21zM35 22l-9 14h8l-1 8 10-15h-9z"/>',
 springboots:'<path d="M19 11h25l-2 23 13 10v8H17V37z" fill="#416491"/><path fill="#abdfef" d="M10 16h12v22H10zM18 46h36v6H18z"/><path d="m27 17 10 4-10 5 10 5-10 5" fill="none" stroke="#a6e2f7"/>',
 fieldpack:'<path fill="#965a39" d="M14 21h37v31H14z"/><rect x="11" y="11" width="43" height="13" rx="5" fill="#e7af6d"/><path fill="#759c91" d="M19 31h26v16H19z"/><path d="M22 12v15m21-15v15M32 35v8m-4-4h8" stroke="#f3db9f"/>',
 firepick:'<path fill="#975e47" d="m13 50 28-38 6 6-28 38z"/><path fill="#e59375" d="M10 19Q34 0 54 19l4 17-16-12-12-6z"/><path fill="#ffe09d" d="m34 12 8 5-6 9-8-6z"/>',
 saltcharm:'<path fill="none" d="M12 10q4 22 21 25 17-3 21-25" stroke="#ceb693"/><path fill="#ffbfac" d="m33 20 14 16-14 21-14-21z"/><path d="m33 25 5 12-5 13-6-13z" fill="#fff0df"/>',
 opalheart:'<path fill="#b86459" d="M11 15h17l5 8 6-8h16l5 14-27 28L6 29z"/><path fill="#ffd68c" d="m33 25 13 6-13 17-12-17z"/><path fill="#85d3bf" d="m41 18 11 1 2 9z"/>',
 excavator:'<path d="M11 19h26l8 8v14H11z" fill="#c98754"/><path d="M21 41v13h10V41" fill="#9eadba"/><path d="m45 23 14 3-5 8 5 7H45z" fill="#becad2"/><path d="M17 25h16m-16 7h12m9-8v12"/>',
 laser:'<path d="M9 24h30l9 6v9H9z" fill="#877ac2"/><path d="M18 39v14h12V39" fill="#a9b6cf"/><path d="M18 28h16v7H18z" fill="#ebd9fb"/><path d="M48 30h9v9h-9z" fill="#bbabec"/><path d="M53 34h10" stroke="#ecd5ff"/>',
 dashboots:'<path d="M24 12h18v24l12 8v9H22V34h2z" fill="#638990"/><path d="M14 23h12v21H14z" fill="#658595"/><path d="M17 28h7v11h-7z" fill="#a1ecde"/><path d="M24 46h28m-38-3-4 6m6-6-1 8" stroke="#b2ead9"/>',
 wingboots:'<path d="M20 12h19v25l12 7v10H15V35h5z" fill="#9daed3"/><path d="m25 33 3-11 17-8-4 12-10 8z" fill="#f0df9d"/><path d="m29 30 11-9M16 47h34"/>',
 cargo:'<path d="M13 19h42v31H13z" fill="#71929e"/><path d="M22 19V9h24v10M18 26h32v11H18z" fill="#a9b8bb"/><path d="M22 41h24M19 50v5m29-5v5"/><circle cx="22" cy="52" r="4" fill="#cdab77"/><circle cx="47" cy="52" r="4" fill="#cdab77"/>',
 lens:'<path d="M12 28h44v15H12z" fill="#777391"/><circle cx="34" cy="32" r="15" fill="#9386c2"/><circle cx="34" cy="32" r="9" fill="#ace0e8"/><path d="m30 30 4-4" stroke="#f5f2dd"/>',
 merchant:'<path d="M34 12v42M22 54h24M14 23h40M17 23 9 42h16zm34 0-8 19h16z" fill="#e1b869"/><circle cx="34" cy="16" r="4" fill="#f3db9f"/>',
 juice:'<path d="M28 9h13v9l7 6v29H21V24l7-6z" fill="#b7d28f"/><path d="M27 9h15v9H27z" fill="#edbc6c"/><path d="M21 31h27v14H21z" fill="#eff4c3"/><path d="m35 30-6 9h8l-4 7" stroke="#70975d"/>',
 ancientgear:'<path d="m27 11 14 0 4 8 9 4 0 16-9 4-4 8H27l-4-8-9-4V23l9-4Z" fill="#b89969"/><circle cx="34" cy="31" r="12" fill="#5ca79e"/><circle cx="34" cy="31" r="5" fill="#d5ecb5"/>'
};
const uniformDetails={
 basic:'<path d="M15 26h38" stroke="#ffe29a"/>',
 bunny:'<path fill="#f3b6b6" d="M18 19 13 5h8l5 11m16 0 6-11h7l-5 15"/>',
 mole:'<path fill="#cc9460" d="M16 32h36v11H16z"/><path d="M32 32v10"/>',
 robot:'<path fill="#243951" d="M15 32h38v13H15z"/><path stroke="#7efbe1" d="M23 38h22"/>',
 star:'<path fill="#ffe280" d="m34 5 4 9 10 2-8 6 2 10-8-5-8 5 2-10-8-6 10-2Z"/>',
 granite:'<path fill="#7686a3" d="M12 23 22 8l8 20H12Zm44 0L46 8l-8 20h18Z"/>',
 spelunker:'<path fill="#75dae1" d="m34 5 9 13-9 11-9-11Z"/>',
 quartermaster:'<path fill="#e1a75b" d="M14 44h40v13H14z"/><path fill="#784326" d="M29 46h10v9H29z"/>'
};
function itemIcon(i){const color=i.color||'#94cbbb',toolColor=toolIconColors[i.id],shapes={glove:'<path d="M20 36V22q0-5 4-5t4 5v-8q0-5 4-5t4 5v8l3-6q2-4 5-2t2 6l-1 9 3-3q4-4 7 0t0 7L44 53H26L17 40q-3-5 0-7Z" fill="#a7bdbb"/><path d="M24 45h22v10H24z" fill="#577075"/>',pick:`<path d="m19 48 20-32 5 4-20 32Z" fill="#b08151"/><path d="m24 41 4 3m-7 1 4 3" stroke="#543733" stroke-width="2"/><path d="M16 19Q36 4 53 25L39 19 26 24Z" fill="${toolColor||'#93c9d6'}"/>`,hammer:`<path d="m24 50 18-28"/><path d="m22 12 29 14-8 17-29-14Z" fill="${toolColor||'#aabccc'}"/>`,drill:`<path d="M12 19h28v22H12z" fill="${toolColor||'#f0c36b'}"/><path d="m40 21 18 9-18 9Z" fill="#b0c7d3"/><path d="M18 41v13h11V41" fill="#829a96"/><path d="m44 25 0 9m5-6v5"/>`,boot:'<path d="M21 11h20v27l13 5v10H17V35h4Z" fill="#b6c9e7"/>',bag:'<rect x="16" y="16" width="37" height="40" rx="10" fill="#efc291"/><path d="M26 16v-5h17v5M22 36h25v13H22Z"/>',lamp:'<path d="M24 16v-6h20v6M20 18h28l5 34H15Z" fill="#f4d476"/><path d="M25 25h18v19H25Z" fill="#fff6c2"/>',battery:'<rect x="19" y="15" width="29" height="40" rx="6" fill="#9bd4b3"/><path d="M28 15V9h12v6M36 24l-8 12h11l-7 12"/>',clover:'<path d="M34 34C5 31 15 6 32 23 49 3 65 26 40 34 65 49 43 66 34 44 15 65 2 40 27 34Z" fill="#9bce9b"/>',coin:'<circle cx="34" cy="34" r="22" fill="#f4d37e"/><path d="M40 23H29v11h11v11H27M34 18v32"/>',skin:`<path d="M19 53V32h30v21Z" fill="#bd9976"/><path d="M13 32V22Q13 8 34 8t21 14v10Z" fill="${color}"/><path d="M9 32h50M22 38h24v8H22Z"/><rect x="29" y="15" width="10" height="10" fill="#fff0ac"/>`,bomb:'<circle cx="33" cy="38" r="19" fill="#a1b1c5"/><path d="M35 19q-3-15 12-10M47 5v9m-5-5h10"/>',cookie:'<circle cx="34" cy="34" r="22" fill="#e3bb85"/><path d="m24 25 2 1m16-3 2 2m-10 12 2 1m9 8 2 1m-24-4 2 1"/>'};return `<svg class="item-icon" viewBox="0 0 68 68" aria-hidden="true"><g fill="none" stroke="#152131" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${distinctItemIcons[i.id]||shapes[i.icon]}${i.icon==='skin'?uniformDetails[i.id]||'':''}</g></svg>`}
function currentRank(){let rank=minerRanks[0];for(const candidate of minerRanks)if(level()>=candidate.level&&save.total>=candidate.total)rank=candidate;return rank}
function nextRank(){const current=currentRank();return minerRanks[minerRanks.indexOf(current)+1]||null}
function rankBonus(key){return minerRanks.slice(0,minerRanks.indexOf(currentRank())+1).reduce((sum,rank)=>sum+(rank[key]||0),0)}
function rankHTML(){const rank=currentRank(),next=nextRank();return `<section class="card"><h3>광부 등급: ${rank.name}</h3><p>${rank.desc}</p>${next?`<p>다음 ${next.name}: Lv.${level()}/${next.level} / 누적 채굴 ${num(save.total)}/${num(next.total)}개</p>`:'<p>최고 등급에 도달했습니다. 최고 깊이와 광물 도감을 완성해 보세요.</p>'}</section>`}
function effectiveHTML(){return `<div class="effective"><h3>최종 능력치</h3><div><span>광부 등급</span><b>${currentRank().name}</b></div><div><span>채굴 피해</span><b>${power()}</b></div><div><span>이동 속도</span><b>${(moveSpeed()/T).toFixed(2)}칸/초</b></div><div><span>채굴 속도</span><b>${speedText()}</b></div><div><span>가방 / 탐험 시간</span><b>${bagMax()}칸 / ${Math.round(duration())}초</b></div><div><span>치명타 / 추가 광물</span><b>${(critChance()*100).toFixed(1)}% / ${(bonusChance()*100).toFixed(1)}%</b></div><div><span>${skillInfo()[0]} 충전</span><b>한 칸당 ${skillGain()}%</b></div><div><span>피버 지속</span><b>${feverDuration()}초${toolFeverBonus()?' / 피해 +'+toolFeverBonus():''}</b></div>${equipItem('feet')?.dash?'<div><span>돌진 대기</span><b>'+(DASH_COOLDOWN-bonus('dashReduction'))+'초</b></div>':''}</div>`}
function relicReady(id){
 if(id==='saltcharm')return depthFor('salt')>=3&&(save.collection[ores[27].name]||0)>=12;
 if(id==='opalheart')return depthFor('opal')>=5&&(save.collection[ores[29].name]||0)>=20;
 if(id==='faultcore')return depthFor('fault')>=5&&(save.collection[ores[20].name]||0)>=12;
 return id==='earthseal'?save.total>=300:id==='moonlens'?Object.values(save.collection).filter(n=>n>0).length>=10:id==='ancientgear'?depthFor('astral')>=5:false;
}
function claimRelic(id){const i=items.find(i=>i.id===id&&i.slot==='relic');if(!i||save.owned.includes(id)||!relicReady(id))return false;save.owned.push(id);if(!save.equipped.relic)save.equipped.relic=id;persist();showGear();updateUI();return true}
function enhanceTool(){if(mode!=='town')return false;const id=save.equipped.tool,n=save.toolLevels?.[id]||0,cost=200*(n+1)**2;if(n>=10||save.coins<cost)return false;save.coins-=cost;save.toolLevels={...save.toolLevels,[id]:n+1};persist();showGear();updateUI();return true}
function previewOre(){
 const m=mines.find(m=>m.id===(mode==='mine'?area:save.lastMine))||mines[0];
 const depth=mode==='mine'?floor:(save.checkpoints?.[m.id]?.floor||depthFor(m.id));
 const id=m.sample??m.pool.find(i=>ores[i].mine===m.id&&ores[i].min<=depth)??m.pool.find(i=>ores[i].min<=depth)??m.pool[0];
 return {id,m,depth,hp:oreHardness({ore:id},m.id,depth),name:`${m.name} ${depth}층 ${ores[id].name}`};
}
function sampleHits(sample,tool,extra=0){
 const hit=Math.round(power(tool,extra)*gearAdvantage(tool||equipItem('tool'),sample.m.id));
 return Math.ceil(sample.hp/Math.max(1,hit));
}
function upgradePreview(){
 const example=previewOre(),before=sampleHits(example),after=sampleHits(example,undefined,2);
 return example.name+' / 일반 타격 '+(before===after?'강화 전후 모두 '+before+'회':before+'회 → '+after+'회');
}
function advancementHTML(){const n=save.toolLevels?.[save.equipped.tool]||0;return `<section class="card"><h3>도구 강화 +${n}</h3><p>단계마다 현재 도구의 채굴 피해 +2 / 최대 10단계</p>${n<10?`<p>${upgradePreview()}</p><p>${sealPreview(nextLockedMine(),undefined,2)}</p>`:''}<button class="secondary" data-act="enhanceTool" ${mode!=='town'||n>=10||save.coins<200*(n+1)**2?'disabled':''}>${n>=10?'최대 강화':num(200*(n+1)**2)+'G 강화'}</button></section><section class="card"><h3>탐험 유물</h3>${items.filter(i=>i.slot==='relic').map(i=>`<div class="row"><div><h3>${i.name}</h3><p>${i.desc}</p></div><button class="secondary" data-relic="${i.id}" ${save.owned.includes(i.id)||!relicReady(i.id)?'disabled':''}>${save.owned.includes(i.id)?'획득 완료':relicReady(i.id)?'유물 받기':'미발견'}</button></div>`).join('')}</section>`}
function crystalSet(replacement){
 const piece=slot=>replacement?.slot===slot?replacement:equipItem(slot);
 const glove=piece('hands'),boot=piece('feet');
 return glove?.craft&&boot?.craft?(glove.base&&boot.base?2:1):0;
}
function setText(tier){
 return tier===2?'여명 세트 / 돌진 충돌 시 채굴 스킬 +35%':tier?'결정 세트 / 돌진 충돌 시 채굴 스킬 +20%':'세트 미착용';
}
function canForge(i){
 return mode==='town'&&!!i?.craft&&!save.owned.includes(i.id)&&(!i.base||save.owned.includes(i.base))&&
  save.shards>=i.craft&&save.hearts>=i.cores&&save.coins>=i.cost;
}
function forge(id){
 const i=items.find(i=>i.id===id);
 if(!canForge(i))return false;
 save.coins-=i.cost;save.shards-=i.craft;save.hearts-=i.cores;
 save.owned.push(i.id);save.equipped[i.slot]=i.id;equipmentSlot=i.slot;
 persist();tone('upgrade');updateUI();showForge();
 toast(i.name+' 장착 완료'+(crystalSet()?' / '+setText(crystalSet()):''));
 return true;
}
function showForge(){growthTab='forge';showStats()}
function nextCraft(){
 const pending=items.filter(i=>i.craft&&!save.owned.includes(i.id));
 return pending.find(canForge)||pending.find(i=>!i.base||save.owned.includes(i.base));
}
function forgeHTML(){
 const focus=nextCraft()||equipItem('hands');
 const recipes=items.filter(i=>i.craft);
 const card=i=>{
  const owned=save.owned.includes(i.id),worn=save.equipped[i.slot]===i.id;
  const base=i.base&&items.find(b=>b.id===i.base);
  const need=base&&!save.owned.includes(i.base)?base.name+' 제작 필요':'';
  const missing=[save.shards<i.craft?'조각 '+(i.craft-save.shards)+'개':'',
   save.hearts<i.cores?'결정핵 '+(i.cores-save.hearts)+'개':'',
   save.coins<i.cost?num(i.cost-save.coins)+'G':''].filter(Boolean);
  const cost=`조각 ${i.craft}개${i.cores?' / 결정핵 '+i.cores+'개':''} / ${num(i.cost)}G`;
  return `<article class="forge-piece ${worn?'worn':''}">
   <header>${itemIcon(i)}<div><small>${base?'진화':'제작'}${worn?' / 장착 중':owned?' / 보유':''}</small><h3>${i.name}</h3></div></header>
   <p>${i.desc}</p>${worn||!equipItem(i.slot)?'':itemComparison(i)}
   ${owned?(worn?'':`<button class="secondary" data-equip="${i.id}" ${mode==='town'?'':'disabled'}>장착</button>`):`<div class="forge-price">${cost}</div>${missing.length?'<p class="forge-gap">부족 / '+missing.join(' / ')+'</p>':''}<button class="secondary" data-forge="${i.id}" ${canForge(i)?'':'disabled'}>${need||(mode!=='town'?'마을에서 제작':canForge(i)?(base?'진화 후 장착':'제작 후 장착'):'재료와 골드를 모아 주세요')}</button>`}
  </article>`;
 };
 const featured=recipes.includes(focus)?focus:recipes[0];
 return `<section class="forge-info">
 <div class="forge-stock"><b>조각 ${num(save.shards)}</b><b>결정핵 ${num(save.hearts)}</b><b>${num(save.coins)}G</b></div>
 <p>${featured.cores?'2층부터 지도에서 결정실을 찾아 결정핵을 얻으세요.':'3칸 이상 이어진 광맥을 끝까지 캐면 조각이 모입니다.'}</p>
 ${crystalSet()?`<strong>${setText(crystalSet())}</strong>`:'<strong>장갑과 장화를 함께 끼면 돌진 타격 시 굴착 충전 +20%</strong>'}
 </section>${card(featured)}
 <details class="less"><summary>다른 장비 보기</summary>${recipes.filter(i=>i!==featured).map(card).join('')}</details>
 <details class="less"><summary>재료와 세트 효과</summary>
 <p>광맥을 끝까지 캐면 3칸 이상은 조각 1개, 5칸 이상은 2개를 얻습니다. 결정핵은 2층부터 지도에 단서가 표시되는 결정실에서 얻습니다.</p>
 <p>결정 장갑과 장화를 함께 끼고 돌진으로 벽을 치면 채굴 스킬이 20% 충전됩니다. 두 부위를 진화하면 35%가 충전되며 기존 장비도 남습니다.</p></details>`;
}
function showGear(){growthTab='equipment';showStats()}
function equipmentOverview(){
 const equipped=Object.entries(slots).map(([slot,name])=>{
  const item=equipItem(slot);
  return `<button type="button" class="gear-slot" data-gear-slot="${slot}" aria-pressed="${equipmentSlot===slot}"><span>${name}</span><strong>${item?.name||'미장착'}</strong></button>`;
 }).join('');
 const available=items.filter(item=>item.slot===equipmentSlot&&save.owned.includes(item.id));
 const cards=available.map(item=>{
  const worn=save.equipped[equipmentSlot]===item.id;
  return `<div class="item-row">${itemIcon(item)}<div><h3>${item.name}</h3><p>${item.desc}</p>${worn?'':itemComparison(item)}</div><button class="secondary" data-equip="${item.id}" ${worn||mode!=='town'?'disabled':''}>${worn?'장착 중':'장착'}</button></div>`;
 }).join('');
 const action=mode==='town'&&equipmentSlot!=='relic'?'<button class="secondary" data-act="equipmentShop">이 부위 상점 보기</button>':mode==='mine'?'<p class="note">장비는 기지에서 교체할 수 있습니다.</p>':'';
 return `<section class="equipment-group"><div class="gear-overview">${equipped}</div><h3>${slots[equipmentSlot]}</h3>${cards||'<p class="note">보유 장비가 없습니다.</p>'}${action}</section>`;
}
function showStats(){const points=freePoints();openSheet('stats','광부 성장',`<div class="legacy-row"><strong>남은 스탯 ${points}P</strong><button class="secondary" data-act="rebirth">환생 ${save.rebirths}회 ›</button></div>${rpLink()}<div class="seal-growth">채굴 피해 ${power()} / 봉인석 보너스 +${save.seals.length}<small>${sealPreview()}</small></div><div class="growth-hero"><canvas id="wardrobePreview" width="144" height="144" aria-label="현재 스킨과 장착 장구류 미리보기"></canvas><div><span class="tag">Lv.${level()} / ${currentRank().name}</span><h2>${equipItem('skin').name}</h2><p>${equipItem('skin').desc}</p></div></div><div class="tabs"><button data-growth="stats" class="${growthTab==='stats'?'selected':''}">스탯 배분</button><button data-growth="equipment" class="${growthTab==='equipment'?'selected':''}">장착 장비</button><button data-growth="forge" class="${growthTab==='forge'?'selected':''}">공방</button></div>${growthTab==='forge'?forgeHTML():''}${growthTab==='stats'?`<p class="intro">현재 채굴 속도는 ${speedText()}입니다. 집중 1점마다 타격 횟수가 2%씩 늘어납니다. 속도와 경험치 보너스는 30점까지 적용됩니다.</p>${statDefs.map(d=>`<div class="stat-row"><div class="stat-copy"><h3>${d.name} ${save.stats[d.key]}</h3><p>${d.desc}</p></div><div class="stat-buttons"><button class="secondary" data-stat="${d.key}" ${mode!=='town'||!spendable(d.key)?'disabled':''}>+1</button><button class="secondary" data-stat="${d.key}" data-amount="10" ${mode!=='town'||!spendable(d.key)?'disabled':''}>+${Math.min(10,spendable(d.key))||10}</button></div></div>`).join('')}<button class="primary secondary" data-act="resetStats" ${mode!=='town'?'disabled':''}>무료 재분배</button><p class="note">처음 3포인트, 레벨마다 3포인트. 광물별 누적 10개, 30개, 100개 수집마다 1포인트를 받습니다.</p>`:growthTab==='equipment'?equipmentOverview():''}${growthTab==='stats'?rankHTML():''}${growthTab==='forge'?'':effectiveHTML()+masteryHTML()+advancementHTML()}`)}
const shopEquipmentSlots=['hands','feet','pack','head','charm'];
function showEquipmentShop(){
 if(equipmentSlot==='skin')return showRP('','skins');
 shopTab=equipmentSlot==='tool'?'tool':'equipment';
 shopSlot=shopTab==='equipment'?equipmentSlot:'all';
 showShop();
}
function shopFilters(){
 if(shopTab!=='equipment')return '';
 const choices=[['all','전체'],...shopEquipmentSlots.map(slot=>[slot,slots[slot]])];
 return `<div class="shop-filters">${choices.map(([slot,name])=>`<button class="secondary" data-shop-slot="${slot}" aria-pressed="${shopSlot===slot}">${name}</button>`).join('')}</div>`;
}
function showShop(){openSheet('shop','도윤의 아이템 상점',`${rpLink()}<p class="intro">스킨은 위 환생 포인트 상점에서 구매하세요. 보유 ${num(save.coins)}G<br>별빛 터보 드릴, 전방 굴착기, 집속 레이저, 오팔 곡괭이만 구매 조건이 있습니다.<br>구매한 장비는 즉시 장착됩니다. 보유 장비는 성장에서 교체할 수 있습니다.</p><div class="tabs">${[['tool','도구'],['equipment','장비'],['supply','소모품']].map(([k,n])=>`<button data-shop="${k}" class="${shopTab===k?'selected':''}">${n}</button>`).join('')}</div>${shopFilters()}${items.filter(i=>!i.craft&&i.slot!=='skin').filter(i=>shopTab==='equipment'?shopEquipmentSlots.includes(i.slot)&&(shopSlot==='all'||shopSlot===i.slot):i.slot===shopTab).sort((a,b)=>a.cost-b.cost).map(i=>{const owned=save.owned.includes(i.id),full=i.slot==='supply'&&save.supplies[i.id]>=999;return `<article class="item-row">${itemIcon(i)}<div><h3>${i.name}</h3><p>${i.desc}</p>${itemComparison(i)}${itemGap(i)?`<p class="gear-lock">구매 조건 ${itemGap(i)}</p>`:''}<small>${i.slot==='supply'?`보유 ${save.supplies[i.id]}개`:slots[i.slot]}</small></div><button class="secondary" data-buy="${i.id}" ${owned||full||itemGap(i)||mode!=='town'||save.coins<i.cost?'disabled':''}>${owned?'보유 중':num(i.cost)+' G'}<small>${owned?'구매 완료':full?'보유 한도':itemGap(i)?'잠김':'구매'}</small></button></article>`}).join('')}<button class="primary secondary" data-act="gear">보유 장비 장착하기</button><button class="primary secondary" data-act="supplies">내 소모품 보기</button>${mode!=='town'?'<p class="note">구매는 마을에서 가능합니다.</p>':''}`)}
function buyItem(id,fromReport=false){const i=items.find(i=>i.id===id);if(!i||i.slot==='skin'||i.craft||itemGap(i)||i.slot==='relic'||mode!=='town'||save.coins<i.cost||save.owned.includes(id)||(i.slot==='supply'&&save.supplies[id]>=999))return false;save.coins-=i.cost;if(i.slot==='supply')save.supplies[id]++;else {save.owned.push(id);save.equipped[i.slot]=id}persist();if(!fromReport)showShop();updateUI();toast(i.name+(i.slot==='supply'?' 구매 완료':' 구매 및 장착 완료'));return true}
function equip(id){const i=items.find(i=>i.id===id);if(!i||i.slot==='supply'||mode!=='town'||!save.owned.includes(id))return false;save.equipped[i.slot]=id;equipmentSlot=i.slot;persist();showGear();updateUI();return true}
function showSupplies(){openSheet('supplies','탐험 소모품',`<p class="intro">탐험 중에 사용할 수 있습니다. 메뉴를 여는 동안 탐험 시간은 멈춥니다.</p>${items.filter(i=>i.slot==='supply').map(i=>`<div class="item-row">${itemIcon(i)}<div><h3>${i.name} ${save.supplies[i.id]}개</h3><p>${i.desc}</p></div><button class="secondary" data-use="${i.id}" ${mode!=='mine'||!save.supplies[i.id]?'disabled':''}>사용</button></div>`).join('')}<button class="primary secondary" data-act="shop">상점으로</button>`)}
function useSupply(id){if(mode!=='mine'||!save.supplies[id])return false;if(id==='juice'&&energy>=100){toast('배터리가 가득 차 있습니다.');return false}if(id==='snack'&&snackUntil>elapsed){toast('집중 쿠키 효과가 아직 남아 있습니다.');return false}if(id==='bomb'&&bag.reduce((a,b)=>a+b,0)>=bagMax()){toast('먼저 가방을 비워 주세요.');return false}if(!['juice','bomb','snack'].includes(id))return false;save.supplies[id]--;closeSheet();if(id==='juice')recoverBattery(35);if(id==='snack')snackUntil=elapsed+60;if(id==='bomb'){blast=true;const x=Math.floor(p.x/T),y=Math.floor(p.y/T);for(let yy=y-1;yy<=y+1;yy++)for(let xx=x-1;xx<=x+1;xx++){attackClock=0;dig(xx,yy)}blast=false;skillRing=clock}persist();updateUI();toast(items.find(i=>i.id===id).name+' 사용 완료');return true}
function idleMinutes(){return 480+120*(save.warehouse||0)}
function upgradeWarehouse(){if(mode!=='town')return false;const n=save.warehouse||0,cost=750*(n+1)**2;if(n>=6||save.coins<cost)return false;
 if(save.idle){const gain=idleReward();save.coins+=gain;save.earned+=gain;save.idle.at=Math.max(save.idle.at,Date.now())}
 save.coins-=cost;save.warehouse=n+1;persist();showIdle();updateUI();return true}
function idleReward(now=Date.now()){const job=save.idle;if(!job||!Number.isFinite(now))return 0;const reward=Math.floor(Math.min(idleMinutes(),Math.max(0,(now-job.at)/60000))*job.rate);return Number.isSafeInteger(reward)&&reward>=0?reward:0}
const mineEconomyRank=m=>m.economyRank??mines.indexOf(m);
function idleRateFor(m){return Math.round((2+mineEconomyRank(m)*2+power()*.15)*(1+bonus('idle')+rankBonus('idle'))*(1+(save.facility||0)*.1)*100)/100}
function beginIdle(id){if(mode!=='town'||save.idle)return false;const m=mines.find(m=>m.id===id);if(!m||!mineUnlocked(m))return false;save.idle={mine:id,at:Date.now(),rate:idleRateFor(m)};persist();showIdle();return true}
function claimIdle(stop=false,now=Date.now()){if(!save.idle||!Number.isFinite(now))return false;const job=save.idle,gain=idleReward(now);if(!stop&&gain<1)return false;save.coins+=gain;save.earned+=gain;if(stop)save.idle=null;else {const capped=now-job.at>=idleMinutes()*60000;job.at=capped?now:job.at+gain/job.rate*60000}persist();showIdle();updateUI();toast(`${num(gain)}G 방치 보상 수령${stop?' / 작업 종료':''}`);return gain}
function showIdle(){const job=save.idle;openSheet('idle','방치 채굴 작업소',`<div class="idle-hero">${itemIcon(items.find(i=>i.id==='drill'))}<h2>${job?'자동 드릴 가동 중':'쉬는 동안에도 차곡차곡'}</h2><p>직접 탐험과 별도로 운영하는 자동 작업소</p></div><section class="card"><h3>저장 창고 Lv.${save.warehouse||0}</h3><p>방치 보관 최대 ${idleMinutes()/60}시간 / 단계마다 2시간 증가</p><button class="secondary" data-act="warehouse" ${mode!=='town'||(save.warehouse||0)>=6||save.coins<750*((save.warehouse||0)+1)**2?'disabled':''}>창고 강화 ${num(750*((save.warehouse||0)+1)**2)}G</button></section><p class="intro">작업소 Lv.${save.facility||0} / 생산 +${(save.facility||0)*10}%</p><button class="primary secondary" data-act="facility" ${mode!=='town'||(save.facility||0)>=10||save.coins<500*((save.facility||0)+1)?'disabled':''}>작업소 강화 ${num(500*((save.facility||0)+1))}G</button>${job?`<div class="stats"><div><b>${num(idleReward())}G</b><small>쌓인 보상</small></div><div><b>${job.rate}G</b><small>분당 생산</small></div></div><p class="intro">${mines.find(m=>m.id===job.mine).name}에서 작업 중입니다. 장비 변경은 다음 작업 시작부터 반영됩니다.</p><button class="primary" data-act="idleClaim" ${idleReward()<1?'disabled':''}>보상 받기</button><button class="primary secondary" data-act="idleRefresh">보상 새로고침</button><button class="primary secondary" data-act="idleStop">보상 받고 작업 종료</button>`:`<p class="intro">해금한 광산을 선택하세요. 마을에서 시작할 수 있습니다.</p>${mines.filter(m=>mineUnlocked(m)).map(m=>`<div class="row"><div><h3>${m.name}</h3><p>분당 ${idleRateFor(m).toFixed(2)}G</p></div><button class="secondary" data-idle="${m.id}" ${mode!=='town'?'disabled':''}>작업 시작</button></div>`).join('')}<p class="note">게임을 닫아도 최대 ${idleMinutes()/60}시간까지 골드가 쌓입니다. 수령하면 다시 누적됩니다. 광물 도감과 경험치는 직접 탐험으로 성장합니다. 같은 기기와 브라우저에 저장됩니다.</p>`}`)}
// Calculate both the HUD and the stat budget from one cumulative XP curve.
function xpAt(lv){
 const n=lv-1;
 return n*n*(180+16*n);
}
function levelAt(xp,curve=xpAt){
 let lo=1,hi=2;
 while(curve(hi)<=xp&&hi<1048576){lo=hi;hi*=2}
 while(lo+1<hi){
  const mid=Math.floor((lo+hi)/2);
  if(curve(mid)<=xp)lo=mid;else hi=mid;
 }
 return lo;
}
function migrateXP(s){
 if(s.xpCurve===3)return s.xp;
 const old=s.xpCurve===2?lv=>(lv-1)**2*(60+4*(lv-1)):lv=>24*(lv-1)**2;
 const lv=levelAt(s.xp,old);
 const span=xpAt(lv+1)-xpAt(lv);
 return xpAt(lv)+Math.min(span-1,Math.floor((s.xp-old(lv))*span/(old(lv+1)-old(lv))));
}
const fresh=()=>({...inventoryDefaults(),xpCurve:3,sealVersion:2,seals:[],sealHP:{},goldRecords:{},rebirths:0,rpRanks:{},rpExtra:0,rpPaid:[],permits:[],nickname:"",checkpoints:{},version:4,coins:0,best:1,unlocked:1,total:0,trips:0,earned:0,xp:0,bestCombo:0,largestClearedVein:0,stats:{strength:0,dexterity:0,endurance:0,luck:0},mineDepth:{meadow:1},mineClears:{},surveyCounts:{},lastMine:'meadow',up:{power:1,speed:1,bag:1,battery:1,light:1,refine:1},collection:{},claims:[],records:[],settings:{autoReturn:false,sound:true,vibrate:false,auto:true,sensitivity:1,shake:true,effects:true,eco:false},intro:false});
let save=fresh(),saveFailed=false,storageIssue=null,backupFailed=false;function packTerrain(run){
 if(!Array.isArray(run?.grid))return run;
 const index=new Map(),tiles=[];
 const cells=run.grid.map(row=>row.map(t=>{
  const key=JSON.stringify(t);
  if(!index.has(key)){index.set(key,tiles.length);tiles.push(t)}
  return index.get(key);
 }));
 return {...run,grid:{tiles,cells}};
}
function unpackTerrain(run){
 if(!run?.grid?.tiles)return run;
 const {tiles,cells}=run.grid;
 if(!Array.isArray(tiles)||tiles.length>1428||!Array.isArray(cells)||cells.length!==42)throw Error('invalid terrain');
 const grid=cells.map(row=>{
  if(!Array.isArray(row)||row.length!==34)throw Error('invalid terrain row');
  return row.map(i=>{
   if(!Number.isInteger(i)||i<0||i>=tiles.length)throw Error('invalid terrain index');
   return {...tiles[i]};
  });
 });
 return {...run,grid};
}
function compactSave(data,force=false){
 const stored=Object.entries(data.checkpoints||{});
 if(!force&&stored.length<4)return data;
 return {...data,checkpoints:Object.fromEntries(stored.map(([id,run])=>[id,packTerrain(run)])),activeRun:packTerrain(data.activeRun)};
}
function validate(s){if(!s||s.version!==4||!s.up||!Number.isFinite(s.coins)||s.coins<0)throw Error('invalid');if(s.activeRun?.grid?.tiles)s={...s,activeRun:unpackTerrain(s.activeRun)};
 if(s.checkpoints&&typeof s.checkpoints==='object'&&!Array.isArray(s.checkpoints)){
  s={...s,checkpoints:Object.fromEntries(Object.entries(s.checkpoints).filter(([id])=>mines.some(m=>m.id===id)).map(([id,r])=>[id,unpackTerrain(r)]))};
 }
 const collection=s.collection;if(collection!==undefined&&(!collection||typeof collection!=='object'||Array.isArray(collection)||Object.values(collection).some(n=>!Number.isSafeInteger(n)||n<0)))throw Error('invalid');const d=fresh();for(const k of ['best','unlocked','total','trips','earned','xp'])if(!Number.isFinite(s[k])||s[k]<0)throw Error('invalid');for(const g of gear)if(!Number.isInteger(s.up[g.key])||s.up[g.key]<1||s.up[g.key]>g.max)throw Error('invalid');const xp=migrateXP(s);
 if(!Number.isSafeInteger(xp)||xp<0)throw Error('invalid xp');
 const rebirths=Number.isSafeInteger(s.rebirths)&&s.rebirths>=0?s.rebirths:0;
 const savedLevel=levelAt(xp);
 const stats={...d.stats,...s.stats};if(s.revision!==6)stats.dexterity=0;for(const k of Object.keys(d.stats))if(!Number.isInteger(stats[k])||stats[k]<0||stats[k]>10000)throw Error('invalid');if(Object.values(stats).reduce((a,b)=>a+b,0)>3*savedLevel+Object.values(s.collection||{}).reduce((a,n)=>a+[10,30,100].filter(t=>n>=t).length,0)+surveyPoints(s.claims))throw Error('invalid');const depths={meadow:Math.max(1,Math.floor(s.unlocked)),...s.mineDepth};for(const a of mines)depths[a.id]=Number.isInteger(depths[a.id])&&depths[a.id]>=1?Math.min(10000,depths[a.id]):1;// Any focus points above the useful cap become free points on upgrade.
 if(s.xpCurve!==2&&s.xpCurve!==3)stats.dexterity=Math.min(30,stats.dexterity);
 return normalizeInventory({...d,...s,xpCurve:3,xp,
 goldRecords:Object.fromEntries(mines.map(m=>[m.id,Number.isSafeInteger(s.goldRecords?.[m.id])?Math.max(0,Math.min(1500,s.goldRecords[m.id])):0])),
 ...loadRP(s,rebirths),
 sealVersion:2,
 seals:mineDisplayOrder.slice(1).filter(m=>Array.isArray(s.seals)&&s.seals.includes(m.id)).map(m=>m.id),
 sealHP:Object.fromEntries(mineDisplayOrder.slice(1).flatMap(m=>{
  const hp=s.sealHP?.[m.id],max=s.sealVersion===2?m.sealHP:m.oldHP;
  if(!Number.isSafeInteger(hp)||hp<=0||hp>=max)return [];
  return [[m.id,Math.max(1,Math.round(hp*m.sealHP/max))]];
 })),
 permits:mineDisplayOrder.filter((m,i)=>{
  if(Array.isArray(s.permits)&&s.permits.includes(m.id))return true;
  if(s.xpCurve===3&&s.sealVersion>=1)return false;
  if(!Array.isArray(s.permits))return savedLevel>=m.level&&s.total>=m.oldTotal;
  const prior=m.previous==='meadow'?Math.max(s.unlocked,depths.meadow):depths[m.previous];
  if(s.xpCurve===3)return savedLevel>=m.level&&s.total>=thresholds[i]&&(!m.previous||prior>=m.oldDepth&&(s.veinSkills?.[m.previous]||0)>=m.oldVeins);
  return savedLevel>=m.level&&s.total>=previousTotals[i]&&(!m.previous||prior>=m.previousDepth);
 }).map(m=>m.id),
 nickname:cleanName(s.nickname),bestCombo:Number.isSafeInteger(s.bestCombo)&&s.bestCombo>0?s.bestCombo:0,largestClearedVein:Number.isSafeInteger(s.largestClearedVein)&&s.largestClearedVein>0?s.largestClearedVein:0,goalFocus:['tool','explore','quest','rank'].includes(s.goalFocus)?s.goalFocus:'tool',warehouse:Number.isInteger(s.warehouse)?Math.max(0,Math.min(6,s.warehouse)):0,protectedOres:Array.isArray(s.protectedOres)?[...new Set(s.protectedOres.filter(i=>Number.isInteger(i)&&i>=0&&i<ores.length))]:[],checkpoints:s.checkpoints&&typeof s.checkpoints==='object'&&!Array.isArray(s.checkpoints)?Object.fromEntries(Object.entries(s.checkpoints).filter(([id,r])=>mines.some(m=>m.id===id)&&r?.area===id&&validRun(r))):{},toolMastery:Object.fromEntries(items.filter(i=>i.slot==='tool').map(i=>[i.id,Number.isSafeInteger(s.toolMastery?.[i.id])?Math.max(0,Math.min(masteryThresholds.at(-1),s.toolMastery[i.id])):0])),toolLevels:Object.fromEntries(items.filter(i=>i.slot==='tool').map(i=>[i.id,Number.isInteger(s.toolLevels?.[i.id])?Math.max(0,Math.min(10,s.toolLevels[i.id])):0])),facility:Number.isInteger(s.facility)?Math.min(10,Math.max(0,s.facility)):0,repeatClaims:Number.isInteger(s.repeatClaims)?Math.max(0,Math.min(s.repeatClaims,Math.floor(s.total/100))):0,stats,mineDepth:depths,mineClears:{...s.mineClears},surveyCounts:normalizeSurveyCounts(s.surveyCounts),settings:{...d.settings,...s.settings,autoReturn:s.settings?.autoReturn===true,eco:s.settings?.eco===true},collection:s.collection||{},claims:Array.isArray(s.claims)?s.claims:[],records:Array.isArray(s.records)?s.records:[]})}
try{const raw=localStorage.getItem(KEY);if(raw)save=validate(JSON.parse(raw));else if(localStorage.getItem(KEY+'_backup'))save=validate(JSON.parse(localStorage.getItem(KEY+'_backup')));else{const old=JSON.parse(localStorage.getItem('deepmine_demo_v1')||'null');if(old){save.coins=Math.max(0,Number(old.coins)||0);save.best=Math.max(1,Number(old.bestFloor)||1);save.unlocked=Math.max(1,Number(old.unlockedFloor)||1);save.total=Math.max(0,Number(old.totalMined)||0);save.trips=Math.max(0,Number(old.totalTrips)||0);for(const g of gear)save.up[g.key]=Math.max(1,Math.min(g.max,Number(old.up?.[g.key])||1))}}}catch{try{save=validate(JSON.parse(localStorage.getItem(KEY+'_backup')))}catch{save=fresh()}}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rnd=(a,b)=>Math.random()*(b-a)+a,ri=(a,b)=>Math.floor(rnd(a,b+1)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),num=n=>Math.round(n).toLocaleString('ko-KR');
const unlockOrder=[...mines].sort((a,b)=>a.level-b.level||a.total-b.total);
const mineTier=new Map(unlockOrder.map((mine,index)=>[mine.id,index]));
function mineRates(id){
 const tier=mineTier.get(id)??0;
 return {tier,base:12+10*tier+Math.round(tier*tier*.8),gold:12*tier,xp:8*tier};
}
function oreHardness(t,id,f){
 const {base}=mineRates(id);
 const depth=Math.min(100,(f-1)*4)+Math.floor((f-1)*1.25);
 const material=Math.max(0,Math.ceil(ores[t.ore].hp*1.45)-8);
 const hardness=2+Math.min(1,(mineTier.get(id)||0)*.055)+Math.min(.6,(f-1)*.035);
 return Math.round(hardness*(base+depth+material)*(t.core?2.85:t.rich?1.8:1));
}
function temperOre(t,id,f){
 const hp=oreHardness(t,id,f);
 t.hp=Math.max(1,Math.ceil(hp*Math.min(1,t.hp/t.max)));
 t.max=hp;
 t.graded=true;
}
function mineralRoll(ids,tier,roll){
 ids.sort((a,b)=>ores[a].value-ores[b].value);
 const exponent=1.9/(1+tier*.17);
 return ids[Math.min(ids.length-1,Math.floor(roll**exponent*ids.length))];
}
function swiftBreak(tool,id){
 return !!tool.swift && Math.floor((tool.power||0)/2)-(mineTier.get(id)||0)>=5;
}
function gearAdvantage(tool,id){
 const gap=Math.floor((tool.power||0)/2)-(mineTier.get(id)||0);
 return 1+clamp(gap,0,10)*.1;
}
const saleMultiplier=()=>(1+save.rebirths*.15)*(1+(save.up.refine-1)*.12+bonus('sale')+rankBonus('sale'))*(1+mineRates(area).gold/100);
const bagMax=()=>20+(save.up.bag-1)*10+save.stats.endurance+bonus('bag')+rankBonus('bag'),duration=()=>300+(save.up.battery-1)*55+save.stats.endurance*18+bonus('time')+rankBonus('time'),level=()=>levelAt(save.xp),view=()=>210+save.up.light*27+bonus('light')+(lampActive()?80:0),price=g=>Math.round(g.base*Math.pow(g.rate,save.up[g.key]-1)),worth=()=>Math.round(bag.reduce((s,n,i)=>s+n*ores[i].value,0)*saleMultiplier());
let area='meadow',selectedMine=mines.some(a=>a.id===save.lastMine)?save.lastMine:'meadow',skillCharge=0,skillRing=-10,runMilestone=0,lanternUntil=0;const areaInfo=()=>mines.find(a=>a.id===area)||mines[0],mineUnlocked=a=>!a.previous||save.permits.includes(a.id)||save.seals.includes(a.id),depthFor=id=>id==='meadow'?Math.max(1,save.unlocked,save.mineDepth[id]||1):save.mineDepth[id]||1;const collectionPoints=()=>Object.values(save.collection).reduce((sum,n)=>sum+[10,30,100].filter(t=>n>=t).length,0),pointBudget=()=>3+(level()-1)*3+collectionPoints()+surveyPoints(save.claims),freePoints=()=>Math.max(0,pointBudget()-Object.values(save.stats).reduce((a,b)=>a+b,0)),moveSpeed=()=> (mode==='town'?178:155)*(1+bonus('move'))*(wading()?.65:1);
let mode='town',floor=1,grid=[],gw=0,gh=0,p={x:550,y:620,face:1,angle:0},cam={x:0,y:0},vw=390,vh=800,dpr=1,zoom=1,energy=100,bag=ores.map(()=>0),runMined=0,floorOreMined=0,elapsed=0,route=[],goal=null,near=null,attackClock=0,effects=[],particles=[],enemies=[],discovered=[],paused=false,manualPause=false,openPanel=null,input=null,keys=new Set(),clock=0,last=0,uiTime=0,saveTime=0,toastTime=0,walk=0,warning=0,shake=0,actionHeld=false,lastContext='',storageWarned=false,audio=null;
const buildings=[{id:'mine',name:'광산 입구',x:780,y:210,w:190,h:150,door:{x:875,y:395},roof:'#536a61',action:'광산 입장'},{id:'gear',name:'장비 상점',x:150,y:250,w:190,h:135,door:{x:245,y:425},roof:'#ab7052',action:'아이템 구매'},{id:'market',name:'광물 거래소',x:750,y:610,w:180,h:135,door:{x:840,y:785},roof:'#6c9293',action:'광물 판매'},{id:'quest',name:'광부 의뢰소',x:140,y:660,w:180,h:130,door:{x:230,y:830},roof:'#a39460',action:'의뢰 확인'},{id:'inn',name:'방치 작업소',x:450,y:110,w:170,h:130,door:{x:535,y:280},roof:'#8a779d',action:'방치 채굴'},
 {id:'altar',name:'환생 제단',x:362,y:510,w:84,h:64,door:{x:404,y:615},action:'환생 확인'}];
function power(replacement,extra=0){
 return Math.round((2+extra+save.up.power*2+Math.floor(level()/5)+save.stats.strength+bonus('power',replacement))*(1+save.rebirths*.15))+save.seals.length;
}
function speedText(tool,temporary=true){
 const seconds=interval(tool,temporary);
 return `${seconds.toFixed(2)}초마다 1회 (10초에 약 ${Math.round(10/seconds)}회)`;
}
function interval(replacement,includeTemporary=true){
 const snack=includeTemporary&&snackUntil>elapsed?.5:0;
 const comboSpeed=includeTemporary?comboBoost():1;
 const focus=1+Math.min(30,save.stats.dexterity)*.02;
 const base=.68-(save.up.speed-1)*.03;
 // Keep ordinary gear timing intact while each RP rank reduces the interval.
 const haste=rpBonus('haste'),speed=1+bonus('haste',replacement)+snack;
 return Math.max(.09*(speed-haste)/speed,base/(speed*comboSpeed*focus));
}
const critChance=replacement=>Math.min(.35,.05+save.stats.luck*.005+bonus('crit',replacement)+rankBonus('crit'));
const bonusChance=replacement=>Math.min(.3,save.stats.luck*.005+bonus('bonus',replacement))+(mode==='mine'?localRank(area)*.02:0);
function rockMultiplier(replacement){
 const tool=replacement??equipItem('tool');
 return (1+bonus('rockDamage',replacement))*(tool.id==='laser'?1.5:1);
}
function freshRunReport(){
 return {destination:mineDisplayOrder.find(m=>!mineUnlocked(m)&&!sealDamage(m))?.id||null,firstFloor:floor,firstLevel:level(),perfect:0,treasure:0,loot:0,shipment:0,descent:0,vein:0,veinsCleared:0,veinXP:0,relayBest:0,glintGold:0,shards:0,hearts:0,discoveries:[]};
}
function normalizeRunReport(data){
 const report=freshRunReport();
 if(!data||typeof data!=='object')return report;
 for(const key of ['firstFloor','firstLevel','perfect','treasure','loot','shipment','descent','vein','veinsCleared','veinXP','relayBest','glintGold','shards','hearts']){
  const value=data[key],minimum=key==='firstFloor'||key==='firstLevel'?1:0;
  if(Number.isSafeInteger(value)&&value>=minimum)report[key]=value;
 }
 if(mines.some(m=>m.id===data.destination))report.destination=data.destination;
 report.firstFloor=Math.min(report.firstFloor,floor);
 report.firstLevel=Math.min(report.firstLevel,level());
 if(Array.isArray(data.discoveries))report.discoveries=[...new Set(data.discoveries.filter(i=>Number.isInteger(i)&&i>=0&&i<ores.length))];
 return report;
}
let runReport=freshRunReport();
let priorGoal=false,legacyGoal=false,fallingRock=null,weakSpot=null;
function currentRun(){return {treasureSeen,chartedRoom,relay:relaySnapshot(),treasureId,hardnessVersion:2,balance:22,priorGoal,graded:true,legacyGoal,fallingRock,floor,area,skillCharge,snackUntil,grid,gw,gh,p,energy,bag,runMined,floorOreMined,elapsed,enemies,discovered,dashReadyAt,lanternUntil,combo,comboLeft,feverLeft,runReport}}
function restoreCombo(run){
 comboLeft=Number.isFinite(run.comboLeft)?clamp(run.comboLeft,0,MAX_COMBO_SECONDS):0;
 feverLeft=Number.isFinite(run.feverLeft)?clamp(run.feverLeft,0,feverDuration()):0;
 combo=(comboLeft>0||feverLeft>0)&&Number.isSafeInteger(run.combo)?clamp(run.combo,0,save.bestCombo):0;
 if(combo===0&&!(run.runReport?.perfect>=3&&feverLeft>0)){comboLeft=0;feverLeft=0;}
}
let restarting=false;
const sessionReset=save.resetId;
window.addEventListener('storage',e=>{
 if(e.key!==KEY||!e.newValue||restarting)return;
 let id;try{id=JSON.parse(e.newValue).resetId}catch{return}
 if(id&&id!==sessionReset){restarting=true;window.location.reload()}
});
function persist(){
 if(restarting)return;
 let stage='serialize';
 try{
  const run=mode==='mine'?currentRun():null;
  const state={...save,activeRun:run};
  const payload=JSON.stringify(compactSave(state));
  let old=null,redundant=false;
  try{const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);if(parsed?.resetId&&parsed.resetId!==sessionReset){restarting=true;window.location.reload();return}const prior=validate(parsed);const explicit=Object.prototype.hasOwnProperty.call(parsed,'activeRun');const complete=!explicit||parsed.activeRun===null||validRun(prior.activeRun);if(complete)old=raw;redundant=explicit&&complete}}catch{}
  stage='primary';
  try{localStorage.setItem(KEY,payload)}catch(error){
   if(error?.name!=='QuotaExceededError'||!redundant)throw error;
   try{localStorage.removeItem(KEY+'_run')}catch{throw error}
   const compact=JSON.stringify(compactSave(state,true));
   localStorage.setItem(KEY,compact);
  }
  try{localStorage.removeItem(KEY+'_run')}catch{}
  backupFailed=false;
  if(old)try{localStorage.setItem(KEY+'_backup',old)}catch{backupFailed=true}
  saveFailed=false;storageWarned=false;storageIssue=null;
 }catch(error){
  saveFailed=true;storageIssue={stage,kind:error?.name==='QuotaExceededError'?'quota':error?.name==='SecurityError'?'denied':'other'};
  if(!storageWarned){storageWarned=true;toast(error?.name==='QuotaExceededError'?'저장 공간이 부족합니다. 설정에서 저장 파일을 내보내 주세요.':'자동 저장을 완료하지 못했습니다. 설정에서 저장 파일을 내보내 주세요.')}
 }
}
function toast(text){$('toast').textContent=text;$('toast').classList.add('show');toastTime=clock+3.2}function record(text){save.records.unshift({text,date:new Date().toLocaleString('ko-KR')});save.records=save.records.slice(0,30)}
function miningSound(t,critical){if(blast)return 'blast';if(critical)return 'critical';const tool=equipItem('tool');if(tool.id==='laser')return 'laser';if(tool.icon==='hammer')return 'hammer';if(tool.icon==='drill')return 'drill';return t.k==='dirt'?'dirt':t.k==='ore'?(t.ore>=4?'gem':'metal'):'hit'}
function unlockSound(){
 if(!save.settings.sound)return;
 try{
  audio ||= new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
 }catch{}
}
document.addEventListener('pointerdown',unlockSound,true);
document.addEventListener('keydown',unlockSound,true);
const soundTimes=new Map();
let gritBuffer;
function strikeTexture(type,at){
 // Reuse a short, filtered bed of stone chips across simultaneous impacts.
 if(!gritBuffer){
  gritBuffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*.16),audio.sampleRate);
  const data=gritBuffer.getChannelData(0);
  let seed=614;
  for(let i=0;i<data.length;i++){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;
   data[i]=seed/2147483648-1;
  }
 }
 const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
 const heavy=['blast','hammer','dashhit','stonebreak'].includes(type);
 source.buffer=gritBuffer;
 filter.type='bandpass';
 filter.frequency.value=heavy?540:type==='dirt'?1050:2850;
 filter.Q.value=.75;
 gain.gain.setValueAtTime(heavy?.16:.085,at);
 gain.gain.exponentialRampToValueAtTime(.0001,at+(heavy?.15:.055));
 source.connect(filter).connect(gain).connect(audio.destination);
 source.start(at);
}
function tone(type='hit',fracture=false){
 // Wide hits may break several pieces in one frame.
 const channel=['ore','upgrade','vein','fever','dash'].includes(type)?type:'strike';
 if(clock-(soundTimes.get(channel)??-1)<.04)return;
 soundTimes.set(channel,clock);
 if(save.settings.vibrate&&navigator.vibrate){
  navigator.vibrate(type==='critical'||type==='dashhit'?[10,10,19]:type==='ore'?[8,9,13]:type==='stonebreak'?12:5);
 }
 if(!save.settings.sound)return;
 try{audio ||= new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();
 const base={hit:130,dirt:75,hammer:65,blast:48,gem:680,laser:880,metal:310,drill:95,critical:520,ore:620,upgrade:990,dash:315,dashhit:105,stonebreak:86}[type]||170;
 if(channel==='strike'&&type!=='dash'&&type!=='laser')strikeTexture(type,audio.currentTime);
 if(fracture&&channel==='strike'){
  for(const delay of [.022,.063,.105])strikeTexture('stonebreak',audio.currentTime+delay);
 }
 const reward=type==='ore'||type==='vein'||type==='fever';
 const note=440*2**([0,2,4,7,9][Math.max(0,combo-1)%5]/12);
 const notes=type==='fever'?[[523,0],[659,.055],[784,.11],[1046,.17]]:
  type==='vein'?[[523,0],[784,.07],[988,.14]]:
  type==='ore'?[[note,0],[note*1.5,.045]]:type==='metal'||type==='gem'?[[base,0],[base*2.67,.013],[119,.006]]:type==='hammer'||type==='dashhit'?[[base,0],[155,.018],[66,.03]]:[[base,0]];
 for(const [pitch,delay] of notes){
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;
  const rising=type==='upgrade'||type==='dash';
  o.type=type==='drill'?'sawtooth':type==='metal'||type==='stonebreak'?'triangle':'sine';
  o.frequency.setValueAtTime(pitch,t);
  if(!reward)o.frequency.exponentialRampToValueAtTime(pitch*(rising?1.28:.49),t+.083);
  g.gain.setValueAtTime(.0001,t);
  g.gain.linearRampToValueAtTime(type==='critical'||type==='dashhit'?.046:.026,t+.004);
  g.gain.exponentialRampToValueAtTime(.001,t+.112);
  o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.12);
 }
 }catch{}
}
function resetInput(){input=null;route=[];goal=null;keys.clear();actionHeld=false;$('joy').style.display='none'}
let renderedCamera=null;
function resize(){const r=cv.getBoundingClientRect();vw=r.width;vh=r.height;dpr=Math.min(save.settings.eco?1.25:2,window.devicePixelRatio||1);cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);zoom=vw>650?1.18:vw<360?.88:1;renderedCamera=null;c.setTransform(dpr,0,0,dpr,0,0)}new ResizeObserver(resize).observe(cv);
function tile(x,y){return grid[y]?.[x]}
function walkableTile(t){return ['air','stairs','chest','charger'].includes(t?.k)}
function center(x,y){return{x:(x+.5)*T,y:(y+.5)*T}}function solid(x,y){if(mode==='town'){if(x<38||x>townWidth-38||y<50||y>1010)return true;return buildings.some(b=>x>b.x-9&&x<b.x+b.w+9&&y>b.y+18&&y<b.y+b.h+9)}const tx=Math.floor(x/T),ty=Math.floor(y/T),t=tile(tx,ty);return !walkableTile(t)}
function canStand(x,y){const r=10;return !solid(x-r,y-r)&&!solid(x+r,y-r)&&!solid(x-r,y+r)&&!solid(x+r,y+r)}
const locomotion={lastMove:-10,distance:0,blend:0,dashBlend:0,moving:false,visualPitch:0,rear:false};let animationTime=0,releasedPose=null,releaseLeft=0,miningPose=null,recentMiningHit=null;
function motionPitch(angle){return Math.asin(Math.sin(angle||0))}
function trackMovement(oldX,oldY){
 const movedX=p.x-oldX,movedY=p.y-oldY,travelled=Math.hypot(movedX,movedY);
 if(!travelled)return false;
 walk+=travelled*.09;locomotion.distance+=travelled;locomotion.lastMove=clock;
 if(Math.abs(movedX)>travelled*.15)p.face=movedX>0?1:-1;
 p.angle=Math.atan2(movedY,movedX);
 return true;
}
function moveVec(dx,dy,dt,mineContact=false){
 const oldX=p.x,oldY=p.y,len=Math.hypot(dx,dy);
 if(!len||dt<=0)return false;
 dx/=len;dy/=len;
 const speed=moveSpeed()*(mode==='town'&&route.length&&goal?.building?1.65:1)*dt,count=Math.max(1,Math.ceil(speed/5)),step=speed/count;
 let contact=null;
 function tryStep(x,y,axisX,axisY){
  if(canStand(x,y)){p.x=x;p.y=y;return}
  if(!mineContact||mode!=='mine'||attackClock>0)return;
  for(const offset of [0,-10,10]){
   const tx=Math.floor((x+axisX*10+axisY*offset)/T);
   const ty=Math.floor((y+axisY*10+axisX*offset)/T);
   if(!['dirt','rock','ore'].includes(tile(tx,ty)?.k))continue;
   const distance=dist(p,center(tx,ty));
   if(!contact||distance<contact.distance)contact={tx,ty,distance};
  }
 }
 for(let j=0;j<count;j++){
  if(dx)tryStep(p.x+dx*step,p.y,Math.sign(dx),0);
  if(dy)tryStep(p.x,p.y+dy*step,0,Math.sign(dy));
 }
 const moved=trackMovement(oldX,oldY);
 if(contact){
  const {angle,face}=p;
  dig(contact.tx,contact.ty);
  if(moved){p.angle=angle;p.face=face}
 }
 return moved;
}
function moveIntent(){
 if(input?.drag)return {dx:input.dx,dy:input.dy};
 return {
  dx:Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft')),
  dy:Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'))
 };
}
let dash=null,dashReadyAt=0,dashTrail=[];
const dashCooldown=()=>Math.max(0,dashReadyAt-elapsed);
function beginDash(){
 if(mode!=='mine'||paused||!equipItem('feet')?.dash||dash||dashCooldown()>0)return false;
 const {dx,dy}=moveIntent(),waypoint=route[0],pressed=Math.hypot(dx,dy)>(input?.drag?4:0);
 const angle=pressed?Math.atan2(dy,dx):waypoint?Math.atan2(waypoint.y-p.y,waypoint.x-p.x):p.angle;
 dash={dx:Math.cos(angle),dy:Math.sin(angle),remaining:T*3,mark:0};
 p.angle=angle;
 locomotion.visualPitch=motionPitch(angle);
 if(Math.abs(dash.dx)>.15)p.face=Math.sign(dash.dx);
 dashReadyAt=elapsed+DASH_COOLDOWN-bonus('dashReduction');
 route=[];goal=null;attackClock=0;miningPose=null;releasedPose=null;releaseLeft=0;
 tone('dash');updateDashButton();persist();
 return true;
}
function dashContact(x,y,dashDirection){
 const frontX=Math.floor((x+dashDirection.x*10)/T),frontY=Math.floor((y+dashDirection.y*10)/T);
 if(!walkableTile(tile(frontX,frontY)))return {tx:frontX,ty:frontY};
 const candidates=[];
 for(const ox of [-10,10])for(const oy of [-10,10]){
  if(!solid(x+ox,y+oy))continue;
  const tx=Math.floor((x+ox)/T),ty=Math.floor((y+oy)/T);
  candidates.push({tx,ty,distance:dist({x,y},center(tx,ty))});
 }
 return candidates.sort((a,b)=>a.distance-b.distance)[0];
}
function advanceDash(dt){
 const step=dash;
 const startX=p.x,startY=p.y;
 let distance=Math.min(step.remaining,T*11*dt);
 while(distance>0){
  const stride=Math.min(4,distance),x=p.x+step.dx*stride,y=p.y+step.dy*stride;
  if(!canStand(x,y)){
   dash=null;
   const contact=dashContact(x,y,{x:step.dx,y:step.dy});
   if(contact)digOne(contact.tx,contact.ty,false,DASH_DAMAGE);
   break;
  }
  if(save.settings.effects&&step.mark<=0){
   dashTrail.push({x:p.x,y:p.y,dx:step.dx,dy:step.dy,at:clock});
   step.mark=15;
  }
  p.x=x;p.y=y;step.mark-=stride;step.remaining-=stride;distance-=stride;
 }
 if(step.remaining<=0.001)dash=null;
 const moved=trackMovement(startX,startY);
 if(!dash){locomotion.blend=0;locomotion.moving=false;locomotion.lastMove=-10}
 return moved;
}
function updateDashButton(){
 const button=$('dash'),available=mode==='mine'&&!!equipItem('feet')?.dash;
 button.hidden=!available;
 const seconds=available?Math.ceil(dashCooldown()):0;
 button.disabled=!available||seconds>0;
 const text=seconds?'돌진 '+seconds+'초':'돌진';
 if(button.textContent!==text)button.textContent=text;
}
const veinStyles={
 survey:{color:'#f8d575',name:'탐광',desc:'광맥을 완성하면 15초간 시야 +80'},
 spring:{color:'#7cebb0',name:'샘물',desc:'광맥을 완성하면 배터리 5% 회복'},
 echo:{color:'#86dcff',name:'공명',desc:'광석을 깨면 맞닿은 같은 광맥의 내구도가 최대치의 18%만큼 감소'},
 spark:{color:'#ffab71',name:'불꽃',desc:'광맥에 정밀 강타를 맞히면 스킬 게이지 15% 추가 충전'}
};
const regionStyle={
 meadow:'survey',grove:'spring',clay:'spark',crystal:'echo',salt:'spring',
 canal:'spring',tide:'spring',rail:'echo',frost:'echo',ember:'spark',vault:'survey',
 astral:'survey',lantern:'survey',fossil:'survey',fault:'echo',storm:'spark',
 crown:'echo',jade:'spring',opal:'spark'
};
const veinStyle=(id=area)=>veinStyles[regionStyle[id]||'survey'];
function veinStyleHint(id){
 const style=veinStyle(id);
 return `<p class="vein-style"><b style="color:${style.color}">${style.name} 광맥</b>　${style.desc} <small>3칸 이상 광맥에 적용</small></p>`;
}
function veinBenefit(tx,ty){
 const kind=regionStyle[area],q=center(tx,ty);
 if(kind==='survey'){
  const active=lampActive();
  lanternUntil=Math.max(lanternUntil,elapsed+15);
  if(!active)floatingText(q.x,q.y+18,veinStyle().color,'시야 확대 15초',true);
 }else if(kind==='spring'){
  const restored=recoverBattery(5);
  if(restored>=1)floatingText(q.x,q.y+18,veinStyle().color,'배터리 +'+Math.round(restored)+'%',true);
 }
}
let veins=new Map(),treasureId=null;
const treasureKey=()=>`treasure:${area}:${floor}`;
let treasureSeen=false,chartedRoom=false,findEffect=null;
function markTreasure(savedId){
 treasureId=null;treasureSeen=false;chartedRoom=false;findEffect=null;
 if(save.claims.includes(treasureKey()))return;
 if(savedId!==undefined){
  if(veins.get(savedId)?.total>=3)treasureId=savedId;
  return;
 }
 // Prefer a vein just beyond the entrance. Leave the tutorial seam intact.
 let best=Infinity;
 for(const v of veins.values()){
  if(v.total<3||typeof v.id!=='string'||!v.id.startsWith(area+':'+floor+':'))continue;
  for(const key of v.parts){
   const [x,y]=key.split(',').map(Number);
   if(tile(x,y).hidden||y<7)continue;
   const d=Math.hypot(x-17,y-4);
   if(d<best){best=d;treasureId=v.id}
  }
 }
}
function treasurePoint(){
 const v=veins.get(treasureId);
 if(!v)return null;
 let best=null;
 for(const key of v.parts){
  const [x,y]=key.split(',').map(Number),t=tile(x,y);
  if(t?.k!=='ore'||t.vein!==treasureId||t.hidden)continue;
  const known=!!discovered[y]?.[x],score=dist(p,center(x,y))+(known?0:5000);
  if(!best||best.score>score)best={x,y,known,score,left:v.parts.size,total:v.total};
 }
 return best;
}
function treasureHint(){
 const q=treasurePoint();if(!q)return '';
 const dx=q.x-Math.floor(p.x/T),dy=q.y-Math.floor(p.y/T);
 const dir=[dy? (dy>0?'아래':'위')+Math.abs(dy)+'칸':'',dx?(dx>0?'오른쪽':'왼쪽')+Math.abs(dx)+'칸':''].filter(Boolean).join(' ');
 return `<div class="treasure-note"><b>보물 광맥 / ${q.left}칸 남음</b><p>${dir} / 모두 캐면 ${num(treasureGold())}G와 광맥 조각 1개</p>${q.known&&!bagFull()?'<button class="secondary" data-act="seekTreasure">보물 광맥으로 이동</button>':''}</div>`;
}
function seekTreasure(){
 const q=treasurePoint();
 if(mode!=='mine'||!q?.known||bagFull())return;
 closeSheet();pathTo(q.x,q.y);
}
function treasureGold(){return 35+15*mineRates(area).tier+Math.min(200,5*floor)}
function announceFind(tx,ty,title,color){
 if(save.settings.effects)findEffect={...center(tx,ty),title,color,at:elapsed};
 else toast(title);
 tone('gem');
}
let nextDiscoveryCheck=-1;
function checkDiscovery(){
 if(!treasureId||treasureSeen||clock<nextDiscoveryCheck)return;
 nextDiscoveryCheck=clock+.12;
 const v=veins.get(treasureId);
 if(!v)return;
 for(const key of v.parts){
  const [x,y]=key.split(',').map(Number);
  if(!discovered[y]?.[x]||tile(x,y).hidden)continue;
  const q=center(x,y),sy=vh/2+(q.y-cam.y)*zoom;
  if(dist(q,p)>view()*.86||Math.abs(q.x-cam.x)*zoom>vw/2-25||sy<vh*.26||sy>vh*.75)continue;
  treasureSeen=true;
  announceFind(x,y,'보물 광맥 발견','#ffce62');break;
 }
}
function drawFind(){
 if(!findEffect||!save.settings.effects)return;
 const {x,y,at,color,title}=findEffect,age=elapsed-at;
 if(age<0||age>=1.38){findEffect=null;return}
 const a=Math.min(1,age*9,(1.38-age)*3),r=1-(1-Math.min(age/.74,1))**3;
 c.save();c.translate(x,y);c.globalAlpha=a;
 const glow=c.createRadialGradient(0,0,1,0,0,56);
 glow.addColorStop(0,color+'66');glow.addColorStop(1,color+'00');
 c.fillStyle=glow;c.fillRect(-56,-56,112,112);
 for(let i=0;i<10;i++){
  const angle=i*Math.PI/5-.45,rad=16+r*(i%2?24:38),s=(1-r*.45)*(i%2?4:7);
  c.save();c.translate(rad*Math.cos(angle),rad*Math.sin(angle)+age*age*6);
  poly([[0,-s],[s*.28,-s*.23],[s*.7,0],[s*.22,s*.24],[0,s],[-s*.22,s*.24],[-s*.7,0],[-s*.28,-s*.23]],i%2?color:'#fff6cd');
  c.restore();
 }
 const margin=vw/(2*zoom)-74;
 c.translate(clamp(0,cam.x-x-margin,cam.x-x+margin),y<cam.y-vh*.15/zoom?51:-55-r*7);
 rr(-68,-12,136,24,6,'#12212af0',color);
 label(title,0,4,color,12);c.restore();
}
function collectTreasure(tx,ty){
 if(save.claims.includes(treasureKey()))return;
 save.claims.push(treasureKey());treasureId=null;
 const gold=treasureGold(),q=center(tx,ty);
 save.coins+=gold;save.earned+=gold;runReport.treasure+=gold;earnMaterial(1,0);
 crystalBurst(tx,ty,'#ffd362');
 if(!save.settings.effects)floatingText(q.x,q.y-59,'#ffda78','보물 +'+num(gold)+'G',true);
 chartedRoom=grid.some(row=>row.some(t=>t.seamRoom||t.geode));
 announceFind(tx,ty,'보물 광맥 완성','#ffdf80');
 toast(`보물 +${num(gold)}G / 광맥 조각 +1${chartedRoom?' / 지도에 결정실 표시':''}`);
}

let glint=null,glintQueued=false,relayCount=0,relayLock=null,relayRetryAt=0;
const goldBest=(id=area)=>save.goldRecords[id]||0;
const medalCount=()=>mines.filter(m=>goldBest(m.id)>=3).length;
function relaySnapshot(){
 const offer=glint&&glint.until>elapsed&&glint.target.k==='ore'?{tx:glint.tx,ty:glint.ty,span:glint.span,left:glint.until-elapsed}:null;
 return {count:relayCount,offer,queued:glintQueued};
}
function restoreRelay(data){
 relayCount=Number.isSafeInteger(data?.count)?clamp(data.count,0,goldBest()):0;
 relayLock=grid.flat().find(t=>t.k==='ore'&&t.tagged===true)||null;
 const o=data?.offer;
 if(!relayLock&&Number.isInteger(o?.tx)&&Number.isInteger(o.ty)&&Number.isFinite(o.span)&&Number.isFinite(o.left)&&o.left>0){
  const target=tile(o.tx,o.ty),span=clamp(o.span,1,5);
  if(target?.k==='ore'&&!target.hidden&&discovered[o.ty]?.[o.tx])
   glint={tx:o.tx,ty:o.ty,target,span,until:elapsed+Math.min(span,o.left)};
 }
 glintQueued=!!(!glint&&!relayLock&&(data?.queued||relayCount));
}
function tickRelay(dt){
 if(glint&&bagFull())glint.until+=dt;
 if(glint){
  if(glint.target.k!=='ore'||tile(glint.tx,glint.ty)!==glint.target){
   // A side hit can clear an unselected target. Offer a replacement.
   glint=null;glintQueued=true;
  }else if(elapsed>glint.until&&!(input?.pressed===glint&&elapsed-input.at<=.35)){
   if(relayCount)floatingText(p.x,p.y-36,'#ffe19c',relayCount+'연속 달성',true);
   relayCount=0;glint=null;
  }
 }
 if(glintQueued&&!glint&&!relayLock&&!bagFull()&&elapsed>=relayRetryAt){
  lightNextOre();
  if(!glint){glintQueued=true;relayRetryAt=elapsed+.55}
 }
}
function finishGold(tx,ty,target){
 const previous=goldBest(),gold=glintReward(target);
 delete target.tagged;relayLock=null;
 relayCount++;glintQueued=true;relayRetryAt=elapsed+.20;
 runReport.relayBest=Math.max(runReport.relayBest,relayCount);
 save.goldRecords[area]=Math.max(previous,relayCount);
 save.coins+=gold;save.earned+=gold;runReport.glintGold+=gold;
 const q=center(tx,ty),milestone=relayCount%3===0;
 if(milestone){
  skillCharge=Math.max(100,skillCharge);
  if(previous<3)earnMaterial(1,0);
  toast(previous<3?'금맥 메달 획득! 광맥 조각 +1 / 스킬 충전 완료':relayCount+'연속! 스킬 충전 완료');
 }
 floatingText(q.x,q.y-39,'#ffe490',`금빛 ${relayCount}연속  +${num(gold)}G`,true);
 if(save.settings.effects){
  crystalBurst(tx,ty,'#ffc154');
  if(milestone)for(let i=0;i<6;i++)lootFlights.push({...q,color:'#ffe8a9',at:clock+.05*i});
 }
}
let relayGuide=null;
function taggedPoint(){
 if(!relayLock)return null;
 for(let ty=0;ty<gh;ty++){
  const tx=grid[ty].indexOf(relayLock);
  if(tx>=0)return {tx,ty};
 }
 return null;
}
function goldDirection(point){
 const q=center(point.tx,point.ty),dx=q.x-p.x,dy=q.y-p.y;
 return Math.abs(dx)>Math.abs(dy)?(dx<0?'왼쪽':'오른쪽'):(dy<0?'위쪽':'아래쪽');
}
function seekGold(){
 const point=taggedPoint();
 if(mode!=='mine'||!point)return;
 closeSheet();selectOre(point.tx,point.ty);
}
function relayCard(id=area){
 const best=goldBest(id);
 return `<section class="relay-card"><div><b>금맥 릴레이</b><span>${best?'최고 '+best+'연속':'첫 목표 3연속'}</span></div>
 <div class="relay-gems" aria-hidden="true">${[1,2,3].map(n=>`<i class="${best>=n?'lit':''}"></i>`).join('')}<small>금맥 메달 ${medalCount()} / ${mines.length}</small></div>
 <p>3칸 이상 광맥을 다 캐면 금빛 원이 나타납니다. 원이 사라지기 전에 광석을 누르세요. 채굴은 천천히 끝내도 됩니다.</p>
 <p>두 번째는 보너스 골드가 25%, 세 번째부터는 50% 늘어납니다. 3연속마다 스킬이 충전됩니다. ${best>=3?'이 광산의 메달을 획득했습니다.':'이 광산에서 처음 성공하면 메달과 광맥 조각 1개를 받습니다.'}</p>
 ${mode==='mine'&&relayLock?'<button class="secondary" data-act="seekGold">포착한 금빛 광석으로 돌아가기</button>':''}</section>`;
}
function glintActive(){
 return glint&&mode==='mine'&&glint.until>elapsed&&tile(glint.tx,glint.ty)===glint.target&&
  glint.target.k==='ore'&&bag.reduce((sum,n)=>sum+n,0)<bagMax();
}
function lightNextOre(){
 glintQueued=false;
 if(glintActive()||relayLock||bag.reduce((a,b)=>a+b,0)>=bagMax())return;
 const {queue}=knownMineRoutes();
 const reach=view()*.94;
 let best=Infinity,choice=null;
 relayGuide=null;
 // Prefer a reachable seam outside idle mining range. No route change until a tap.
 for(const id of queue){
  const x=id%gw,y=Math.floor(id/gw);
  for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){
   const tx=x+dx,ty=y+dy,t=tile(tx,ty);
   if(t?.k!=='ore'||t.hidden||t.tagged||!discovered[ty]?.[tx])continue;
   const q=center(tx,ty),d=dist(p,q);
   if(d<T*1.5)continue;
   if(!relayGuide)relayGuide={tx,ty};
   if(d>reach)continue;
   if(Math.abs(q.x-cam.x)*zoom>vw/2-26||Math.abs(q.x-p.x)*zoom>vw/2-26)continue;
   const sy=vh/2+(q.y-cam.y)*zoom;
   if(sy<Math.min(vh*.34,205)||sy>vh-Math.min(vh*.3,160))continue;
   const score=d+(t.veinTotal>=3?0:T*1.4)+Math.abs(q.y-p.y)*.25+(d<T*1.85?T*2:0);
   if(score>=best)continue;
   best=score;choice={tx,ty,target:t};
  }
 }
 if(!choice)return;
 const span=Math.max(2,(floor<3?3.6:floor<8?3.2:2.8)-.15*Math.min(6,relayCount));
 glint={...choice,span,until:elapsed+span};
}
function glintReward(t){
 const base=clamp(Math.round(ores[t.ore].value*.4),10,240);
 return Math.round(base*(1+.25*Math.min(2,relayCount)));
}
function tapMine(tap,pressed,at){
 const tx=Math.floor(tap.x/T),ty=Math.floor(tap.y/T),t=tile(tx,ty);
 let target={tx,ty},best=T*.75;
 // Only snap edge misses. Preserve exact ore, walking and interaction taps.
 if(t&&discovered[ty]?.[tx]&&!t.lamp&&!t.geode&&!t.relay&&!t.cart&&!t.reserve&&!t.cache&&!t.seamRoom&&['air','rock','dirt'].includes(t.k)&&dist(tap,center(tx,ty))>T*.29){
  for(let y=ty-1;y<=ty+1;y++)for(let x=tx-1;x<=tx+1;x++){
   const other=tile(x,y),d=dist(tap,center(x,y));
   if(d<best&&discovered[y]?.[x]&&other?.k==='ore'&&!other.hidden){target={tx:x,ty:y};best=d}
  }
 }
 selectOre(target.tx,target.ty,pressed,at);
}
function selectOre(tx,ty,pressed,at){
 route=[];goal=null;recentMiningHit=null;
 if(weakSpot&&(weakSpot.tx!==tx||weakSpot.ty!==ty))weakSpot=null;
 // Resolve a short tap using the visible ore at touch-down, even on a slow frame.
 const onTime=pressed&&pressed===glint&&elapsed-at<=.35&&tile(tx,ty)===pressed.target&&pressed.target.k==='ore';
 const hit=(onTime||glintActive())&&tx===glint.tx&&ty===glint.ty;
 const chosen=tile(tx,ty);
 if(chosen?.k==='ore'&&!chosen.hidden&&discovered[ty]?.[tx]&&dist(p,center(tx,ty))<T*1.5&&bag.reduce((a,b)=>a+b,0)<bagMax()){
  goal={tx,ty,...center(tx,ty)};
  route=[{...goal,chain:chosen.vein,directHit:true}];
 }else pathTo(tx,ty);
 if(!hit||goal?.tx!==tx||goal?.ty!==ty||!route.length)return;
 glint.target.tagged=true;relayLock=glint.target;
 glint=null;
 const q=center(tx,ty);
 floatingText(q.x,q.y-8,'#ffe5a0','포착! 끝까지 캐세요',true);
 tone('gem');
}
function drawGlint(){
 if(!glintActive())return;
 const {tx,ty,span,until}=glint;
 const q=center(tx,ty),left=clamp((until-elapsed)/span,0,1);
 c.save();c.translate(q.x,q.y);
 const next=relayCount+1;
 rr(-26,24,52,17,5,'#241e12ed','#dcac4e');
 label(next%3===0?'스킬 충전':next+'연속',0,36,'#ffe5a1',10);
 c.lineCap='round';c.lineWidth=5;c.strokeStyle='#2b210fee';
 c.beginPath();c.arc(0,0,20,0,Math.PI*2);c.stroke();
 c.lineWidth=3;c.strokeStyle='#ffd169';
 c.beginPath();c.arc(0,0,20,-Math.PI/2,Math.PI*2*left-Math.PI/2);c.stroke();
 const s=save.settings.effects?1+Math.sin(elapsed*8)*.13:1;
 c.translate(14,-15);c.scale(s,s);
 poly([[0,-11],[3,-3],[9,0],[3,3],[0,11],[-3,3],[-9,0],[-3,-3]],'#fff9bd','#db8633');
 c.restore();
}

function rebuildVeins(){veins=new Map();for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const t=tile(x,y);if(t?.k!=='ore'||!t.vein)continue;if(!veins.has(t.vein))veins.set(t.vein,{id:t.vein,ore:t.ore,parts:new Set(),total:0});const v=veins.get(t.vein);v.parts.add(x+','+y);if(Number.isInteger(t.veinTotal))v.total=Math.max(v.total,t.veinTotal)}for(const v of veins.values())v.total=Math.max(v.total,v.parts.size)}
function veinTopology(ore){if([0,1,2,17,20,23,24,26,28].includes(ore))return 'seam';if([5,6,9,10,14,15,16,18,21,22,25,27,29].includes(ore))return 'cluster';return 'irregular'}
function shapedVeinChoices(ore,n,sx,sy,cx,cy,lastDx,lastDy,choices){
 const topology=veinTopology(ore);if(choices.length<2||topology==='irregular')return choices;
 if(topology==='seam'){
  if(lastDx||lastDy){const straight=choices.filter(([x,y])=>x-cx===lastDx&&y-cy===lastDy);if(straight.length)return straight}
  const horizontal=(ore+sx+sy)%2===0,axis=choices.filter(([x,y])=>horizontal?y===cy:x===cx);return axis.length?axis:choices;
 }
 return [...choices].sort((a,b)=>(Math.abs(a[0]-sx)+Math.abs(a[1]-sy))-(Math.abs(b[0]-sx)+Math.abs(b[1]-sy))).slice(0,2);
}
// Reserve solid cells only, after the route, field passages and fixed seams are known.
function seedChamber(f,protectedPath){
 if(f<2)return;
 const choices=[];
 for(let y=11;y<=35;y+=2)for(let x=3;x<=30;x+=3){
  let safe=true;
  for(let j=y-1;j<=y+1&&safe;j++)for(let i=x-2;i<=x+2;i++){
   const t=tile(i,j);
   if(!['dirt','rock','ore'].includes(t.k)||t.vein||t.core||t.rich||protectedPath.has(j*gw+i)){safe=false;break}
  }
  if(safe)choices.push([x,y]);
 }
 if(!choices.length)return;
 const [x,y]=choices[ri(0,choices.length-1)];
 for(let j=y-1;j<=y+1;j++)for(let i=x-2;i<=x+2;i++){
  grid[j][i]={k:'rock',hp:6,max:6,v:ri(0,8),seamRoom:y*gw+x};
 }
}
function chamberHint(){
 for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){
  const t=tile(x,y);
  if(!t.seamRoom&&!t.geode)continue;
  const row=t.seamRoom?Math.floor(t.seamRoom/gw):y,col=t.seamRoom?t.seamRoom%gw:x;
  const direction=(row<14?'북쪽':row>27?'남쪽':'중앙')+(col<17?' 왼편':' 오른편');
  const dx=col-Math.floor(p.x/T),dy=row-Math.floor(p.y/T);
  const bearing=[dx?(dx<0?'왼쪽 ':'오른쪽 ')+Math.abs(dx)+'칸':'',dy?(dy<0?'위 ':'아래 ')+Math.abs(dy)+'칸':''].filter(Boolean).join(' ');
  return `<p class="chamber-tip">${chartedRoom?'결정실 위치 / '+bearing+'<br>':''}${t.geode?'거대 결정 / '+direction+' / 3단계 파괴 시 결정핵 획득':direction+' 암벽에 숨은 결정실이 있습니다. 청록색 균열을 캐세요.'} 첫 타격부터 12초 안에 거대 결정을 깨면 결정핵 1개를 더 얻습니다.</p>`;
 }
 return '';
}
function openChamber(id){
 const cx=id%gw,cy=Math.floor(id/gw);
 if(cx<3||cx>gw-4||cy<2||cy>gh-3||tile(cx,cy)?.seamRoom!==id)return;
 for(let y=cy-1;y<=cy+1;y++)for(let x=cx-2;x<=cx+2;x++){
  if(tile(x,y)?.seamRoom!==id)continue;
  discovered[y][x]=1;
  grid[y][x]={k:'air',v:0};
 }
 const hp=Math.round(14+mineEconomyRank(areaInfo())*7+Math.min(floor,100)*2);
 grid[cy][cx]={k:'rock',v:1,hp,max:hp,geode:1};
 crystalBurst(cx,cy,'#70efe5');
 toast('결정실 발견! 거대 결정 첫 타격부터 12초 보너스 도전');
 tone('vein');
}
function crystalBurst(x,y,color){
 if(!save.settings.effects)return;
 const pos=center(x,y);
 for(let i=0;i<3;i++)impactRings.push({...pos,at:clock+i*.078,color,big:true,jackpot:true,burst:true});
 if(impactRings.length>16)impactRings.splice(0,impactRings.length-16);
 hitStop=Math.max(hitStop,.046);
}
function crackGeode(t,x,y){
 crystalBurst(x,y,t.geode===3?'#ffd891':'#87f8ff');
 if(t.geode<3){
  t.geode++;
  t.hp=t.max=Math.ceil(t.max*1.25);
  tone('vein');
  return;
 }
 const hearts=(floor>=5?2:1)+(elapsed<=t.limit?1:0);
 earnMaterial(2,hearts);
 delete t.geode;delete t.limit;t.k='air';t.hp=0;
 floatingText((x+.5)*T,y*T-6,'#ffe39f','결정핵 +'+hearts,true);
 toast('거대 결정 파괴! 결정핵 '+hearts+'개 / 광맥 조각 2개');
 combo++;save.bestCombo=Math.max(save.bestCombo,combo);comboLeft=Math.max(comboLeft,8);
 startFever((x+.5)*T,y*T-26);
 if(goal?.tx===x&&goal?.ty===y)goal=null;
}
function generateVeins(){
 let serial=0;const regions=new Map(),limit=area==='meadow'&&floor===1?17:18;
 for(let y=7;y<gh-2;y++)for(let x=2;x<gw-2;x++){
  const seed=tile(x,y);if(seed.k!=='ore'||seed.vein||seed.core||serial>=limit)continue;
  const region=Math.floor(x/11)+','+Math.floor(y/14);if((regions.get(region)||0)>=2)continue;regions.set(region,(regions.get(region)||0)+1);
  const index=serial,id=area+':'+floor+':'+serial++,topology=veinTopology(seed.ore);seed.vein=id;seed.veinShape=topology;seed.veinIndex=0;
  let cx=x,cy=y,lastDx=0,lastDy=0;
  const target=Math.min(8,2+((x+y)%3)+(floor>=5&&index%5===0?2:0)+(floor>=12&&index%7===0?2:0));
  for(let n=1;n<target;n++){
   const choices=[[cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]].filter(([a,b])=>a>1&&a<gw-2&&b>6&&b<gh-2&&!(b===7&&a>=14&&a<=18)&&['dirt','rock'].includes(tile(a,b)?.k)&&!tile(a,b).seamRoom);
   if(!choices.length)break;const oldX=cx,oldY=cy,picks=shapedVeinChoices(seed.ore,n,x,y,cx,cy,lastDx,lastDy,choices);[cx,cy]=picks[ri(0,picks.length-1)];lastDx=cx-oldX;lastDy=cy-oldY;
   grid[cy][cx]={k:'ore',ore:seed.ore,hp:seed.max,max:seed.max,vein:id,veinShape:topology,veinIndex:n,rich:!!seed.rich,v:ri(0,8),hidden:floor>=3&&n>=(seed.ore<=1?3:2)};
  }
 }
 rebuildVeins();
 for(const v of veins.values())for(const key of v.parts){const [x,y]=key.split(',').map(Number);tile(x,y).veinTotal=v.parts.size;v.total=v.parts.size}
}
const veinRanks=[3,10,25];
function localRank(id){return veinRanks.filter(n=>(save.veinSkills[id]||0)>=n).length}
function rankLine(id){
 const n=save.veinSkills[id]||0,r=localRank(id);
 return `광맥 숙련 ${r}단계 / ${r===3?'최고 단계':n+' / '+veinRanks[r]+'곳'} / 이 광산 추가 광물 +${r*2}%p`;
}
function earnMaterial(shards,hearts){
 save.shards+=shards;save.hearts+=hearts;
 runReport.shards+=shards;runReport.hearts+=hearts;
}
function breakVeinPart(tx,ty,t){
 const vein=veins.get(t.vein);
 if(!vein)return;
 if(!vein.parts.delete(tx+','+ty))return;
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const next=tile(tx+dx,ty+dy);
  if(next?.k!=='ore'||next.vein!==t.vein)continue;
  if(area==='clay'&&next.ore===24&&!next.exposed){
   next.hp=Math.max(1,next.hp-Math.ceil(next.max/3));
   if(save.settings.effects)impactRings.push({...center(tx,ty),dx,dy,crack:true,at:clock,color:'#ffd39b'});
  }
  if(regionStyle[area]==='echo'&&vein.total>=3&&next.hp>1){
   next.hp=Math.max(1,next.hp-Math.ceil(next.max*.18));
   if(save.settings.effects)impactRings.push({...center(tx,ty),dx,dy,crack:true,at:clock,color:veinStyle().color});
  }
  next.exposed=true;next.hidden=false;
 }
 if(vein.parts.size){
  if(vein.total>=3&&vein.parts.size===1){
   const [x,y]=vein.parts.values().next().value.split(',').map(Number);
   const last=tile(x,y);
   if(last?.k==='ore'&&last.vein===t.vein){
    last.exposed=true;last.hidden=false;
    if(discovered[y]?.[x])floatingText((x+.5)*T,y*T-4,'#ffe1a4','마지막 한 칸',true);
   }
  }
  return;
 }
 veins.delete(t.vein);
 save.largestClearedVein=Math.max(save.largestClearedVein,vein.total);
 runReport.vein=Math.max(runReport.vein,vein.total);
 if(vein.total<3)return;
 veinBenefit(tx,ty);
 if(t.vein===treasureId)collectTreasure(tx,ty);
 glintQueued=true;
 const shards=vein.total>=5?2:1;
 earnMaterial(shards,0);
 const oldRank=localRank(area);
 save.veinSkills[area]=(save.veinSkills[area]||0)+1;
 if(localRank(area)>oldRank)toast(areaInfo().name+' 숙련 '+localRank(area)+'단계 / 추가 광물 +'+(localRank(area)*2)+'%p');
 if(vein.total>=5)crystalBurst(tx,ty,ores[t.ore].color);
 const xpPerPart=Math.min(6,Math.max(1,Math.ceil(ores[t.ore].value/120)));
 const xp=xpPerPart*(clamp(vein.total,3,8)-1);
 save.xp+=xp;
 runReport.veinsCleared++;
 runReport.veinXP+=xp;
 const resonance=area==='fault'&&vein.ore===20&&vein.total>=3;
 const crownBonus=area==='crown'&&vein.ore===23&&vein.total>=5;
 if(resonance)countSurveyEvent('resonance');
 if(crownBonus){
  const reward=Math.min(900,180+floor*30);
  save.coins+=reward;save.earned+=reward;runReport.loot+=reward;
  countSurveyEvent('crownVein');
  const {x,y}=center(tx,ty);
  floatingText(x,y-42,'#ffe2a2',`심철석 광맥 +${num(reward)}G`,true);
  toast(`대형 심철석 광맥 완전 채굴! ${num(reward)}G 획득`);
 }
 if(area==='vault'&&vein.ore===25)unlockVeinCache(t.vein);
 const recovered=resonance?recoverBattery(8):0;
 const {x,y}=center(tx,ty),color=ores[t.ore].color;
 if(area==='storm'&&vein.ore===28&&vein.total>=4){
  countSurveyEvent('stormVein');
  skillCharge=Math.max(100,skillCharge);dashReadyAt=elapsed;
  floatingText(x,y-46,'#b3efff',equipItem('feet')?.dash?'굴착 완충 / 돌진 준비':'채굴 스킬 완충',true);
 }
 if(area==='opal'&&vein.ore===29&&vein.total>=5)startFever(x,y-46);
 if(area==='jade'&&vein.ore===26&&vein.total>=6){
  countSurveyEvent('jadeVein');
  startFever(x,y-46);
 }
 const label=area==='salt'&&vein.ore===27?'소금꽃 보너스 2개':resonance?'공명석 광맥 완전 채굴':vein.total>=5?'광맥 완전 붕괴!':'광맥 완전 채굴!';
 floatingText(x,y-27,color,`${label} +${xp} XP / 조각 +${shards}`,true);
 if(recovered>=1)floatingText(x,y-44,'#a8e6ce',`배터리 +${Math.round(recovered)}%`,true);
 if(save.settings.effects){
  const waves=vein.total>=5?0:resonance?3:1;
  for(let i=0;i<waves;i++)impactRings.push({x,y,at:clock+i*.07,color,big:waves>1,burst:i===0});
  if(impactRings.length>16)impactRings.splice(0,impactRings.length-16);
 }
 if(feverLeft<feverDuration()-.1)tone('vein');
}
function unlockVeinCache(veinId){
 const cache=grid.flat().find(t=>t.k==='air'&&t.sealedBy===veinId);
 if(!cache)return;
 delete cache.sealedBy;
 cache.k='chest';cache.veinCache=true;
 toast('황철석 광맥 완전 채굴! 보급 상자가 열렸습니다.');
}
function collectChest(t){
 const cache=t.veinCache;
 const gain=cache?Math.min(800,90+35*floor):Math.round(ri(35,80)*floor*areaInfo().treasure);
 save.coins+=gain;save.earned+=gain;runReport.loot+=gain;
 countSurveyEvent(cache?'veinCache':'chest');
 t.k='air';delete t.veinCache;
 spawnFx(p.x,p.y,'#f2d18c',`+${gain}G`);
 toast(`${cache?'보급 상자':'오래된 상자'}에서 ${num(gain)}G를 찾았습니다.`);
 tone('ore');persist();
}
function carveMineFeatures(clear){
 const row=y=>{for(let x=2;x<gw-2;x++)clear(x,y)};
 if(area==='grove')for(const [cx,cy] of [[8,12],[25,24]]){row(cy);for(let dy=-4;dy<=4;dy++)for(let dx=-5;dx<=5;dx++)if(dx*dx/25+dy*dy/16<1)clear(cx+dx,cy+dy)}
 else if(area==='crystal'){for(const cy of [14,28]){row(cy);for(let dy=-4;dy<=4;dy++)for(let dx=-6;dx<=6;dx++)if(Math.abs(dx)+Math.abs(dy)<=6)clear(17+dx,cy+dy)}}
 else if(area==='tide'){for(let y=8;y<gh-4;y++){const x=8+Math.round(Math.sin(y*.32)*4);for(let d=-1;d<=1;d++)clear(x+d,y)}row(12);row(30)}
 else if(area==='frost'){for(const y of [10,18,26,34]){row(y);for(let x=6;x<28;x+=7)for(let d=-2;d<=2;d++)clear(x,y+d)}}
 else if(area==='astral'){for(const cy of [13,27]){row(cy);for(let y=cy-3;y<=cy+3;y++)for(let x=8;x<=25;x++)if(!([11,22].includes(x)&&[cy-2,cy+2].includes(y)))clear(x,y)}}
 else if(area==='rail'){
  for(const x of [7,25])for(let y=7;y<gh-4;y++)for(let dx=-1;dx<=1;dx++)clear(x+dx,y);
  for(const y of [10,21,32])row(y);
 }
 else if(area==='ember'){
  for(const [cx,cy] of [[10,12],[24,23],[13,32]]){
   row(cy);
   for(let dy=-4;dy<=4;dy++)for(let dx=-5;dx<=5;dx++)if(Math.abs(dx)*.68+Math.abs(dy)<4.8)clear(cx+dx,cy+dy);
  }
 }
 else if(area==='fossil'){
  for(const [cx,cy] of [[23,13],[10,25],[25,32]]){
   row(cy);
   for(let dy=-4;dy<=4;dy++)for(let dx=-7;dx<=7;dx++)if(dx*dx/49+dy*dy/19<=1)clear(cx+dx,cy+dy);
  }
 }
 else if(area==='fault'){
  for(let y=7;y<gh-4;y++){
   const ridge=9+Math.floor((y-7)/4);
   for(const x of [ridge,34-ridge])for(let dx=-1;dx<=1;dx++)clear(x+dx,y);
  }
  for(const y of [10,20,30])row(y);
 }
 else if(areaInfo().stations){
  for(const y of areaInfo().stations){
   row(y);
   for(const x of [8,25])for(let dy=-3;dy<=2;dy++)for(let dx=-5;dx<=5;dx++){
    const chamber=area==='salt'?Math.abs(dx)<=5-Math.abs(dy):
     area==='storm'?Math.abs(dx)<=1||Math.abs(dy)<=1||Math.abs(dx)===Math.abs(dy):
     area==='opal'?(Math.abs(dx)-2)**2+dy*dy<=7:
     area==='canal'?Math.abs(dy)<=1||Math.abs(dx)<=3:
     area==='lantern'?dx*dx+dy*dy*2<=29:
     area==='clay'?dx*dx/25+dy*dy/9<=1:
     area==='vault'?Math.abs(dx)<=3&&dy>=-2:Math.abs(dx)+Math.abs(dy)<=5;
    if(chamber)clear(x+dx,y+dy);
   }
  }
 }
}
function rareTerrainAffinity(mine,x,y,ore){
 if(ore===8)return mine==='grove'&&[[8,12],[25,24]].some(([cx,cy])=>Math.abs(x-cx)<=9&&Math.abs(y-cy)<=7);
 if(ore===10)return mine==='crystal'&&[14,28].some(cy=>Math.abs(y-cy)<=6)&&Math.abs(x-17)<=11;
 if(ore===12){const waterX=8+Math.round(Math.sin(y*.32)*4);return mine==='tide'&&Math.abs(x-waterX)<=8}
 if(ore===14)return mine==='frost'&&[18,26,34].some(cy=>Math.abs(y-cy)<=3)&&x>=4&&x<=30;
 if(ore===16)return mine==='astral'&&Math.abs(y-27)<=5&&x>=6&&x<=27;
 if(ore===17)return [7,25].some(cx=>Math.abs(x-cx)<=6);
 if(ore===18)return [12,23,32].some(cy=>Math.abs(y-cy)<=6);
 if(ore===19)return [13,25,32].some(cy=>Math.abs(y-cy)<=6);
 if(ore===20){const ridge=9+Math.floor((y-7)/4);return [ridge,34-ridge].some(cx=>Math.abs(x-cx)<=5)}
 return true;
}
function oreAllowedAt(mine,f,x,y,ore){
 const o=ores[ore];if(!o||o.min>f)return false;
 const depth={3:12,4:20,5:24,6:28,8:14,10:14,12:20,14:20,16:24,17:9,18:12,19:12,20:10}[ore]||7;if(y<depth)return false;
 const home={7:'grove',8:'grove',9:'crystal',10:'crystal',11:'tide',12:'tide',13:'frost',14:'frost',15:'astral',16:'astral',17:'rail',18:'ember',19:'fossil',20:'fault'}[ore];
 return (!(o.mine||home)||mine===(o.mine||home))&&rareTerrainAffinity(mine,x,y,ore);
}
function eligibleOresAt(f,x,y){const a=areaInfo();return a.pool.filter(i=>oreAllowedAt(a.id,f,x,y,i))}
const mineDecor={grove:'grassclump',crystal:'crystal_decor',tide:'water',
 frost:'groundrock2',astral:'pillar',meadow:'rubble',rail:'rail-track',ember:'ember-seam',fossil:'fossil-trace',fault:'fault-seam',
 canal:'canal-bricks',lantern:'glow-specks',crown:'crown-slab',clay:'clay-ridge',vault:'vault-bricks',jade:'jade-fragments',salt:'salt-pool',storm:'storm-wire',opal:'opal-shard'};
function decorateMine(){
 for(let y=7;y<gh-3;y++)for(let x=2;x<gw-2;x++){
  const t=tile(x,y);
  if(t.k!=='air')continue;
  if(area==='rail'&&(x===7||x===25)&&y%7!==0){
   t.decor=mineDecor.rail;
   continue;
  }
  if((x*19+y*11)%17!==0)continue;
  const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>['dirt','rock','ore'].includes(tile(x+dx,y+dy)?.k));
  if(edge)t.decor=mineDecor[area];
 }
}
function placeFieldSites(protectedPath){
 if(area==='rail'){
  const candidates=[7,25,8,24,...Array.from({length:21},(_,i)=>6+i)];
  const x=candidates.find(n=>tile(n,21)?.k==='air'&&!tile(n,21).relay);
  if(x!==undefined)tile(x,21).cart='ready';
 }else if(area==='canal'){
  for(const y of areaInfo().stations)for(let x=4;x<30;x++){
   const t=tile(x,y+1);
   if(t?.k==='air'&&!t.relay&&!protectedPath.has((y+1)*gw+x))t.flood=true;
  }
 }else if(area==='lantern'){
  for(const [i,y] of areaInfo().stations.entries()){
   const from=i===0?8:25;
   const x=[from,from-1,from+1,from-2,from+2,...Array.from({length:27},(_,k)=>k+3)]
    .find(x=>tile(x,y)?.k==='air'&&!tile(x,y).relay);
   if(x!==undefined)tile(x,y).lamp='ready';
  }
 }else if(area==='ember'){
  for(const [cx,cy] of [[10,12],[24,23],[13,32]]){
   for(const [dx,dy] of [[-3,0],[2,-2],[2,1]]){
    const t=tile(cx+dx,cy+dy);
    if(t?.k==='air'&&!t.relay&&!protectedPath.has((cy+dy)*gw+cx+dx))t.vent=(cx+dx+cy+dy)%5;
   }
  }
 }
}
function placeShowcaseVeins(protectedPath){
 const mine=areaInfo();
 if(!mine.stations)return;
 for(const [index,station] of mine.stations.entries()){
  const y=station+3,preferred=index===0?8:25;
  const offsets=Array.from({length:mine.sampleSize},(_,i)=>i-Math.floor(mine.sampleSize/2));
  const candidates=[preferred,33-preferred,5,28,11,22];
  const center=candidates.find(x=>offsets.every(dx=>!protectedPath.has(y*gw+x+dx))&&
   (mine.id!=='vault'||tile(x,station)?.k==='air'&&!tile(x,station).relay));
  if(center===undefined)continue;
  const ore=mine.sample,hp=ores[ore].hp,vein=`${mine.id}-survey:${y}`;
  for(const [i,dx] of offsets.entries())grid[y][center+dx]={
   k:'ore',ore,hp,max:hp,v:i,vein,
   veinTotal:mine.sampleSize,veinShape:veinTopology(ore),veinIndex:i,hidden:i>1
  };
  if(mine.id==='vault')tile(center,station).sealedBy=vein;
 }
}
function placeResonantVeins(protectedPath){
 if(area!=='fault')return;
 for(const y of [15,31]){
  const ridge=9+Math.floor((y-7)/4);
  const west=[ridge-2,ridge-3,ridge-4];
  const sites=west.some(x=>protectedPath.has(y*gw+x))?west.map(x=>34-x):west;
  for(const [i,x] of sites.entries()){
   const ore=20;
   grid[y][x]={k:'ore',ore,hp:ores[ore].hp,max:ores[ore].hp,v:i,
    vein:'fault-seam:'+y,veinTotal:3,veinShape:'seam',veinIndex:i,hidden:i>0};
  }
 }
}
let descentRelay=null;
function placeDescentRelay(clear,protectedPath,x,y){
 const direction=x>16?-1:1;
 const end=x+direction*5;
 for(let i=1;i<=5;i++){
  clear(x+direction*i,y);
  protectedPath.add(y*gw+x+direction*i);
 }
 for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)clear(end+dx,y+dy);
 descentRelay=tile(end,y);
 descentRelay.relay='off';
}
function heatPhase(t){
 if(area!=='ember'||t?.k!=='air'||!Number.isInteger(t.vent))return '';
 const cycle=(elapsed+t.vent*.68)%5;
 return cycle>=3.7?'hot':cycle>=2.7?'warning':'quiet';
}
function floodedTile(t){return area==='canal'&&t?.k==='air'&&t.flood===true}
function wading(){return mode==='mine'&&floodedTile(tile(Math.floor(p.x/T),Math.floor(p.y/T)))}
function lampActive(){return mode==='mine'&&lanternUntil>elapsed}
let lastHeatAlert=-10;
function rockDelay(){return Math.max(1.05,1.85-floor*.06)}
function updateRockfall(){
 if(!fallingRock||elapsed<fallingRock.until)return;
 const rock=fallingRock;
 fallingRock=null;
 if(save.settings.effects)impactRings.push({...rock,at:clock,color:'#ffa45e',big:true});
 if(dist(p,rock)>T*.85)return;
 const drain=Math.min(18,9+floor);
 energy=Math.max(0,energy-drain);combo=0;comboLeft=0;
 floatingText(p.x,p.y-28,'#ffae88','낙석 −'+drain+'%',true);
 tone('stonebreak',true);
}
function drawRockfall(){
 const rock=fallingRock;
 if(!rock||mode!=='mine')return;
 const left=clamp((rock.until-elapsed)/rockDelay(),0,1);
 c.save();c.translate(rock.x,rock.y);
 ellipse(0,0,T*.85,T*.85,'#fd512f45');
 c.lineWidth=3;c.strokeStyle='#ffb079';
 c.beginPath();c.arc(0,0,T*.85,-Math.PI/2,Math.PI*(1.5-left*2));c.stroke();
 label('낙석! 벗어나세요',0,-47,'#ffe4b9',12);
 c.restore();
}
function tickBattery(dt){
 const t=tile(Math.floor(p.x/T),Math.floor(p.y/T));
 const heat=heatPhase(t);
 const rate=100/duration()*areaInfo().drain;
 energy=Math.max(0,energy-dt*(rate+(heat==='hot'?4:0)));
 if(heat==='hot'&&clock-lastHeatAlert>3){
  lastHeatAlert=clock;
  toast('열기가 올라옵니다. 붉게 분출하는 칸에서 벗어나세요.');
 }
}
function generate(f){priorGoal=false;legacyGoal=false;gw=34;gh=42;grid=Array.from({length:gh},(_,y)=>Array.from({length:gw},(_,x)=>({k:x===0||y===0||x===gw-1||y===gh-1?'bedrock':'dirt',hp:3+Math.floor(f/3),max:3+Math.floor(f/3),v:ri(0,8)})));discovered=Array.from({length:gh},()=>Array(gw).fill(0));const clear=(x,y)=>{if(x>0&&y>0&&x<gw-1&&y<gh-1)grid[y][x]={k:'air',v:ri(0,8)}};let x=17,relayX=17;const relayY=18+f%11,protectedPath=new Set();
for(let y=2;y<gh-3;y++){const old=x;
 x=f>=3&&y>=5&&y<=8?19:clamp(x+ri(-2,2),5,gw-6);
 if(y===relayY)relayX=x;
 for(let xx=Math.min(old,x)-1;xx<=Math.max(old,x)+1;xx++)clear(xx,y);
 if((f>=3||areaInfo().stations)&&y>=5)for(let xx=Math.min(old,x);xx<=Math.max(old,x);xx++)protectedPath.add(y*gw+xx);if(y%5===0){for(let n=0;n<ri(8,15);n++)clear(clamp(x+n-5,2,gw-3),y);for(let a=-areaInfo().rooms;a<=areaInfo().rooms;a++)for(let b=-areaInfo().rooms;b<=areaInfo().rooms;b++)if(Math.hypot(a,b)<areaInfo().rooms+.5)clear(x+a,y+b)}}for(let y=1;y<=5;y++)for(let x=15;x<=19;x++)clear(x,y);
carveMineFeatures(clear);
descentRelay=null;
if(f>=3)placeDescentRelay(clear,protectedPath,relayX,relayY);
for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){let t=tile(x,y);if(t.k!=='dirt')continue;const r=Math.random();if(r<.24){const eligible=eligibleOresAt(f,x,y);if(!eligible.length){t.k='rock';t.hp=t.max=6+Math.floor(f/2);continue}const tier=mineTier.get(area);
 t.k='ore';t.ore=mineralRoll(eligible,tier,Math.random());
 t.hp=t.max=ores[t.ore].hp;
 if(Math.random()<areaInfo().rich+tier*.008){t.rich=true;t.hp=t.max=Math.round(t.max*1.8)}}else if(r<.32){t.k='rock';t.hp=t.max=6+Math.floor(f/2)}}
// Only the introductory floor has a full seam in the entrance chamber.
const tutorial=area==='meadow'&&f===1;
const entry=tutorial?[[15,6,0],[16,6,0],[17,6,0],[18,6,1],[14,4,0],[20,4,1]]:[[17,6,0]];
for(const [xx,yy,i] of entry){const allowed=eligibleOresAt(f,xx,yy),pool=allowed.length?allowed:area==='meadow'?[0,1]:[areaInfo().pool[0]],oi=pool[i%pool.length];grid[yy][xx]={k:'ore',ore:oi,hp:ores[oi].hp,max:ores[oi].hp,v:0,starter:!allowed.length}};
if(tutorial){
 for(let i=0;i<3;i++)Object.assign(grid[6][15+i],{vein:'entry:copper',veinTotal:3,veinIndex:i,veinShape:'seam',hidden:false});
}
// Leave a walkable sightline past the first deposit. Don't feed an idle miner
// extra ore by chance at the end of the approach.
for(let i=tutorial?14:16;i<=18;i++)if(grid[7][i].k==='ore')clear(i,7);
grid[gh-3][x]={k:'stairs',v:0};
placeResonantVeins(protectedPath);placeShowcaseVeins(protectedPath);
let air=[];for(let y=8;y<gh-4;y++)for(let x=2;x<gw-2;x++)if(tile(x,y).k==='air'&&!tile(x,y).relay&&!tile(x,y).sealedBy)air.push({x,y});for(let i=0;i<7&&air.length;i++){const n=air.splice(ri(0,air.length-1),1)[0];grid[n.y][n.x].k=i%2?'charger':'chest'}
const core=air.find(q=>q.y>=18&&q.y<=25&&!protectedPath.has(q.y*gw+q.x));if(core){const ids=eligibleOresAt(f,core.x,core.y);if(ids.length){const oi=ids[ids.length-1];grid[core.y][core.x]={k:'ore',ore:oi,hp:ores[oi].hp*3,max:ores[oi].hp*3,rich:true,core:true,v:0}}}
seedChamber(f,protectedPath);generateVeins();markTreasure();
 for(const row of grid)for(const tile of row){
  const depth=Math.floor((f-1)/2);
  if(tile.k==='dirt')tile.hp=tile.max=Math.max(tile.max,(area==='clay'?4:6)+depth);
  if(tile.k==='rock')tile.hp=tile.max=Math.round((Math.round(tile.max*1.45)+depth)*(area==='crown'?1.3:1));
  if(tile.k==='ore')temperOre(tile,area,f);
 }
 decorateMine();placeFieldSites(protectedPath);enemies=[];
 if(f>=3){
  const spawnCells=air.filter(({x,y})=>{const t=tile(x,y);return y>12&&t.k==='air'&&!t.cart&&!t.lamp&&!t.flood&&t.vent===undefined});
  const enemyCount=Math.min(spawnCells.length,6,1+Math.floor(f/3));
  for(let i=0;i<enemyCount;i++){
   const [{x,y}]=spawnCells.splice(ri(0,spawnCells.length-1),1);
   enemies.push({...center(x,y),hp:6+f*2,max:6+f*2,cool:0});
  }
 }
 p={...center(17,3),face:1,angle:Math.PI/2};cam={x:p.x,y:p.y};route=[];goal=null;resetRigMotion();reveal()}
function start(f=depthFor(selectedMine),id=selectedMine,replaceCheckpoint=false){if(mode==='mine'){toast('다른 광산은 마을로 귀환한 뒤 출발할 수 있습니다.');return false}const chosen=mines.find(a=>a.id===id);if(!chosen||!mineUnlocked(chosen)){toast(chosen?`${chosen.name} 입장까지 ${mineUnlockGap(chosen)} 필요`:'광산을 다시 선택해 주세요.');return false}quickMine=null;area=chosen.id;selectedMine=area;plannedDepth=null;save.lastMine=area;closeSheet();floor=clamp(Math.floor(Number(f)||1),1,depthFor(area));mode='mine';combo=0;comboLeft=0;feverLeft=0;energy=100;bag=ores.map(()=>0);skillCharge=hasArtifact('sparkCore')?100:0;snackUntil=0;dashReadyAt=0;lanternUntil=0;runMilestone=level();runMined=0;runReport=freshRunReport();floorOreMined=0;elapsed=0;warning=0;generate(floor);if(replaceCheckpoint)delete save.checkpoints[area];record(`${areaInfo().name} ${floor}층 탐험 시작`);persist();toast(!save.total?'광석을 누르세요. 이동할 때는 화면을 끌어 주세요.':`${areaInfo().name}에 도착했습니다. ${areaInfo().special}`);updateUI();return true}
function floorGoal(mine=area,f=floor){
 const gate=mines.find(m=>m.id===mine)?.gate||0;
 if(!arguments.length&&legacyGoal)return Math.min(10,4+Math.floor((f-1)/2)+gate);
 if(!arguments.length&&priorGoal)return Math.min(13,6+Math.min(2,f-1)+Math.floor(Math.max(0,f-3)/2)+gate);
 return Math.min(24,8+Math.min(f-1,3)+Math.floor(Math.sqrt(f-1))+Math.floor(mineTier.get(mine)/4)+Math.floor((f-1)/6));
}
const floorRemaining=()=>Math.max(0,floorGoal()-floorOreMined);
const relayPending=()=>descentRelay?.relay==='off';
const descentReady=()=>floor<10000&&!floorRemaining()&&!relayPending();
function floorObjective(){
 if(floor>=10000)return '최대 탐험 깊이';
 const ore=floorRemaining()?`광석 ${floorOreMined}/${floorGoal()}곳`:'광석 완료';
 if(descentReady())return '사다리 개방';
 return relayPending()?ore+' / 전원 필요':ore;
}
const depthRewards={1:45,5:260,8:450,12:720};
function depthRewardAt(id,depth){
 if(depth===3)return save.mineClears[id]?0:200*(mineEconomyRank(mines.find(m=>m.id===id))+1);
 if(depth<depthFor(id)||depth>=10000)return 0;
 return depthRewards[depth]||(depth>12&&depth%4===0?Math.min(2400,depth*65):0);
}
function nextRewardDepth(id){
 const current=depthFor(id);
 for(const depth of [1,3,5,8,12])if(depth>=current&&depthRewardAt(id,depth))return depth;
 const deep=Math.max(16,Math.ceil(current/4)*4);
 return depthRewardAt(id,deep)?deep:0;
}
function descentCharge(depth){
 return depth<3?24:depth<8?18:depth<16?12:8;
}
function descentBatteryText(){
 const limit=descentCharge(floor);
 return `하강 후 배터리 ${Math.ceil(Math.min(100,energy+limit))}% (최대 ${limit}% 충전)`;
}
function recoverBattery(amount){
 const recovered=Math.min(amount,100-energy);
 energy+=recovered;
 if(energy>=20)warning=0;
 else if(energy>=8)warning=Math.min(warning,1);
 return recovered;
}
function remainingFloorLoot(){
 return grid.reduce((sum,row)=>sum+row.reduce((n,t)=>n+looseOreCount(t),0),0);
}
function discoveredCache(){
 if(area!=='vault')return null;
 for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){
  const id=tile(x,y)?.sealedBy;
  if(id&&discovered[y]?.[x]&&veins.get(id)?.parts.size)return id;
 }
 return null;
}
function showDescentWarning(count,cache){
 const reward=depthRewardAt(area,floor);
 openSheet('confirmDescent',`지하 ${floor+1}층으로 내려갈까요?`,`
  <section class="card"><h3>${count?'바닥에 남은 광물 '+num(count)+'개':'발견한 보급 상자'}</h3>
   ${count?'<p>지금 내려가면 이 층에 남은 광물은 두고 갑니다.</p>':''}
   ${cache?`<p>황철석 ${veins.get(cache).parts.size}칸을 더 캐면 보급 상자가 열립니다.</p>`:''}
   <p>${descentBatteryText()}${reward?' / 첫 돌파 '+num(reward)+'G':''}</p>
  </section>
  ${cache?'<button class="primary" id="descentCache">황철석 광맥 확인</button>':''}
  ${count?'<button class="primary" data-act="map">남은 광물 지도 보기</button>':''}
  ${bag.reduce((sum,n)=>sum+n,0)>=bagMax()?'<button class="primary" data-act="quickReturn">전부 판매하고 귀환</button><button class="primary secondary" data-act="cargo">가방 정리</button>':''}
  <button class="primary secondary" data-act="close">이 층 계속 탐험</button>
  <button class="primary secondary" data-act="leaveLoot">${count?'광물을 두고 내려가기':'지금 내려가기'}</button>`);
 if(cache)$('descentCache').onclick=()=>showLockedCache(cache);
}
function nextFloor(leaveLoot=false){
 if(mode!=='mine'||(leaveLoot&&openPanel!=='confirmDescent'))return false;
 const t=tile(Math.floor(p.x/T),Math.floor(p.y/T));
 if(t?.k!=='stairs')return false;
 if(floor>=10000){toast('최대 탐험 깊이에 도달했습니다.');return false}
 const remaining=floorRemaining();
 if(remaining){
  toast(`이 층에서 광석 ${remaining}곳을 더 캐면 사다리가 열립니다.`);
  return false;
 }
 if(relayPending()){
  toast('갱도 안쪽의 승강기 제어기를 켜야 내려갈 수 있습니다.');
  return false;
 }
 const loose=remainingFloorLoot();
 const cache=discoveredCache();
 if((loose||cache)&&!leaveLoot){showDescentWarning(loose,cache);return false}
 if(leaveLoot)closeSheet();
 const reward=depthRewardAt(area,floor);
 if(floor===3)save.mineClears[area]=true;
 if(reward){
  save.coins+=reward;save.earned+=reward;save.xp+=3+Math.min(40,floor);
  runReport.descent+=reward;
  record(`${areaInfo().name} ${floor}층 첫 돌파 +${num(reward)}G`);
 }
 const recovered=recoverBattery(descentCharge(floor));
 floor++;floorOreMined=0;save.best=Math.max(save.best,floor);
 if(area==='meadow')save.unlocked=Math.max(save.unlocked,floor);
 save.mineDepth[area]=Math.max(depthFor(area),floor);
 generate(floor);
 record(`${areaInfo().name} ${floor}층 발견`);
 persist();updateUI();
 toast(`${areaInfo().name} 지하 ${floor}층 도착${floor===2?' / 지도에서 결정실 단서를 확인하세요.':''}${reward?' / 첫 돌파 '+num(reward)+'G':''}${recovered>=1?' / 충전 '+Math.round(recovered)+'%':''}`);
 tone('upgrade');
 return true;
}
function resumeCheckpoint(){if(!atGate())return guideToGate();if(localGate()!==entranceFor(selectedMine))return walkGate(entranceFor(selectedMine).id);const r=save.checkpoints?.[selectedMine],m=mines.find(m=>m.id===selectedMine);if(!m||!mineUnlocked(m)){
 selectedMine='meadow';plannedDepth=null;showMine();toast('입장할 수 있는 광산을 선택해 주세요.');return false
}
if(!r||r.area!==selectedMine||!validRun(r)||!restoreRun(JSON.parse(JSON.stringify(r)))){
 openSheet('entryRecovery','탐험 위치를 불러올 수 없습니다',`
  <p class="intro">이 광산의 저장 위치를 확인할 수 없습니다. 레벨과 장비는 유지됩니다.</p>
  <button class="primary" data-act="start">새 탐험 시작</button>
  <button class="primary secondary" data-act="mine">다른 광산 보기</button>`);
 return false
}delete save.checkpoints[selectedMine];save.lastMine=selectedMine;closeSheet();route=[];goal=null;combo=0;comboLeft=0;feverLeft=0;persist();updateUI();toast('귀환 전 탐험 위치에서 이어갑니다.');return true}
let returnSummary=null,quickMine=null;
const bagFull=()=>bag.reduce((a,b)=>a+b,0)>=bagMax();
function quickReturn(){
 if(mode!=='mine')return;
 if(openPanel)closeSheet();
 returnTown(true,true);
}
function canContinue(){
 return quickMine&&mode==='town'&&atGate()&&save.checkpoints[quickMine]&&dist(p,entranceFor(quickMine).door)<=58;
}
function returnTown(safe=true,quick=false){
 if(mode!=='mine')return;
 const mine=area;
 const parked={...currentRun(),skillCharge:0,snackUntil:0,dashReadyAt:0,lanternUntil:0,combo:0,comboLeft:0,feverLeft:0,
  energy:safe?100:RESCUE_CHARGE,bag:ores.map(()=>0),runMined:0,elapsed:0,runReport:freshRunReport()};
 if(!safe)parked.recovery='rescue';
 const checkpoint=JSON.parse(JSON.stringify(parked));
 // Parked expeditions restart their elapsed time, not the crystal's bonus timer.
 for(const row of checkpoint.grid)for(const t of row)if(t.geode&&Number.isFinite(t.limit))t.limit-=elapsed;
 save.checkpoints={...save.checkpoints,[mine]:checkpoint};
 quickMine=quick?mine:null;selectedMine=mine;save.lastMine=mine;plannedDepth=null;
 const estimate=worth(),gain=Math.round(estimate*(safe?1:.8)),count=runMined;
 save.coins+=gain;save.earned+=gain;save.trips++;
 save.best=Math.max(save.best,floor);
 const income=tripIncome(gain,runReport);
 record(`${areaInfo().name} ${floor}층 귀환: ${num(count)}개 채굴, 탐험 수입 ${num(income)}G`);
 returnSummary={safe,mine,floor,count,gain,estimate,report:runReport};
 mode='town';energy=100;bag=ores.map(()=>0);
 const door=entranceFor(mine).door;
 p={x:door.x,y:door.y+24,face:-1,angle:Math.PI};cam={x:p.x,y:p.y};
 resetRigMotion();resetInput();persist();updateUI();
 if(quick)toast(`판매 +${num(gain)}G${runReport.treasure?' / 획득한 보물 +'+num(runReport.treasure)+'G':''}${runReport.perfect?' / 정밀 '+runReport.perfect+'회':''}`);else showReturnResult();
}
function miningOutput(tool){
 const hit=power(tool),critical=Math.round(hit*1.8);
 return (hit+(critical-hit)*critChance(tool))/interval(tool,false);
}
function recommendedTool(){
 const tools=items.filter(i=>i.slot==='tool');
 const bestOwned=Math.max(...tools.filter(i=>save.owned.includes(i.id)).map(miningOutput));
 return tools.filter(i=>!itemGap(i)&&!save.owned.includes(i.id)&&miningOutput(i)>bestOwned+.01).sort((a,b)=>a.cost-b.cost)[0];
}
function showRecommendedTool(){
 const item=recommendedTool();
 shopTab='tool';
 showShop();
 if(!item)return;
 const button=$('sheetBody').querySelector?.(`[data-buy="${item.id}"]`);
 button?.closest('.item-row')?.scrollIntoView({block:'center'});
 if(button&&!button.disabled)button.focus({preventScroll:true});
}
function nextSurveyGoal(){
 const options=mines.filter(mineUnlocked).map(m=>{
  const q=surveys[m.id],status=surveyStatus(m);
  return {m,q,status,left:q.target-status.progress};
 }).filter(v=>!v.status.claimed&&!v.q.event&&v.left>0&&v.status.depth>=v.q.depth);
 options.sort((a,b)=>a.left-b.left);
 const goal=options[0];
 if(!goal){
  const n=save.toolLevels?.[save.equipped.tool]||0;
  if(n>=10)return '';
  const left=200*(n+1)**2-save.coins;
  return left>0?`<p>장착 도구 +${n+1} 강화까지 ${num(left)}G 남았습니다.</p><button class="secondary" data-mine="${selectedMine}">${mines.find(m=>m.id===selectedMine).name} 출발 준비</button>`:`<p>장착 도구를 +${n+1}로 강화할 수 있습니다.</p><button class="secondary" data-act="gear">강화 효과 확인</button>`;
 }
 const {m,q,left}=goal;
 return `<p>${ores[q.ore].name} ${num(left)}개를 더 캐면 조사 보상으로 ${surveyReward(q)} 획득</p><button class="secondary" data-mine="${m.id}">${m.name} 출발 준비</button>`;
}
function tripIncome(gain,r){
 return gain+r.treasure+r.glintGold+r.loot+r.shipment+r.descent;
}
function returnHint(){
 const opened=newlyOpened();
 if(opened)return opened.name+(mineUnlocked(opened)?' 개방!':' 봉인석 도전 가능')+' / 정산 보기';
 const quest=readyQuests()[0];
 if(quest)return '의뢰 보상 '+num(quest.reward)+'G 받기 / 정산 보기';
 const next=recommendedTool();
 if(next&&save.coins>=next.cost)return next.name+' 구매 가능 / 정산 보기';
 const {report,mine,gain}=returnSummary;
 const best=goldBest(mine);
 if(report.relayBest)return '금맥 '+report.relayBest+'연속 / 다음 목표 '+Math.max(3,best+1)+'연속 / 정산 보기';
 return '판매 +'+num(gain)+'G / 정산 보기';
}
function showReturnResult(){
 if(mode!=='town'||!returnSummary)return;
 const {safe,mine,floor:depth,count,gain,estimate,report}=returnSummary;
 const location=mines.find(m=>m.id===mine);
 const name=location.name, survey=surveyStatus(location),opened=newlyOpened();
 const next=recommendedTool();
 const destination=nextLockedMine();
 const quest=quests.find(q=>q.value()>=q.goal&&!save.claims.includes(q.id));
 const canBuy=next&&save.coins>=next.cost;
 const craft=nextCraft();
 const ready=canForge(craft);
 const starterDeal=canBuy&&power(next)>power()&&next.id==='ironpick'&&save.equipped.tool==='pick'&&quest?.id!=='first';
 const suggestion=starterDeal?`<button class="secondary" data-starter="ironpick">강철 곡괭이 ${num(next.cost)}G 구매 후 장착<small>한 번에 최대 2칸 / 피해 ${power()}에서 ${power(next)}로 증가</small></button>`:ready?`<button class="secondary" data-act="forge">${craft.name} ${craft.base?'진화':'제작'} 가능 / 공방 열기</button>`:
  quest?`<button class="secondary" data-claim="${quest.id}">${quest.name} 보상 ${num(quest.reward)}G 받기</button>`:
  canBuy?`<button class="secondary" data-act="toolOffer">${next.name} 상점에서 보기</button>`:
  destination?`<p class="next-step">${destination.name} 입장까지 ${mineUnlockGap(destination)} 필요</p>`:'';
 openSheet('result',safe?'안전하게 돌아왔습니다':'구조대가 도착했습니다',`
  <p class="intro">${safe?name+' 탐험을 마쳤습니다.':'배터리 소진으로 구조됐습니다. 가방 판매액에서 '+num(estimate-gain)+'G가 차감됐습니다. 같은 층을 배터리 '+RESCUE_CHARGE+'%로 이어갈 수 있습니다.'}</p>
  <div class="stats expedition-stats"><div><b>${depth}층</b><small>${report.firstFloor}층에서 출발</small></div><div><b>${num(count)}개</b><small>이번 채굴</small></div><div><b>${num(tripIncome(gain,report))}G</b><small>이번 탐험 수입</small></div></div>
  ${opened?`<button class="secondary" data-newmine="${opened.id}">${opened.name} ${mineUnlocked(opened)?'입구':'봉인석'}까지 걷기</button>`:''}
  ${report.relayBest?`<p class="result-discoveries">금맥 릴레이 ${report.relayBest}연속 / ${name} 최고 ${goldBest(mine)}연속</p>`:''}
  ${report.perfect?`<p class="result-discoveries">정밀 강타 ${report.perfect}회 / 추가 피버 ${Math.floor(report.perfect/3)}회</p>`:''}
  <div class="quick-return">
   ${suggestion}
   <button class="primary" data-act="resumeCheckpoint">지하 ${depth}층 이어가기</button>
   <button class="secondary" data-act="mine">다른 광산 보기</button>
  </div>
  <details class="less"><summary>이번 탐험에서 얻은 것</summary>
  <dl class="expedition-payout">
   <div><dt>귀환 판매</dt><dd>${num(gain)}G</dd></div>
   ${report.shipment?`<div><dt>운송 판매</dt><dd>${num(report.shipment)}G</dd></div>`:''}
   ${report.treasure?`<div><dt>보물 광맥</dt><dd>${num(report.treasure)}G</dd></div>`:''}
   ${report.glintGold?`<div><dt>금빛 보너스</dt><dd>${num(report.glintGold)}G</dd></div>`:''}
   ${report.loot?`<div><dt>상자와 갱도 보상</dt><dd>${num(report.loot)}G</dd></div>`:''}
   ${report.descent?`<div><dt>층 첫 돌파</dt><dd>${num(report.descent)}G</dd></div>`:''}
  </dl>
  ${report.shards||report.hearts?`<div class="forge-loot"><span>광맥 조각 +${report.shards} / 결정핵 +${report.hearts}</span><button class="secondary" data-act="forge">공방 열기</button></div>`:''}
  ${report.discoveries.length?`<p class="result-discoveries">첫 발견 <span>${report.discoveries.map(i=>ores[i].name).join(' / ')}</span></p>`:''}
  ${report.veinsCleared?`<p class="result-discoveries">광맥 <span>${num(report.veinsCleared)}곳 완전 채굴 / 추가 ${num(report.veinXP)} XP</span></p>`:''}
  ${report.vein>1||level()>report.firstLevel?`<p class="result-discoveries">${report.vein>1?'완전 채굴한 최대 광맥 '+report.vein+'칸':''}${report.vein>1&&level()>report.firstLevel?' / ':''}${level()>report.firstLevel?'레벨 '+report.firstLevel+'에서 '+level()+'로 상승':''}</p>`:''}
  </details>
  <details class="less"><summary>장비와 다음 목표</summary>
  <div class="card return-options">
   ${nextSurveyGoal()}
   ${next?`<p>일반 광석 추천 도구 ${next.name} ${num(next.cost)}G${canBuy?' 구매 가능':'까지 '+num(next.cost-save.coins)+'G 부족'} / 보유 ${num(save.coins)}G</p>${itemComparison(next)}`:''}
   ${destination&&(ready||quest||canBuy)?`<p>${destination.name} 입장까지 ${mineUnlockGap(destination)} 필요</p>`:''}
   ${canBuy&&(starterDeal||ready||quest)?`<button class="primary" data-act="toolOffer">${next.name} 상점에서 보기</button>`:''}
   ${quest&&(starterDeal||ready)?`<button class="primary ${canBuy?'secondary':''}" data-claim="${quest.id}">${quest.name} 보상 ${num(quest.reward)}G 받기</button>`:''}
   ${survey.ready&&!survey.claimed?`<button class="primary secondary" data-survey="${mine}">${name} 조사 보급품 받기</button>`:''}
   ${freePoints()?`<button class="primary secondary" data-act="statPoints">스탯 포인트 ${num(freePoints())}개 배분하기</button>`:''}
  </div>
  </details>
  <button class="primary secondary" data-act="close">마을 둘러보기</button>`);
}
function affordableHint(){
 if(save.goalFocus==='rank'){
  const next=nextRank();
  return next?`${next.name} 승급: Lv.${level()}/${next.level} / 누적 채굴 ${num(save.total)}/${num(next.total)}개 / ${next.desc}`:`최고 등급 ${currentRank().name} 달성 / 최고 깊이와 광물 도감을 완성해 보세요`;
 }
 if(save.goalFocus==='explore'){
  const next=nextLockedMine();
  return next?`${entranceFor(next.id).name} / ${next.name} 해금까지 ${mineUnlockGap(next)} 필요`:`${areaInfo().name} 탐험: 최고 ${depthFor(area)}층 / 다음 층 사다리를 찾아보세요`;
 }
 if(save.goalFocus==='quest'){
  const q=quests.find(q=>!save.claims.includes(q.id));
  return q?`${q.name}: ${Math.min(q.goal,q.value())}/${q.goal} / ${q.value()>=q.goal?'의뢰소에서 '+num(q.reward)+'G 수령 가능':q.desc}`:`반복 의뢰: ${num(save.total)}/${num(repeatGoal().target)}개 / 보상 ${num(repeatGoal().reward)}G`;
 }
 const next=recommendedTool();
 return next?`${next.name}: ${next.desc} / ${save.coins>=next.cost?'지금 구매 가능':num(next.cost-save.coins)+'G 더 모으면 구매 가능'}`:`도구 강화 +${save.toolLevels?.[save.equipped.tool]||0} / 반복 의뢰 ${num(save.total)}/${num(repeatGoal().target)}개 / 유물 ${save.owned.filter(id=>items.some(i=>i.id===id&&i.slot==='relic')).length}/${items.filter(i=>i.slot==='relic').length}`;
}
function goalFocusHTML(){return `<section class="card"><h3>지금 집중할 성장 목표</h3><p>${affordableHint()}</p><div class="growth-tabs">${[['tool','장비 성장'],['explore','광산 해금'],['quest','의뢰 달성'],['rank','등급 승급']].map(([id,name])=>`<button class="secondary" data-focus="${id}" aria-pressed="${(save.goalFocus||'tool')===id}">${name}</button>`).join('')}</div></section>`}
function reveal(){const tx=Math.floor(p.x/T),ty=Math.floor(p.y/T),r=Math.ceil(view()/T);for(let y=Math.max(0,ty-r);y<=Math.min(gh-1,ty+r);y++)for(let x=Math.max(0,tx-r);x<=Math.min(gw-1,tx+r);x++)if(Math.hypot(x-tx,y-ty)<=r)discovered[y][x]=1}
function floatingText(x,y,color,text,emphasis=false){
 effects.push({x,y,color,text,emphasis,born:clock});
 if(effects.length>24)effects.shift();
}
function spawnFx(x,y,color,text){floatingText(x,y,color,text)}
let skillMining=false;
function strikeReady(){
 return mode==='mine'&&!dash&&weakSpot&&elapsed>=weakSpot.start&&elapsed<=weakSpot.end&&
  weakSpot.target.k==='ore'&&tile(weakSpot.tx,weakSpot.ty)===weakSpot.target&&
  dist(p,center(weakSpot.tx,weakSpot.ty))<T*1.72;
}
function perfectReady(){
 if(!strikeReady())return false;
 const t=(elapsed-weakSpot.start)/(weakSpot.end-weakSpot.start);
 return t>=.36&&t<=.72;
}
function syncStrikeMeter(){
 const button=$('interact');
 const ready=!!(!paused&&strikeReady()&&!nearest()&&!bagFull());
 const was=button.dataset.timing==='on';
 if(!ready&&!was)return;
 button.dataset.timing=ready?'on':'off';
 button.classList.toggle('strike',ready);
 button.classList.toggle('perfect',ready&&perfectReady());
 if(!ready){updateUI();return}
 const pos=clamp((elapsed-weakSpot.start)/(weakSpot.end-weakSpot.start),0,1);
 button.style.setProperty?.('--needle',(10+80*pos)+'%');
 const text=perfectReady()?'정밀 ×5':'강타 ×3';
 if(button.textContent!==text)button.textContent=text;
}
function strongStrike(){
 if(!strikeReady())return false;
 const {tx,ty}=weakSpot,precise=perfectReady();
 const cooldown=attackClock;
 attackClock=0;
 if(!digOne(tx,ty,false,1,precise?5:3)){attackClock=cooldown;return false}
 weakSpot=null;
 if(precise){
  runReport.perfect++;
  if(hasArtifact('breath')&&recoverBattery(3)>0)floatingText(p.x,p.y-54,'#9affe1','배터리 회복');
  if(regionStyle[area]==='spark'&&tile(tx,ty)?.veinTotal>=3&&skillCharge<100){
   const extra=Math.min(15,100-skillCharge);
   skillCharge+=extra;
   floatingText(p.x,p.y-37,veinStyle().color,'스킬 +'+extra+'%',true);
  }
  const charged=runReport.perfect%3===0;
  const q=center(tx,ty);
  if(save.settings.effects){
   impactRings.push({...q,at:clock,color:'#8affe0',big:charged,burst:true});
   if(charged)crystalBurst(tx,ty,'#ffda78');
  }
  if(charged){
   skillCharge=Math.max(100,skillCharge);
   startFever(p.x,p.y-35);
   toast('정밀 강타 3회 성공! 피버 발동 / 스킬 충전 완료');
  }
  updateUI();persist();
 }
 return true;
}
function dig(tx,ty){
 const ready=attackClock<=0,primary=tile(tx,ty),kind=equipItem('tool');
 if(!primary||!['dirt','rock','ore'].includes(primary.k))return false;
 if(primary.k==='ore'&&primary.hidden&&bag.reduce((a,b)=>a+b,0)>=bagMax()){if(clock-lastBagToast>2){toast('가방 가득! 마을 귀환을 누르면 전부 판매합니다.');lastBagToast=clock}return false}
 const result=digOne(tx,ty);
 if(!result||!ready||skillMining||blast)return result;
 const cooldown=attackClock,angle=p.angle,face=p.face;
 let offsets=[];
 if((kind.id==='wingpick'||kind.id==='crescent'))offsets=Math.abs(Math.cos(angle))>=Math.abs(Math.sin(angle))?[[0,1],[0,-1]]:[[1,0],[-1,0]];
 else if(kind.id==='excavator')offsets=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 else if(kind.icon==='hammer')offsets=[[1,0],[-1,0],[0,1],[0,-1]];
 else if(kind.icon==='drill'){
  const dx= Math.abs(Math.cos(angle))>=Math.abs(Math.sin(angle))?Math.sign(Math.cos(angle)):0;
  const dy=dx?0:Math.sign(Math.sin(angle));
  // Three forward cells occupy a single 3-cell row or column.
  offsets=[[dx,dy],[2*dx,2*dy]];
 }else if(kind.id!=='pick'&&kind.icon==='pick')offsets=[[1,0],[-1,0],[0,1],[0,-1]];
 if(kind.icon==='pick')offsets.sort(([x,y],[u,v])=>Number(tile(tx+u,ty+v)?.k==='ore')-Number(tile(tx+x,ty+y)?.k==='ore'));
 const limit=kind.id==='excavator'||kind.id==='faultmaul'?4:(kind.id==='wingpick'||kind.id==='crescent')?2:kind.icon==='hammer'||kind.icon==='drill'?2:1;
 let hits=0;
 for(const [dx,dy] of offsets){if(hits>=limit)break;const t=tile(tx+dx,ty+dy);if(!t||!['dirt','rock','ore'].includes(t.k)||(t.k==='ore'&&t.hidden))continue;
  // Drill only touches the forward half-plane relative to the player.
  if(kind.icon==='drill'&&((tx+dx+.5)*T-p.x)*Math.cos(angle)+((ty+dy+.5)*T-p.y)*Math.sin(angle)<0)continue;
  attackClock=0;if(digOne(tx+dx,ty+dy,true))hits++;
 }
 attackClock=cooldown;p.angle=angle;p.face=face;return result;
}
let lastSwift=-10;
function digOne(tx,ty,secondary=false,impactMultiplier=1,strongHit=false){
 const target=tile(tx,ty),point=center(tx,ty);
 if(!target||!['dirt','rock','ore'].includes(target.k))return false;
 const mineral=target.k==='ore';
 if(secondary?mineral&&target.hidden:!skillMining&&dist(p,point)>T*1.72)return false;
 const space=bagMax()-bag.reduce((sum,n)=>sum+n,0);
 if(mineral&&space<=0){
  if(clock-lastBagToast>2){toast('가방 가득! 마을 귀환을 누르면 전부 판매합니다.');lastBagToast=clock}
  return false;
 }
 if(attackClock>0)return true;
 if(mineral&&target.hidden){target.hidden=false;target.exposed=true}
 attackClock=interval();
 if(!secondary){
  miningPose={...point,cycle:attackClock};
  recentMiningHit={...point,until:clock+.8};
 }
 p.angle=Math.atan2(point.y-p.y,point.x-p.x);
 if(Math.abs(Math.cos(p.angle))>.1)p.face=Math.sign(Math.cos(p.angle));
 const critical=!!strongHit||Math.random()<critChance(),rock=target.k==='rock'||target.core;
 const armorBonus=rock?rockMultiplier():1;
 const feverPower=feverLeft>0?toolFeverBonus():0;
 const advantage=mineral&&target.graded?gearAdvantage(equipItem("tool"),area):1;
 const skillFactor=skillMining?(rock&&save.equipped.skin==='granite'?6:skillInfo()[2])*(hasArtifact('pulseRune')?1.5:1):1;
 const damage=Math.round((power()+feverPower)*advantage*impactMultiplier*skillFactor*(strongHit?(strongHit===5?5:3):critical?1.8:1)*(blast?4:1)*armorBonus);
 if(target.geode&&target.limit===undefined)target.limit=elapsed+12;
 const swift=mineral&&target.graded&&target.hp===target.max&&damage>=target.hp&&
  !secondary&&!skillMining&&!strongHit&&!blast&&impactMultiplier===1&&swiftBreak(equipItem('tool'),area);
 target.hp-=damage;
 if(swift){
  attackClock=Math.max(Math.min(.09,attackClock),attackClock*.55);
  miningPose.cycle=attackClock;
  if(save.settings.effects){
   impactRings.push({...point,at:clock,color:'#a6f5fb',burst:true});
   if(clock-lastSwift>1.3)floatingText(point.x,point.y-33,'#a6f5fb','일격 파쇄',true);
   lastSwift=clock;
  }
 }
 const broken=target.hp<=0,dashHit=impactMultiplier>1;
 if(dashHit&&crystalSet()){
  const increase=Math.min(Math.max(0,100-skillCharge),crystalSet()===2?35:20);
  skillCharge+=increase;
  if(increase)floatingText(p.x,p.y-38,'#affbea','굴착 +'+increase+'%',true);
 }
 const direct=!secondary&&!dashHit&&!blast&&!skillMining;
 if(direct){
  miningPose.contact=wallContact(point);
  miningPose.origin={x:p.x,y:p.y};
  miningPose.broken=broken;
  miningPose.strong=!!strongHit||critical||broken;
  if(mineral&&!broken&&!strongHit&&(target!==weakSpot?.target||elapsed>weakSpot.end)){
   weakSpot={tx,ty,target,start:elapsed+.1,end:elapsed+.78};
  }
  if(strongHit===5)floatingText(point.x,point.y-30,'#9affe1',`정밀 ×5  ${runReport.perfect%3+1}/3`,true);
  else if(strongHit)floatingText(point.x,point.y-23,'#ffe18c','강타 ×3',true);
 }
 miningImpact(tx,ty,target,critical,broken,dashHit,direct?miningPose.contact:null);
 if(!mineral||!broken)floatingText(point.x,point.y,critical?'#fff1a2':'#e3e8e7',`${dashHit?'돌진 ':critical?'치명타 ':''}−${damage}`,critical||dashHit);
 tone(dashHit||strongHit?'dashhit':broken&&!mineral?'stonebreak':miningSound(target,critical),broken);
 if(!broken)return true;
 if(target.geode){crackGeode(target,tx,ty);return true}
 if(target.seamRoom){openChamber(target.seamRoom);return true}
 if(mineral)awardOre(tx,ty,target,space);
 breakVeinPart(tx,ty,target);target.k='air';target.hp=0;reveal();
 if(target.reserve)persist();
 if(goal?.tx===tx&&goal?.ty===ty)goal=null;
 return true;
}
function oreXP(ore,amount,first){
 // Keep sale value intact while flattening high-end XP and preserving area bonuses.
 const unit=Math.min(.32*Math.ceil(ore.value/8),Math.sqrt(ore.value/32));
 const boost=area==='astral'?1.3:area==='opal'&&feverLeft>0?2:1;
 return Math.max(1,Math.round((unit*amount+(first?3:0))*(1+mineRates(area).xp/100)*boost*(1+Math.min(30,save.stats.dexterity)*.02)));
}
function creditOre(id,amount,xp){
 const ore=ores[id];
 if(!save.collection[ore.name])runReport.discoveries.push(id);
 bag[id]+=amount;runMined+=amount;save.total+=amount;save.xp+=xp;
 save.collection[ore.name]=(save.collection[ore.name]||0)+amount;
}
function looseOreCount(t){
 return t?.k==='air'&&Number.isInteger(t.ore)&&!!ores[t.ore]&&Number.isInteger(t.reserve)&&t.reserve>0&&t.reserve<=5?t.reserve:0;
}
function collectLooseOre(tx,ty,t){
 const count=looseOreCount(t);
 if(!count)return;
 const amount=Math.min(count,bagMax()-bag.reduce((sum,n)=>sum+n,0));
 if(amount<=0)return;
 const savedXP=Number.isSafeInteger(t.reserveXP)&&t.reserveXP>=0?t.reserveXP:0;
 const xp=Math.floor(savedXP*amount/count);
 creditOre(t.ore,amount,xp);
 if(amount===count){delete t.reserve;delete t.reserveXP}
 else {t.reserve-=amount;t.reserveXP=savedXP-xp}
 const {x,y}=center(tx,ty);
 floatingText(x,y-5,ores[t.ore].color,`+${amount} ${ores[t.ore].name}`,true);
 tone('ore');persist();updateUI();
 toast(`바닥에 남은 ${ores[t.ore].name} ${amount}개를 주웠습니다.`);
}
function awardOre(tx,ty,target,space){
 if(target.tagged===true)finishGold(tx,ty,target);
 const ore=ores[target.ore],lucky=Math.random()<bonusChance();
 const vein=veins.get(target.vein);
 const saltBonus=area==='salt'&&target.ore===27&&vein?.total>=3&&vein.parts.size===1?2:0;
 const yielded=(target.core?5:target.rich?3:1)+(lucky?1:0)+saltBonus;
 if(area==='opal'&&feverLeft>0)countSurveyEvent('feverOre');
 const amount=Math.min(yielded,space),first=!save.collection[ore.name];
 const xp=oreXP(ore,amount,first);
 creditOre(target.ore,amount,xp);
 const left=yielded-amount;
 if(left){target.reserve=left;target.reserveXP=oreXP(ore,yielded,first)-xp}
 floorOreMined++;
 if(floor>=2&&!fallingRock&&floorOreMined%3===0){
  fallingRock={x:p.x,y:p.y,until:elapsed+rockDelay()};
 }
 if(target.rich)countSurveyEvent('rich');
 if((target.core||target.rich)&&target.vein!==treasureId&&(!findEffect||elapsed-findEffect.at>1.4)){
  announceFind(tx,ty,target.core?'광맥 원석 확보':'고품질 '+ore.name,'#aaf7ed');
 }
 if(!skillMining)skillCharge=Math.min(chargeCapacity(),skillCharge+skillGain());
 const poweredUp=trainTool();
 const feverStarted=registerBreak(tx,ty,target,amount);
 const point=center(tx,ty);
 floatingText(point.x,point.y-5,ore.color,`+${amount} ${ore.name}`,true);
 if(!feverStarted)tone('ore');
 if(level()>runMilestone){
  runMilestone=level();
  toast(`광부 Lv.${level()}! 성장 화면에서 스탯을 올리세요.`);
 }
 if(floorOreMined===floorGoal())toast(relayPending()?'채굴 목표 달성! 갱도 안쪽의 승강기 제어기를 찾으세요.':'층 채굴 목표 달성! 사다리로 내려갈 수 있습니다.');
 if(poweredUp)toast(`${equipItem('tool').name} 숙련 ${toolMasteryLevel()}단계! 채굴 피해 +1`);
 if(target.core){
  const recovered=recoverBattery(12);
  toast(`광맥 원석 발견! ${ore.name} ${amount}개${recovered>=1?' / 배터리 '+Math.round(recovered)+'% 회복':''}`);
 }
 if(left)toast(`가방에 ${amount}개를 담았습니다. ${ore.name} ${left}개는 바닥에 남았습니다.`);
}
let lastBagToast=-10;
function pathTo(tx,ty){
 if(mode==='town')return townPath(tx,ty);
 route=[];goal=null;
 if(tx<=0||ty<=0||tx>=gw-1||ty>=gh-1||!discovered[ty]?.[tx]){toast('밝혀진 곳을 선택하거나 드래그해서 새로운 길을 탐험하세요.');return}
 const target=tile(tx,ty);
 if(target.k==='bedrock')return;
 const full=bagFull();
 if(full&&target.k==='ore'){toast('가방 정리에서 빈칸을 확보한 뒤 채굴하세요.');return}
 const manualOre=target.k==='ore'&&!target.hidden;
 const sx=Math.floor(p.x/T),sy=Math.floor(p.y/T),open=[{x:sx,y:sy,g:0,f:0}],prev=new Map(),scores=new Map([[sx+','+sy,0]]);
 const damage=power();
 let end=null,iterations=0;
 while(open.length&&iterations++<gw*gh*3){
  open.sort((a,b)=>a.f-b.f);
  const q=open.shift(),key=q.x+','+q.y;
  if(q.g!==scores.get(key))continue;
  if(q.x===tx&&q.y===ty){end=q;break}
  // A visible ore can be struck diagonally from an open cell, just like a near tap.
  if(manualOre&&Math.abs(q.x-tx)<=1&&Math.abs(q.y-ty)<=1&&(q.g>0||dist(p,center(tx,ty))<T*1.5)){
   prev.set(tx+','+ty,key);end=q;break
  }
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const x=q.x+dx,y=q.y+dy,t=tile(x,y);
   if(!t||t.k==='bedrock'||!discovered[y]?.[x]||(full&&t.k==='ore'))continue;
   const solid=['dirt','rock','ore'].includes(t.k);
   if(!save.settings.auto&&!manualOre&&(x!==tx||y!==ty)&&solid)continue;
   const nkey=x+','+y;
   const detour=manualOre&&t.k==='ore'&&!t.hidden?gw*gh:0;
   const cost=q.g+1+detour+(solid?Math.ceil(t.hp/damage)*2:0)+(heatPhase(t)?8:floodedTile(t)?.55:0);
   if(cost<(scores.get(nkey)??Infinity)){
    scores.set(nkey,cost);prev.set(nkey,key);
    open.push({x,y,g:cost,f:cost+Math.abs(x-tx)+Math.abs(y-ty)});
   }
  }
 }
 if(!end){toast('이곳으로 갈 수 없습니다. 다른 위치를 선택하세요.');return}
 const out=[];let key=tx+','+ty;
 while(key!==sx+','+sy){
  const [x,y]=key.split(',').map(Number);
  out.push({...center(x,y),tx:x,ty:y});key=prev.get(key);if(!key)break
 }
 route=out.reverse();
 if(route.length&&manualOre){
  const last=route[route.length-1];last.chain=target.vein;last.directHit=true;
 }
 goal=route.length?{tx,ty,...center(tx,ty)}:null;}
function townPath(x,y){x=clamp(x,49,townWidth-49);y=clamp(y,60,1000);const b=buildings.find(b=>x>b.x-20&&x<b.x+b.w+20&&y>b.y-20&&y<b.door.y+10);if(b){x=b.door.x;y=b.door.y}const S=25,sx=Math.floor(p.x/S),sy=Math.floor(p.y/S),tx=Math.floor(x/S),ty=Math.floor(y/S),queue=[{x:sx,y:sy}],prev=new Map([[sx+','+sy,null]]);let found=false;for(let i=0;i<queue.length;i++){const q=queue[i];if(q.x===tx&&q.y===ty){found=true;break}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=q.x+dx,ny=q.y+dy,key=nx+','+ny;if(nx<1||nx>=townWidth/S-1||ny<2||ny>39||prev.has(key)||!canStand((nx+.5)*S,(ny+.5)*S))continue;prev.set(key,q.x+','+q.y);queue.push({x:nx,y:ny})}}if(!found){toast('건물 앞의 길을 눌러 주세요.');return}let key=tx+','+ty,out=[];while(prev.get(key)){const [x,y]=key.split(',').map(Number);out.push({x:(x+.5)*S,y:(y+.5)*S});key=prev.get(key)}out.reverse();if(canStand(x,y))out.push({x,y});
 // Skip grid corners only where the miner can walk the entire straight segment.
 route=[];let anchor=p;
 for(let i=0;i<out.length;){
  let j=out.length-1;
  for(;j>i;j--){
   const dx=out[j].x-anchor.x,dy=out[j].y-anchor.y,n=Math.ceil(Math.hypot(dx,dy)/4);
   let clear=true;
   for(let k=1;k<=n;k++)if(!canStand(anchor.x+dx*k/n,anchor.y+dy*k/n)){clear=false;break}
   if(clear)break;
  }
  anchor=out[j];route.push(anchor);i=j+1;
 }
 goal=route.length?{x,y,building:b?.id}:null;}
function aimedOre(){
 if(mode!=='mine'||!route.length||!goal||goal.guide)return false;
 const t=tile(goal.tx,goal.ty);
 return t?.k==='ore'&&!t.hidden;
}
function autoTarget(oresOnly=false){
 if(mode!=='mine')return null;
 const px=Math.floor(p.x/T),py=Math.floor(p.y/T),full=bag.reduce((sum,n)=>sum+n,0)>=bagMax();
 let best=null;
 for(let y=py-1;y<=py+1;y++)for(let x=px-1;x<=px+1;x++){
  const t=tile(x,y);
  if(t?.k==='ore'?(full||t.hidden):((oresOnly&&!t.geode)||!['dirt','rock'].includes(t?.k)))continue;
  const q=center(x,y),distance=dist(p,q);
  if(distance>=T*1.5)continue;
  const angle=Math.atan2(q.y-p.y,q.x-p.x)-p.angle;
  const turn=Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)));
  if(t.k!=='ore'&&!t.geode&&turn>=.7)continue;
  const score=(t.geode?-3:t.k==='ore'?0:5)+turn+distance/T*.5;
  if(!best||score<best.score)best={x,y,score};
 }
 return best;
}
const gate=buildings.find(b=>b.id==='mine');
const townWidth=2300;
const gateSites={meadow:gate,
 tide:{id:'waterGate',x:60,y:470,w:132,h:92,door:{x:126,y:600}},
 rail:{id:'fireGate',x:915,y:427,w:124,h:92,door:{x:977,y:560}},
 crystal:{id:'starGate',x:635,y:844,w:134,h:90,door:{x:702,y:970}}};
const regions={waterGate:['tide','canal','salt','frost'],fireGate:['rail','ember','fault','crown','vault'],starGate:['crystal','astral','lantern','storm','opal']};
let siteIndex=0;
const gates=mineDisplayOrder.map((m,i)=>{
 let b=gateSites[m.id];
 if(!b){
  const n=siteIndex++,row=Math.floor(n/5),col=n%5;
  const x=1225+225*(row===1?4-col:col),y=270+300*row;
  b={id:'gate_'+m.id,x:x-70,y:y-126,w:140,h:90,door:{x,y}};
  buildings.push(b);
 }else if(b!==gate)buildings.push(b);
 const region=Object.keys(regions).find(key=>regions[key].includes(m.id))||'mine';
 return Object.assign(b,{mines:[m.id],mine:m,region,name:m.name,accent:m.theme[2],action:'광산 입장',number:i+1});
});
const entranceFor=id=>gates.find(b=>b.mines.includes(id))||gate;
const localGate=()=>mode==='town'&&gates.find(b=>dist(p,b.door)<=58);
const atGate=()=>!!localGate();
let sealFight=null,sealFlash=null;
function sealDamage(m,tool,extra=0){return Math.max(0,power(tool,extra)-m.defense)}
function stoneLife(m){return save.sealHP[m.id]||m.sealHP}
function hitEstimate(m,tool,extra=0){
 const damage=sealDamage(m,tool,extra);
 return damage?num(Math.ceil(stoneLife(m)/damage))+'회':'관통 불가';
}
function sealPreview(m=nextLockedMine(),tool,extra=0){
 if(!m||save.seals.includes(m.id))return '';
 const before=hitEstimate(m),after=hitEstimate(m,tool,extra);
 return m.name+' 봉인석 / '+(before!==after?before+' → '+after:before==='관통 불가'?'피해 '+Math.max(1,m.defense+1-power(tool,extra))+' 더 필요':before);
}
function sealCard(m){
 const dmg=sealDamage(m),local=entranceFor(m.id)===localGate();
 const life=stoneLife(m),limit=save.toolLevels?.[save.equipped.tool]||0;

 return `<section class="seal-card">
  <div><b>봉인석</b><span>체력 ${num(life)} / ${num(m.sealHP)}</span></div>
  <progress max="${m.sealHP}" value="${life}"></progress>
  <p>채굴 피해 ${power()}　방어력 ${m.defense}</p>
  <strong>${dmg?'한 타에 '+num(dmg)+' 피해 / 일반 타격 '+hitEstimate(m):'방어력을 넘으려면 피해 '+(m.defense+1-power())+' 더 필요'}</strong>
  <small>파괴하면 영구 채굴 피해 +1</small>
  ${local&&dmg?`<button class="primary" data-seal="${m.id}">봉인석 깨기</button>`:''}
  ${local&&!dmg?`<button class="secondary" data-act="statPoints">힘 올리기 / 남은 스탯 ${freePoints()}P</button>`:''}
  ${local&&limit<10?`<button class="secondary" data-sealgear="${m.id}">도구 강화 보기 / 피해 ${power()} → ${power(undefined,2)}</button>`:''}

 </section>`;
}
function beginSeal(id){
 const b=localGate(),m=b?.mine;
 if(!m||id!==m.id||mineUnlocked(m)||!sealDamage(m)||sealFight)return false;
 closeSheet();route=[];goal=null;quickMine=null;
 sealFight={b,wait:0,span:0,charged:false};
 const stance={x:b.door.x,y:Math.min(997,b.door.y+17)};
 if(dist(p,stance)>5)townPath(stance.x,stance.y);
 toast('자동 타격 중 / 초록색일 때 누르면 3배 피해');
 return true;
}
function sealWindow(){
 const s=sealFight;
 return !!(s&&s.span&&!s.charged&&s.wait<=s.span*.54&&s.wait>=s.span*.16);
}
function timeSeal(){
 if(!sealFight||paused)return;
 if(sealWindow()){sealFight.charged=true;strikeSeal(true)}
}
function strikeSeal(precise){
 const f=sealFight,b=f?.b,m=b?.mine;
 if(!m||localGate()!==b||mineUnlocked(m)||!sealDamage(m)){sealFight=null;return}
 const q={x:b.door.x,y:b.door.y-37},damage=sealDamage(m)*(precise?3:1);
 const left=Math.max(0,stoneLife(m)-damage);
 if(!precise){
  f.wait=f.span=Math.max(.36,interval(undefined,false));f.charged=false;
  attackClock=f.span;
  p.angle=-Math.PI/2;
  miningPose={...q,contact:q,origin:{x:p.x,y:p.y},cycle:f.span,strong:true,returning:true};
 }
 sealFlash={b,at:clock,broken:!left,precise};
 floatingText(q.x+29,q.y-21,precise?'#9cffe1':'#ffe6ae',(precise?'정밀 ':'')+num(damage),true);
 if(save.settings.effects)impactRings.push({...q,color:precise?'#6ffbd4':b.accent,big:!left,burst:true,at:clock});
 tone(!left?'upgrade':precise?'dashhit':'metal',!left);
 if(left)save.sealHP[m.id]=left;
 else{
  const old=power();
  delete save.sealHP[m.id];save.seals.push(m.id);
  sealFight=null;selectedMine=m.id;plannedDepth=null;
  record(m.name+' 봉인 해제 / 영구 채굴 피해 +1');
  toast(m.name+' 개방! 채굴 피해 '+old+' → '+power());
  floatingText(q.x,q.y+34,'#ffdb75','영구 피해 +1',true);
 }
 if(!left||clock-saveTime>=1){persist();saveTime=clock}
 updateUI();
}
function tickSeal(dt){
 if(!sealFight)return;
 if(mode!=='town'||keys.size||input?.drag||localGate()!==sealFight.b||goal?.building&&goal.building!==sealFight.b.id){
  sealFight=null;persist();return;
 }
 if(route.length)return;
 sealFight.wait-=dt;
 if(sealFight.wait<=0)strikeSeal(false);
 if(sealFight)$('interact').textContent=sealWindow()?'정밀 ×3':sealFight.charged?'정밀 성공':'자동 타격';
}
function walkGate(id){
 const b=gates.find(g=>g.id===id);
 if(!b||mode!=='town')return;
 closeSheet();sealFight=null;quickMine=null;plannedDepth=null;
 selectedMine=b.mine.id;
 if(localGate()===b)return showMine();
 townPath(b.door.x,b.door.y);
 toast(b.name+' 입구로 이동합니다.');
}
function guideToGate(){
 if(mode!=='town')return false;
 closeSheet();updateUI();
 toast('금빛 화살표를 따라 광산 입구까지 걸어가세요.');
 return false;
}
function nearest(){
 if(mode==='town'){
  const list=buildings.map(b=>({...b,d:dist(p,b.door)})).sort((a,b)=>a.d-b.d);
  if(list[0].mine&&!mineUnlocked(list[0].mine))list[0].action=sealFight?'봉인 강타':'봉인석 확인';
  return (list[0].mines?atGate():list[0].d<80)?list[0]:null;
 }
 const t=tile(Math.floor(p.x/T),Math.floor(p.y/T));
 if(t?.k==='stairs')return{id:'stairs',action:floor>=10000?'최대 깊이 도달':descentReady()?'다음 층으로 내려가기':'사다리 개방 조건'};
 if(t?.relay==='off')return{id:'relay',action:'승강기 전원 켜기'};
 if(area==='vault'&&t?.k==='air'&&veins.has(t.sealedBy))return{id:'sealedCache',action:'보급 상자 확인',vein:t.sealedBy};
 if(area==='lantern'&&t?.lamp==='ready')return{id:'lamp',action:'탐사 등불 켜기'};
 if(t?.k==='charger')return{id:'charger',action:'충전석 사용'};
 if(availableCart())return{id:'cart',action:'운반 카트 이용'};
 return null;
}
function rechargeFromStone(){
 const t=tile(Math.floor(p.x/T),Math.floor(p.y/T));
 if(t?.k!=='charger')return false;
 const before=Math.ceil(energy);
 if(before>=100){toast('배터리가 충분합니다. 필요할 때 이 충전석을 사용하세요.');return false}
 recoverBattery(area==='grove'?35:25);
 const recovered=Math.ceil(energy)-before;
 t.k='air';
 countSurveyEvent('charge');
 toast(`배터리 ${recovered}% 회복`);
 tone('ore');persist();updateUI();
 return true;
}
function enableDescentRelay(){
 const t=tile(Math.floor(p.x/T),Math.floor(p.y/T));
 if(!t||t!==descentRelay||!relayPending())return;
 t.relay='on';
 tone('upgrade');
 persist();updateUI();
 toast(descentReady()?'전원이 연결됐습니다. 사다리에서 다음 층으로 내려가세요.':
  `전원이 연결됐습니다. 광석을 ${floorRemaining()}곳 더 캐면 사다리가 열립니다.`);
}
function activateLamp(){
 const t=tile(Math.floor(p.x/T),Math.floor(p.y/T));
 if(area!=='lantern'||t?.lamp!=='ready')return false;
 if(lampActive()){
  toast('탐사 등불이 아직 켜져 있습니다.');
  return false;
 }
 t.lamp='spent';lanternUntil=elapsed+45;
 countSurveyEvent('lamp');reveal();
 tone('upgrade');persist();updateUI();
 toast('탐사 등불을 켰습니다. 45초 동안 시야가 80 늘어납니다.');
 return true;
}
function interact(){
 if(paused||dash)return;
 const target=nearest();
 if(mode==='town'){
  if(sealFight)return timeSeal();
  if(target?.id==='altar')showRebirth();
  else if(target?.id==='gear')showShop();
  else if(target?.id==='market')showBag();
  else if(target?.id==='quest')showQuests();
  else if(target?.id==='inn')showIdle();
  else if(canContinue()){selectedMine=quickMine;quickMine=null;resumeCheckpoint()}
  else if(atGate())showMine();
  else showMap();
 }else if(target?.id==='stairs')descentReady()?nextFloor():showFieldStatus();
 else if(target?.id==='relay')enableDescentRelay();
 else if(target?.id==='sealedCache')showLockedCache(target.vein);
 else if(target?.id==='lamp')activateLamp();
 else if(target?.id==='charger')rechargeFromStone();
 else if(target?.id==='cart')showMineCart();
 else if(bagFull())quickReturn();
 else{
  if(strongStrike())return;
  if(aimedOre())return; // The path already queues strikes on this ore.
  const ore=autoTarget();
  if(ore)dig(ore.x,ore.y);
  else toast('광석을 직접 누르거나 벽을 바라본 상태로 채굴하세요.');
 }
}
let panelOpener=null,returnPreparation=false;
function openSheet(id,title,html){
 if(sealFight){sealFight=null;persist()}
 const sheet=$('sheet'),body=$('sheetBody');
 sheet.dataset.panel=id;
 const previous=document.activeElement;
 const keepPosition=openPanel===id&&id!=='mine';
 const scrollTop=keepPosition?sheet.scrollTop:0;
 if(!openPanel)panelOpener=previous;
 const focusControl=keepPosition&&body.contains?.(previous)?previous:null;
 returnPreparation=(id==='shop'||id==='stats')&&(openPanel==='result'||(keepPosition&&returnPreparation));
 $('close').textContent=returnPreparation?'‹':'×';
 $('close').setAttribute('aria-label',returnPreparation?'귀환 결과로 돌아가기':'닫기');
 if(!paused&&mode==='mine'){persist();saveTime=clock}
 resetInput();dash=null;openPanel=id;paused=true;
 $('sheetTitle').textContent=title;body.innerHTML=html;$('shade').hidden=false;
 const nextFocus=focusControl&&Array.from(body.querySelectorAll('button:not(:disabled), input, select')).find(node=>
  (focusControl.id&&node.id===focusControl.id)||
  (Object.keys(focusControl.dataset).length&&
   Object.entries(focusControl.dataset).every(([key,value])=>node.dataset[key]===value)));
 (nextFocus||$('close')).focus({preventScroll:true});
 sheet.scrollTop=scrollTop;
}
function dismissSheet(){
 if(returnPreparation)showReturnResult();
 else closeSheet();
}
function closeSheet(){
 const wasOpen=!!openPanel;
 openPanel=null;$('shade').hidden=true;manualPause=false;paused=false;last=0;resetInput();
 if(wasOpen)(panelOpener?.isConnected?panelOpener:cv).focus({preventScroll:true});
 panelOpener=null;returnPreparation=false;
}
let plannedDepth=null,mineListFilter='all';
function requestNewExpedition(){
 if(!atGate())return guideToGate();
 const mine=mines.find(m=>m.id===selectedMine);
 if(mode!=='town')return false;
 if(mine&&entranceFor(mine.id)!==localGate())return walkGate(entranceFor(mine.id).id);
 if(!mine||!mineUnlocked(mine)){selectedMine=localGate().mine.id;plannedDepth=null;showMine();return false}
 const depth=plannedDepth??depthFor(mine.id),saved=save.checkpoints?.[mine.id];
 if(!saved)return start(depth,mine.id);
 openSheet('confirmExpedition','기존 탐험 위치를 바꿀까요?',`
  <section class="card"><h3>${mine.name} 지하 ${saved.floor}층에 저장된 탐험이 있습니다</h3>
   <p>지하 ${depth}층에서 새 탐험을 시작하면 저장된 통로와 그곳에 남긴 광물이 새 지도로 교체됩니다.</p></section>
  ${saved.area===mine.id&&validRun(saved)?`<button class="primary" data-act="resumeCheckpoint">저장된 ${saved.floor}층 이어가기</button>`:''}
  <button class="primary secondary" data-act="replaceExpedition">지하 ${depth}층에서 새로 시작</button>
  <button class="primary secondary" data-act="mine">광산 선택으로 돌아가기</button>`);
 return false;
}
function replaceExpedition(){
 if(!atGate())return guideToGate();
 if(openPanel!=='confirmExpedition'||mode!=='town')return false;
 return start(plannedDepth??depthFor(selectedMine),selectedMine,true);
}
function floorPreview(m,depth){
 if(depth>=10000)return '최대 탐험 깊이';
 const reward=depthRewardAt(m.id,depth);
 const rates=mineRates(m.id);
 const hp=oreHardness({ore:0},m.id,depth);
 const objective=`기본 내구도 ${hp} / 판매 +${rates.gold}% / 경험치 +${rates.xp}% / 광석 ${floorGoal(m.id,depth)}곳 채굴${depth>=3?'과 승강기 전원 연결':''}`;
 return objective+(depth>=2?' / 숨은 결정실':'')+(reward?' / 첫 돌파 '+num(reward)+'G':'');
}
function updateFloorPreview(){
 const value=Number($('floorSelect').value);
 plannedDepth=clamp(Number.isFinite(value)&&value>0?Math.floor(value):1,1,depthFor(selectedMine));
 const m=mines.find(m=>m.id===selectedMine)||mines[0];
 $('floorPreview').textContent='지하 '+plannedDepth+'층 / '+floorPreview(m,plannedDepth);
 $('startMine').textContent='지하 '+plannedDepth+'층에서 새 탐험 시작';
}
function nextLockedMine(){return mineDisplayOrder.find(m=>!mineUnlocked(m))}
function newlyOpened(){
 return mines.find(m=>m.id===runReport.destination&&!mineUnlocked(m)&&sealDamage(m)>0);
}
function discoveryProgress(){
 const next=newlyOpened()||nextLockedMine();
 return next?`<section class="unlock-progress"><h3>${next.name} 봉인석</h3><p>${sealPreview(next)}</p><small>${sealDamage(next)?'귀환 후 지도에서 입구를 선택하세요.':'도구를 강화하거나 힘을 올려 보세요.'}</small></section>`:'';
}
function mineUnlockGap(m){
 if(mineUnlocked(m))return '';
 return sealDamage(m)?'입구 봉인석 파괴':'채굴 피해 '+(m.defense+1-power())+' 증가 후 봉인석 파괴';
}
function mineLandscape(m){
 return `<div class="landscape" data-region="${m.id}" aria-hidden="true" style="--sky:${m.theme[2]};--ridge:${m.theme[1]};--shade:${cavePalettes[m.id][0]}">
  <i class="summit"></i><i class="timberline"></i><i class="portal"></i><i class="outcrop"></i></div>`;
}
function welcome(){
 openSheet('welcome','첫 출근',`
  <div class="welcome-scene">${mineLandscape(mines[0])}<strong>깊은산 채굴기</strong></div>
  <section class="first-trip">
   <h2>마을에서 광산을 찾아보세요</h2>
   <p>${oreIcon(0)}<span>화면을 끌거나 길을 눌러 걸어가세요.<br>북동쪽 금빛 화살표가 입구를 가리킵니다.</span></p>
   <p>${oreIcon(1)}<span>광석을 누르면 채굴을 시작합니다.<br>표시가 초록 구간에 오면 강타를 눌러 보세요.</span></p>
  </section>
  ${nameField()}
  <button class="primary" id="firstTrip" type="button">마을에서 출발</button>
  <div class="field-actions"><button class="secondary" data-act="map">마을 지도</button>
   <button class="secondary" data-act="help">조작법 보기</button></div>`);
 $('playerName').placeholder='선택 사항 / 나중에 설정 가능';
 $('playerName').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('firstTrip').click()};
 $('firstTrip').onclick=()=>{
  if(openPanel==='welcome'&&mode==='town'&&saveName(true))guideToGate();
 };
}
function showMine(){
 if(!atGate())return guideToGate();
 const entrance=localGate();
 if(!entrance.mines.some(id=>mineUnlocked(mines.find(m=>m.id===id))))mineListFilter='all';
 if(entranceFor(selectedMine)!==entrance||openPanel!=='mine'&&openPanel!=='confirmExpedition'&&!mines.some(m=>m.id===selectedMine&&mineUnlocked(m))){
  selectedMine=mineDisplayOrder.find(m=>entranceFor(m.id)===entrance&&mineUnlocked(m))?.id||entrance.mines[0];
  mineListFilter='all';
  plannedDepth=null;
 }
 showMineSelection();
}
function showMineSelection(){
 if(!atGate())return guideToGate();
 const m=mines.find(m=>m.id===selectedMine)||mines[0];
 const allowed=mineUnlocked(m),maxDepth=depthFor(m.id),depth=plannedDepth??maxDepth;
 const checkpoint=save.checkpoints?.[m.id];
 const rewardDepth=nextRewardDepth(m.id);
 const allowedCount=mines.filter(mineUnlocked).length;
 const completed=surveysCompleted(save.claims),nextSurvey=surveyThresholds.find(n=>n>completed);

 openSheet('mine',localGate().name+(allowed?' 입구':' 봉인석'),`
  <section class="mine-prep" style="--mine-color:${m.theme[1]}" aria-labelledby="minePrepHeading">
   <div class="mine-cover">${mineLandscape(m)}<div class="mine-title"><div><h2 id="minePrepHeading" tabindex="-1">${m.name}</h2><p>${m.label}</p></div></div></div>
   ${allowed&&mode==='town'&&!checkpoint&&maxDepth===1?'':'<p class="mine-special">'+m.special+'</p>'}
   ${allowed?`<p class="mine-unlock">최고 도달 ${maxDepth}층${rewardDepth?' / 다음 첫 돌파 보상 '+rewardDepth+'층 '+num(depthRewardAt(m.id,rewardDepth))+'G':''}</p>`:
   `<p class="mine-unlock">봉인석을 깨면 이 광산이 영구 개방됩니다.</p>`}
   ${allowed?'':sealCard(m)}
   ${entranceFor(m.id)!==localGate()?`<button class="primary" data-travel="${entranceFor(m.id).id}">${entranceFor(m.id).name}까지 걷기</button>`:allowed&&mode==='town'?`
    ${checkpoint?`<button class="primary" data-act="resumeCheckpoint">${checkpoint.recovery==='rescue'?'구조된':'저장된'} ${checkpoint.floor}층에서 이어가기</button>
     ${checkpoint.recovery==='rescue'?`<p class="floor-preview">이어가기 배터리 ${checkpoint.energy}%</p>`:''}`:''}
    <div class="prep-row" ${maxDepth===1?'hidden':''}><label for="floorSelect">새 탐험 출발 층</label><input id="floorSelect" type="number" min="1" max="${maxDepth}" step="1" value="${depth}" inputmode="numeric" aria-describedby="floorPreview">
     ${maxDepth>1?'<button class="secondary" data-depart="entrance">입구층</button><button class="secondary" data-depart="deepest">최고층</button>':''}
    </div>
    <button class="primary ${checkpoint?'secondary':''}" id="startMine" type="button" data-act="start">지하 ${depth}층에서 새 탐험 시작</button>
    <p class="floor-preview" id="floorPreview" aria-live="polite">지하 ${depth}층 / ${floorPreview(m,depth)}</p>`:
    allowed?'<p class="floor-preview">마을로 귀환하면 이 광산에 출발할 수 있습니다.</p>':''}
  </section>
  <details class="less survey-preview" ${surveyStatus(m).ready&&!surveyStatus(m).claimed?'open':''}>
    <summary>광산 특징과 조사 보상</summary>
    ${allowed&&mode==='town'&&!checkpoint&&maxDepth===1?`<p class="mine-special">${m.special}</p>`:''}
    ${allowed?`<p class="local-rank">${rankLine(m.id)}</p>`:''}
    ${surveyHTML(m)}
  </details>
  <section class="mine-switch" aria-labelledby="mineListHeading">
   <h3 id="mineListHeading">광산 ${allowedCount} / ${mines.length}곳 개방</h3>
   <p class="mine-unlock">조사 완료 ${completed} / ${mines.length}곳${nextSurvey?' / '+nextSurvey+'곳 완료 시 스탯 포인트 +1':''}</p>
   <details class="less"><summary>다른 광산 입구로 걷기</summary>${gateDirectory()}</details>
  </section>
  <div class="mine-field-details">
   ${veinStyleHint(m.id)}
   ${relayCard(m.id)}
   <section class="card"><h3>채굴 광물</h3><ul class="mine-minerals">${m.pool.map(i=>`<li>${oreIcon(i)}${ores[i].name}${ores[i].min>1?'<small>'+ores[i].min+'층부터</small>':''}</li>`).join('')}</ul></section>
  </div>`);
}
function mineIcon(a){const shapes={
 salt:'<path fill="#bd8884" d="M9 51 24 24l14 11 8-22 26 38Z"/><path fill="#ffe5cc" d="M20 31 24 24l9 7-7 4zm19-1 7-17 12 17-12-5z"/>',
 storm:'<path fill="#5874a3" d="M8 53 25 17l17 15 14-10 19 31Z"/><path fill="#bcebff" d="M45 8 29 36h12l-6 22 24-32H46L58 8Z"/>',
 opal:'<path fill="#ae625f" d="M9 52 22 21l21 11 13-19 19 39Z"/><path fill="#ffd995" d="m42 20 12 14-12 20-12-20Z"/><path fill="#7bcdbe" d="M42 20v23l12-9Z"/>',
 clay:'<path d="M9 54 19 27 32 29 44 16 62 25 73 51Z" fill="#a76b57" stroke="#634640" stroke-width="3"/><path d="m16 44 18-8 10 2 13-8 13 15" fill="none" stroke="#e9a183" stroke-width="5"/>',
 vault:'<path d="M13 54V31l13-15h33l13 15v23Z" fill="#a08659" stroke="#514637" stroke-width="3"/><path d="M27 54V33h30v21Z" fill="#554a3b"/><path d="M27 40h30M38 33v21m9-21v21" stroke="#edc879" stroke-width="3"/>',
 jade:'<path d="m10 51 5-28 16-12 13 16 10-11 16 13 5 22Z" fill="#579c8e" stroke="#37585e" stroke-width="3"/><path d="m20 28 10-13 7 13-6 14Zm37-7 8 10-5 9-8-9Z" fill="#a5dbc4"/>',
 canal:'<path d="M11 53V34c0-26 62-26 62 0v19H60V35c0-14-36-14-36 0v18Z" fill="#886858" stroke="#3c585c" stroke-width="3"/><path d="M8 52q8-9 16 0t16 0t16 0t16 0" fill="none" stroke="#7ac8c6" stroke-width="5"/>',
 lantern:'<path d="M32 20v-4q10-13 20 0v4m-20 0h20l7 29H25Z" fill="#9f9360" stroke="#424e4c" stroke-width="3"/><path d="M33 28h18l3 15H30Z" fill="#e7df99"/><circle cx="20" cy="26" r="4" fill="#cde585"/><circle cx="65" cy="41" r="3" fill="#cde585"/>',
 crown:'<path d="m13 52 9-26 14 12 7-22 9 22 13-13 7 27Z" fill="#aa7484" stroke="#594d5d" stroke-width="4"/><path d="m42 26-7 20 7 8 9-8Z" fill="#e8b8bd"/>',
 fault:'<path d="m13 54 11-23 13 2 11-17 13 16 11 22Z" fill="#6e8393" stroke="#3b5366" stroke-width="3"/><path d="m48 17-9 18 13 4-13 15" fill="none" stroke="#8adbe5" stroke-width="4"/><path d="m25 39 6-3 3 9-5 4m29-10 4 4-4 7-4-2" fill="none" stroke="#b5e5e5" stroke-width="3"/>',
 rail:'<path d="M9 55h66M33 16 16 54m35-38 17 38M26 29h32M21 43h42" stroke="#acbfc6" stroke-width="5" fill="none"/><path d="M18 20h48L56 8H30Z" fill="#76898c"/>',
 ember:'<path d="m9 56 14-18 14-22 9 17 11-2 19 25Z" fill="#a77971" stroke="#5c4b51" stroke-width="3"/><path d="m37 16 2 15 9 2-14 11 4 12" stroke="#f3bb77" stroke-width="4" fill="none"/>',
 fossil:'<ellipse cx="42" cy="39" rx="27" ry="20" fill="#c6b48e"/><path d="M24 37c0-18 29-18 34-3 4 12-10 19-20 15-8-4-5-16 4-16 6 0 8 7 2 8" fill="none" stroke="#705d50" stroke-width="4"/>',
 hill:'<path d="M8 54 29 21 46 45 57 30 76 54Z" fill="#a8c58e" stroke="#6c8b71" stroke-width="3"/><circle cx="58" cy="18" r="9" fill="#f3d68c"/>',mushroom:'<path d="M31 39h23v22H31z" fill="#f7e8d5"/><path d="M15 40C15 7 66 7 68 40Z" fill="#e5aca0" stroke="#857e78" stroke-width="3"/><circle cx="31" cy="26" r="5" fill="#fff0db"/><circle cx="53" cy="30" r="6" fill="#fff0db"/>',crystal:'<path d="m19 52 4-28 15-12 15 16-5 31Z" fill="#b1a1df" stroke="#7c7f9b" stroke-width="3"/><path d="m47 58 4-23 15-5 4 24Z" fill="#a5d4e9" stroke="#7c7f9b" stroke-width="3"/><path d="m38 13 1 35-15-24" fill="#d3c8ef"/>',shell:'<path d="M41 59C-5 39 14 11 30 24 40 4 56 10 59 24 79 20 85 45 41 59Z" fill="#f2c1ba" stroke="#9a9293" stroke-width="3"/><path d="m24 31 17 25 2-31 13 8" fill="none" stroke="#d79fa0" stroke-width="3"/><circle cx="43" cy="46" r="8" fill="#fff1de"/>',snow:'<path d="M42 11v49M20 23l43 25M20 48l43-25" fill="none" stroke="#99b4d0" stroke-width="5" stroke-linecap="round"/><circle cx="42" cy="36" r="10" fill="#d9ebf1" stroke="#99b4d0" stroke-width="3"/>',star:'<path d="m42 10 9 16 19 3-14 14 3 19-17-9-17 9 3-19-14-14 19-3Z" fill="#f4d58b" stroke="#aa97aa" stroke-width="3"/>'};return`<svg class="mine-icon" viewBox="0 0 84 74" aria-hidden="true"><ellipse cx="42" cy="60" rx="32" ry="8" fill="${a.theme[1]}" opacity=".3"/>${shapes[a.icon]}</svg>`}
function spendable(key){return Math.min(freePoints(),Math.max(0,(key==='dexterity'?30:10000)-save.stats[key]))}
function allocateStat(key,amount=1){if(mode!=='town'||!statDefs.some(d=>d.key===key))return;const count=Math.min(spendable(key),Math.max(1,Math.floor(amount)));if(count<=0)return;save.stats[key]+=count;persist();tone('upgrade');showStats();updateUI()}
function resetStats(){if(mode!=='town')return;save.stats={strength:0,dexterity:0,endurance:0,luck:0};persist();showStats();updateUI();toast('배분한 포인트를 모두 돌려받았습니다.')}
function skillTargets(id){
 const tx=Math.floor(p.x/T),ty=Math.floor(p.y/T),full=bagFull(),cells=[];
 const radius=id==='star'?3:id==='robot'?2:1;
 function candidate(x,y){
  const t=tile(x,y);
  if(!t||!discovered[y]?.[x]||!['ore','rock','dirt'].includes(t.k))return;
  if(t.k==='ore'&&(t.hidden||full))return;
  return {x,y,d:dist(p,center(x,y)),ore:t.k==='ore',aim:goal?.tx===x&&goal?.ty===y};
 }
 for(let y=ty-radius;y<=ty+radius;y++)for(let x=tx-radius;x<=tx+radius;x++){
  const q=candidate(x,y);
  if(!q||(id==='star'&&(!q.ore||q.d>T*3.1))||(id==='robot'&&x!==tx&&y!==ty))continue;
  cells.push(q);
 }
 cells.sort((a,b)=>b.aim-a.aim||b.ore-a.ore||a.d-b.d);
 if(id==='mole')return cells.slice(0,1);
 if(id==='star')return cells.slice(0,5);
 if(id!=='bunny'||!cells.length)return cells;
 const dx=cells[0].x-tx,dy=cells[0].y-ty,line=[];
 for(let i=1;i<=4;i++){
  const x=tx+i*dx,y=ty+i*dy,t=tile(x,y);
  if(!t||!discovered[y]?.[x]||t.k==='bedrock'||t.hidden)break;
  const q=candidate(x,y);if(q)line.push(q);
 }
 return line;
}
function useSkill(){
 if(mode!=='mine'||paused||dash||skillCharge<100)return false;
 const id=save.equipped.skin,targets=skillTargets(id),[name,,,color]=skillInfo();
 if(!targets.length){
  toast(bagFull()?'가방에 빈칸이 필요합니다.':id==='star'?'보이는 광석 3칸 안에서 사용하세요.':'타격할 벽이나 광석으로 다가가세요.');
  return false;
 }
 const old=attackClock;
 let firstImpact=null,hits=0;
 skillMining=true;skillRing=clock;skillCharge-=100;
 try{
  for(const {x,y} of targets){
   if(tile(x,y)?.k==='ore'&&bagFull())continue;
   attackClock=0;
   if(digOne(x,y)){
    hits++;firstImpact??=miningPose;
    if(save.settings.effects)impactRings.push({...center(x,y),at:clock+hits*.025,color,big:false,burst:true});
   }
  }
 }finally{skillMining=false;attackClock=Math.max(old,interval())}
 if(firstImpact)miningPose={...firstImpact,cycle:attackClock};
 if(id==='spelunker'){lanternUntil=Math.max(lanternUntil,elapsed+30);reveal()}
 const recovered=id==='quartermaster'?recoverBattery(12):0;
 tone('upgrade');toast(`${name} / ${hits}곳 타격${recovered?' / 배터리 +'+Math.round(recovered)+'%':id==='spelunker'?' / 시야 확대':''}`);
 updateUI();persist();return true;
}

function showTown(){if(mode==='mine'){openSheet('town','마을로 귀환',`<p class="intro">지금 귀환하면 가방 속 광물을 모두 판매합니다. 아직 가지 않은 통로와 광맥은 이번 광산에 남습니다.</p><div class="stats"><div><b>${num(worth())}</b><small>예상 판매액 G</small></div><div><b>${bag.reduce((a,b)=>a+b,0)}</b><small>적재 광물</small></div></div><button class="primary" data-act="return">안전하게 귀환하기</button><button class="primary secondary" data-act="close">계속 탐험하기</button>`);return}openSheet('town','산골 마을',`${returnSummary?'<button class="primary secondary" data-act="lastReport">최근 탐험 정산 보기</button>':''}<p class="intro">마을에서도 화면을 누르거나 드래그해 자유롭게 걸어 다닐 수 있습니다. 건물 앞으로 이동하면 이용 버튼이 나타납니다.</p><div class="cards">${buildings.filter(b=>!b.mine).map(b=>`<div class="card"><h3>${b.name}</h3><p>${b.mines?mineDisplayOrder.filter(m=>b.mines.includes(m.id)).map(m=>m.name).join(', '):{mine:'마을 북동쪽 선로 끝에 있습니다',gear:'도구와 장비, 소모품 구매',market:'광물 가치와 발견 도감 확인',quest:'채굴과 탐험 목표 보상',altar:'환생 조건과 영구 보너스 확인',inn:'최대 '+(idleMinutes()/60)+'시간 자동 채굴 보상'}[b.id]}</p>${b.mines?`<button class="primary" data-travel="${b.id}">${localGate()?.id===b.id?'광산 입장':'입구까지 걷기'}</button>`:`<button class="primary secondary" data-walk="${b.id}">걸어가기</button>`}</div>`).join('')}</div>${gateDirectory()}`)}
function cargoSale(rate,oreId=null){
 const eligible=bag.map((n,i)=>i<4&&(oreId===null||i===oreId)&&!save.protectedOres?.includes(i)?n:0);
 const count=eligible.reduce((sum,n)=>sum+n,0);
 const gross=eligible.reduce((sum,n,i)=>sum+n*ores[i].value,0);
 return {eligible,count,gain:Math.floor(gross*saleMultiplier()*rate)};
}
function creditCargo({eligible,gain}){
 for(let i=0;i<bag.length;i++)bag[i]-=eligible[i];
 runReport.shipment+=gain;
 save.coins+=gain;save.earned+=gain;
 persist();updateUI();
}
function remoteSell(oreId=null){
 if(mode!=='mine'||level()<5)return false;
 const sale=cargoSale(.85,oreId);
 if(!sale.count)return false;
 creditCargo(sale);
 if(openPanel==='transport')showTransport();
 else showBag();
 toast(`일반 광물 ${sale.count}개 운송 판매 / ${num(sale.gain)}G`);
 return sale.gain;
}
function availableCart(){
 if(mode!=='mine'||area!=='rail')return null;
 const t=tile(Math.floor(p.x/T),Math.floor(p.y/T));
 return t?.cart==='ready'?t:null;
}
function showMineCart(){
 if(!availableCart())return;
 const sale=cargoSale(1);
 openSheet('mineCart','폐철도 운반 카트',`<p class="intro">이 층에서 한 번, 수수료 없이 일반 광물을 판매합니다. 보호 설정을 켠 광물과 희귀 광물은 가방에 남습니다.</p>
  <div class="stats"><div><b>${num(sale.count)}개</b><small>운송할 광물</small></div><div><b>${num(sale.gain)}G</b><small>판매액</small></div></div>
  <button class="primary" data-act="shipCart" ${sale.count?'':'disabled'}>${sale.count?'카트에 싣고 판매하기':'판매할 일반 광물이 없습니다'}</button>`);
}
function shipMineCart(){
 const t=availableCart();
 if(openPanel!=='mineCart'||!t)return false;
 const sale=cargoSale(1);
 if(!sale.count)return false;
 t.cart='spent';
 countSurveyEvent('cart',sale.count);
 creditCargo(sale);
 closeSheet();
 toast(`운반 카트로 ${sale.count}개 판매 / ${num(sale.gain)}G`);
 tone('ore');
 return sale.gain;
}
function repeatGoal(){const n=Number.isInteger(save.repeatClaims)&&save.repeatClaims>=0?save.repeatClaims:0;return {n,target:(n+1)*100,reward:150+Math.min(n,20)*25}}
function claimRepeat(){const q=repeatGoal();if(save.total<q.target)return false;save.repeatClaims=q.n+1;save.coins+=q.reward;save.earned+=q.reward;persist();updateUI();showQuests();return q.reward}
function upgradeFacility(){if(mode!=='town')return false;const n=Number.isInteger(save.facility)?clamp(save.facility,0,10):0,cost=500*(n+1);if(n>=10||save.coins<cost)return false;
 if(save.idle){const job=save.idle,gain=idleReward();save.coins+=gain;save.earned+=gain;job.at=Math.max(job.at,Date.now());job.rate=+(job.rate/(1+n*.1)*(1+(n+1)*.1)).toFixed(4)}
 save.coins-=cost;save.facility=n+1;persist();showIdle();updateUI();return true;
}
let bagTab='cargo';
function showCargo(){bagTab='cargo';showBag()}
function showTransport(){
 if(mode!=='mine'||level()<5)return;
 const sale=cargoSale(.85);
 const rows=sale.eligible.map((n,i)=>{
  if(!n)return '';
  return `<div class="row ore-row transport-ore">${oreIcon(i)}<div><h3>${ores[i].name} ${n}개</h3></div>
   <button class="secondary" data-ship-ore="${i}">${num(cargoSale(.85,i).gain)}G 판매</button></div>`;
 }).join('');
 openSheet('transport','일반 광물 운송 판매',`
  <p class="intro">수수료 15%가 적용됩니다. 보호한 광물과 희귀 광물은 가방에 남습니다.</p>
  ${sale.count?`${rows}<button class="primary" data-act="remoteSell">일반 광물 ${sale.count}개 전부 ${num(sale.gain)}G에 판매</button>`:
   '<p class="note">운송할 수 있는 일반 광물이 없습니다.</p>'}
  <button class="primary secondary" data-act="cargo">가방 돌아가기</button>`);
}
function bagRow(o,i){
 const known=save.collection[o.name]||0;
 return `<div class="row ore-row">${oreIcon(i)}<div>
  <h3>${o.name}${!known?'<span class="tag">미발견</span>':''}</h3>
  ${bagTab==='cargo'?'<p>개당 '+num(Math.round(o.value*saleMultiplier()))+'G</p>':`<p>${mines.filter(m=>m.pool.includes(i)).map(m=>m.name).join(' / ')}<br>지하 ${o.min}층부터 / 개당 ${num(o.value)}G<br>누적 ${num(known)}개 / 수집 등급 ${[10,30,100].filter(n=>known>=n).length}</p>`}
 </div>${bagTab==='cargo'?'<b class="value">'+num(bag[i])+'개</b>':''}</div>`;
}
function showBag(){
 const count=bag.reduce((sum,n)=>sum+n,0);
 const known=ores.filter(o=>save.collection[o.name]>0).length;
 const tabs=`<div class="tabs"><button data-bag-tab="cargo" aria-pressed="${bagTab==='cargo'}" class="${bagTab==='cargo'?'selected':''}">채굴 가방</button><button data-bag-tab="collection" aria-pressed="${bagTab==='collection'}" class="${bagTab==='collection'?'selected':''}">광물 도감 ${known}/${ores.length}</button></div>`;
 if(bagTab==='collection'){
  openSheet('bag','채굴 가방과 광물 도감',tabs+`${ores.map(bagRow).join('')}<p class="note">한 광물을 누적 10개, 30개, 100개 채굴할 때마다 스탯 포인트를 1씩 받습니다.</p>`);
  return;
 }
 const controls=`<details class="transport-options" id="transportRules" ${$('transportRules')?.open?'open':''}><summary>운송 판매 보호 설정</summary><p class="note">구리, 철, 은, 금을 선택해 운송 판매에서 제외할 수 있습니다. 다른 광물은 항상 보호됩니다.</p><div class="shop-filters">${ores.slice(0,4).map((o,i)=>{const protectedOre=save.protectedOres?.includes(i);return `<button class="secondary" data-protect="${i}" aria-pressed="${!!protectedOre}">${o.name} ${protectedOre?'보호 중':'판매 허용'}</button>`}).join('')}</div></details>`;
 const sale=cargoSale(.85);
 const transport=mode==='mine'&&count>0;
 const cargo=`<div class="stats"><div><b>${num(count)} / ${bagMax()}</b><small>현재 적재</small></div><div><b>${num(worth())}</b><small>귀환 시 판매액 G</small></div></div>
 ${mode==='mine'?`<button class="primary" data-act="quickReturn">${num(worth())}G 전부 판매하고 귀환</button>`:''}
 ${transport&&level()>=5&&sale.count?`<button class="primary" data-act="transport">운송 판매할 광물 선택</button>
 <p class="note">전체 운송 시 ${sale.count}칸 확보 / 수수료 차감 후 ${num(sale.gain)}G</p>`:''}
 ${transport&&level()<5?'<p class="note">일반 광물 운송 판매는 Lv.5부터 이용할 수 있습니다.</p>':''}
 ${transport&&level()>=5&&!sale.count?'<p class="note">운송 가능한 광물이 없습니다. 아래에서 보호 설정을 확인할 수 있습니다.</p>':''}
 ${count?ores.map((o,i)=>bag[i]>0?bagRow(o,i):'').join(''):'<p class="intro empty-bag">가방이 비어 있습니다.</p>'}

 <button class="primary secondary" data-act="supplies">소모품 보기</button>
 ${controls}`;
 openSheet('bag','채굴 가방과 광물 도감',tabs+cargo);
}
const quests=[{id:'first',name:'첫 번째 광부 수첩',desc:'광물 5개 채굴',goal:5,value:()=>save.total,reward:100},{id:'twenty',name:'가방을 채우는 즐거움',desc:'광물 20개 채굴',goal:20,value:()=>save.total,reward:220},{id:'return',name:'안전이 가장 중요해',desc:'마을로 1회 귀환',goal:1,value:()=>save.trips,reward:100},{id:'floor3',name:'깊어지는 발걸음',desc:'지하 3층 도달',goal:3,value:()=>save.best,reward:350},{id:'hundred',name:'믿음직한 광부',desc:'광물 100개 채굴',goal:100,value:()=>save.total,reward:800},{id:'floor5',name:'붉은 광맥을 찾아서',desc:'지하 5층 도달',goal:5,value:()=>save.best,reward:1200},{id:'types',name:'광물 수집가',desc:'광물 5종 발견',goal:5,value:()=>Object.values(save.collection).filter(n=>n>0).length,reward:1500},{id:'floor10',name:'깊은산의 개척자',desc:'지하 10층 도달',goal:10,value:()=>save.best,reward:3000}];
quests.push(
 {id:'copper30',name:'대장간의 구리 주문',desc:'구리 누적 30개 수집',goal:30,value:()=>save.collection['구리']||0,reward:260},
 {id:'amethyst10',name:'보라빛 광물 조사',desc:'자수정 누적 10개 수집',goal:10,value:()=>save.collection['자수정']||0,reward:500},
 {id:'crystal3',name:'수정 동굴 탐사',desc:'수정 동굴 지하 3층 도달',goal:3,value:()=>save.mineDepth?.crystal||1,reward:450},
 {id:'tool3',name:'도구 수집가',desc:'서로 다른 채굴 도구 3종 보유',goal:3,value:()=>items.filter(i=>i.slot==='tool'&&save.owned.includes(i.id)).length,reward:300},
 {id:'facility3',name:'작업소 성장',desc:'방치 작업소 3단계 강화',goal:3,value:()=>save.facility||0,reward:500},
 {id:'combo25',name:'광맥 피버',desc:'한 번에 연속 채굴 25콤보 달성',goal:25,value:()=>save.bestCombo,reward:350},
 {id:'rankMiner',name:'숙련 광부의 증표',desc:'숙련 광부 등급 달성',goal:1,value:()=>minerRanks.indexOf(currentRank()),reward:400},
 {id:'rareGems',name:'심층 보석 조사',desc:'루비, 다이아, 에메랄드 각각 발견',goal:3,value:()=>[4,5,6].filter(i=>save.collection[ores[i].name]>0).length,reward:900},
 {id:'vein5',name:'대형 광맥 완전 채굴',desc:'5칸 이상 연결된 광맥을 끝까지 채굴',goal:5,value:()=>save.largestClearedVein,reward:700},
 {id:'mastery2',name:'손에 익은 도구',desc:'채굴 도구 한 종류 숙련 2단계',goal:2,value:()=>Math.max(...Object.keys(save.toolMastery).map(toolMasteryLevel),0),reward:280},
 {id:'threeRegions',name:'새로운 지층의 표본',desc:'자철석, 흑요석, 고대 화석 발견',goal:3,value:()=>[17,18,19].filter(i=>save.collection[ores[i].name]>0).length,reward:800},
 {id:'allores',name:'깊은산 광물 연구',desc:'광물 27종 발견',goal:27,value:()=>ores.filter(o=>(save.collection[o.name]||0)>0).length,reward:2500},
 {id:'fullalbum',name:'오팔층까지의 기록',desc:`광물 ${ores.length}종 모두 발견`,goal:ores.length,value:()=>ores.filter(o=>(save.collection[o.name]||0)>0).length,reward:2500}
);
function readyQuests(){
 return quests.filter(q=>q.value()>=q.goal&&!save.claims.includes(q.id));
}
function questGold(list){
 return list.reduce((sum,q)=>sum+q.reward,0);
}
function showQuests(){
 const ready=readyQuests(),repeat=repeatGoal();
 const pending=quests.filter(q=>!ready.includes(q)&&!save.claims.includes(q.id));
 const collected=quests.filter(q=>save.claims.includes(q.id));
 function row(q){
  const claimed=save.claims.includes(q.id),available=ready.includes(q);
  return `<div class="row"><div><h3>${q.name}</h3><p>${q.desc} <span class="value">${Math.min(q.goal,q.value())} / ${q.goal}</span><br>보상 ${num(q.reward)}G</p></div>
   <button class="secondary" data-claim="${q.id}" ${available?'':'disabled'}>${claimed?'수령 완료':available?'보상 받기':'진행 중'}</button></div>`;
 }
 openSheet('quest','광부 의뢰소',`
  ${ready.length>1?`<button class="primary" data-act="claimReady">완료한 일반 의뢰 ${ready.length}건 받기  ${num(questGold(ready))}G</button>`:''}
  ${ready.map(row).join('')}
  ${goalFocusHTML()}
  <div class="card"><h3>반복 채굴 의뢰</h3><p>누적 ${num(save.total)} / ${num(repeat.target)}개 / 보상 ${repeat.reward}G</p>
   <button class="secondary" data-act="repeatClaim" ${save.total<repeat.target?'disabled':''}>반복 의뢰 보상 받기</button></div>
  ${pending.map(row).join('')}
  ${collected.length?`<details class="quest-archive"><summary>수령한 의뢰 ${collected.length}건</summary>${collected.map(row).join('')}</details>`:''}`);
}
function claim(id){
 const ready=readyQuests().filter(q=>q.id===id);
 collectQuests(ready);
}
function collectQuests(ready){
 if(!ready.length)return;
 const gold=questGold(ready);
 for(const q of ready)save.claims.push(q.id);
 save.coins+=gold;save.earned+=gold;
 record(ready.length===1?'의뢰 완료: '+ready[0].name:`일반 의뢰 ${ready.length}건 완료 +${num(gold)}G`);
 persist();tone('upgrade');
 if(openPanel==='result'&&returnSummary)showReturnResult();
 else showQuests();
 toast(`${num(gold)}G 보상을 받았습니다.`);updateUI();
}
const escapeText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function cleanName(value){
 if(typeof value!=='string')return '';
 const name=value.normalize('NFC').trim().replace(/ +/g,' ');
 return /^[\p{L}\p{N}_ -]+$/u.test(name)&&/[\p{L}\p{N}]/u.test(name)&&Array.from(name).length<=12?name:'';
}
function nameField(){
 return `<label class="player-field">닉네임<input id="playerName" type="text" value="${escapeText(save.nickname)}" autocomplete="off" spellcheck="false" placeholder="광부 이름을 입력하세요" enterkeyhint="done" aria-describedby="nameHint"></label>
 <p class="note" id="nameHint" role="status">한글, 영문, 숫자, 공백, 밑줄, 하이픈으로 12자까지</p>`;
}
function saveName(onboarding){
 const field=$('playerName'),raw=field.value||'',name=cleanName(raw);
 if(onboarding&&!raw.trim())return true;
 if(!name){
  $('nameHint').textContent='글자나 숫자를 포함해 1자부터 12자까지 입력해 주세요.';
  field.focus();return false;
 }
 const previous=save.nickname;
 save.nickname=name;persist();
 if(saveFailed){
  save.nickname=previous;
  $('nameHint').textContent='저장할 수 없습니다. 브라우저 저장 공간을 확인해 주세요.';
  return false;
 }
 updateUI();return true;
}
function showNameEditor(){
 openSheet('nameEditor','닉네임 설정',`${nameField()}
 <button class="primary" id="saveName">닉네임 저장</button>
 <button class="primary secondary" data-act="settings">취소</button>`);
 $('saveName').onclick=()=>{
  if(openPanel!=='nameEditor'||!saveName(false))return;
  showSettings();toast('닉네임을 저장했습니다.');
 };
 $('playerName').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('saveName').click()};
 $('playerName').focus();
}
function rebirthStatus(){
 const count=mines.filter(mineUnlocked).length,deepest=Math.max(...mines.map(m=>depthFor(m.id)));
 return {count,deepest,ready:mode==='town'&&level()>=10&&count>=6&&deepest>=5};
}
function showRebirth(confirming=false){
 const {count,deepest,ready}=rebirthStatus(),n=save.rebirths;
 const confirm=ready&&confirming===true;
 openSheet('rebirth',confirm?'환생을 확정할까요?':'환생 제단',`
 ${confirm?'':rpLink()}
 <section class="card"><h3>환생 ${n}회 / 현재 ${level()}레벨</h3>
 <p>환생 포인트 ${rpBalance()} RP${level()>=10?' → '+(rpBalance()+rpReward(level()))+' RP (+'+rpReward(level())+' RP)':' / 10레벨부터 3 RP'}<br>환생 직전 레벨이 10을 넘으면 레벨마다 1 RP를 더 받습니다. 잔액과 강화, 스킨, 환생 유물은 유지됩니다.</p>
 <p>영구 채굴 피해와 광물 판매가 +${15*n}% → +${15*n+15}%</p>
 <p>레벨 ${level()}/10　광산 해금 ${count}/6곳　최고 ${deepest}/5층</p>
 <p>유지되는 항목은 닉네임, 설정, 스킨, 금맥 기록과 메달, 봉인석 파괴 기록과 피해 보너스, 환생 보너스입니다. 이미 연 광산은 환생 후에도 바로 입장할 수 있습니다.</p>
 <p>골드, 장비, 도감, 스탯, 광산 층수, 깨지 못한 봉인석의 피해 기록, 방치 보상 등 나머지 진행 기록과 자동 백업은 사라집니다. 첫 광산 1층부터 다시 시작합니다.</p>
 <button class="primary secondary" data-act="export">현재 기록 내보내기</button></section>
 <p class="note" id="resetNotice" role="status">${mode!=='town'?'마을에서 환생할 수 있습니다.':!ready?'세 가지 조건을 모두 달성하세요.':confirm?'저장 파일이 없으면 되돌릴 수 없습니다.':''}</p>
 <button class="primary" id="ascend" ${ready?'':'disabled'}>${confirm?'진행 기록을 지우고 환생':'환생 준비'}</button>
 <button class="primary secondary" data-act="close">취소</button>`);
 const button=$('ascend');
 button.onclick=()=>{
  if(openPanel!=='rebirth'||!rebirthStatus().ready||restarting)return;
  if(!confirm)return showRebirth(true);
  const clean=fresh();
  clean.seals=[...save.seals];clean.permits=[...save.permits];clean.goldRecords={...save.goldRecords};
  clean.rebirths=n+1;
  clean.rpExtra=save.rpExtra+rpReward(level())-3;
  clean.rpPaid=[...save.rpPaid];
  clean.rpRanks={...save.rpRanks};clean.settings={...save.settings};clean.nickname=save.nickname;clean.intro=true;
  clean.owned.push(...save.owned.filter(id=>!clean.owned.includes(id)&&items.some(i=>i.id===id&&i.slot==='skin')));
  clean.equipped.skin=save.equipped.skin;
  commitRestart(clean,button);
 };
}
function showResetGame(){
 openSheet('resetGame','게임을 초기화할까요?',`
 <section class="card"><h3>${escapeText(save.nickname||'광부')} / Lv.${level()} / ${num(save.coins)}G</h3>
 <p>이 브라우저의 닉네임, 장비, 골드, 성장 기록, 진행 중인 탐험과 자동 백업이 모두 삭제됩니다. 설정도 기본값으로 돌아갑니다.</p>
 <p>복구하려면 먼저 저장 파일을 내보내세요. 이미 내보낸 파일은 그대로 남습니다.</p>
 <button class="primary secondary" data-act="export">저장 파일 내보내기</button></section>
 <label class="player-field">계속하려면 ‘초기화’를 입력하세요<input id="resetWord" autocomplete="off" spellcheck="false" placeholder="초기화"></label>
 <p class="note" role="status" id="resetNotice"></p>
 <button class="primary" data-act="settings">취소하고 돌아가기</button>
 <button class="primary secondary reset-warning" id="eraseGame" disabled>모든 진행 기록 삭제</button>`);
 const word=$('resetWord'),button=$('eraseGame');
 word.oninput=()=>{button.disabled=word.value.trim()!=='초기화'};
 button.onclick=()=>{
  if(openPanel!=='resetGame'||button.disabled||word.value.trim()!=='초기화')return;
  commitRestart(fresh(),button);
 };
}
function commitRestart(clean,button){
  button.disabled=true;
  clean.activeRun=null;clean.resetId=String(Date.now());
  try{
   // Commit a fresh save before removing this game's older recovery copies.
   localStorage.setItem(KEY,JSON.stringify(clean));
  }catch{
   $('resetNotice').textContent='초기화에 실패했습니다. 기존 기록을 유지합니다.';
   button.disabled=false;return;
  }
  restarting=true;
  for(const key of [KEY+'_backup',KEY+'_run','deepmine_demo_v1']){
   try{localStorage.removeItem(key)}catch{
    try{localStorage.setItem(key,key===KEY+'_backup'?JSON.stringify(clean):'null')}catch{}
   }
  }
  window.location.reload();
}

function showSettings(){openSheet('settings','설정과 탐험 기록',`<div class="row"><div><h3>가방 가득 차면 자동 귀환</h3><p>광물을 전부 판매하고 현재 층을 저장합니다. 운송 보호 광물도 판매됩니다.</p></div><button class="secondary toggle" data-setting="autoReturn" aria-pressed="${save.settings.autoReturn}">${save.settings.autoReturn?'켜짐':'꺼짐'}</button></div><div class="row"><div><h3>${escapeText(save.nickname||'이름 없는 광부')}</h3><p>광부 Lv.${level()}</p></div><button class="secondary" data-act="editName">닉네임 ${save.nickname?'변경':'등록'}</button></div><p class="intro">같은 기기와 브라우저에서는 탐험과 성장이 자동 저장됩니다. 기기를 옮길 때에는 저장 파일을 내보낸 뒤 불러와 주세요.</p>${saveFailed?`<p class="intro">${storageIssue?.kind==='quota'?'저장 공간이 부족합니다.':'브라우저에서 저장을 완료하지 못했습니다.'} 저장 파일을 내보내 진행을 보관해 주세요.</p>`:backupFailed?'<p class="note">현재 진행은 저장됐지만 복구용 백업 갱신에 실패했습니다. 저장 파일을 내보내 보관해 주세요.</p>':''}<div class="row"><div><h3>절전 모드</h3><p>화면을 초당 최대 30번 그리고 광산 배경 효과와 파편 수를 줄입니다.</p></div><button class="secondary toggle" data-setting="eco" aria-pressed="${!!save.settings.eco}">${save.settings.eco?'켜짐':'꺼짐'}</button></div><div class="row"><div><h3>효과음</h3><p>채굴과 강화 소리</p></div><button class="secondary toggle" data-setting="sound">${save.settings.sound?'켜짐':'꺼짐'}</button></div><div class="row"><div><h3>진동</h3><p>지원하는 기기에서 짧게 진동</p></div><button class="secondary toggle" data-setting="vibrate">${save.settings.vibrate?'켜짐':'꺼짐'}</button></div>${['shake','effects'].map(k=>`<div class="row"><div><h3>${k==='shake'?'화면 흔들림':'풍부한 이펙트'}</h3><p>${k==='shake'?'타격 시 카메라 반응':'파편과 광물 흡수 효과'}</p></div><button class="secondary" data-setting="${k}">${save.settings[k]?'켜짐':'꺼짐'}</button></div>`).join('')}<div class="row"><div><h3>드래그 감도</h3><p>낮을수록 천천히 조작합니다</p></div><input id="sensitivity" aria-label="드래그 감도" type="range" min="0.6" max="1.6" step="0.1" value="${save.settings.sensitivity}"></div><div class="row"><div><h3>전체 화면</h3><p>브라우저 지원 시 적용</p></div><button class="secondary" data-act="fullscreen">화면 확대</button></div><div class="cards" style="margin-top:16px"><div class="card"><h3>저장 파일</h3><p>${saveFailed?'저장 실패: 파일로 보관해 주세요.':'자동 저장 활성화'}</p><button class="primary secondary" data-act="export">내보내기</button></div><div class="card"><h3>다른 기기에서 이어하기</h3><p>현재 진행을 저장 파일로 교체합니다.</p><button class="primary secondary" data-act="import">불러오기</button></div></div><button class="primary secondary" data-act="stats">내 스탯과 성장 확인</button><button class="primary secondary" data-act="help">조작 방법 보기</button><div class="stats"><div><b>${num(save.total)}</b><small>누적 채굴</small></div><div><b>${save.best}층</b><small>최고 도달</small></div><div><b>${save.trips}</b><small>귀환 횟수</small></div></div><h3 style="font-size:13px">최근 탐험 기록</h3>${save.records.slice(0,8).map(r=>`<div class="row"><div><p>${escapeText(r.text)}</p><span class="note">${escapeText(r.date)}</span></div></div>`).join('')||'<p class="note">첫 탐험 기록을 남겨보세요.</p>'}<button class="primary secondary reset-warning" data-act="resetGame">게임 초기화</button><p class="note">깊은산 채굴기 ${VERSION} / 모바일 웹<br>참고 자료: <a href="https://punkland.io/game/detail/17464" target="_blank" rel="noopener">뒷산에서 광물캐기</a>, <a href="https://play.google.com/store/apps/details?id=com.mpmaker.GoldMountain" target="_blank" rel="noopener">뒷산에서 보석캐기 공식 소개</a><br>이 게임의 그래픽과 코드는 독자 제작했습니다.</p>`)}
function showHelp(){openSheet('help','손끝으로 탐험하는 깊은산',`<div class="row"><div><h3>강타와 낙석</h3><p>강타는 피해 3배입니다. 표시가 초록 구간에 들어올 때 누르면 정밀 강타로 피해가 5배가 됩니다. 한 번의 탐험에서 정밀 강타를 3회 성공할 때마다 피버가 발동하고 작업복 스킬이 완전히 충전됩니다. 실패해도 횟수는 유지됩니다. 2층부터 광석 세 곳을 캘 때마다 낙석이 떨어집니다. 붉은 원 밖으로 걸어가거나 돌진하세요.</p></div></div><div class="row"><div><h3>보물 광맥</h3><p>왕관이 붙은 광맥을 끝까지 캐면 그 광산의 해당 층에서 한 번만 골드와 조각을 더 받습니다. 지도에서 방향을 확인할 수 있습니다.</p></div></div><div class="row"><div><h3>금빛 광석</h3><p>3칸 이상 광맥을 완성하면 금맥 릴레이가 시작됩니다. 금빛 광석을 캐면 다음 목표가 나타납니다. 3연속마다 스킬이 충전됩니다. 원이 사라지기 전에 그 광석을 누르고 채굴하면 골드를 더 받습니다. 놓쳐도 기본 보상은 그대로입니다.</p></div></div><p class="intro">산골 마을의 새 광부님, 환영합니다.</p><div class="row"><div><h3>화면 어디서나 드래그</h3><p>손가락을 댄 곳이 조이스틱이 됩니다. 원하는 방향으로 끌어 걷고, 떼면 멈춥니다.</p></div></div><div class="row"><div><h3>한 번 눌러 목적지 지정</h3><p>길이나 건물을 누르면 경로를 찾아갑니다. 광석을 누르면 다가가 자동으로 굴착합니다.</p></div></div><div class="row"><div><h3>채굴하고, 귀환하고, 장착하기</h3><p>가방이 차거나 배터리가 부족하면 귀환하세요. 광물 판매액으로 상점에서 아이템을 사면 바로 장착됩니다. 성장 화면에서 보유 장비를 바꿀 수 있습니다.</p></div></div><div class="row"><div><h3>아래층 통로 찾기</h3><p>층별 채굴 목표를 채우고 사다리까지 이동하세요. 새로 생성된 3층 이후에는 갱도 안쪽에서 승강기 전원도 켜야 합니다. 발견한 제어기와 사다리는 지도에서 찾아갈 수 있습니다.</p></div></div><div class="row"><div><h3>광산 선택과 스탯 성장</h3><p>마을 지도에서 ${mines.length}개 광산 중 원하는 입구를 선택하세요. 방어력을 넘는 피해로 봉인석을 깨면 바로 입장할 수 있습니다. 하단 성장 화면에서 레벨업 포인트를 배분할 수 있습니다.</p></div></div><div class="row"><div><h3>작업복 스킬 / ${skillInfo()[0]}</h3><p>10콤보에서 처음 피버가 발동합니다. 이후 25콤보마다 ${feverDuration()}초간 채굴 속도가 35% 빨라집니다. 광석을 캘 때마다 스킬이 ${skillGain()}%씩 충전됩니다. 스킬을 한 번 쓰면 100%를 소모합니다. 전류 증폭으로 100%를 넘겨 저장할 수 있습니다. 현재 효과는 ${skillInfo()[1]}입니다. 작업복을 바꾸면 스킬도 달라집니다.</p></div></div><div class="row"><div><h3>추진 안전화</h3><p>장착 후 광산에서 돌진 버튼이나 Shift 키를 누르면 최대 3칸 이동하고 처음 닿는 벽을 강하게 칩니다.</p></div></div><p class="note">PC에서는 WASD 또는 방향키로 이동하고, E 또는 Space로 상호작용합니다. 메뉴를 열거나 다른 앱으로 전환하면 직접 탐험은 멈추며, 방치 작업소는 계속 보상을 모읍니다.</p><button class="primary" data-act="close">마을 둘러보기</button>`)}
const mapStops=[
 ['stairs','사다리','#eac080'],
 ['relay','승강기 제어기','#7aa9fe'],
 ['charger','충전석','#80e8d8'],
 ['chest','보물 상자','#e5a76f'],
 ['veinCache','보급 상자','#ffe18d'],
 ['cart','운반 카트','#a5bafd'],
 ['lamp','탐사 등불','#cde585'],
 ['loose','남은 광물','#f2a7df']
];
function mineMapFeature(t){
 if(t?.relay==='off')return 'relay';
 if(t?.cart==='ready'&&area==='rail')return 'cart';
 if(area==='lantern'&&t?.lamp==='ready')return 'lamp';
 if(t?.k==='chest'&&t.veinCache)return 'veinCache';
 if(looseOreCount(t))return 'loose';
 return ['stairs','charger','chest'].includes(t?.k)?t.k:null;
}
function knownMineRoutes(){
 const start=Math.floor(p.y/T)*gw+Math.floor(p.x/T);
 const queue=[start],previous=new Int32Array(gw*gh).fill(-2);
 previous[start]=-1;
 for(let i=0;i<queue.length;i++){
  const x=queue[i]%gw,y=Math.floor(queue[i]/gw);
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const tx=x+dx,ty=y+dy,id=ty*gw+tx;
   if(tx<0||tx>=gw||ty<0||ty>=gh||previous[id]!==-2||!discovered[ty]?.[tx])continue;
   const t=tile(tx,ty);
   if(!walkableTile(t)||heatPhase(t))continue;
   previous[id]=queue[i];
   queue.push(id);
  }
 }
 return {queue,previous};
}
function followMineRoute(target,known,name='선택한 위치'){
 if(mode!=='mine'||!['map','field','sealedCache'].includes(openPanel))return false;
 const {previous}=known;
 if(!Number.isInteger(target)||target<0||target>=previous.length||previous[target]===-2){
  if(openPanel==='map')$('mapMessage').textContent='이어진 통로를 눌러 주세요. 막힌 벽과 미탐험 구역은 직접 탐험할 수 있습니다.';
  return false;
 }
 const steps=[];
 for(let id=target;previous[id]!==-1;id=previous[id]){
  const tx=id%gw,ty=Math.floor(id/gw);
  steps.push({...center(tx,ty),tx,ty});
 }
 if(!steps.length){
  if(openPanel==='map')$('mapMessage').textContent='현재 위치입니다.';
  return false;
 }
 closeSheet();
 route=steps.reverse();goal={...route.at(-1),guide:name};
 updateUI();
 return true;
}
function showLockedCache(veinId){
 const vein=veins.get(veinId);
 if(mode!=='mine'||!vein)return;
 const known=knownMineRoutes();
 const approach=known.queue.find(id=>{
  const x=id%gw,y=Math.floor(id/gw);
  return [[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{
   const tx=x+dx,ty=y+dy;
   return discovered[ty]?.[tx]&&vein.parts.has(tx+','+ty)&&!tile(tx,ty)?.hidden;
  });
 });
 const here=approach!==undefined&&approach===known.queue[0];
 const go=approach!==undefined&&!here;
 openSheet('sealedCache','잠긴 보급 상자',`
  <section class="card"><h3>황철석 광맥 ${vein.total-vein.parts.size}/${vein.total}칸</h3>
   <p>이 상자와 연결된 황철석 광맥을 끝까지 캐면 열립니다.</p>
   ${here?'<p>바로 옆 황철석을 눌러 채굴할 수 있습니다.</p>':go?'':'<p>주변 통로에서 황철석 광맥을 찾아보세요.</p>'}</section>
  ${go?'<button id="cacheVeinRoute" class="primary">연결된 광맥까지 이동</button>':''}
  <button class="primary secondary" data-act="map">지도 열기</button>`);
 if(go)$('cacheVeinRoute').onclick=()=>followMineRoute(approach,known,'황철석 광맥');
}
function drawMapTerrain(ctx,size,ox,oy){
 for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){
  const t=tile(x,y),room=chartedRoom&&(t.seamRoom||t.geode);
  if(!discovered[y][x]&&!room)continue;
  const feature=mineMapFeature(t);
  const stop=mapStops.find(([kind])=>kind===feature);
  ctx.fillStyle=t.geode?'#ffe4a1':t.seamRoom?'#6bf8de':stop?(feature==='stairs'&&descentReady()?'#b9fabc':stop[2]):
   heatPhase(t)?'#b57062':floodedTile(t)?'#4a99bd':t.k==='ore'&&!t.hidden?ores[t.ore].color:walkableTile(t)?'#568a74':'#354b65';
  ctx.fillRect(ox+x*size,oy+y*size,size-1,size-1);
  if(treasureId&&t.k==='ore'&&!t.hidden&&t.vein===treasureId){
   ctx.fillStyle='#ffcf59';ctx.fillRect(ox+x*size,oy+y*size,size-1,size-1);
  }
  if(stop){
   ctx.strokeStyle='#172136';ctx.lineWidth=1.5;
   ctx.strokeRect(ox+x*size+1,oy+y*size+1,size-3,size-3);
  }
 }
 ctx.fillStyle='#fff3cf';ctx.beginPath();
 ctx.arc(ox+p.x/T*size,oy+p.y/T*size,5,0,Math.PI*2);ctx.fill();
}
// BFS puts the closest accessible side of each discovered deposit first.
function findDeposit(known){
 let nearestOre=null;
 for(const id of known.queue){
  const x=id%gw,y=Math.floor(id/gw);
  for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){
   const tx=x+dx,ty=y+dy,t=tile(tx,ty);
   if(t?.k!=='ore'||t.hidden||!discovered[ty]?.[tx])continue;
   const vein=veins.get(t.vein);
   const left=vein&&vein.parts.size<vein.total?vein.parts.size:0;
   const candidate={id,tx,ty,left,ore:t.ore};
   if(left)return candidate;
   nearestOre??=candidate;
  }
 }
 return nearestOre;
}
function mineDeposit(known,deposit){
 if(openPanel!=='field'||mode!=='mine')return false;
 const {id,tx,ty,ore}=deposit,t=tile(tx,ty);
 if(t?.k!=='ore'||t.ore!==ore||t.hidden||!discovered[ty]?.[tx])return false;
 if(id===known.queue[0]){
  closeSheet();
  route=[];
 }else if(!followMineRoute(id,known,ores[ore].name))return false;
 goal={...center(tx,ty),tx,ty,chain:t.vein};
 route.push(goal);
 updateUI();
 return true;
}
function showFieldStatus(){
 if(mode!=='mine')return showQuests();
 const count=bag.reduce((a,b)=>a+b,0);
 const atLimit=floor>=10000,remaining=floorRemaining(),powerNeeded=relayPending();
 const reward=atLimit?0:depthRewardAt(area,floor);
 const loose=remainingFloorLoot();
 const stop=atLimit?null:powerNeeded?'relay':descentReady()?'stairs':null;
 const here=stop&&nearest()?.id===stop;
 const routes=knownMineRoutes();
 const deposit=count<bagMax()?findDeposit(routes):null;
 const target=!stop||here?undefined:routes.queue.find(id=>mineMapFeature(tile(id%gw,Math.floor(id/gw)))===stop);
 const place=stop==='relay'?'승강기 제어기':'사다리';
 const action=here?(stop==='relay'?'승강기 전원 켜기':`지하 ${floor+1}층으로 내려가기`):target!==undefined?`${place}까지 이동`:'';
 openSheet('field',`${areaInfo().name} ${floor}층 탐험 상태`,`
  <div class="stats"><div><b>${Math.ceil(energy)}%</b><small>남은 배터리</small></div><div><b>${count} / ${bagMax()}</b><small>가방 적재</small></div></div>
  <section class="card"><h3>${atLimit?'최대 탐험 깊이':`지하 ${floor+1}층 진입 조건`}</h3>
   ${atLimit?'':`<p>광석 ${Math.min(floorOreMined,floorGoal())}/${floorGoal()}곳 채굴${descentRelay?` / 승강기 전원 ${powerNeeded?'미연결':'연결 완료'}`:''}</p>
    ${remaining===0&&!powerNeeded?'<p>사다리가 열렸습니다.</p>':''}
    <p>${descentBatteryText()}${reward?' / 첫 돌파 '+num(reward)+'G':''}</p>`}
   ${loose?`<p>이 층 바닥에 남은 광물 ${num(loose)}개</p>`:''}
   ${lampActive()?`<p>등불 시야 +80 / ${Math.ceil(lanternUntil-elapsed)}초 남음</p>`:''}
   ${action?`<button id="fieldObjective" class="primary">${action}</button>`:stop?`<p>${place}로 이어지는 통로를 더 탐색하세요.</p>`:''}
  </section>
  ${treasureHint()}
  ${deposit?`<button class="secondary vein-route" id="mineDeposit">${oreIcon(deposit.ore)}
   <span>${deposit.left?'캐던 '+ores[deposit.ore].name+' 광맥':'가까운 '+ores[deposit.ore].name}
   <small>${deposit.left?'남은 광석 '+deposit.left+'칸':'발견한 통로로 이동'}</small></span><b>채굴하기</b></button>`:''}
  ${swiftBreak(equipItem('tool'),area)?'<p class="vein-style">일격 파쇄 / 일반 채굴로 한 번에 광석을 깨면 다음 타격 대기 45% 감소</p>':''}
  ${discoveryProgress()}
  ${surveyStatus(areaInfo()).claimed?'':surveyHTML(areaInfo())}
  ${veinStyleHint(area)}
  ${relayCard()}
  <div class="field-actions">
   <button class="${action?'secondary':'primary'}" data-act="map">지도 열기</button>
   <button class="secondary" data-act="cargo">가방 정리</button>
   ${save.supplies.juice>0&&energy<100?`<button class="secondary" data-use="juice">충전 주스 사용 (${save.supplies.juice}개)</button>`:''}
   <button class="secondary" data-act="quickReturn">전부 판매하고 귀환</button>
  </div>`);
 if(deposit)$('mineDeposit').onclick=()=>mineDeposit(routes,deposit);
 if(action)$('fieldObjective').onclick=()=>{
  if(openPanel!=='field')return;
  if(!here){followMineRoute(target,routes,place);return;}
  if(nearest()?.id!==stop)return;
  closeSheet();interact();
 };
}
function gateDirectory(){
 return `<div class="gate-directory">${gates.map(b=>{
  const m=b.mine,open=mineUnlocked(m);
  return `<button class="secondary" data-travel="${b.id}" data-open="${open}"><b>${b.number}　${m.name}</b><small>${open?'개방 / '+depthFor(m.id)+'층':'방어 '+m.defense+' / 체력 '+num(stoneLife(m))}</small></button>`;
 }).join('')}</div>`;
}
function showMap(){
 const canvas='<canvas id="minimap" class="mapcanvas" width="500" height="500" aria-label="전체 탐험 지도"></canvas>';
 if(mode==='town'){
  const goal=nextLockedMine();
  openSheet('map','산골 마을 지도',`<p class="intro">번호는 광산 입구입니다. 목적지를 누르면 입구까지 걸어갑니다.</p>
   <canvas id="minimap" class="mapcanvas ridge-map" width="760" height="360" aria-label="광산 입구 위치"></canvas>
   ${goal?`<button class="primary" data-travel="${entranceFor(goal.id).id}">${goal.name} ${save.seals.includes(goal.id)?'입구':'봉인석'}까지 걷기<small>${mineUnlockGap(goal)} 필요</small></button>`:''}
   <div class="map-shortcuts">${buildings.filter(b=>!b.mine).map(b=>`<button class="secondary" data-walk="${b.id}">${b.name}</button>`).join('')}</div>
   ${gateDirectory()}`);
  const ctx=$('minimap').getContext('2d'),scale=720/townWidth;
  ctx.fillStyle='#10192b';ctx.fillRect(0,0,760,360);
  if(townCache)ctx.drawImage(townCache,20,12,720,1050*scale);
  for(const b of buildings){
   const x=20+b.door.x*scale,y=12+b.door.y*scale;
   const ink=!b.mine?'#d6e9ef':mineUnlocked(b.mine)?'#94e6c1':sealDamage(b.mine)?'#ffdc86':'#cfacf3';
   ctx.fillStyle='#131a2b';ctx.strokeStyle=ink;ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(x,y-16,16,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle=ink;ctx.font='bold 19px system-ui';ctx.textAlign='center';ctx.fillText(b.mine?String(b.number):b.name.slice(0,1),x,y-9);
  }
  ctx.fillStyle='#ffcb54';ctx.strokeStyle='#0d2132';ctx.lineWidth=3;ctx.beginPath();ctx.arc(20+p.x*scale,12+p.y*scale,8,0,Math.PI*2);ctx.fill();ctx.stroke();
  return;
 }
 const known=knownMineRoutes();
 const stops=new Map();
 for(const id of known.queue){
  const feature=mineMapFeature(tile(id%gw,Math.floor(id/gw)));
  if(feature&&!stops.has(feature))stops.set(feature,id);
 }
 const buttons=mapStops.filter(([kind])=>stops.has(kind)).map(([kind,name])=>
  `<button class="secondary" data-map-stop="${kind}">${name}까지 이동</button>`).join('');
 openSheet('map',`${areaInfo().name} ${floor}층 지도`,`
  <div class="map-layout">${canvas}<div class="map-content">
   <p class="intro">${floorObjective()}${descentRelay?.relay==='on'&&!descentReady()?' / 전원 연결':''}</p>
   ${treasureHint()}
   ${chamberHint()}
   <p id="mapMessage" role="status">지도에서 이어진 통로를 누르면 이동합니다.</p>
   ${buttons?`<div class="map-shortcuts">${buttons}</div>`:''}
   <p class="note">흰 점은 내 위치입니다. 사다리는 노란색 또는 연두색, 충전석은 청록색입니다.${relayPending()?' 파란 칸은 발견한 승강기 제어기입니다.':''}${area==='ember'?' 붉은 칸은 열기 분출구입니다.':area==='rail'?' 보라색 칸은 운반 카트입니다.':area==='canal'?' 짙은 하늘색 구간은 물에 잠겨 있습니다.':''}${stops.has('lamp')?' 연둣빛 표식은 탐사 등불입니다.':''}${stops.has('loose')?' 분홍색 칸에는 바닥에 남은 광물이 있습니다.':''}</p>
  </div></div>`);
 const map=$('minimap'),ctx=map.getContext('2d');
 const size=Math.min(470/gw,470/gh),ox=(500-gw*size)/2,oy=(500-gh*size)/2;
 ctx.fillStyle='#152337';ctx.fillRect(0,0,500,500);
 drawMapTerrain(ctx,size,ox,oy);
 const treasure=treasurePoint();
 if(treasure?.known){
  const cx=ox+(treasure.x+.5)*size,cy=oy+(treasure.y+.5)*size;
  ctx.strokeStyle='#ffcf53';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,size*.87,0,2*Math.PI);ctx.stroke();
 }
 map.onclick=e=>{
  const rect=map.getBoundingClientRect();
  const x=Math.floor(((e.clientX-rect.left)*500/rect.width-ox)/size);
  const y=Math.floor(((e.clientY-rect.top)*500/rect.height-oy)/size);
  followMineRoute(x>=0&&x<gw&&y>=0&&y<gh?y*gw+x:-1,known);
 };
 for(const [kind,name] of mapStops){
  const button=$('sheetBody').querySelector?.(`[data-map-stop="${kind}"]`);
  if(button)button.onclick=()=>followMineRoute(stops.get(kind),known,name);
 }
}
function exportSave(){persist();const {activeRun:omittedRun,...exportedSave}=save;const payload={format:'deepmine-backup',save:compactSave(exportedSave),run:mode==='mine'?currentRun():null};const url=URL.createObjectURL(new Blob([JSON.stringify(payload)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='깊은산_저장파일.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('저장 파일을 내보냈습니다.')}
function validRun(r){if(!r||!Number.isInteger(r.floor)||r.floor<1||r.floor>10000||r.gw!==34||r.gh!==42||!Array.isArray(r.grid)||r.grid.length!==42||!r.grid.every(row=>Array.isArray(row)&&row.length===34&&row.every(t=>t&&['air','dirt','rock','ore','stairs','charger','chest','bedrock'].includes(t.k)&&((t.k!=='ore')||(Number.isInteger(t.ore)&&t.ore>=0&&t.ore<ores.length))&&(!['ore','dirt','rock'].includes(t.k)||(Number.isFinite(t.hp)&&t.hp>0)))))return false;if(r.grid.some(row=>row.some(t=>(t.geode!==undefined&&(![1,2,3].includes(t.geode)||t.k!=='rock'||!Number.isFinite(t.max)||t.max<=0||(t.limit!==undefined&&!Number.isFinite(t.limit))))||(t.seamRoom!==undefined&&(!Number.isInteger(t.seamRoom)||t.k!=='rock'||t.seamRoom<0||t.seamRoom>=34*42)))))return false;if(!r.p||!Number.isFinite(r.p.x)||!Number.isFinite(r.p.y)||r.p.x<42||r.p.x>33*42||r.p.y<42||r.p.y>41*42||!Number.isFinite(r.energy)||r.energy<=0||r.energy>100||!Array.isArray(r.bag)||(![7,17,20,21,24,27,ores.length].includes(r.bag.length))||!r.bag.every(n=>Number.isInteger(n)&&n>=0)||!Number.isFinite(r.runMined)||r.runMined<0||!Number.isFinite(r.elapsed)||r.elapsed<0)return false;return Array.isArray(r.discovered)&&r.discovered.length===42&&r.discovered.every(row=>Array.isArray(row)&&row.length===34)&&Array.isArray(r.enemies)&&r.enemies.every(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.hp)&&e.hp>0)}
function restoreRun(r){if(!validRun(r)||!mineUnlocked(mines.find(m=>m.id===r.area)||mines[0]))return false;({floor,area,skillCharge,snackUntil,grid,gw,gh,p,energy,bag,runMined,elapsed,enemies,discovered}=r);descentRelay=grid.flat().find(t=>t.k==='air'&&['off','on'].includes(t.relay))||null;area=mines.some(a=>a.id===r.area)?r.area:'meadow';floorOreMined=Number.isSafeInteger(r.floorOreMined)?clamp(r.floorOreMined,0,gw*gh):grid.flat().filter(t=>t.k==='air'&&Number.isInteger(t.ore)).length;dashReadyAt=Number.isFinite(r.dashReadyAt)?clamp(r.dashReadyAt,0,elapsed+DASH_COOLDOWN):0;if(r.hardnessVersion!==2)for(const row of grid)for(const t of row){
 if(t.k==='ore'&&t.max>0&&t.hp>0)temperOre(t,area,floor);
}
resetRigMotion();legacyGoal=r.legacyGoal!==false;priorGoal=r.balance!==22||r.priorGoal===true;
 const rock=r.fallingRock;
 if(rock&&Number.isFinite(rock.x)&&Number.isFinite(rock.y)&&rock.until>elapsed&&rock.until<=elapsed+2)fallingRock=rock;
 restoreCombo(r);runReport=normalizeRunReport(r.runReport);lanternUntil=Number.isFinite(r.lanternUntil)?clamp(r.lanternUntil,0,elapsed+45):0;snackUntil=Number.isFinite(r.snackUntil)?Math.min(r.elapsed+60,r.snackUntil):0;skillCharge=Number.isFinite(r.skillCharge)?clamp(r.skillCharge,0,chargeCapacity()):0;bag=ores.map((_,i)=>bag[i]||0);runMilestone=level();warning=0;mode='mine';rebuildVeins();markTreasure(r.treasureId);treasureSeen=r.treasureSeen===true;chartedRoom=r.chartedRoom===true&&save.claims.includes(treasureKey());restoreRelay(r.relay);cam={x:p.x,y:p.y};return true}
async function importSave(){const inputFile=document.createElement('input');inputFile.type='file';inputFile.accept='.json,application/json';inputFile.onchange=async()=>{try{const f=inputFile.files[0];if(!f||f.size>4000000)throw Error();const data=JSON.parse(await f.text());if(data.format!=='deepmine-backup')throw Error();const checked=validate(data.save);if(data.run!=null&&!validRun(data.run))throw Error();openSheet('importConfirm','저장 파일을 불러올까요?',`<p class="intro">현재 기기의 진행을 광부 레벨 ${levelAt(checked.xp)}, 보유 ${num(checked.coins)}G의 저장 파일로 바꿉니다.</p><button class="primary" id="confirmImport">이 저장 파일로 이어하기</button><button class="primary secondary" data-act="settings">취소</button>`);$('confirmImport').onclick=()=>{save=checked;save.resetId=sessionReset;combo=0;comboLeft=0;feverLeft=0;effects=[];particles=[];attackClock=0;mode='town';p={x:550,y:620,face:1,angle:0};cam={x:p.x,y:p.y};bag=ores.map(()=>0);returnSummary=null;plannedDepth=null;selectedMine=mines.some(m=>m.id===save.lastMine)?save.lastMine:'meadow';if(data.run&&restoreRun(data.run))selectedMine=area;closeSheet();persist();updateUI();toast(saveFailed?'파일을 불러왔지만 기기에 저장하지 못했습니다. 원본 파일을 보관해 주세요.':'저장 파일을 불러왔습니다.')}}catch{toast('올바른 깊은산 저장 파일이 아닙니다. 현재 진행은 유지됩니다.')}};inputFile.click()}
const panels={shop:showShop,idle:showIdle,town:()=>mode==='mine'&&bagFull()?quickReturn():showTown(),stats:showStats,gear:showGear,bag:showBag,quest:showQuests,settings:showSettings};document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>panels[b.dataset.panel]());$('close').onclick=dismissSheet;$('shade').addEventListener('click',e=>{if(e.target===$('shade'))closeSheet()});$('sheetBody').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
 if(['start','resumeCheckpoint','replaceExpedition'].includes(b.dataset.act)&&atGate()&&entranceFor(selectedMine)!==localGate())return walkGate(entranceFor(selectedMine).id);
 if(b.dataset.act==='start')return requestNewExpedition();
 if(b.dataset.act==='resumeCheckpoint')return resumeCheckpoint();
 if(b.dataset.act==='replaceExpedition')return replaceExpedition();
 if(['tool','explore','quest','rank'].includes(b.dataset.focus)){save.goalFocus=b.dataset.focus;persist();updateUI();showQuests()}if(b.dataset.protect!==undefined){const i=Number(b.dataset.protect);if(Number.isInteger(i)&&i>=0&&i<4){const set=new Set(save.protectedOres||[]);set.has(i)?set.delete(i):set.add(i);save.protectedOres=[...set];persist();showBag()}}if(b.dataset.relic)claimRelic(b.dataset.relic);if(['cargo','collection'].includes(b.dataset.bagTab)){bagTab=b.dataset.bagTab;$('sheet').scrollTop=0;showBag()}if(b.dataset.rpTab&&openPanel==='rpStore')return showRP('',b.dataset.rpTab);
 if(b.dataset.rpSelect&&openPanel==='rpStore')return showRP(b.dataset.rpSelect);
 if(b.dataset.rpBuy)return buyRP(b.dataset.rpBuy);
 if(b.dataset.buy)buyItem(b.dataset.buy);if(b.dataset.equip)equip(b.dataset.equip);if(b.dataset.use)useSupply(b.dataset.use);if(b.dataset.idle)beginIdle(b.dataset.idle);if(b.dataset.starter==='ironpick'&&openPanel==='result'&&save.equipped.tool==='pick'&&recommendedTool()?.id==='ironpick'){
  if(buyItem('ironpick',true)){tone('upgrade');showReturnResult()}
  return;
 }
 if(b.dataset.newmine&&newlyOpened()?.id===b.dataset.newmine&&mode==='town'){
  selectedMine=b.dataset.newmine;mineListFilter='all';
  return walkGate(entranceFor(selectedMine).id);
 }
 if(b.dataset.seal)return beginSeal(b.dataset.seal);
 if(b.dataset.sealgear){growthTab='equipment';showStats();$('sheetBody').querySelector?.('[data-act="enhanceTool"]')?.scrollIntoView?.({block:'center'});return}
 if(b.dataset.travel)return walkGate(b.dataset.travel);
 if(b.dataset.forge){forge(b.dataset.forge);return}
if(b.dataset.growth){growthTab=b.dataset.growth;showStats();$('sheet').scrollTop=0}if(b.dataset.gearSlot&&slots[b.dataset.gearSlot]){equipmentSlot=b.dataset.gearSlot;growthTab='equipment';showStats()}if(b.dataset.shop==='skin')return showRP('','skins');if(b.dataset.shop){shopTab=b.dataset.shop;shopSlot='all';showShop()}if(b.dataset.shopSlot){shopSlot=b.dataset.shopSlot;showShop()}if(b.dataset.stat)allocateStat(b.dataset.stat,Number(b.dataset.amount)||1);if(['all','open'].includes(b.dataset.mineFilter)){
 if(b.dataset.mineFilter==='open'&&!mines.some(m=>m.id===selectedMine&&mineUnlocked(m))){
  selectedMine=mineDisplayOrder.find(m=>entranceFor(m.id)===localGate()&&mineUnlocked(m))?.id||localGate().mines[0];plannedDepth=null;mineListFilter='open';showMine();return
 }
 const position=$('sheet').scrollTop;mineListFilter=b.dataset.mineFilter;showMine();$('sheet').scrollTop=position;$('sheetBody').querySelector?.('[data-mine-filter="'+mineListFilter+'"]')?.focus({preventScroll:true})}if(b.dataset.mine&&mines.some(m=>m.id===b.dataset.mine)){selectedMine=b.dataset.mine;plannedDepth=null;showMineSelection();$('minePrepHeading').focus({preventScroll:true})}if(b.dataset.depart){plannedDepth=b.dataset.depart==='entrance'?1:depthFor(selectedMine);$('floorSelect').value=plannedDepth;updateFloorPreview()}if(b.dataset.claim)claim(b.dataset.claim);if(b.dataset.survey)claimSurvey(b.dataset.survey);if(b.dataset.shipOre!==undefined)remoteSell(Number(b.dataset.shipOre));if(b.dataset.setting){save.settings[b.dataset.setting]=!save.settings[b.dataset.setting];if(b.dataset.setting==='eco')resize();if(b.dataset.setting==='sound'&&save.settings.sound){unlockSound();tone('metal')}persist();showSettings();tone('upgrade')}if(b.dataset.walk){const n=buildings.find(n=>n.id===b.dataset.walk);closeSheet();if(n&&mode==='town'){if(n===gate)guideToGate();else townPath(n.door.x,n.door.y)}}const acts={seekTreasure,quickReturn,lastReport:showReturnResult,rebirth:showRebirth,rpStore:showRP,editName:showNameEditor,resetGame:showResetGame,forge:showForge,claimReady:()=>collectQuests(readyQuests()),cargo:showCargo,transport:showTransport,map:showMap,warehouse:upgradeWarehouse,enhanceTool,remoteSell,shipCart:shipMineCart,repeatClaim:claimRepeat,facility:upgradeFacility,shop:showShop,equipmentShop:showEquipmentShop,supplies:showSupplies,idle:showIdle,idleClaim:()=>claimIdle(),idleStop:()=>claimIdle(true),idleRefresh:showIdle,close:closeSheet,stats:showStats,resetStats:resetStats,gear:showGear,bag:showBag,town:showTown,quest:showQuests,settings:showSettings,help:showHelp,mine:showMine,seekGold,toolOffer:showRecommendedTool,statPoints:()=>{growthTab='stats';showStats()},return:()=>{closeSheet();returnTown()},leaveLoot:()=>nextFloor(true),export:exportSave,import:importSave,fullscreen:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('app').requestFullscreen()}catch{toast('이 브라우저는 전체 화면을 지원하지 않습니다.')}}};if(acts[b.dataset.act])acts[b.dataset.act]()});$('sheetBody').addEventListener('input',e=>{if(e.target.id==='floorSelect')updateFloorPreview();if(e.target.id==='sensitivity'){save.settings.sensitivity=Number(e.target.value);persist()}});
$('sheetBody').addEventListener('change',e=>{
 if(e.target.id!=='floorSelect')return;
 updateFloorPreview();
 e.target.value=plannedDepth;
});
$('dash').onclick=beginDash;$('supplies').onclick=showSupplies;$('idlebutton').onclick=showIdle;$('skill').onclick=useSkill;
$('home').onclick=()=>{if(!paused)mode==='mine'?returnTown(true,true):showTown()};$('mapbutton').onclick=showMap;$('objectiveButton').onclick=()=>returnSummary&&canContinue()?showReturnResult():showFieldStatus();$('auto').onclick=()=>{save.settings.auto=!save.settings.auto;persist();updateUI();toast(save.settings.auto?'가까운 광석을 자동으로 채굴합니다.':'자동 채굴을 껐습니다. 광석을 직접 선택해 채굴하세요.')};$('pause').onclick=()=>{if(openPanel)return;manualPause=true;openSheet('pause','잠시 쉬어 가세요','<p class="intro">이동과 배터리 소모가 멈췄습니다.</p><button class="primary" id="resumeButton">계속 탐험하기</button>');$('resumeButton').onclick=()=>{manualPause=false;closeSheet()}};
let pressedStrike=false;
$('interact').onclick=e=>{
 if(pressedStrike&&e?.detail){pressedStrike=false;return}
 pressedStrike=false;interact();
};
$('interact').addEventListener('pointerdown',e=>{
 pressedStrike=false;
 if(!paused&&mode==='mine'&&!bagFull()&&!nearest()&&strikeReady()){
  pressedStrike=strongStrike();syncStrikeMeter();return;
 }
 if(mode==='mine'&&!paused&&!bagFull()&&!nearest()&&!strikeReady()&&!aimedOre()){route=[];goal=null;actionHeld=true;e.currentTarget.setPointerCapture?.(e.pointerId)}});for(const ev of ['pointerup','pointercancel','lostpointercapture'])$('interact').addEventListener(ev,()=>actionHeld=false);
function down(e){
 if(paused||input||e.button>0||e.target!==cv)return;
 e.preventDefault();route=[];goal=null;recentMiningHit=null;
 const r=cv.getBoundingClientRect(),cx=e.clientX-r.left,cy=e.clientY-r.top;
 const camera=renderedCamera??{...cam,zoom,screenX:vw/2,screenY:vh/2};
 const tap={x:camera.x+(cx-camera.screenX)/camera.zoom,y:camera.y+(cy-camera.screenY)/camera.zoom};
 input={id:e.pointerId,slop:mode==='mine'&&e.pointerType==='touch'?18:11,x:e.clientX,y:e.clientY,cx,cy,dx:0,dy:0,drag:false,tap,pressed:glintActive()?glint:null,at:elapsed};
 try{cv.setPointerCapture(e.pointerId)}catch{}
}
function pointerMove(e){if(!input||input.id!==e.pointerId)return;const dx=e.clientX-input.x,dy=e.clientY-input.y;if(input.drag||Math.hypot(dx,dy)>input.slop){input.drag=true;input.dx=dx;input.dy=dy;$('joy').style.display='block';$('joy').style.left=input.cx-48+'px';$('joy').style.top=input.cy-48+'px';const len=Math.hypot(dx,dy),s=Math.min(30,len)/(len||1);$('joy').firstElementChild.style.transform=`translate(${dx*s}px,${dy*s}px)`}}
function up(e){
 if(!input||e.pointerId!==input.id)return;
 const {x,y,drag,tap,pressed,at,slop}=input;
 input=null;$('joy').style.display='none';
 if(drag||paused||Math.hypot(e.clientX-x,e.clientY-y)>slop)return;
 if(mode==='town'){
  const b=localGate();
  if(sealFight&&b&&Math.abs(tap.x-b.door.x)<58&&Math.abs(tap.y-b.door.y+37)<56)return timeSeal();
  if(sealFight){sealFight=null;persist()}
  if(b&&Math.abs(tap.x-b.door.x)<=b.w/2&&tap.y>=b.y&&tap.y<=b.door.y+10)showMine();
  else townPath(tap.x,tap.y);
 }
 else tapMine(tap,pressed,at);
}
document.addEventListener('pointerdown',down,{passive:false});document.addEventListener('pointermove',pointerMove,{passive:false});document.addEventListener('pointerup',up);document.addEventListener('pointercancel',e=>{if(input?.id===e.pointerId)resetInput()});cv.addEventListener('lostpointercapture',e=>{if(input?.id===e.pointerId)resetInput()});cv.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;if(e.key==='Escape'){if(openPanel)dismissSheet();else $('pause').click();return}if(paused)return;const k=e.key.toLowerCase();if(k===' '&&['BUTTON','A','SUMMARY'].includes(e.target.tagName))return;if(k==='shift'&&mode==='mine'&&equipItem('feet')?.dash){e.preventDefault();if(!e.repeat)beginDash();return}if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' ','e'].includes(k)){e.preventDefault();if(k===' '||k==='e'){if(!e.repeat)interact()}else{keys.add(k);route=[];goal=null}}});document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function suspend(){persist();resetInput();if(!paused){manualPause=true;openSheet('pause','탐험 일시정지','<p class="intro">자리를 비운 동안 배터리는 소모되지 않습니다.</p><button class="primary" id="resumeButton">이어서 플레이</button>');$('resumeButton').onclick=()=>{manualPause=false;closeSheet()}}}document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});window.addEventListener('blur',suspend);window.addEventListener('pagehide',persist);
function updateNavCount(panel,count){
 const badge=$(panel+'Count');
 badge.hidden=!count;
 badge.textContent=count||'';
}
function updateStreak(){
 const line=$('relayLine'),show=mode==='mine'&&!!(glintActive()||relayLock||relayCount);
 line.hidden=!show;
 if(show)line.textContent='금맥 '+(relayCount<3?relayCount+' / 3':relayCount+'연속');
 const meter=$('streak'),active=mode==='mine'&&(combo>0||feverLeft>0||show);
 meter.hidden=!active;
 if(!active)return;
 const fever=feverLeft>0;
 const start=combo<10?0:combo<25?10:Math.floor(combo/25)*25;
 const next=combo<10?10:combo<25?25:start+25;
 const fill=fever?feverLeft/feverDuration():(combo-start)/(next-start);
 meter.classList.toggle('fever',fever);
 $('streakBar').style.width=clamp(fill*100,0,100)+'%';
 $('streakLabel').textContent=fever?`피버 ${Math.ceil(feverLeft)}초${area==='opal'?' / XP 2배':''}`:`콤보 피버까지 ${next-combo}개`;
}
function fieldHint(){
 if(mode!=='mine')return '';
 if(bagFull())return '가방 가득 / 마을 귀환 시 '+num(worth())+'G 판매';
 if(glintActive())return '금빛 원을 누르세요! '+(relayCount+1)+'연속 도전 / +'+num(glintReward(glint.target))+'G';
 if(!near&&strikeReady())return '초록 구간에 강타! 정밀 피버까지 '+(3-runReport.perfect%3)+'회';
 if(relayLock&&!route.length&&!near)return '상단 목표를 눌러 금빛 광석으로 돌아가세요';
 if(glintQueued&&!route.length&&!near)return (relayCount?relayCount+'연속 유지 중':'금맥 탐색 중')+' / '+(relayGuide?goldDirection(relayGuide)+' 통로로 이동하세요':'새 광석을 찾아보세요');
 if(!near&&!route.length&&treasureId&&floorOreMined>=3){
  const q=treasurePoint();
  if(q&&q.known)return '보물 광맥 '+q.left+'칸 남음 / 지도에서 위치 확인';
 }
 if(near||route.length||save.owned.includes('ironpick')||save.equipped.tool!=='pick'||!runMined||energy<20||bag.reduce((a,b)=>a+b,0)>=bagMax())return '';
 const first=quests.find(q=>q.id==='first'),tool=items.find(i=>i.id==='ironpick');
 if(power(tool)<=power())return '';
 if(save.total<first.goal)return '첫 의뢰 보상까지 광물 '+(first.goal-save.total)+'개';
 const claimable=!save.claims.includes(first.id);
 const gap=tool.cost-save.coins-worth()-(claimable?first.reward:0);
 if(gap>0)return '강철 곡괭이까지 '+num(gap)+'G';
 return claimable?'귀환 후 의뢰 보상으로 강철 곡괭이 구입 가능':'귀환하면 강철 곡괭이 구입 가능';
}
function updateUI(){$('playerTitle').textContent=save.nickname||'깊은산 채굴기';updateStreak();updateDashButton();updateMiningReadout();near=nearest();$('app').dataset.mode=mode;$('coins').textContent=num(save.coins);$('area').textContent=mode==='town'?`지상 기지 / ${VERSION}`:`${areaInfo().name} / 지하 ${floor}층`;$('energyText').textContent=Math.ceil(energy)+'%';$('energyBar').style.width=energy+'%';$('energyBar').style.background=energy<20?'#e59176':'#91d4ad';const count=bag.reduce((a,b)=>a+b,0);$('bagText').textContent=count+' / '+bagMax();$('bagBar').style.width=count/bagMax()*100+'%';$('level').textContent=level();const lv=level(),xpStart=xpAt(lv),xpNext=xpAt(lv+1);$('xpBar').style.width=clamp((save.xp-xpStart)/(xpNext-xpStart)*100,0,100)+'%';$('xpText').textContent=`Lv.${lv} / 남은 스탯 ${freePoints()}P / ${num(xpNext-save.xp)} XP 남음`;$('skill').textContent=skillCharge>=100?skillInfo()[0]+(skillCharge>100?' '+Math.floor(skillCharge)+'%':'!'):`${skillInfo()[0]} ${Math.floor(skillCharge)}%`;$('skill').disabled=mode!=='mine'||skillCharge<100;$('skill').style.display=mode==='mine'?'block':'none';$('skill').classList.toggle('ready',skillCharge>=100);updateNavCount('stats',freePoints());$('home').textContent=mode==='mine'?'마을 귀환':'기지 안내';$('auto').classList.toggle('on',save.settings.auto);$('auto').setAttribute('aria-pressed',String(save.settings.auto));$('autoState').textContent=save.settings.auto?'켜짐':'꺼짐';const readyHit=!!(!near&&strikeReady()&&count<bagMax());$('interact').classList.toggle('strike',readyHit);const actionLabel=sealFight?(sealWindow()?'정밀 ×3':sealFight.charged?'정밀 성공':'자동 타격'):canContinue()?'바로 이어가기':readyHit?(perfectReady()?'정밀 ×5':'강타 ×3'):near?.action||(mode==='town'?'마을 지도':count>=bagMax()?'판매 후 귀환':'채굴');if($('interact').textContent!==actionLabel)$('interact').textContent=actionLabel;const ready=readyQuests().length+Number(save.total>=repeatGoal().target);updateNavCount('quest',ready);$('objectiveText').textContent=mode==='town'?(sealFight?sealFight.b.name+' 봉인석 / 남은 체력 '+num(stoneLife(sealFight.b.mine)):returnSummary&&canContinue()?returnHint():near?near.name+' 앞입니다. 아래 버튼으로 이용하세요.':!save.total?'첫 의뢰  /  광물 5개 모으기  100G':affordableHint()):`${goal?.guide?goal.guide+'까지 이동 중':floorObjective()} / ${count>=bagMax()?'가방 가득':energy<20?'배터리 부족':'가방 '+num(worth())+'G'}${feverLeft>0?' / 피버 '+Math.ceil(feverLeft)+'초':combo?' / '+(combo<10?combo+'/10':combo)+'콤보':''}`;$('contextHint').textContent=fieldHint()||(route.length?(goal?.guide?goal.guide+'까지 통로로 이동 중':'목적지로 이동 중 / 드래그하면 직접 조작'):mode==='town'?(sealFight?'초록색에 맞춰 강타 / 이동하면 중단':atGate()?(mineUnlocked(localGate().mine)?'입구를 눌러 탐험을 시작하세요.':'봉인석을 눌러 도전 조건을 확인하세요.'):near?near.name+' 앞입니다.':'금빛 화살표를 따라 걷거나 길을 누르세요.'):near?.id==='stairs'?(floor>=10000?'최대 탐험 깊이입니다.':floorRemaining()?`광석 ${floorRemaining()}곳을 더 캐면 열립니다.`:relayPending()?'갱도 안쪽의 승강기 제어기를 찾으세요.':descentBatteryText()):near?.id==='relay'?'승강기 전원을 켜세요.':near?.id==='sealedCache'?'상자와 연결된 광맥을 확인하세요.':near?.id==='charger'?'필요할 때 충전석을 사용하세요.':near?.id==='cart'?'수수료 없이 일반 광물을 보낼 수 있습니다.':near?.id==='lamp'?'등불을 켜면 45초 동안 시야가 넓어집니다.':wading()?'침수 구간 / 마른 통로를 이용하면 빨라집니다.':'광석은 탭, 이동은 드래그');document.querySelector('[data-panel="town"]').classList.toggle('active',mode==='town')}
function rr(x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}}
function ellipse(x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function poly(points,fill,stroke){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
function label(text,x,y,color='#eae8cf',size=12){c.font=`600 ${size}px system-ui`;c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y)}

function pixelSprite(name,x,y,w,h,alpha=1){return window.DeepminePixelArt?.draw(c,name,x,y,w,h,alpha)===true}
// Town sprites use 3px blocks and a shared twilight palette.
const lampPosts=[[488,583],[620,554],[701,413],[751,507],[785,408],[965,408],[321,418],[465,275],[315,821],[765,780],[600,768]];
function block(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function workShed(x,y){
 c.save();c.translate(x,y);c.scale(3,3);
 const ink='#111a2d',beam='#402e3d',oak='#995441',brass='#f1ac54';
 block(-25,-29,50,29,ink);
 for(let i=0;i<9;i++)block(-23,-28+i*3,46,2,i%2?oak:'#79433e');
 for(const dx of [-24,-9,7,21]){
  block(dx,-31,4,29,beam);block(dx,-30,1,25,'#d48852');
  block(dx-1,-4,6,4,'#22273c');block(dx,-4,4,1,'#839aaa');
 }
 for(const dx of [-20,11]){
  block(dx,-20,9,12,ink);block(dx+1,-19,7,9,brass);
  block(dx+1,-17,7,5,'#ffe69c');block(dx+4,-20,1,11,beam);block(dx,-15,9,1,beam);
  block(dx-1,-9,11,2,'#bd7451');
 }
 block(-6,-19,12,18,ink);block(-5,-18,10,16,'#254455');
 for(let i=-4;i<5;i+=3)block(i,-18,1,15,'#39777b');
 block(2,-10,2,2,brass);block(-8,-2,16,2,'#697685');
 block(-10,0,20,2,'#383b50');
 block(12,-50,8,17,ink);block(13,-49,5,12,'#825953');
 block(11,-51,10,3,'#1d2538');block(12,-51,8,1,'#a18b79');
 for(let i=0;i<9;i++){
  const w=17+Math.floor(i*1.6),v=-46+i*2;
  block(-w-1,v,2*w+2,4,ink);block(-w,v,2*w,2,['#52748a','#44637b','#334a69'][Math.floor(i/3)]);
  for(let j=-w+2+i%2*2;j<w-2;j+=5)block(j,v,3,1,'#679299');
 }
 block(-30,-28,60,2,beam);block(-30,-28,60,1,'#dc9554');
 for(let i=0;i<11;i++){
  const w=2+i;block(-w-1,-54+i*2,w*2+2,3,ink);block(-w,-54+i*2,w*2,2,i<6?'#508088':'#32536b');
 }
 block(-7,-34,14,10,ink);block(-6,-33,12,8,'#855343');
 for(let i=-5;i<=5;i++){
  const d=Math.floor(Math.sqrt(30-i*i));block(-d,i-34,d*2+1,1,ink);
  if(d>1)block(-d+1,i-34,d*2-1,1,'#ffda85');
 }
 block(0,-38,1,5,beam);block(0,-34,3,1,beam);
 c.restore();
}
function townScenery(noise){
 // Straight sleepers and paired rails lead from the crossroads to the gate.
 const dx=314,dy=-123,len=Math.hypot(dx,dy);
 c.save();c.translate(555,520);c.rotate(Math.atan2(dy,dx));
 for(let j=0;j<len;j+=15){
  block(j,-17,7,36,'#2b2232');block(j,-17,5,34,'#754a3c');block(j,-16,2,32,'#b2744e');
 }
 for(const v of [-11,10]){
  block(0,v,len,5,'#172137');block(0,v,len,3,'#77758a');block(0,v,len,1,'#c8bdb0');
  for(let j=0;j<len;j+=30)block(j,v,2,3,'#414055');
 }
 c.restore();
 for(let side of [-1,1]){
  poly([[868+side*10,390],[868+side*14,390],[878+side*13,397],[870+side*8,403]],'#9aa7ad','#233248');
 }
 for(let i=0;i<94;i++){
  const x=35+noise(i,207)*(townWidth-70),y=8+noise(i,67)*1035;
  if(y<94||y>1040||x>64&&x<townWidth-64&&y<1000||buildings.some(b=>Math.abs(x-b.door.x)<115&&Math.abs(y-b.door.y)<113))continue;
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(2,2);
  block(-3,-13,6,14,'#171d2c');
  for(let tier=0;tier<3;tier++)for(let j=0;j<6;j++){
   const w=j*2+1+tier,v=-45+10*tier+j*3;
   block(-w,v,w*2,5,'#101f32');block(-w,v,w*2-2,3,'#1f4651');
   block(-w,v,w,2,tier===0?'#477277':'#316160');
  }
  c.restore();
 }
 for(const [x,y] of [[304,654],[670,288],[625,719],[390,725],[225,554],[831,912],[720,204]]){
  quartzCluster(x,y);
 }
 for(const [x,y] of [[364,396],[708,698],[1006,390],[113,799]]){
  oakBarrel(x,y);
 }
 // The direction board at spawn points along the branch line.
 block(655,561,7,45,'#201a29');block(656,562,3,42,'#af6a43');
 poly([[634,562],[678,562],[689,572],[678,582],[634,582]],'#704033','#151a2c');
 block(635,564,42,2,'#d98b49');label('광산',658,577,'#ffe1a0',11);
 for(const [x,y] of lampPosts){
  ellipse(x,y,12,4,'#101a2c88');
  block(x-4,y-46,8,46,'#121a2b');block(x-2,y-43,3,40,'#926445');
  block(x-7,y-6,14,6,'#223049');block(x-6,y-6,12,2,'#78929c');
  block(x-8,y-55,16,19,'#162137');block(x-10,y-54,20,3,'#172033');
  block(x-5,y-51,10,12,'#ffa04e');block(x-3,y-50,6,9,'#ffedab');
  block(x-5,y-58,10,3,'#aa7150');block(x-2,y-61,4,3,'#ffd16c');
  const glow=c.createRadialGradient(x,y-43,2,x,y-43,68);
  glow.addColorStop(0,'#ffbd555e');glow.addColorStop(1,'#ff944000');
  block(x-68,y-111,136,136,glow);
 }
}
function townLights(){
 if(!save.settings.effects||save.settings.eco)return;
 c.save();
 for(const [x,y] of lampPosts){
  if(Math.abs(x-cam.x)>vw/zoom/2+60||Math.abs(y-cam.y)>vh/zoom/2+90)continue;
  const t=animationTime*1.5+x;
  c.globalAlpha=.65+.3*Math.sin(t*3);block(x-3,y-49,6,8,'#fffcd2');
  for(let i=0;i<3;i++){
   const a=t+i*2;c.globalAlpha=.38+.36*Math.sin(a);
   block(Math.round(x+Math.cos(a)*26),Math.round(y-20+Math.sin(a*1.7)*17),3,3,'#ffe395');
  }
 }
 c.restore();
}
function gateMarker(){
 const dest=gates.find(g=>g.id===goal?.building)||localGate()||entranceFor(save.lastMine);
 const dx=dest.door.x-p.x,dy=dest.door.y-p.y,angle=Math.atan2(dy,dx);
 const pulse=save.settings.effects?Math.sin(animationTime*4)*2:0;
 c.save();
 if(localGate()===dest){
  c.strokeStyle='#ffdf89';c.lineWidth=2;c.beginPath();c.ellipse(dest.door.x,dest.door.y+4,26+pulse,9,0,0,Math.PI*2);c.stroke();
 }else{
  const radius=55+pulse;
  c.translate(p.x+Math.cos(angle)*radius,p.y-12+Math.sin(angle)*radius);c.rotate(angle);
  poly([[-10,-10],[12,0],[-10,10],[-5,0]],'#ffbf51','#171c31');
  poly([[-7,-7],[9,0],[-4,-1]],'#fff4b3');
 }
 c.restore();
}
function townGarden(x,y,mirror){
 c.save();c.translate(x,y);c.scale(mirror?-2:2,2);
 ellipse(0,1,19,4,'#10172980');
 for(const [u,v,r] of [[-10,-5,7],[0,-8,9],[10,-4,6]]){
  for(let j=-r;j<=r;j++){
   const w=Math.floor(Math.sqrt(r*r-j*j));
   block(u-w-1,v+j,w*2+2,1,'#122537');
   block(u-w,v+j,w*2,1,j< -r/2?'#408477':j<1?'#265f59':'#1b404c');
   if(j%3===0&&w>3)block(u-w+1,v+j,3,1,'#6bada0');
  }
 }
 for(const [u,v] of [[-12,-7],[5,-5],[1,-12],[-8,-3],[12,-6]]){
  block(u-1,v,3,1,'#d27481');block(u,v-1,1,3,'#ffaaa1');block(u,v,1,1,'#ffe6a5');
 }
 c.restore();
}
function quartzCluster(x,y){
 c.save();c.translate(x,y);c.scale(2,2);
 ellipse(0,0,14,4,'#101c3077');
 for(const [i,h] of [[-7,11],[7,14],[0,20]]){
  const v=i===0?0:Math.sign(i)*3;
  poly([[i-4,0],[i+v-4,5-h],[i+v,-h],[i+v+4,5-h],[i+4,0]],'#4166a3','#15273e');
  poly([[i-3,-2],[i+v-3,5-h],[i+v,1-h],[i,0]],'#72cdeb');
  poly([[i+v-3,5-h],[i+v,1-h],[i+v+3,5-h],[i+v,7-h]],'#ccfaff');
 }
 for(const [u,v] of [[-11,1],[-5,0],[1,2],[7,0]]){
  block(u,v-3,6,4,'#35465c');block(u,v-3,5,1,'#728297');
 }
 c.restore();
}
function oreWagon(x,y){
 c.save();c.translate(x,y);c.scale(2,2);
 ellipse(0,2,18,4,'#0a142777');
 for(const u of [-9,9]){
  ellipse(u,0,4,4,'#101929');ellipse(u,0,3,3,'#536078');block(u-1,-1,2,2,'#f5b361');
 }
 for(const [u,v] of [[-12,-17],[-5,-20],[2,-18],[7,-16]]){
  block(u,v,6,6,'#364660');block(u,v,5,2,'#8aaac5');
 }
 poly([[-15,-14],[15,-14],[12,-3],[-12,-3]],'#794039','#12192d');
 block(-15,-14,30,2,'#e6a051');block(-12,-9,24,2,'#b26742');
 for(const u of [-11,8]){block(u,-13,3,10,'#242e44');block(u,-12,2,8,'#697a93')}
 c.restore();
}
function drawSeal(b){
 const m=b.mine,t=sealFlash?.b===b?clock-sealFlash.at:10;
 const pulse=save.settings.effects?Math.max(0,1-t/.23):0;
 if(mineUnlocked(m)){
  if(t<.72&&save.settings.effects&&sealFlash.broken){
   c.save();c.translate(b.door.x,b.door.y-44);c.globalAlpha=1-t/.72;
   for(let i=0;i<14;i++){
    const a=i*2.4,d=(36+i*7)*t;
    c.save();c.translate(Math.cos(a)*d,Math.sin(a)*d-90*t+210*t*t);
    c.rotate(a+t*9);block(-3,-4,7,9,i%3?b.accent:'#fff3bd');c.restore();
   }
   c.restore();
  }
  return;
 }
 const active=sealFight?.b===b,life=stoneLife(m),ratio=life/m.sealHP;
 const color=sealDamage(m)?'#ffda79':'#dd93ff';
 c.save();c.translate(b.door.x,b.door.y-27);
 ellipse(0,1,24,5,'#11142ac7');
 c.translate(pulse*Math.sin(t*62)*5,0);
 poly([[-21,0],[-19,-35],[-11,-46],[3,-52],[17,-39],[21,-3],[14,1]],'#29293e','#0e1224');
 poly([[-17,-32],[-10,-44],[2,-48],[9,-36],[6,-8],[-18,-4]],pulse>.5?'#b0acc8':'#666580');
 poly([[2,-48],[16,-37],[18,-9],[6,-6],[9,-36]],'#464568');
 poly([[-17,-32],[-10,-44],[2,-48],[-5,-37]],'#9c99b8');
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  for(let i=0;i<4;i++){block(i*6,-23-i*2,7,6,'#191a2b');block(1+i*6,-22-i*2,5,2,'#bd9868')}
  c.restore();
 }
 poly([[0,-39],[12,-24],[0,-9],[-12,-24]],'#1a1c34',color);
 poly([[0,-34],[6,-24],[0,-14],[-6,-24]],color);
 poly([[0,-33],[0,-17],[-5,-24]],'#fff5d6');
 for(let i=0;i<3;i++)if(ratio<.8-.27*i){
  c.save();c.translate(0,-23);c.rotate(i*2.12+.33);
  poly([[0,-8],[1,-16],[-4,-19],[-1,-25],[-2,-19],[4,-16]],color);c.restore();
 }
 if(active||localGate()===b){
  rr(-51,-76,102,20,5,'#151729f9','#ac9fc0');
  block(-48,-73,96*ratio,14,'#8d395c');
  label(num(life)+' / '+num(m.sealHP),0,-62,'#fff6df',11);
  if(active){
   rr(-48,-92,96,12,4,'#101624','#776e82');
   block(-4,-90,34,8,'#4cc39b');
   block(-46+90*(1-sealFight.wait/(sealFight.span||1)),-92,3,12,'#fff6d1');
  }
 }
 c.restore();
}
function pixelTownScene(){
 c.fillStyle='#253b45';c.fillRect(0,0,townWidth,1050);
 // Paint uninterrupted terrain in world coordinates. The town scene is cached.
 const noise=(i,salt)=>{
   let n=Math.imul(i+1,0x9e3779b1)^Math.imul(salt,0x85ebca6b);
   n=Math.imul(n^(n>>>16),0x7feb352d);
   n=Math.imul(n^(n>>>15),0x846ca68b);
   return ((n^(n>>>16))>>>0)/4294967296;
 };
 for(let i=0;i<270;i++){
   const x=noise(i,9)*townWidth,y=noise(i,113)*1050;
   const radius=26+noise(i,211)*77;
   const patch=c.createRadialGradient(x,y,0,x,y,radius);
   patch.addColorStop(0,i%2?'#56886e48':'#09112d64');patch.addColorStop(1,'#253b4500');
   block(x-radius,y-radius,radius*2,radius*2,patch);
 }
 const paths=[
   [[977,560],[1110,596],[1225,575],[1675,575],[2125,575]],
   [[875,395],[1107,395],[1120,277],[2125,277]],
   [[1110,596],[1110,879],[2125,879]],
   [[1336,277],[1336,879]],[[1786,277],[1786,879]],[[2011,277],[2011,879]],
   [[126,600],[249,567],[358,493],[550,520]],
   [[977,560],[839,528],[705,472]],[[702,970],[595,928],[532,820]],
   [[550,973],[532,820],[568,625],[550,520],[535,280]],
   [[550,520],[705,472],[875,395]],[[550,520],[390,505],[245,425]],
   [[550,740],[684,768],[840,785]],[[550,740],[393,794],[230,830]]
 ];
 c.save();c.lineCap='round';c.lineJoin='round';
 for(const [width,color] of [[104,'#172d38'],[94,'#3a4954'],[78,'#645762'],[55,'#79625d']]){
   c.lineWidth=width;c.strokeStyle=color;c.beginPath();
   for(const path of paths){
     c.moveTo(...path[0]);
     for(let i=1;i<path.length-1;i++){
       const [x,y]=path[i],[nx,ny]=path[i+1];
       c.quadraticCurveTo(x,y,(x+nx)/2,(y+ny)/2);
     }
     c.lineTo(...path.at(-1));
   }
   c.stroke();
 }
 c.restore();
 for(let i=0;i<1750;i++){
   const x=Math.round(noise(i,87)*550)*2,y=Math.round(noise(i,271)*525)*2;
   c.fillStyle=i%2?'#eed39c38':'#26372738';
   c.fillRect(x,y,2+Math.floor(noise(i,505)*3),i%5===0?2:1);
 }
 for(const path of paths)for(let j=1;j<path.length;j++){
   const [ax,ay]=path[j-1],[bx,by]=path[j],dx=bx-ax,dy=by-ay;
   const length=Math.hypot(dx,dy);
   for(let distance=12;distance<length;distance+=13){
    const t=distance/length,seed=j*271+Math.floor(distance);
    for(const side of [-1,1]){
     const offset=side*(30+noise(seed,side+8)*17);
     const x=ax+dx*t-dy/length*offset,y=ay+dy*t+dx/length*offset;
     if(paths.some(other=>other!==path&&other.slice(1).some(([px,py],k)=>{
      const [sx,sy]=other[k],vx=px-sx,vy=py-sy;
      const u=clamp(((x-sx)*vx+(y-sy)*vy)/(vx*vx+vy*vy),0,1);
      return Math.hypot(x-sx-u*vx,y-sy-u*vy)<47;
     })))continue;
     c.fillStyle=noise(seed,side+17)>.48?'#d1b28790':'#78674c88';
     c.fillRect(Math.round(x/2)*2,Math.round(y/2)*2,2+Math.floor(noise(seed,side+4)*5),2);
    }
   }
 }
 for(let i=0;i<235;i++){
   const x=noise(i,333)*townWidth,y=noise(i,561)*1050;
   const onPath=paths.some(path=>path.slice(1).some(([bx,by],j)=>{
     const [ax,ay]=path[j],dx=bx-ax,dy=by-ay;
     const t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1);
     return Math.hypot(x-ax-t*dx,y-ay-t*dy)<63;
   }));
   if(onPath||buildings.some(b=>x>b.x-15&&x<b.x+b.w+15&&y>b.y-15&&y<b.y+b.h+15))continue;
   landscapeDetail(x,y,i%9===0?'flowers':i%7===0?'rock':'grass',.5+noise(i,651)*.7);
 }
 for(const [x,y] of [[441,431],[441,655],[706,616],[743,369],[812,966],[395,906],[370,277],[1000,649],[180,608]]){
  townGarden(x,y,x<550);
 }
 // Place clusters outside the walking lanes and keep the cabin doors clear.
 for(const b of gates.filter(g=>g.x>1100)){
  const {x,y}=b.door;
  for(let i=0;i<12;i++){
   const side=i%2?1:-1;
   landscapeDetail(x+side*(76+noise(i,x)*19),y-30-noise(i,y)*100,i%3===0?'flowers':i%4===0?'grass':'rock',.7+noise(i,y)*.65);
  }
  for(let j=0;j<5;j++){block(x-21,y-21+j*7,42,4,'#362e36');block(x-19,y-21+j*7,38,2,'#987259')}
  for(const dx of [-13,11])block(x+dx,y-22,3,36,'#b2aa98');
 }
 for(const [cx,cy] of [...gates.filter(g=>g.x>1100).flatMap(b=>[[b.door.x-76,b.door.y-107],[b.door.x+70,b.door.y-111]]),[118,211],[307,138],[416,358],[658,399],[875,160],[990,173],[111,681],[426,961],[987,911],[611,124]]){
  for(const [ox,oy,scale] of [[0,0,2.3],[-28,11,1.5],[28,16,1.8]]){
   if(cy+oy<scale*46||cx>1100&&ox!==0)continue;
   c.save();c.translate(Math.round(cx+ox),Math.round(cy+oy));c.scale(scale,scale);
   ellipse(0,-2,15,4,'#0d1a2a90');
   block(-2,-13,4,12,'#362838');block(-1,-8,2,6,'#8c5e51');
   for(let k=2;k>=0;k--)for(let j=0;j<7;j++){
    const w=1+j*2+k,v=-45+k*9+j*2;
    block(-w,v,w*2,4,'#112236');block(-w+1,v,w*2-2,2,k===2?'#1d4448':'#225457');
    block(-w+1,v,Math.max(1,w-1),2,k===0?'#55897a':'#3e7166');
   }
   c.restore();
  }
 }
 townScenery(noise);
 for(const [x,y] of [[110,403],[128,397],[947,796],[637,265]])oakBarrel(x,y);
 oreWagon(655,671);
 townGarden(342,610,false);
 // Bunting over the market walk, clear of the central rail.
 for(const [x,y] of [[601,783],[753,563]]){
  for(const edge of [0,132]){
   block(x+edge-3,y-70,7,73,'#302439');block(x+edge-1,y-70,3,70,'#ac7650');
   block(x+edge-4,y-73,9,6,'#efc680');
  }
  for(let j=0;j<=132;j++){
   const h=y-66+Math.round(14*Math.sin(j*Math.PI/132));
   block(x+j,h,1,2,'#dfae74');
   if(j%18===12)poly([[x+j-6,h+1],[x+j+6,h+1],[x+j,h+15]],['#d87561','#55c4ad','#edbd62'][Math.floor(j/18)%3],'#382536');
  }
 }


}
const townResidents=[[350,470,false],[853,807,false],[330,884,true]];
// Self-contained scenery. Every facade fits the cached 240 x 210 frame.
function villageStall(x,y,id){
 c.save();c.translate(x,y);c.scale(3,3);
 const ink='#101a30',wood='#744034',oak='#ba7045',gold='#ffce76',stone='#586276';
 const smith=id==='gear',market=id==='market';
 ellipse(0,-1,34,5,'#0b16298c');
 block(-28,-30,56,30,ink);
 for(let j=0;j<8;j++){
  block(-26,-28+3*j,52,2,smith?'#384257':j%2?'#663c36':'#804439');
 }
 block(-29,-4,58,4,ink);block(-28,-4,56,2,stone);
 for(const u of [-27,23]){
  block(u,-30,4,28,wood);block(u,-29,1,25,oak);
  for(const v of [-24,-6]){block(u-1,v,6,3,ink);block(u,v,4,1,'#96a2ad')}
 }
 if(smith){
  block(12,-51,12,28,ink);block(13,-50,10,26,stone);
  for(let j=0;j<4;j++){block(13,-49+j*4,10,1,'#2c293b');block(15+j%2*4,-48+j*4,1,3,'#303447')}
  block(10,-54,16,5,ink);block(11,-53,14,2,'#8994a2');
  block(-18,-24,30,20,ink);block(-15,-22,24,16,'#7a3433');
  for(let j=0;j<4;j++){
   for(const u of [-19,7]){block(u,-20+4*j,6,3,stone);block(u,-20+4*j,6,1,'#9a8490')}
  }
  for(let j=0;j<10;j++){
   const w=8-Math.floor(j*.72);
   block(-3-w,-7-j,w*2,1,j>6?'#ee5b28':j>3?'#ffa135':'#fff3a4');
   if(j<5)block(-10+j,-11-j,2,1,'#ff8031');
  }
  block(-14,-6,22,3,ink);block(-13,-6,20,1,'#fc9759');
  block(9,-10,14,10,wood);block(10,-9,3,9,oak);
  poly([[4,-16],[25,-16],[25,-12],[21,-12],[20,-9],[12,-9],[12,-12],[7,-13]],'#657489',ink);
  block(5,-16,20,1,'#c5d3d6');
 }else if(market){
  block(-20,-23,40,17,ink);
  for(let j=0;j<6;j++){
   const u=-17+j*6,h=[7,10,5,7,11,8][j];
   poly([[u,-10],[u,-10-h],[u+2,-12-h],[u+4,-10-h],[u+4,-10]],['#71e8c9','#7abcf9','#ffc65b'][j%3]);
   block(u,-10-h,1,h-1,'#e1faff');
  }
  block(-25,-11,50,9,wood);block(-26,-11,52,2,oak);block(-25,-11,50,1,gold);
  for(const u of [-23,-8,7]){block(u,-8,14,5,'#995339');block(u+1,-7,3,1,gold)}
 }else{
  block(-21,-24,42,19,ink);block(-20,-23,40,17,'#79503b');
  for(const [u,v,h] of [[-18,-20,10],[-6,-22,14],[7,-19,11]]){
   block(u,v,10,h,'#f1cf8c');block(u+4,v,2,2,'#ac4537');
   for(let l=3;l<h-2;l+=2)block(u+2,v+l,6,1,'#b5895e');
  }
  block(-24,-5,48,2,oak);
 }
 // Sloped roof with copper flashing and a striped pelmet at the trading post.
 for(let j=0;j<8;j++){
  const w=20+Math.floor(1.6*j),v=-43+j*2;
  block(-w-1,v,w*2+2,4,ink);
  block(-w,v,w*2,2,(smith?['#59677b','#44485c']:market?['#b34e43','#943847']:['#367672','#225158'])[j<4?0:1]);
  for(let u=-w+1;u<w-3;u+=5)block(u,v,3,1,smith?'#81869b':market?'#ff9862':'#51a695');
 }
 block(-21,-45,42,3,ink);block(-20,-44,40,1,gold);
 block(-31,-27,62,2,wood);block(-31,-27,62,1,oak);
 if(market)for(let j=0;j<9;j++){
  const u=-27+6*j,col=j%2?'#ffe7b5':'#e5604c';
  block(u,-33,6,10,col);block(u+1,-23,4,1,col);block(u,-26,6,1,j%2?'#dca474':'#aa4236');
 }
 for(const side of [-1,1]){
  const u=26*side;block(u-3,-22,6,10,ink);block(u-2,-20,4,6,'#ed8d38');block(u-1,-19,2,4,'#fff0a2');
 }
 if(smith){
  block(-6,-41,12,12,ink);block(-5,-40,10,10,wood);
  poly([[-4,-32],[2,-38],[4,-36],[-2,-30]],gold);poly([[-4,-38],[-2,-40],[4,-34],[2,-32]],'#ffdd8c');
 }else if(!market){
  poly([[-5,-45],[8,-42],[-5,-38]],'#ffc457',ink);block(-6,-46,2,12,wood);
 }
 c.restore();
}
function oakBarrel(x,y){
 c.save();c.translate(x,y);c.scale(2,2);ellipse(0,0,9,2,'#132033');
 block(-8,-17,16,16,'#161932');block(-7,-16,14,14,'#793c32');
 for(let u=-6;u<6;u+=4)block(u,-16,2,14,'#bc7044');
 for(const v of [-14,-6]){block(-8,v,16,3,'#273047');block(-7,v,12,1,'#8e99a4')}
 ellipse(0,-17,8,3,'#241b29');ellipse(0,-17,7,2,'#e18d4d');ellipse(0,-17,5,1,'#875138');c.restore();
}
function minePortal(x,y){
 c.save();c.translate(x,y);c.scale(3,3);
 const ink='#121729',timber='#60383a',copper='#c57144';
 // Stepped slate buttresses surround a recessed tunnel.
 ellipse(0,-1,37,6,'#09172b88');
 for(let j=0;j<10;j++){
  const width=34-Math.floor(j*j*.22),v=-5-j*5;
  block(-width-1,v-1,width*2+2,7,ink);
  for(let u=-width;u<width;){
   const w=Math.min(width-u,9+(j*11+u+40)%8);
   block(u,v,w-1,5,['#45536b','#344457','#526278'][(j+u+42)%3]);
   block(u,v,w-1,1,'#82929e');block(u,v+1,1,3,'#667b8f');u+=w;
  }
 }
 block(-17,-32,34,34,ink);block(-12,-35,24,35,ink);
 block(-11,-29,22,26,'#0b1020');
 for(let i=0;i<4;i++){
  block(-12+i,-9+i*3,24-i*2,2,'#49303b');
  block(-12+i,-9+i*3,24-i*2,1,'#91533a');
 }
 for(const side of [-1,1]){
  const u=side*18-3;
  block(u-1,-35,8,36,ink);block(u,-34,6,33,timber);
  block(u+1,-33,3,31,copper);block(u+1,-32,1,27,'#ffb459');
  for(const v of [-28,-9]){
   block(u-1,v,8,4,'#232b41');block(u,v,6,1,'#8596a2');block(u+2,v+1,2,2,'#edbe6e');
  }
  block(u-2,-4,10,5,ink);block(u-1,-3,8,3,'#516278');
  block(12*side-2,-30,5,9,ink);block(12*side-1,-28,3,6,'#ff963f');block(12*side,-27,1,4,'#fff7a2');
  poly([[side*3,-11],[side*5,-11],[side*9,7],[side*6,7]],'#96a5ad');
 }
 block(-25,-38,50,8,ink);block(-24,-37,48,5,timber);
 block(-24,-37,48,2,copper);block(-22,-37,43,1,'#edaa59');
 block(-10,-41,20,11,ink);block(-9,-40,18,9,'#304355');
 poly([[0,-44],[6,-37],[0,-30],[-6,-37]],'#35bcca',ink);
 poly([[0,-43],[0,-32],[-4,-37]],'#a3ffff');
 c.restore();
 quartzCluster(x-78,y-6);quartzCluster(x+81,y-6);
}
const townSpriteCache=new Map();
function drawAltar(x,y){
 c.save();c.translate(x,y);
 ellipse(0,-2,51,13,'#0e1a2c91');
 for(const d of [-32,32]){
  block(d-6,-43,12,39,'#263851');block(d-4,-43,4,39,'#506282');
  block(d-8,-45,16,6,'#c7985f');block(d-4,-51,8,6,'#a4ffdc');
 }
 for(let i=0;i<3;i++){
  block(-42+i*6,-8-i*7,84-i*12,9,'#283452');
  block(-42+i*6,-8-i*7,84-i*12,3,i===2?'#fed589':'#7082a3');
 }
 const phase=save.settings.effects?animationTime*1.8:0;
 c.translate(0,-49+3*Math.sin(phase));
 for(let i=3;i>0;i--)ellipse(0,0,10+i*7,14+i*7,'#62efde16');
 poly([[0,-22],[15,-3],[0,20],[-15,-3]],'#4abbcc','#d6ffed');
 poly([[0,-21],[-14,-3],[3,-6]],'#dffff5');
 poly([[3,-6],[14,-3],[0,19]],'#576eb1');
 for(let i=0;i<7;i++)block(24*Math.cos(phase+i*2),20*Math.sin(phase*.7+i*2),2,2,'#fff4b2');
 c.restore();
}
function sidePortal(b){
 const water=b.region==='waterGate',fire=b.region==='fireGate',ink='#111a2d';
 const base=cavePalettes[b.mine.id][0],edge=b.mine.theme[1];
 c.save();c.translate(b.door.x,b.door.y-22);c.scale(2,2);
 ellipse(0,0,38,7,'#0d192a91');
 for(let j=0;j<8;j++){
  const w=34-Math.floor(j*j*.36),v=-5-j*5;
  block(-w-1,v-1,w*2+2,6,ink);
  for(let x=-w;x<w;x+=10){
   const width=Math.min(w-x,9);
   block(x,v,width,5,base);block(x,v,width,1,edge);
  }
 }
 block(-14,-26,28,27,ink);block(-9,-31,18,10,ink);
 for(const side of [-1,1]){
  const x=side*17;
  block(x-3,-31,6,32,ink);block(x-2,-29,4,28,edge);
  block(x-4,-29,8,3,b.accent);block(x-4,-5,8,4,'#48556b');
  if(b.mine.id==='grove'){
   for(let j=0;j<2;j++){
    const u=side*(24+j*7),v=-16+j*10;
    block(u-2,v,4,10,ink);block(u-1,v,2,9,'#eed59d');
    block(u-6,v-4,12,6,ink);block(u-4,v-7,8,3,ink);
    block(u-5,v-3,10,4,'#b24d50');block(u-3,v-6,6,4,'#f17a55');
    block(u-2,v-5,2,2,'#ffeda3');block(u+2,v-3,2,2,'#ffeda3');
   }
  }else if(b.mine.id==='fossil'||b.mine.id==='clay'){
   block(x-3,-37,6,7,'#734431');block(x-4,-36,8,2,'#d59761');
   for(let j=0;j<4;j++)block(side*(22+j*2)-2,-25+j*4,5,2,b.accent);
  }else if(water)for(let j=0;j<3;j++)block(side*(24+j*3),-25+j*5,2,24-j*5,j===1?'#def9ff':b.accent);
  else if(fire){
   block(x-4,-45,8,14,ink);block(x-2,-43,4,12,'#ae755c');
   block(x-5,-46,10,3,'#cf936b');block(x-1,-22,2,9,b.accent);
  }else if(b.mine.id==='lantern'){
   block(x-5,-34,10,2,ink);block(x-2,-32,4,5,ink);
   block(x-4,-28,8,10,ink);block(x-3,-27,6,8,'#e8ab4a');block(x-1,-26,2,6,'#fffba6');
  }else for(const k of [0,1]){
   const u=x+side*(7+k*5),v=-27+k*10;
   poly([[u,v],[u+4,-8],[u,0],[u-4,-8]],b.accent,ink);
   poly([[u,v],[u,-2],[u-3,-8]],edge);
  }
 }
 if(water)for(let i=0;i<3;i++)block(-13+i*3,-6+i*3,19,1,b.accent);
 if(fire)for(const side of [-1,1])poly([[side*4,-10],[side*7,-10],[side*11,5],[side*8,5]],'#9c9fa4');
 poly([[0,-42],[6,-35],[0,-28],[-6,-35]],b.accent,ink);block(-1,-39,2,5,'#fff8dc');
 c.restore();
}
function townBuildingArt(b,sign=false){
 if(b.mines&&b!==gate&&!sign)return sidePortal(b);
 if(b.id==='altar'&&!sign)return drawAltar(b.door.x,b.door.y-22);
 const height=b===gate?161:b.id==='inn'?168:b.id==='gear'?169:b.mines?110:b.id==='altar'?70:146;
 const bottom=b.door.y-22,x=b.x+b.w/2,top=bottom-height;
 if(!sign){
  if(!townSpriteCache.has(b.id)){
   const sprite=document.createElement('canvas');sprite.width=240;sprite.height=210;
   const main=c;
   try{c=sprite.getContext('2d');(b===gate?minePortal:b.id==='inn'?workShed:villageStall)(120,175,b.id)}finally{c=main}
   townSpriteCache.set(b.id,sprite);
  }
  c.save();c.imageSmoothingEnabled=false;c.drawImage(townSpriteCache.get(b.id),x-120,bottom-175);c.restore();return
 }
 const ww=Math.max(104,b.name.length*13+(b.mine?45:22));
 const signTop=top;
 rr(x-ww/2,signTop-21,ww,24,3,'#111c31f5',b.accent||'#788ca2');
 label((b.mine?b.number+'  ':'')+b.name,x,signTop-5,'#fff4d4',13);
}
function townActorsDraw(){
 townLights();
 const visible=buildings.filter(b=>Math.abs(cam.x-b.door.x)<vw/zoom/2+135&&Math.abs(cam.y-b.door.y)<vh/zoom/2+240);
 const actors=visible.map(b=>({depth:b.door.y-22,draw:()=>{townBuildingArt(b);if(b.mine)drawSeal(b)}}));
 for(const [base,y,robot] of townResidents){
  const phase=animationTime*.44+base,span=robot?68:52;
  const pace=Math.sin(phase),speed=Math.cos(phase);
  const x=base+span*pace,step=Math.sin(x*.21)*Math.abs(speed);
  ellipse(x,y+9,12,3.5,'#202d2866');
  actors.push({depth:y+9,draw:()=>{
   if(robot){
    c.save();c.translate(Math.round(x),Math.round(y+step*2));c.scale(speed>=0?2:-2,2);
    block(-6,-11,13,13,'#101829');block(-5,-10,11,10,'#647d8f');
    block(-7,-17,15,10,'#101829');block(-6,-16,13,8,'#e49a45');block(-4,-14,11,5,'#1c3544');
    for(const u of [-2,3]){block(u,-13,2,3,'#98ffe6');block(u,-1,3,4,'#142134')}
    block(-3,-6,7,2,'#c9e6d8');block(-1,-20,1,4,'#a1baca');block(-2,-21,3,2,'#ffe694');c.restore();return
   }
   const smith=base<550;
   const drawn=window.DeepmineCharacterRig?.drawFitted?.(c,{
    x,y:y-Math.abs(step)*1.6,time:animationTime+base*.013,effects:save.settings.effects,skin:smith?'granite':'quartermaster',face:speed>=0?1:-1,distance:x,blend:Math.abs(speed),
    gear:smith?{hands:'riggloves'}:{pack:'cargo'},tool:{id:smith?'hammer':'prospectpick'}
   });
   if(!drawn&&!pixelSprite('miner0',x-20,y-39-Math.abs(step)*2,39,48)){
    ellipse(x,y-6,12,15,'#163043');ellipse(x,y-9,10,10,'#e8b986');
    block(x-12,y-23,24,10,'#dda247');block(x-15,y-16,30,4,'#744533');
    block(x-5,y-9,3,4,'#141b29');block(x+3,y-9,3,4,'#141b29');
   }
  }});
 }
 actors.push({depth:p.y+9,draw:playerDraw});
 actors.sort((a,b)=>a.depth-b.depth).forEach(actor=>actor.draw());
 for(const b of visible)townBuildingArt(b,true);
 gateMarker();
}
function landscapeDetail(x,y,kind,size=1){
 c.save();c.translate(x,y);c.scale(size,size);
 if(kind==='grass'||kind==='flowers'){
   poly([[-8,3],[-9,-5],[-4,-2],[-2,-11],[1,-2],[7,-7],[5,3]],'#142f37');
   poly([[-5,2],[-4,-4],[-1,0],[2,-7],[2,1],[6,-3],[4,2]],'#559181');
   if(kind==='flowers'){ellipse(-5,-4,2,2,'#e6cd8a');ellipse(5,-7,2,2,'#ecd6a7')}
 }else{
   ellipse(0,4,12,4,'#111c2d55');
   poly([[-11,2],[-7,-6],[2,-9],[10,-3],[9,4],[-5,6]],'#57606d','#252f3e');
   poly([[-7,-5],[2,-8],[8,-3],[-2,-1]],'#747e85');
 }
 c.restore();
}
function caveDetail(key,x,y){
 if(key==='salt-pool'){
  ellipse(x,y,16,6,'#e7b9aa');ellipse(x,y,13,4,'#708e9b');
  rr(x-6,y-2,8,1,0,'#d6e8db');return;
 }
 if(key==='storm-wire'){
  poly([[x-14,y-4],[x-1,y-2],[x-3,y+2],[x+15,y+1],[x-7,y+6],[x-5,y+1]],'#84c6ed');return;
 }
 if(key==='opal-shard'){
  for(const dx of [-8,0,8])poly([[x+dx-4,y+4],[x+dx,y-(dx?5:11)],[x+dx+3,y+1]],dx?'#cb7871':'#e4bf88','#593d4f');
  return;
 }
 if(key==='clay-ridge'){
  poly([[x-13,y+3],[x-5,y-4],[x+1,y-4],[x+11,y-1],[x+13,y+3]],'#926456','#493744');
  rr(x-7,y,16,1.5,0,'#dc9674');
  return;
 }
 if(key==='vault-bricks'){
  for(const [dx,dy] of [[-12,-4],[-1,-4],[-7,1],[4,1]])rr(x+dx,y+dy,10,4,1,'#8d7b5c','#4a403d');
  return;
 }
 if(key==='jade-fragments'){
  for(const dx of [-8,1,8])poly([[x+dx-4,y+4],[x+dx,y-6+dx*.25],[x+dx+4,y+3]],'#66a296','#334b52');
  return;
 }
 if(key==='canal-bricks'){
  for(let i=0;i<3;i++)rr(x-13+i*9,y-3+(i%2)*3,8,4,1,'#708984','#283e46');
  return;
 }
 if(key==='glow-specks'){
  for(const [dx,dy] of [[-9,2],[0,-6],[9,3]]){
   ellipse(x+dx,y+dy,4,3,'#b6ca633a');
   rr(x+dx-1,y+dy-1,3,2,0,'#d2e681');
  }
  return;
 }
 if(key==='crown-slab'){
  poly([[x-12,y+5],[x-11,y-3],[x-5,y+1],[x,y-7],[x+7,y],[x+11,y-4],[x+12,y+6]],'#805966','#302835');
  rr(x-3,y+1,6,2,0,'#b27986');
  return;
 }
 if(key==='fault-seam'){
  poly([[x-13,y+4],[x-7,y-4],[x-3,y-3],[x+3,y-10],[x+10,y-9],[x+3,y-5],[x-2,y+1],[x-7,y]],'#539eaa');
  rr(x+4,y+1,2,4,0,'#8fcbd1');
  return;
 }
 if(key==='rail-track'){
  for(const xoff of [-6,6])rr(x+xoff,y-27,2,T,0,'#777f87');
  for(const yoff of [-21,-5,11])rr(x-9,y+yoff,20,2,0,'#75594a');
  return;
 }
 if(key==='ember-seam'){
  poly([[x-13,y+5],[x-4,y-6],[x+2,y-4],[x+11,y-10],[x+4,y-1],[x-3,y-2]],'#dc8c50');
  ellipse(x+3,y+5,12,2,'#a54b3538');
  return;
 }
 if(key==='fossil-trace'){
  c.save();c.strokeStyle='#bfb18d';c.lineWidth=2;
  c.beginPath();c.ellipse(x,y,9,5,0,.5,Math.PI*1.85);c.stroke();
  c.beginPath();c.ellipse(x,y,4,2.5,0,.5,Math.PI*1.85);c.stroke();c.restore();
  return;
 }
 const kinds={grassclump:'grass',crystal_decor:'crystal',water:'water',groundrock2:'rock',pillar:'rock',rubble:'rock'};
 const kind=kinds[key];
 if(kind==='crystal'){
   poly([[x-9,y+4],[x-6,y-6],[x-2,y-9],[x+1,y+2],[x+4,y-13],[x+9,y-8],[x+8,y+4]],'#7593ba','#202c43');
 }else if(kind==='water'){
   ellipse(x,y,13,5,'#2c4c62');ellipse(x-2,y-1,6,1,'#638ca0');
 }else if(kind)landscapeDetail(x,y,kind,.75);
}
function drawCaveStairs(x,y){
 ellipse(x,y+11,18,6,'#101822aa');
 poly([[x-17,y-10],[x-11,y-15],[x+12,y-15],[x+17,y-10],[x+15,y+13],[x-15,y+13]],'#6c747d','#202b3b');
 poly([[x-12,y-8],[x+12,y-8],[x+10,y+11],[x-10,y+11]],'#111927');
 for(let i=0;i<5;i++){
  const n=i*4;
  rr(x-9,y-8+n,18,2,0,i<2?'#d6ae70':'#99774e');
 }
 rr(x-11,y-13,3,24,1,'#ad8153','#503b2e');
 rr(x+8,y-13,3,24,1,'#ad8153','#503b2e');
}
function wallMask(x,y){let mask=0;for(const [dx,dy,bit] of [[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]])if(['dirt','rock','ore','bedrock'].includes(tile(x+dx,y+dy)?.k))mask|=bit;return mask}
function wallRelief(x,y,mask,palette){
 const variant=(x*31+y*13)%5;
 c.save();c.translate(x*T,y*T);
 // Facets follow the exposed lip and disappear where two walls connect.
 if(!(mask&4)){
  const edge=T-5;
  poly([[3,edge-8],[14,edge-5],[22,edge-8],[39,edge-7],[39,edge],[22,edge+1],[3,edge]],'#0e162b79');
  c.fillStyle=palette[2]+'61';c.fillRect(6,edge-8,7+variant,2);
  c.fillRect(25,edge-9,6,2);
 }
 const u=6+variant*4,v=8+(x*3+y*7)%12;
 poly([[u,v],[u+4,v-3],[u+12,v-2],[u+8,v+3],[u+1,v+3]],'#0d142441');
 poly([[u,v],[u+4,v-3],[u+12,v-2],[u+5,v]],palette[2]+'63');
 if(variant===1||variant===4)poly([[u-2,v+7],[u+1,v+4],[u+5,v+6],[u+2,v+8]],palette[2]+'40');
 if(!(mask&1))poly([[3,4],[14,2],[23,4],[36,3],[29,7],[13,6],[7,9]],palette[2]+'54');
 c.restore();
}
function connectedWallDraw(x,y,t){
 const xx=x*T,yy=y*T,m=wallMask(x,y);
 const soil=t.k==='dirt'||(t.k==='ore'&&[tile(x-1,y),tile(x+1,y),tile(x,y-1),tile(x,y+1)].some(n=>n?.k==='dirt'));
 const palette=cavePalettes[area]||cavePalettes.meadow;
 const base=palette[1];
 const j=((x*17+y*29)%7)-3;
 const left=m&8?-.45:3,right=m&2?T+.45:T-3,top=m&1?-.45:3,bottom=m&4?T+.45:T-4;
 const points=[
   [left,top],[T*.42,top+(m&1?0:j)],[right,top],
   [right+(m&2?0:j),T*.54],[right,bottom],
   [T*.57,bottom+(m&4?0:j)],[left,bottom],[left+(m&8?0:j),T*.45]
 ];
 c.save();c.beginPath();
 points.forEach(([dx,dy],i)=>i?c.lineTo(xx+dx,yy+dy):c.moveTo(xx+dx,yy+dy));
 c.closePath();c.fillStyle=base;c.fill();
 // A common stone bed keeps joins between ore and soil free of square seams.
 if(soil){
  c.save();c.clip();c.globalAlpha*=.64;
  poly([[xx-2,yy+11],[xx+12,yy+1],[xx+32,yy+4],[xx+44,yy+19],[xx+34,yy+36],[xx+10,yy+41],[xx-2,yy+31]],palette[0]);
  c.restore();
  c.beginPath();points.forEach(([dx,dy],i)=>i?c.lineTo(xx+dx,yy+dy):c.moveTo(xx+dx,yy+dy));c.closePath();
 }
 window.DeepmineReferenceArt?.drawWallTexture?.(c);
 wallRelief(x,y,m,palette);
 const rims=[
   [1,0,1,2,'#bdc7d680',2],[2,2,3,4,'#0e1729ed',3.5],
   [4,4,5,6,'#0e1729ed',4.5],[8,6,7,0,'#bdc7d65c',2]
 ];
 for(const [bit,a,b,d,color,width] of rims){
   if(m&bit)continue;
   c.beginPath();c.moveTo(xx+points[a][0],yy+points[a][1]);
   for(const index of [b,d])c.lineTo(xx+points[index][0],yy+points[index][1]);
   c.lineJoin='round';c.lineWidth=width;c.strokeStyle=color;c.stroke();
 }
 c.restore();
}
const oreArt=[
 // Each mineral has an outline, a shadow plane and a light-facing detail.
 ['copper','-16,6 -13,-5 -6,-10 1,-7 6,-12 13,-8 16,3 11,11 -10,12','-16,6 -5,2 1,4 5,-5 11,-4 16,3 11,11 -10,12','-13,-5 -6,-10 1,-7 -3,-2 -11,1 3,-3 6,-12 13,-8 10,-5'],
 ['iron','-17,5 -9,-6 10,-13 17,-8 16,0 5,10 -11,12','-17,5 -5,4 6,-3 17,-8 16,0 5,10 -11,12','-13,2 -8,-4 10,-11 12,-8 1,-3 -6,0'],
 ['silver','-15,9 -12,-5 -6,-10 -1,-6 4,-15 9,-13 11,-5 16,-1 16,7 7,12 -5,9','-15,9 -5,4 1,4 7,-4 9,-13 11,-5 16,-1 16,7 7,12 -5,9','-12,-5 -6,-10 -1,-6 -6,1 -9,1 1,-5 4,-15 7,-11 4,-3'],
 ['gold','-16,3 -9,-5 -1,-4 1,-10 10,-12 16,-5 17,3 9,11 -5,12 -14,9','-14,9 -4,4 3,6 7,-2 16,-5 17,3 9,11 -5,12','-14,3 -9,-5 -1,-4 -5,2 -10,4 1,-10 10,-12 13,-8 6,-5 3,-3'],
 ['ruby','-16,8 -14,-4 -5,-10 0,-15 10,-13 16,-6 15,6 8,12 -7,12','-16,8 -8,3 -2,8 7,3 10,-13 16,-6 15,6 8,12 -7,12','-13,-4 -5,-10 0,-15 5,-14 3,-5 -5,1 -10,-1'],
 ['diamond','-17,-4 -7,-13 9,-13 17,-4 13,3 0,15 -13,3','-17,-4 -6,-4 0,15 -13,3 0,15 6,-3 17,-4 13,3','-10,-5 -6,-11 7,-11 10,-5 0,-6'],
 ['emerald','-13,-8 -7,-14 8,-14 13,-8 13,7 7,13 -8,13 -13,7','-13,7 -8,8 6,8 8,-14 13,-8 13,7 7,13 -8,13','-10,-7 -6,-11 5,-11 4,-7 -5,-7 -7,6 -10,4'],
 ['amber','-15,-3 -9,-10 0,-12 11,-10 15,-4 13,5 6,11 -4,12 -13,8','-13,8 -5,4 4,5 11,0 11,-10 15,-4 13,5 6,11 -4,12','-12,-3 -7,-8 0,-10 6,-8 1,-6 -5,-5 -9,0'],
 ['moss','-17,5 -10,-3 -8,-8 -2,-12 7,-8 10,-4 15,-2 17,7 11,12 -11,13','-17,5 -10,7 -8,2 0,3 3,9 12,7 15,-2 17,7 11,12 -11,13','-10,-3 -8,-8 -2,-12 2,-10 0,-5 -4,-3 -6,2 -11,3 8,-4 12,-3 14,0 10,1'],
 ['quartz','-16,10 -15,-1 -7,-6 -2,-2 -1,-13 6,-18 12,-11 11,-3 16,-1 17,7 9,13','-16,10 -6,6 2,8 7,3 6,-18 12,-11 11,-3 16,-1 17,7 9,13','-13,0 -7,-6 -4,-2 -8,3 -13,6 1,-12 5,-16 5,-6 1,4'],
 ['amethyst','-18,8 -17,-2 -12,-7 -7,-4 -8,-10 -4,-15 2,-12 4,-4 6,-16 11,-17 15,-10 14,-1 18,2 16,10 7,13 -10,13','-18,8 -9,7 -3,3 0,9 8,8 11,-17 15,-10 14,-1 18,2 16,10 7,13 -10,13','-16,-1 -12,-7 -10,-3 -12,4 -15,5 -6,-9 -4,-13 -1,-10 0,-3 -4,-4 7,-11 10,-15 9,-5 7,1'],
 ['coral','-16,9 -14,3 -17,-4 -13,-8 -8,-1 -5,0 -7,-10 -4,-15 0,-13 1,-3 4,0 7,-5 9,-12 13,-12 15,-8 11,2 15,1 18,4 15,9 8,13 -10,13','-16,9 -7,8 1,9 9,6 14,4 18,4 15,9 8,13 -10,13','-15,-4 -13,-6 -9,1 -10,4 -13,1 -5,-10 -4,-13 -2,-12 -2,-4 -4,-4 8,-5 10,-10 12,-10 11,-6 9,-3'],
 ['pearl','-16,4 -15,-2 -10,-4 -7,-10 0,-14 6,-13 11,-8 12,-3 16,0 17,7 11,12 -9,12','-16,4 -8,7 0,8 10,5 12,-3 16,0 17,7 11,12 -9,12','-7,-8 -2,-12 4,-11 7,-7 3,-3 -3,-2 -7,-4'],
 ['snow','-14,2 -6,-2 -12,-7 -9,-11 -3,-7 -3,-15 3,-15 3,-7 9,-11 12,-7 6,-2 14,2 13,7 5,5 8,13 3,15 0,7 -4,15 -9,12 -5,5 -13,7','-14,2 -6,0 -1,2 2,0 6,-2 14,2 13,7 5,5 8,13 3,15 0,7 -4,15 -6,12 -2,4 -13,7','-8,-8 -2,-5 -1,-13 1,-13 1,-5 3,-2 1,2 -3,0'],
 ['ice','-17,4 -11,-4 -4,-5 3,-15 11,-12 16,-3 14,7 5,13 -8,12','-17,4 -6,5 0,6 9,0 11,-12 16,-3 14,7 5,13 -8,12','-12,2 -8,-2 -3,-2 3,-13 7,-11 4,-4 -1,3 -7,4'],
 ['star','0,-16 5,-7 15,-7 17,0 10,5 10,13 1,10 -8,14 -9,5 -16,1 -15,-6 -5,-6','-16,1 -7,-1 0,3 4,2 5,-7 15,-7 17,0 10,5 10,13 1,10 -8,14 -9,5','-11,-3 -5,-4 0,-12 2,-6 -2,0 -5,0'],
 ['moon','7,-14 2,-8 1,-3 4,3 9,6 15,4 12,10 8,13 1,14 -7,11 -13,7 -16,0 -14,-7 -9,-12 -2,-15','-16,0 -10,4 -6,8 0,9 9,6 15,4 12,10 8,13 1,14 -7,11 -13,7','-13,-5 -8,-11 -2,-13 3,-13 -4,-9 -8,-5 -9,1 -12,0'],
 ['magnetite','-16,1 -12,-8 -3,-13 2,-9 9,-12 16,-3 14,7 6,12 -7,12 -13,8','-16,1 -9,5 -4,2 1,6 8,4 9,-12 16,-3 14,7 6,12 -7,12 -13,8','-13,-3 -10,-8 -4,-11 -1,-7 -5,-4 -10,-4 2,-6 8,-9 11,-5 6,-5 3,-2'],
 ['obsidian','-17,10 -11,-3 -8,-2 -2,-17 6,-13 3,-1 10,-8 15,-4 11,8 7,12 -9,13','-17,10 -7,7 -4,3 0,8 5,4 11,-6 15,-4 11,8 7,12 -9,13','-7,0 -2,-15 1,-12 -3,-2 -5,3 7,-4 10,-6 10,-1 6,3'],
 ['fossil','-16,5 -14,-6 -8,-12 5,-13 13,-8 16,0 13,8 7,12 -7,12','-16,5 -8,8 6,8 11,5 13,-8 16,0 13,8 7,12 -7,12','-13,-2 -9,-8 -2,-11 6,-9 11,-4 9,3 5,6 -3,6 -8,3 -8,-3 -3,-6 4,-6 7,-3 6,-1 2,1 -2,-1 -1,-3 3,-3 5,-2 3,-4 -3,-4 -6,-1 -5,2 -2,3 5,3 8,1 9,-4 5,-7 -2,-8 -8,-6 -11,-2'],
 ['resonance','-16,9 -14,0 -9,-6 -7,4 -3,0 -1,-16 5,-14 6,0 10,-8 16,-5 16,6 9,13 -7,12','-16,9 -7,7 -2,9 5,5 5,-14 6,0 10,-8 13,-5 11,5 16,6 9,13 -7,12','-13,0 -9,-6 -10,2 -13,5 -2,0 0,-14 3,-13 2,-3 -1,2 9,-4 12,-6 14,-5 11,-2'],
 ['waterstone','-17,7 -13,-4 -5,-10 4,-6 13,-11 17,-3 13,8 6,12 -8,11','-17,7 -8,5 0,9 8,7 13,-11 17,-3 13,8 6,12 -8,11','-14,-3 -6,-8 1,-6 -4,-2 -10,1 5,-4 13,-9 14,-5 6,-1'],
 ['glowstone','-17,10 -13,-3 -8,-1 -4,-12 1,-5 5,-16 10,-11 9,-2 15,-6 17,4 11,12 -9,13','-17,10 -7,7 -2,9 6,4 10,-11 9,-2 15,-6 17,4 11,12 -9,13','-13,-2 -10,-1 -11,4 -7,3 -4,-11 -2,-8 -3,0 3,-3 5,-14 8,-11 6,-4 12,-3 15,-1 10,2'],
 ['deepiron','-18,5 -16,-5 -7,-8 -3,-14 5,-10 10,-13 17,-7 16,3 9,12 -10,13','-18,5 -9,7 -1,4 6,6 10,-13 17,-7 16,3 9,12 -10,13','-14,-4 -8,-6 -3,-11 4,-9 1,-6 -5,0 -12,2 8,-6 11,-11 15,-7 10,-3'],
 ['carnelian','-17,6 -12,-5 -3,-10 8,-8 16,-2 17,4 10,10 -5,12','-17,6 -6,3 3,6 12,1 16,-2 17,4 10,10 -5,12','-13,2 -8,-5 -3,-8 7,-6 10,-3 3,-4 -4,-3'],
 ['pyrite','-17,7 -15,-4 -6,-8 -2,-3 1,-13 12,-13 17,-8 16,5 11,10 -8,13','-17,7 -7,5 -2,-3 2,2 11,-3 12,-13 17,-8 16,5 11,10 -8,13','-14,-4 -6,-8 -4,-5 -12,0 1,-13 12,-13 10,-9 2,-9'],
 ['jade','-17,5 -13,-5 -8,-8 -3,-14 9,-11 17,-3 13,4 9,12 -6,13 -14,9','-17,5 -6,6 3,3 9,-11 17,-3 13,4 9,12 -6,13 -14,9','-13,2 -10,-5 -8,-6 -3,-12 5,-10 0,-7 -4,-3 -9,-1'],
 ['salt','-17,3 -12,-6 -6,-5 -3,-13 6,-14 12,-8 11,-2 17,2 14,10 -5,13 -15,8','-16,6 -8,2 -1,5 6,-6 12,-8 11,-2 17,2 14,10 -5,13','-3,-13 6,-14 12,-8 2,-6 -6,-5 -12,-6 -16,2 -10,2 -6,-2'],
 ['storm','-16,8 -10,-8 -3,-4 4,-16 12,-12 8,-2 16,-5 11,10 1,14 -5,9','-14,8 -6,2 -4,6 10,-11 6,2 15,-4 11,10 1,14','4,-15 10,-12 2,-3 6,-2 -6,9 -2,1 -7,0'],
 ['opal','-17,1 -12,-9 -2,-14 10,-12 17,-2 13,8 3,14 -10,10','-17,1 -9,5 1,4 11,-4 17,-2 13,8 3,14 -10,10','-13,-3 -4,-11 8,-10 2,-5 -4,-6 -11,2']
].map(([name,...facets])=>({
 name,facets,points:facets.map(path=>path.split(' ').map(point=>point.split(',').map(Number)))
}));
// Cut faces are shared by the underground specimen and inventory illustration.
const specimenFaces={
 salt:[['-3,-4 2,-6 8,-3 2,1','#fff6ea'],['-8,4 1,2 5,8 -4,10','#ef9e97']],
 storm:[['-9,-6 -5,-3 -12,4','#ddf7ff'],['9,3 14,-2 10,7 6,10','#58a4e2']],
 opal:[['-8,4 -3,-4 4,-3 0,3','#93e5ce'],['1,5 11,-5 12,1 5,8','#ffdb8e'],['-10,6 0,7 3,12','#d45e79']],
 copper:[
  ['-14,4 -10,-5 -5,-8 -2,-3 -6,2','#ffbe78'],
  ['-14,4 -6,2 -2,-3 2,3 -4,8 -10,8','#ad5134'],
  ['-6,2 -3,0 1,3 -4,4','#f2904d'],
  ['2,-5 6,-11 12,-8 7,-5','#ffda91'],
  ['7,-5 12,-8 15,2 9,0','#ae5637'],
  ['3,3 9,0 15,2 10,8 4,8','#e4793f'],
  ['3,3 9,0 12,1 6,4','#ffd28b']],
 iron:[
  ['-15,5 -8,-4 9,-12 2,-4','#ecf2e4'],
  ['2,-4 9,-12 15,-7 7,-1','#7b9aaf'],
  ['-11,8 -3,1 7,-1 3,6','#b3d1d7'],
  ['-11,8 3,6 15,-5 15,0 5,9 -10,11','#516b87'],
  ['-7,2 5,-5 3,-2 -9,5','#fff6d5']],
 gold:[
  ['-13,3 -8,-4 -2,-3 -6,3','#fff1a1'],
  ['-5,3 -2,-3 3,1 1,9','#cf7329'],
  ['2,-8 10,-11 15,-5 7,-4','#fff4ac'],
  ['7,-4 15,-5 16,3 10,1','#bd681f'],
  ['4,5 10,2 14,4 10,9','#ffdb57']],
 carnelian:[
  ['-14,2 -9,-4 -1,-7 8,-5 13,-1 4,-3 -3,-4 -10,0','#ffd29e'],
  ['-12,6 -4,1 3,0 11,2 6,3 0,2 -8,6','#f1ad79'],
  ['-6,9 2,5 11,4 8,7 0,9','#853f37']],
 pyrite:[
  ['-15,-3 -8,-7 -2,-4 -9,0','#fff2aa'],['-9,0 -2,-4 -2,3 -9,7','#986f35'],
  ['1,-10 8,-14 15,-10 8,-6','#ffe999'],['8,-6 15,-10 15,0 8,4','#967139'],
  ['-2,4 5,1 11,5 4,8','#e9c16b'],['4,8 11,5 10,9 4,12','#856538']],
 jade:[
  ['-13,2 -7,-5 -2,-7 -6,-1 -11,5','#8ecbb2'],
  ['-7,7 -2,1 3,-1 8,-8 6,-1 1,4','#d2ebca'],
  ['1,8 7,3 13,1 10,5 5,7','#497e71']]
};
for(const faces of Object.values(specimenFaces))for(const face of faces){
 face.push(face[0].split(' ').map(pair=>pair.split(',').map(Number)));
}
const mineralShade='#15213172',mineralLight='#fff2c990';
function oreIcon(i){
 const art=oreArt[i],color=ores[i].color;
 const colors=[color,mineralShade,mineralLight];
 return `<svg class="ore-icon" viewBox="-19 -19 38 38" aria-hidden="true"><ellipse cy="11" rx="16" ry="4" fill="#101d2b80"/>${art.facets.map((points,j)=>`<polygon points="${points}" fill="${colors[j]}" ${j===0?'stroke="#152131" stroke-width="2.3" stroke-linejoin="round"':''}/>`).join('')}${(specimenFaces[art.name]||[]).map(([points,fill])=>`<polygon points="${points}" fill="${fill}"/>`).join('')}</svg>`;
}
function oreVeinMask(x,y,t){if(!t.vein)return 0;let mask=0;for(const [dx,dy,bit]of[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]]){const n=tile(x+dx,y+dy);if(n?.k==='ore'&&n.vein===t.vein&&n.ore===t.ore)mask|=bit}return mask}
function oreVeinTier(t){const size=Number.isInteger(t.veinTotal)?t.veinTotal:veins.get(t.vein)?.total||1;return size>=7?3:size>=5?2:size>=3?1:0}
function oreFracture(t){if(!Number.isFinite(t.hp)||!Number.isFinite(t.max)||t.max<=0||t.hp>=t.max)return 0;const ratio=Math.max(0,t.hp/t.max);return ratio<=.25?3:ratio<=.5?2:1}
function oreVeinDraw(x,y,t){const mask=oreVeinMask(x,y,t);if(!mask)return 0;const xx=x*T,yy=y*T,o=ores[t.ore],cx=xx+T/2,cy=yy+T/2+2,tier=oreVeinTier(t);c.save();c.strokeStyle=o.color+'aa';c.lineWidth=(t.core?10:t.rich?8:6)+tier*1.2;c.lineCap='round';for(const [bit,dx,dy]of[[1,0,-T*.58],[2,T*.58,0],[4,0,T*.58],[8,-T*.58,0]])if(mask&bit){c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+dx,cy+dy);c.stroke()}c.restore();return mask}
function oreFractureDraw(x,y,t){
 const layer=veins.get(t.vein);
 if(layer&&layer.total>=3&&layer.parts.size<layer.total){
  const last=layer.parts.size===1;
  c.save();c.translate((x+.5)*T,(y+.5)*T);
  c.strokeStyle=last?'#fff0a8':'#e6e9de';c.lineWidth=last?2:1;
  const cracks=last?5:layer.parts.size<=layer.total/2?3:1;
  for(let i=0;i<cracks;i++){
   c.rotate(1.26);
   c.beginPath();c.moveTo(4,0);c.lineTo(10,-3);c.lineTo(12,1);c.lineTo(19,-2);c.stroke();
  }
  if(last){c.globalAlpha=save.settings.effects?.68+Math.sin(clock*5)*.24:.9;c.beginPath();c.arc(0,0,18,0,Math.PI*2);c.stroke()}
  c.restore();
 }
 if(area==='clay'&&t.ore===24&&!t.hidden&&t.vein){
  const point=center(x,y);
  c.save();c.strokeStyle='#fdc69b';c.lineWidth=2;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const adjacent=tile(x+dx,y+dy);
   if(adjacent?.k!=='ore'||adjacent.vein!==t.vein||adjacent.exposed)continue;
   c.beginPath();c.moveTo(point.x+dx*9,point.y+dy*9);
   c.lineTo(point.x+dx*14-dy*2,point.y+dy*14+dx*2);
   c.lineTo(point.x+dx*19,point.y+dy*19);c.stroke();
  }
  c.restore();
 }
 const stage=oreFracture(t);if(!stage)return 0;const xx=x*T,yy=y*T,cx=xx+T/2,cy=yy+T/2+2;c.save();c.strokeStyle='#f4e3c9dd';c.lineWidth=1.3;c.lineCap='round';for(let n=0;n<stage+1;n++){const a=-2.2+n*1.35+t.ore*.17,len=6+stage*2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*len,cy+Math.sin(a)*len);if(stage>1)c.lineTo(cx+Math.cos(a+.45)*(len+4),cy+Math.sin(a+.45)*(len+4));c.stroke()}c.restore();return stage}
function oreFormationDraw(x,y,t){
 const art=oreArt[t.ore],color=ores[t.ore].color,tier=oreVeinTier(t);
 const scale=(t.core?1.13:t.rich?1.03:.86)*(1+tier*.022);
 c.save();
 c.translate((x+.5)*T,(y+.5)*T+2);c.scale(scale,scale);
 c.lineJoin='round';
 const side=(x+y*3)%2?1:-1;
 const offset=(x*7+y*11+t.ore)%5-2;
 c.translate(offset,0);
 ellipse(1,9,18,6,'#101d2bb5');
 const bed=cavePalettes[area]||cavePalettes.meadow;
 poly([[-18,7],[-15,-6],[-7,-12],[3,-10],[10,-14],[17,-7],[19,5],[11,13],[-10,13]],'#101d2b8a');
 poly([[-18,6],[-15,-6],[-7,-12],[-12,-5]],bed[2]+'89');
 poly(art.points[0],color,'#152131');
 poly(art.points[1],mineralShade);
 poly(art.points[2],mineralLight);
 for(const face of specimenFaces[art.name]||[])poly(face[2],face[1]);
 // A broken lip of the host rock partially buries the mineral at its base.
 const lip=cavePalettes[area]||cavePalettes.meadow;
 c.scale(side,1);
 poly([[-18,10],[-13,7],[-9,9],[-5,8],[0,12],[7,10],[12,12],[16,10],[13,14],[-12,15]],lip[0]);
 poly([[-17,10],[-13,7],[-9,9],[-13,9]],lip[2]);
 poly([[4,12],[8,9],[11,10],[8,12]],color);
 if(t.rich||t.core){
  const shimmer=save.settings.effects?Math.max(0,Math.sin(clock*2.4+x*2+y*3))**6:.35;
  c.globalAlpha=.35+shimmer*.65;
  poly([[4,-9],[6,-10-shimmer*2],[7,-10],[5,-8]],'#fff1c9');
 }
 c.restore();
 return art.name;
}
const cavePalettes={
 meadow:['#383534','#424550','#b4a891'],
 grove:['#3b443b','#47534d','#9cab79'],
 crystal:['#393342','#48435b','#bca2dc'],
 tide:['#303d44','#395569','#7fbac4'],
 frost:['#424c58','#566a7e','#b7d7df'],
 astral:['#40364e','#4b426a','#b4a3e4'],
 rail:['#3b3c42','#474f56','#b3c1bf'],
 ember:['#483037','#563a43','#d29b69'],
 fossil:['#49413c','#5c544c','#d9c3a0'],
 fault:['#34404b','#405469','#7bc4d4'],
 canal:['#354746','#454f50','#81aeb4'],
 lantern:['#404237','#4b5143','#9ba568'],
 crown:['#43343d','#60505d','#d28f99'],
 clay:['#4b3635','#665052','#d89374'],
 vault:['#443e39','#625447','#c4a269'],
 salt:['#654856','#765d65','#ffcebd'],
 storm:['#303b53','#394866','#8bd0fc'],
 opal:['#50313b','#674153','#fba784'],
 jade:['#293f43','#325559','#7bc7ae']
};
const cavePropSprites={};
if(typeof Image==='function'){
 for(const kind of ['chest','charger']){
  const image=new Image();
  image.src='assets/cave-props/'+kind+'.webp';
  cavePropSprites[kind]=image;
 }
}
function caveUtility(kind,x,y){
 ellipse(x,y+9,14,4,'#11192588');
 const sprite=cavePropSprites[kind];
 if(sprite?.complete&&sprite.naturalWidth&&sprite.naturalHeight){
  const scale=Math.min(36/sprite.naturalWidth,36/sprite.naturalHeight);
  const w=sprite.naturalWidth*scale,h=sprite.naturalHeight*scale;
  c.drawImage(sprite,x-w/2,y+12-h,w,h);
  return;
 }
 if(kind==='chest'){
  rr(x-13,y-9,26,19,4,'#875c3e','#171c2a');
  rr(x-13,y-10,26,8,4,'#c0955e','#171c2a');
  rr(x-3,y-4,6,8,1,'#ebbe68','#342b29');
 }else{
  poly([[x-11,y+9],[x-13,y],[x-8,y-9],[x+8,y-9],[x+13,y],[x+11,y+9]],'#354c59','#19222e');
  rr(x-6,y-6,12,13,2,'#367869','#263944');
  rr(x-1.5,y-4,3,9,1,'#b3f1bb');
  rr(x-4,y-.5,8,3,1,'#b3f1bb');
 }
}
function drawFieldSite(t,x,y,visible){
 if(t.sealedBy||t.veinCache){
  if(t.sealedBy){
   caveUtility('chest',x,y);
   rr(x-5,y-5,10,8,2,'#8f7149','#1f2433');
   rr(x-1,y-3,2,4,0,'#ffe3a0');
  }
  if(visible)label(t.sealedBy?'잠긴 보급 상자':'보급 상자',x,y-16,'#ffe3a0',10);
  return;
 }
 if(floodedTile(t)){
  rr(x-T/2,y-16,T,30,3,'#32718b88');
  for(const dy of [-7,3,10])rr(x-14+dy*.5,y+dy,23,1.5,1,'#7ac7cc77');
  return;
 }
 if(area==='lantern'&&t.lamp){
  const ready=t.lamp==='ready';
  if(ready)ellipse(x,y-8,17,12,'#d8d77835');
  ellipse(x,y+8,11,4,'#152025a0');
  rr(x-6,y-9,12,16,2,'#726950','#252c28');
  rr(x-4,y-6,8,9,1,ready?'#f1e990':'#8d8868');
  if(visible&&ready)label('탐사 등불',x,y-16,'#f2eab0',10);
  return;
 }
 if(t.relay){
  const off=t.relay==='off';
  ellipse(x,y+10,16,5,'#0e1628a0');
  rr(x-11,y-12,22,23,3,'#526476','#17263d');
  rr(x-8,y-9,16,8,1,off?'#79aefa':'#84deb4','#283b51');
  rr(x-6,y+3,12,3,1,'#b4a16f');
  if(visible&&off)label('승강기 제어기',x,y-16,'#b6d4ff',10);
  return;
 }
 const heat=heatPhase(t);
 if(heat){
  const active=heat==='hot',warning=heat==='warning';
  ellipse(x,y+3,17,11,active?'#b15043b3':warning?'#be765a7d':'#562f396d');
  poly([[x-13,y+8],[x-4,y-1],[x-8,y-8],[x+1,y-4],[x+9,y-9],[x+13,y-2],[x+5,y+1],[x+9,y+7],[x,y+5]],active?'#ffd181':warning?'#d89870':'#6c4348','#352433');
  if(visible&&heat!=='quiet')label(active?'열기 분출':'곧 분출',x,y-15,active?'#ffe0af':'#f7ca98',10);
  return;
 }
 if(area!=='rail'||!t.cart)return;
 const ready=t.cart==='ready';
 ellipse(x,y+10,16,4,'#0e162880');
 for(const dx of [-9,9]){
  ellipse(x+dx,y+8,4,4,'#3f4d65');
  ellipse(x+dx,y+8,1.5,1.5,'#a7b4bc');
 }
 poly([[x-16,y-7],[x+16,y-7],[x+11,y+6],[x-11,y+6]],ready?'#6f87a0':'#535e72','#1a2133');
 poly([[x-16,y-7],[x-12,y-12],[x+12,y-12],[x+16,y-7]],ready?'#a5bec9':'#747a8b','#29354c');
 rr(x-10,y-4,20,2,0,ready?'#c9ce94':'#9295a1');
 if(visible&&ready)label('운반 카트',x,y-16,'#cbd9ff',10);
}
function drawLooseOre(t,x,y,visible){
 const count=looseOreCount(t),color=ores[t.ore].color;
 ellipse(x,y+5,13,4,'#0d1526b3');
 for(const offset of [-7,3,8]){
  const py=y+Math.abs(offset)*.5;
  poly([[x+offset-4,py],[x+offset,py-6],[x+offset+4,py],[x+offset,py+3]],color,'#232b3d');
 }
 if(visible){
  rr(x-14,y-24,28,14,3,'#242047ee','#e3aadd');
  label(count+'개',x,y-14,'#fae9ff',10);
 }
}
// The pattern is drawn in world space so it never slides under the player.
const caveAtmosphere={
 meadow:['#594331','dust'],grove:['#315836','spore'],clay:['#873e2d','dust'],
 crystal:['#563784','glint'],salt:['#995965','glint'],canal:['#186562','ripple'],
 tide:['#174f76','ripple'],rail:['#444039','dust'],frost:['#6893b3','snow'],
 ember:['#922f20','ember'],vault:['#805524','glint'],astral:['#43276d','star'],
 lantern:['#4b5c26','spore'],fossil:['#6a4c33','dust'],fault:['#1d6477','glint'],
 storm:['#253f8b','arc'],crown:['#742b43','ember'],jade:['#126759','spore'],opal:['#942f51','star']
};
function driftingLights(x0,y0,x1,y1){
 if(save.settings.eco||!save.settings.effects)return;
 const [,kind]=caveAtmosphere[area],color=cavePalettes[area][2];
 c.save();
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
  if(!discovered[y]?.[x]||tile(x,y)?.k!=='air'||(x*17+y*31)%5)continue;
  const phase=x*7+y*13+elapsed;
  const px=(x+.5)*T+Math.sin(phase*.8)*8,py=(y+.5)*T;
  const cycle=(phase*.36)%1;
  c.globalAlpha=Math.sin(cycle*Math.PI)*.65;
  c.fillStyle=color;c.strokeStyle=color;c.lineWidth=1;
  if(kind==='ripple'){
   c.beginPath();c.ellipse(px,py,3+cycle*11,1+cycle*4,0,0,Math.PI*2);c.stroke();
  }else if(kind==='arc'){
   if(cycle>.72)poly([[px-8,py-6],[px+1,py-1],[px-1,py+3],[px+10,py+6],[px-4,py+4],[px-2,py]],color);
  }else if(kind==='glint'||kind==='star'){
   const width=kind==='star'?4:2;
   c.fillRect(px-width,py,width*2,1);c.fillRect(px,py-width,1,width*2);
  }else{
   const drift=kind==='snow'?1:-1;
   const size=kind==='spore'?2.5:kind==='dust'?1.2:2;
   c.fillRect(px,py+drift*(cycle-.5)*32,size,size);
  }
 }
 c.restore();
}
function drawCrystalRoom(x,y,t){
 const centerMark=t.seamRoom===y*gw+x;
 if(!t.geode&&!centerMark&&(x+y)%2===0)return;
 c.save();c.translate((x+.5)*T,(y+.5)*T);
 if(t.geode){
  const hue=t.geode===3?'#ffd078':t.geode===2?'#90dcff':'#68ecd6';
  const off=save.settings.effects?Math.sin(elapsed*4)*1.4:0;
  ellipse(0,11,19,6,'#0b111db5');
  c.translate(0,off);
  for(const side of [-1,1]){
   c.save();c.scale(side,1);
   poly([[4,10],[10,-5],[19,-10],[17,6],[9,13]],hue,'#1b343f');
   poly([[10,-4],[17,-7],[10,10]],'#234974a8');
   c.restore();
  }
  poly([[-12,-7],[0,-22],[12,-7],[10,7],[0,16],[-10,7]],hue,'#173a50');
  poly([[-12,-7],[0,-22],[-5,-5],[0,16],[-10,7]],'#f6ffff98');
  poly([[0,16],[-5,-5],[12,-7],[10,7]],'#25306373');
  poly([[-5,-5],[0,-22],[5,-6],[0,11]],'#fff4c7b3');
  for(let i=0;i<3;i++){c.fillStyle=i<t.geode?hue:'#464b5a';c.fillRect(-14+i*10,15,8,3)}
  const left=t.limit===undefined?12:Math.ceil(t.limit-elapsed);
  label(left>0?'보너스 '+left+'초':'거대 결정',0,-27,'#fff0cf',10);
 }else{
  poly([[-15,16],[-3,0],[-8,-5],[12,-18],[0,-5],[6,0]],'#234441');
  poly([[-12,13],[0,0],[-5,-5],[10,-15],[-1,-5],[3,0]],'#aaffeb');
  if(centerMark)label('균열',0,-16,'#bcffec',10);
 }
 c.restore();
}
function drawStoneBeetle(e){
 const pace=(e.travel||0)*Math.PI/9,angle=e.heading||0;
 const pal=cavePalettes[area]||cavePalettes.meadow;
 ellipse(e.x,e.y+7,13,4,'#0a121c75');
 c.save();c.translate(e.x,e.y);c.scale(1,.84);c.rotate(angle);
 for(const side of [-1,1]){
  for(let i=0;i<3;i++){
   const x=-6+i*6;
   const stride=e.stepping?Math.sin(pace+(i+(side+1)/2)*Math.PI)*2.1:0;
   c.strokeStyle='#242b34';c.lineWidth=2.6;c.lineCap='round';c.beginPath();
   c.moveTo(x,side*4);c.lineTo(x-1,side*9);c.lineTo(x+stride-3,side*12);c.stroke();
  }
 }
 const recoil=e.impact?Math.max(0,1-(elapsed-e.impact)/.16):0;
 c.translate(-recoil*2,0);
 poly([[4,-5],[12,-5],[15,-2],[14,4],[8,6],[4,3]],'#41424a','#232735');
 for(const side of [-1,1])ellipse(12,side*3,1.7,1.3,'#edb675');
 poly([[-13,-1],[-10,-7],[-3,-10],[5,-8],[9,-4],[8,5],[2,9],[-8,7]],pal[1],'#242a32');
 poly([[-11,-3],[-6,-7],[-1,-8],[4,-6],[-1,-4]],pal[2]);
 poly([[-11,0],[-1,-2],[7,0],[5,3],[-4,2]],'#242b37');
 poly([[-6,4],[4,5],[1,7],[-5,6]],pal[0]);
 c.restore();
 if(e.hp<e.max){rr(e.x-13,e.y-19,26,3,1,'#352638');rr(e.x-13,e.y-19,26*Math.max(0,e.hp/e.max),3,1,'#d98b8e')}
}
function regionFloor(xx,yy,x,y){
 const region=entranceFor(area),seed=(x*31+y*23+floor*11)%13;
 if(seed>3||region===gate&&area==='meadow')return;
 c.save();c.translate(xx+10+seed*6,yy+12+(x*y)%17);c.globalAlpha=.52;
 const tint=cavePalettes[area][2];
 if(region.region==='waterGate'){
  for(let k=0;k<3;k++)block(-11+k*3,k*4,19-k*5,1.5,tint);
 }else if(region.region==='fireGate'){
  if(area==='rail'||area==='vault'){
   block(-11,-6,22,3,'#ae8258');block(-11,4,22,3,'#ae8258');
   for(const dx of [-7,6])block(dx,-9,2,21,'#c6c6bc');
  }else poly([[-13,-8],[-1,-1],[-5,2],[11,9],[0,2],[3,-1]],tint);
 }else if(region.region==='starGate'){
  poly([[0,-8],[2,-1],[8,0],[2,1],[0,8],[-2,1],[-8,0],[-2,-1]],tint);
  block(8,-6,2,2,'#eee5ff');
 }else{
  poly([[-8,5],[-7,-2],[-1,-5],[8,-5],[5,2]],tint);
  block(-6,1,6,1,'#243932');
 }
 c.restore();
}
function pixelMineDraw(){
 const x0=Math.max(0,Math.floor((cam.x-vw/zoom/2)/T)),x1=Math.min(gw-1,Math.ceil((cam.x+vw/zoom/2)/T)),y0=Math.max(0,Math.floor((cam.y-vh/zoom/2)/T)),y1=Math.min(gh-1,Math.ceil((cam.y+vh/zoom/2)/T));
 c.fillStyle='#222e3d';c.fillRect(0,0,gw*T,gh*T);
 const floorWidth=(x1-x0+1)*T,floorHeight=(y1-y0+1)*T;
 const continuousFloor=window.DeepmineReferenceArt?.drawFloor(c,x0*T,y0*T,floorWidth,floorHeight);
 if(continuousFloor){
  c.fillStyle='#1428369c';
  c.fillRect(x0*T,y0*T,floorWidth,floorHeight);
  c.save();c.globalAlpha=.32;
  c.fillStyle=caveAtmosphere[area][0];
  c.fillRect(x0*T,y0*T,floorWidth,floorHeight);c.restore();
 }
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const t=tile(x,y),xx=x*T,yy=y*T,seen=discovered[y]?.[x],visible=dist(p,center(x,y))<view();
   if(!t||!seen){c.fillStyle='#101c24';c.fillRect(xx,yy,T+.5,T+.5);continue}
   if(!continuousFloor){c.fillStyle='#30384c';c.fillRect(xx,yy,T+.5,T+.5)}
   if(t.k==='air'&&!t.reserve&&!t.relay&&!t.lamp&&!t.cart&&visible)regionFloor(xx,yy,x,y);
   if(['dirt','rock','bedrock'].includes(t.k))connectedWallDraw(x,y,t);
   else if(t.k==='ore'){
     connectedWallDraw(x,y,t);
     if(!t.hidden){
      oreVeinDraw(x,y,t);
      // Only the mineral recoils. Tile collision and the surrounding wall stay fixed.
      const struck=save.settings.effects&&miningPose?.x===xx+T/2&&miningPose.y===yy+T/2;
      if(struck){
       const phase=Math.min(1,(1-attackClock/miningPose.cycle)*2.6);
       const push=Math.cos(phase*7)*(1-phase)**2*(miningPose.strong?5:3);
       const dir=Math.atan2(yy+T/2-p.y,xx+T/2-p.x);
       c.save();c.translate(Math.cos(dir)*push,Math.sin(dir)*push);
      }
      oreFormationDraw(x,y,t);
      if(struck)c.restore();
      oreFractureDraw(x,y,t);
      if(treasureId&&t.vein===treasureId){
       c.save();c.translate(xx+10,yy+9);
       if(save.settings.effects)c.translate(0,1.6*Math.sin(4*elapsed));
       poly([[-9,-5],[-4,-1],[0,-7],[4,-1],[9,-5],[6,5],[-6,5]],'#ffc54a','#442337');
       block(-5,2,10,2,'#ffeeb3');block(-1,-2,3,3,'#eb6b3f');c.restore();
      }
      if(t.exposed){c.strokeStyle='#e4c59a';c.lineWidth=2;c.beginPath();c.moveTo(xx+12,yy+9);c.lineTo(xx+20,yy+20);c.lineTo(xx+15,yy+29);c.stroke()}
      if(t.tagged===true)poly([[xx+32,yy+1],[xx+35,yy+8],[xx+41,yy+10],[xx+35,yy+13],[xx+32,yy+20],[xx+29,yy+13],[xx+23,yy+10],[xx+29,yy+8]],'#fff3ad','#ce8c32');
      if(t.rich)poly([[xx+32,yy+6],[xx+35,yy+10],[xx+32,yy+14],[xx+29,yy+10]],'#d7af6a');
      if(visible&&t.core&&!(goal?.tx===x&&goal?.ty===y)){rr(xx+1,yy+29,40,12,3,'#1b2934e6');label(ores[t.ore]?.name||'광석',xx+21,yy+38,'#fff2d0',9)}
     }
   }else if(t.k==='stairs'){
    drawCaveStairs(xx+T/2,yy+T/2);
    if(visible){
     const remaining=floorRemaining();
     label(floor>=10000?'최대 깊이':remaining?`광석 ${remaining}곳 남음`:relayPending()?'전원 필요':'다음 층',xx+T/2,yy-2,descentReady()?'#c0ffd1':'#f6cb86',10);
    }
   }
   else if(t.k==='chest'||t.k==='charger')caveUtility(t.k,xx+T/2,yy+T/2);
   if(t.geode||t.seamRoom)drawCrystalRoom(x,y,t);
   if(t.relay||t.cart||t.lamp||t.flood||t.vent!==undefined||t.sealedBy||t.veinCache)drawFieldSite(t,xx+T/2,yy+T/2,visible);
   if(['dirt','rock','ore'].includes(t.k)&&!t.hidden&&t.hp<t.max){rr(xx+5,yy+35,32,4,2,'#26343a');rr(xx+5,yy+35,32*Math.max(0,t.hp/t.max),4,2,'#ecc47f')}
   if(t.k==='air'&&t.decor)caveDetail(t.decor,xx+T/2,yy+T*.65);
   if(looseOreCount(t))drawLooseOre(t,xx+T/2,yy+T/2,visible);
 }
 driftingLights(x0,y0,x1,y1);
 for(const e of enemies)if(dist(e,p)<=view())drawStoneBeetle(e);
}
function conceptToolAim(){return Math.atan2(Math.sin(p.angle),Math.abs(Math.cos(p.angle)))}
let paintedWardrobe=null;
function drawWardrobePreview(){
 if(openPanel!=='stats')return;
 const preview=$('wardrobePreview'),rig=window.DeepmineCharacterRig;
 if(!preview||preview===paintedWardrobe||!rig?.drawFitted)return;
 const ctx=preview.getContext('2d');
 if(!ctx)return;
 ctx.clearRect(0,0,144,144);
 ctx.save();ctx.scale(2.3,2.3);
 const painted=rig.drawFitted(ctx,{x:30,y:49,face:1,angle:0,working:false,distance:0,blend:0,skin:save.equipped.skin,tool:equipItem('tool'),gear:save.equipped,underground:false});
 ctx.restore();
 if(painted)paintedWardrobe=preview;
}
function conceptPlayerDraw(){
 const rig=window.DeepmineCharacterRig,skin=equipItem('skin');
 if(rig&&(rig.supportsEquippedArt||rig.ready&&(skin?.id==='basic'||(skin?.id!=='robot'&&rig.supportsWorkwear)))){
  const working=attackClock>0&&!dash;
  const attackPhase=1-Math.min(1,attackClock/(miningPose?.cycle||interval()));
  const target=miningPose||releasedPose;
  const tip=target?.contact||target;
  const returning=!!(target?.returning||target?.broken||releasedPose);
  const face=working&&!locomotion.moving&&target&&Math.abs(target.x-p.x)>7?Math.sign(target.x-p.x):p.face;
  const angle=working&&!locomotion.moving&&target?Math.atan2(target.y-p.y,target.x-p.x):locomotion.visualPitch;
  const aim=tip?Math.atan2(tip.y-p.y+14,(tip.x-p.x)*face-6):conceptToolAim();
  const origin=target?.origin||p;
  const contact=tip?{x:(tip.x-origin.x)*face,y:tip.y-origin.y-7}:null;
  if(!rig.supportsEquippedArt)ellipse(p.x,p.y+9,13,4,'#0a10284d');
  const drawn=rig.draw(c,{
   strong:target?.strong,eco:save.settings.eco,
   x:p.x,y:p.y,time:animationTime,effects:save.settings.effects,
   face,angle,aim,contact,returning,working,attackPhase,
   rear:working&&!locomotion.moving?Math.sin(angle)<-.65:locomotion.rear,
   distance:locomotion.distance,blend:working&&!locomotion.moving?0:locomotion.blend,
   moving:locomotion.moving,release:releaseLeft/.16,dashing:!!dash,dashBlend:locomotion.dashBlend,
   tool:equipItem('tool'),skin:skin.id,gear:save.equipped,underground:mode==='mine'
  });
  if(drawn===false)return false;
  if(clock-skillRing<.6){const a=(clock-skillRing)/.6;c.strokeStyle='rgba(255,203,71,'+(1-a)+')';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,25+a*150,0,Math.PI*2);c.stroke()}
  return true;
 }
 const art=window.DeepmineConceptArt;
 // Preserve every previously purchased skin until its own art is ready.
 if(!art?.ready||equipItem('skin')?.id!=='basic')return false;
 const moving=!paused&&clock-locomotion.lastMove<.075;
 const working=!moving&&attackClock>0;
 const phase=(locomotion.distance%40)/40;
 const frame=working?'work':moving?(phase<.25?'stepA':phase<.5?'idle':phase<.75?'stepB':'idle'):'idle';
 const attackPhase=1-Math.min(1,attackClock/Math.max(.1,interval()));
 const recoil=working?Math.max(0,1-attackPhase*5):0;
 const bob=moving?-Math.abs(Math.sin(phase*Math.PI*2))*.7:0;
 ellipse(p.x,p.y+7,16,5,'#0a10284d');
 c.save();c.translate(p.x,p.y+bob);c.scale(p.face<0?-1:1,1);
 // A common frame box keeps the helmet and soles aligned across poses.
 c.translate(-recoil*1.4,0);art.draw(c,frame,-24,-49,48,60);
 if(working){
   const tool=equipItem('tool');
   const drill=tool.icon==='drill';
   c.save();c.translate(16,-15);
   // Impact happens at phase zero, together with damage, sound and fragments.
   const lift=attackPhase<.22?attackPhase/.22:attackPhase<.68?1:1-(attackPhase-.68)/.32;
   c.rotate(conceptToolAim()+(drill?Math.sin(attackPhase*40)*.025:-.45-lift*.85));
   if(drill){
     rr(-2,-6,18,12,3,tool.id==='laser'?'#53cbd1':'#ffc12f','#10152a');
     poly([[15,-6],[29,0],[15,6]],'#cad5df','#10152a');
     rr(1,5,7,8,2,'#5c657b','#10152a');
   }else{
     rr(-2,-18,5,31,2,'#b88349','#10152a');
     if(tool.icon==='hammer')rr(-12,-24,25,15,3,'#a6b3c8','#10152a');
     else poly([[-14,-14],[-7,-24],[8,-25],[17,-15],[6,-19],[-4,-18]],'#c9d1df','#10152a');
   }
   // The glove shares the handle transform so the grip stays attached during recoil.
   rr(-4,-2,9,8,3,'#b88349','#10152a');
   c.restore();
 }
 c.restore();
 if(clock-skillRing<.6){const a=(clock-skillRing)/.6;c.strokeStyle='rgba(255,203,71,'+(1-a)+')';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,25+a*150,0,Math.PI*2);c.stroke()}
 return true;
}
function pixelPlayerDraw(){
 const moving=clock-locomotion.lastMove<.075;
 const idx=moving?Math.floor(locomotion.distance/11)%4:0;
 const skin=equipItem('skin');
 const robo=skin?.id==='robot';
 const prefix=robo?'robot':'miner';
 const facing=Number.isFinite(p.angle)?p.angle:(p.face<0?Math.PI:0);
 const facingIndex=Math.abs(Math.sin(facing))>.67?(Math.sin(facing)<0?2:0):(Math.cos(facing)<0?3:1);
 const frame=robo?facingIndex:(facingIndex+(moving?(idx%2)*2:0))%7;
 ellipse(p.x,p.y+7,16,5,'#101c2855');
 const width=robo?31:40;
 pixelSprite(prefix+frame,p.x-width/2,p.y-44+(moving?-Math.abs(Math.sin(walk))*1.4:0),width,53);
 if(attackClock>0){
   const t=1-Math.min(1,attackClock/Math.max(.1,interval()));
   const tx=p.x+(Math.cos(facing)*21)-10,ty=p.y+(Math.sin(facing)*21)-11;
   pixelSprite(equipItem('tool').icon==='drill'?'drill':'pickaxe',tx,ty-7*Math.sin(t*Math.PI),22,24);
 }
 if(clock-skillRing<.6){const a=(clock-skillRing)/.6;c.strokeStyle='rgba(238,193,105,'+(1-a)+')';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,25+a*150,0,Math.PI*2);c.stroke()}
}
window.addEventListener('deepmine-pixel-ready',()=>{townCache=null});


function toolFeverBonus(){return equipItem('tool').feverPower||0}
function toolComparison(i){
 const hit=power(),newHit=power(i),rock=rockMultiplier(),newRock=rockMultiplier(i);
 const rates=tool=>Math.round(10/interval(tool,false));
 const percent=chance=>+(chance*100).toFixed(1);
 const values=[['채굴 피해',hit,newHit,''],['10초간 타격 약',rates(),rates(i),'회'],
  ['치명타',percent(critChance()),percent(critChance(i)),'%'],
  ['추가 광물',percent(bonusChance()),percent(bonusChance(i)),'%']];
 const sample=previewOre();
 values.push([sample.name+' 일반 타격',sampleHits(sample),sampleHits(sample,i),'회']);
 if(toolFeverBonus()||i.feverPower)values.push(['피버 피해',hit+toolFeverBonus(),newHit+(i.feverPower||0),'']);
 if(rock!==1||newRock!==1)values.splice(1,0,['암반 피해',Math.round(hit*rock),Math.round(newHit*newRock),'']);
 const changes=values.filter(([,before,after])=>before!==after).map(([name,before,after,unit])=>`${name} ${before}${unit} → ${after}${unit}`);
 const seal=sealPreview(nextLockedMine(),i);if(seal)changes.push(seal);
 if(swiftBreak(i,sample.m.id))changes.push('일격 파쇄 시 다음 타격 대기 45% 감소');
 return changes.length?`<p class="comparison">장착 시 ${changes.join(' / ')}</p>`:'';
}
function itemComparison(i){
 if(i.slot==='supply'||i.id===save.equipped[i.slot])return '';
 if(i.slot==='tool')return toolComparison(i);
 const old=equipItem(i.slot)||{};
 const changes=[['power','피해'],['haste','채굴 속도'],['move','이동 속도'],['bag','가방'],['light','시야'],['time','탐험 시간'],['crit','치명타'],['bonus','추가 광물'],['rockDamage','암반 피해'],['idle','방치 수익'],['sale','판매액'],['charge','굴착 충전량(%p)'],['feverTime','피버 연장(초)']].filter(([k])=>(i[k]||0)!==(old[k]||0)).map(([k,n])=>{const d=(i[k]||0)-(old[k]||0),v=['crit','bonus'].includes(k)?Math.round(d*1000)/10+'%p':['haste','move','rockDamage','idle','sale'].includes(k)?Math.round(d*1000)/10+'%':d;return `${n} ${d>0?'+':''}${v}`});
 if(interval(i,false)!==interval(undefined,false))changes.push(`10초간 타격 약 ${Math.round(10/interval(undefined,false))}회 → ${Math.round(10/interval(i,false))}회`);
 if(crystalSet(i)!==crystalSet())changes.push(crystalSet(i)?setText(crystalSet(i)):'결정 세트 해제');
 if(i.slot==='feet'&&(old.dash||i.dash)){
  const cd=shoe=>shoe.dash?(DASH_COOLDOWN-(shoe.dashReduction||0))+'초':'사용 불가';
  if(cd(old)!==cd(i))changes.push(`돌진 대기 ${cd(old)} → ${cd(i)}`);
 }
 return changes.length?`<p class="comparison">현재 장비 대비: ${changes.join(' / ')}</p>`:'';
}
function startFever(x,y){
 if(feverLeft<feverDuration()-.1){
  floatingText(x,y,'#ffe699','광맥 피버!',true);
  tone('fever');
 }
 feverLeft=feverDuration();
}
function registerBreak(x,y,t,amount){
 combo++;save.bestCombo=Math.max(save.bestCombo,combo);
 comboLeft=Math.max(8,Math.min(MAX_COMBO_SECONDS,interval()*Math.ceil((t.max||1)/power())+5));
 const triggered=combo===10||combo%25===0;
 if(triggered)startFever(p.x,p.y-16);
 if(save.settings.effects){
  const q=center(x,y);
  for(let i=0;i<Math.min(amount,5);i++)lootFlights.push({x:q.x+rnd(-9,9),y:q.y+rnd(-8,8),color:ores[t.ore].color,at:clock+.08+i*.036});
  if(lootFlights.length>40)lootFlights.splice(0,lootFlights.length-40);
 }
 return triggered;
}
// Aim from the shoulder to a point just inside the visible wall face.
function wallContact(point){
 const origin={x:p.x+6*p.face,y:p.y-14};
 const dx=point.x-origin.x,dy=point.y-origin.y;
 const span=Math.max(1,Math.abs(dx),Math.abs(dy));
 const inset=Math.min((T/2-4)/span,Math.max(0,1-31/Math.max(1,Math.hypot(dx,dy))));
 return {x:point.x-dx*inset,y:point.y-dy*inset};
}
function miningImpact(x,y,t,critical,destroyed,dashHit=false,contact=null){
 const q=center(x,y),material=t.k==='ore'?ores[t.ore].color:t.k==='dirt'?'#aa8b68':'#96acc0';
 const angle=Math.atan2(q.y-p.y,q.x-p.x),dx=Math.cos(angle),dy=Math.sin(angle);
 const oreBreak=destroyed&&t.k==='ore',heavy=dashHit||blast||equipItem('tool').icon==='hammer';
 const jackpot=oreBreak&&(t.core||t.rich);
 const strong=oreBreak||critical||heavy;
 const face=contact||{x:q.x-dx*T*.26,y:q.y-dy*T*.26};
 if(combo)comboLeft=Math.max(comboLeft,interval()*1.5+2);
 if(save.settings.shake)lastHit={dx,dy,at:clock,push:jackpot?6:strong?4:2};
 if(strong)hitStop=Math.max(hitStop,jackpot?.054:dashHit?.048:oreBreak?.029:.022);
 if(!save.settings.effects)return;
 impactRings.push({...face,at:clock,critical,material,color:dashHit?'#baffee':critical?'#fff3a6':material,big:strong,jackpot,angle,shatter:oreBreak});
 if(impactRings.length>16)impactRings.shift();
 const count=save.settings.eco?(strong?6:2):jackpot?28:oreBreak?21:strong?16:destroyed?12:9;
 for(let n=0;n<count;n++){
  const spark=n%3===0;
  const direction=angle+Math.PI+(oreBreak?rnd(-3.14,3.14):rnd(-1.52,1.52));
  const speed=spark?rnd(112,strong?265:182):rnd(48,strong?166:112);
  const life=spark?rnd(.14,.26):rnd(.24,strong?.59:.38);
  particles.push({...face,vx:Math.cos(direction)*speed,vy:Math.sin(direction)*speed-rnd(12,46),
   life,max:life,spark,size:rnd(2,destroyed?7:4),spin:spark?0:(n%2?1:-1)*(5+n%7),color:spark?'#ffda78':material});
 }
 if(particles.length>150)particles.splice(0,particles.length-150);
}
function drawFragment(a){
 c.globalAlpha=Math.max(0,a.life/a.max);
 if(a.spark&&!save.settings.eco){
  const length=Math.hypot(a.vx,a.vy)*.069*a.life/a.max;
  c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(a.vy,a.vx));
  poly([[-length,0],[0,-1.45],[3,0],[0,1.45]],a.color);
  poly([[-length*.58,0],[1,-.8],[2,0],[1,.8]],'#fffde5');
  c.restore();return;
 }
 if(!a.spin||save.settings.eco){c.fillStyle=a.color;c.fillRect(a.x,a.y,a.size,a.size);return}
 c.save();c.translate(a.x,a.y);c.rotate(a.spin*(a.max-a.life));c.scale(a.size,a.size);
 poly([[-.65,-.28],[.15,-.6],[.65,.15],[-.22,.55]],a.color);
 poly([[-.65,-.28],[.25,.03],[.65,.15],[-.22,.55]],'#15203289');
 poly([[-.65,-.28],[.15,-.6],[.1,-.23]],'#fff4ccb5');
 c.restore();
}
function strikeLight(r,age){
 const shatter=r.shatter,large=r.big;
 const radius=r.jackpot?57:shatter?48:large?39:26;
 const life=Math.max(0,1-age/(large?.86:.64));
 if(!life)return;
 c.save();c.translate(r.x,r.y);c.rotate(r.angle);
 if(!save.settings.eco){
  const glow=c.createRadialGradient(0,0,0,0,0,radius);
  glow.addColorStop(0,'#fff9dc');glow.addColorStop(.34,r.critical?'#ffac37':r.material);
  glow.addColorStop(1,'rgba(0,0,0,0)');
  c.globalCompositeOperation='lighter';c.globalAlpha=life*life*.73;
  c.fillStyle=glow;c.fillRect(-radius,-radius,radius*2,radius*2);
  c.globalCompositeOperation='source-over';
 }
 // Split the pressure wave at the point of contact, leaving the ore readable.
 const wave=radius*(1-life**3)+3;
 c.globalAlpha=life*.91;c.lineWidth=(large?3:1.8)*life;
 c.strokeStyle=r.critical?'#ffcc58':'#fff1be';
 for(const side of [-1,1]){
  c.beginPath();c.arc(0,0,wave,side*1.65-.88,side*1.65+.88);c.stroke();
 }
 if(r.critical){
  c.rotate(-.61);c.globalAlpha=life;
  const d=radius*(.8+.5*(1-life)),w=4*life;
  poly([[-d,0],[0,-w],[d,0],[0,w]],'#ffb42c');
  poly([[-d*.88,0],[0,-w*.55],[d*.88,0],[0,w*.55]],'#ffffe3');
 }
 c.restore();
}
function drawMiningEffects(){
 if(!save.settings.effects)return;
 c.save();
 for(const r of dashTrail){
  const age=(clock-r.at)/.24;
  if(age<0||age>=1)continue;
  c.globalAlpha=.58*(1-age);
  c.strokeStyle='#91e3d3';c.lineWidth=2;
  for(const side of [-1,1]){
   const x=r.x-r.dy*6*side,y=r.y+r.dx*6*side+3;
   c.beginPath();c.moveTo(x,y);c.lineTo(x-r.dx*14,y-r.dy*14);c.stroke();
  }
 }
 for(const r of impactRings){
  const age=(clock-r.at)/.35;
  if(age<0||age>=1)continue;
  c.globalAlpha=(1-age)*.85;c.strokeStyle=r.color;c.lineWidth=r.big?2.5:1.5;
  if(r.burst){
   c.save();c.translate(r.x,r.y);c.rotate(r.at*3);
   for(let i=0;i<8;i++){
    c.rotate(Math.PI/4);
    const d=9+(r.jackpot?58:45)*(1-(1-age)**3),w=4*(1-age);
    poly([[d-w*2,0],[d,-w],[d+w*3,0],[d,w]],i%2?'#fff3c7':r.color);
    if(!save.settings.eco)poly([[d-w,0],[d,-w*2],[d+w,0],[d,w*2]],'#fffada');
   }
   c.restore();
  }
  if(r.crack){
   const reach=T*Math.min(1,age*3);
   c.beginPath();c.moveTo(r.x,r.y);
   c.lineTo(r.x+r.dx*reach*.5-r.dy*3,r.y+r.dy*reach*.5+r.dx*3);
   c.lineTo(r.x+r.dx*reach,r.y+r.dy*reach);c.stroke();continue;
  }
  if(Number.isFinite(r.angle))strikeLight(r,age);
  if(Number.isFinite(r.angle)&&age<.65&&!save.settings.eco){
   const u=age/.65;
   c.save();c.translate(r.x,r.y);c.rotate(r.angle);
   c.globalAlpha=(1-u)*(r.big?1:.74);
   const count=r.shatter?13:r.big?9:5;
   for(let i=0;i<count;i++){
    const a=r.shatter?i*Math.PI*2/count:Math.PI-1.35+2.7*i/(count-1);
    const reach=(r.shatter?52:r.big?43:29)*(1-(1-u)**3)*(.65+.17*(i%3));
    const width=(1-u)*(r.big?2.2:1.3);
    c.save();c.rotate(a);
    poly([[reach*.45,0],[reach,-width],[reach+6*(1-u),0],[reach,width]],i%2?r.color:'#fff2b1');
    c.restore();
   }
   c.restore();
  }
  if(Number.isFinite(r.angle)&&age<.34){
   const flash=1-age/.34;
   c.save();c.translate(r.x,r.y);c.rotate(r.angle);
   c.globalAlpha=flash;
   c.scale(r.big?1.85:1.2,r.big?1.85:1.2);
   poly([[-9,-1],[-3,-3],[-5,-13],[1,-4],[9,-6],[4,0],[10,5],[1,3],[-3,11],[-3,3]],'#fff2bc');
   c.restore();
  }
  if(Number.isFinite(r.angle))continue;
  const radius=4+age*(r.jackpot?41:r.big?29:11);
  c.beginPath();c.ellipse(r.x,r.y,radius,radius*.74,0,0,Math.PI*2);c.stroke();
  if(r.jackpot&&age<.42){
   c.fillStyle=r.color;c.globalAlpha=(.42-age)*.85;
   poly([[r.x-10,r.y],[r.x,r.y-9],[r.x+10,r.y],[r.x,r.y+9]],r.color);
  }
  if(age<.3&&r.big){
   c.globalAlpha=1-age*3;
   for(let i=-1;i<=1;i++){
    const angle=(r.angle||0)+Math.PI+i*.68;
    c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x+Math.cos(angle)*10,r.y+Math.sin(angle)*10);c.stroke();
   }
  }
 }
 for(const r of lootFlights){
  const age=(clock-r.at)/.55;
  if(age<0||age>=1)continue;
  const approach=age*age;
  const x=r.x+(p.x-r.x)*approach,y=r.y+(p.y-10-r.y)*approach-Math.sin(age*Math.PI)*21;
  c.globalAlpha=Math.min(1,(1-age)*3);
  poly([[x,y-5],[x+4,y],[x,y+5],[x-4,y]],r.color,'#151d2d');
  poly([[x,y-4],[x,y],[x-3,y]],'#fff3d6');
 }
 c.restore();
}

function tree(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);ellipse(6,17,25,7,'#263c3622');rr(-4,-13,8,35,1,'#765b43');poly([[-25,3],[0,-49],[25,3]],'#4f7164');poly([[-20,-13],[0,-58],[20,-13]],'#638878');poly([[0,-58],[0,3],[25,3]],'#405e55');c.restore()}
function building(b){const {x,y,w,h}=b,accent={mine:'#d39a36',gear:'#d88937',market:'#4e8a88',quest:'#567b9b',inn:'#658264',altar:'#4abbcc'};rr(x+8,y+17,w,h,3,'#24383228');if(b.id==='mine'){poly([[x-10,y+h],[x+4,y+34],[x+47,y-7],[x+w-32,y+4],[x+w+15,y+63],[x+w,y+h]],'#818c84','#536259');rr(x+36,y+45,w-72,h-44,3,'#24332f');rr(x+29,y+37,w-58,13,1,'#a37c4c','#514d3b');rr(x+34,y+49,11,h-44,1,'#b99666');rr(x+w-45,y+49,11,h-44,1,'#b99666');for(let i=0;i<5;i++)rr(x+49,y+h-12+i*9,w-98,4,0,'#727c73');rr(x+53,y+h-15,4,62,0,'#a8b1aa');rr(x+w-57,y+h-15,4,62,0,'#a8b1aa');rr(x+47,y+47,7,18,2,'#ffda75');rr(x+w-54,y+47,7,18,2,'#ffda75')}else{rr(x,y+29,w,h-29,2,'#e4e2d8','#67766e');poly([[x-8,y+35],[x+26,y-7],[x+w-22,y-7],[x+w+8,y+35]],b.id==='gear'?'#a76f4e':'#607b78','#465b57');for(let i=1;i<7;i++){c.strokeStyle='#ffffff23';c.lineWidth=1;c.beginPath();c.moveTo(x+26+i*(w-48)/7,y-3);c.lineTo(x+6+i*(w-10)/7,y+31);c.stroke()}rr(x+w/2-25,y+h-55,50,55,1,'#455d5b');for(let i=0;i<5;i++)rr(x+w/2-22,y+h-50+i*9,44,2,0,'#708a84');for(const xx of [x+15,x+w-50]){rr(xx,y+53,35,27,1,'#526f78','#485f5b');rr(xx+3,y+56,29,3,0,'#a9c9ce');rr(xx+16,y+55,2,23,0,'#b8c7bf')}rr(x-4,y+32,w+8,7,1,accent[b.id]);if(b.id==='gear'){rr(x-24,y+h-19,35,16,1,'#536367');rr(x-16,y+h-3,7,15,0,'#7b674f');rr(x+1,y+h-3,7,15,0,'#7b674f');label('⚒',x+w/2,y+65,'#e4ad50',24)}if(b.id==='market'){for(let i=0;i<3;i++)rr(x+w+4+i*6,y+h-24-i*8,26,23,1,'#bda078','#76694f');label('G',x+w/2,y+65,'#e2c66c',22)}if(b.id==='quest'){rr(x+w+8,y+58,44,54,1,'#ad8b59','#735f42');rr(x+w+14,y+64,30,38,0,'#f4f1df');label('의뢰',x+w+29,y+87,'#4c5e54',10)}if(b.id==='inn'){rr(x+w+6,y+h-36,38,32,2,'#6a7c75','#435c51');ellipse(x+w+25,y+h-20,10,10,'#334e48');label('↻',x+w+25,y+h-16,'#c0d2c8',16)}}const width=Math.max(110,b.name.length*14+24);rr(x+w/2-width/2,y-41,width,28,3,'#f7f8f2','#61746b');rr(x+w/2-width/2,y-41,4,28,0,accent[b.id]);label(b.name,x+w/2,y-22,'#263e35',13);label({mine:'탐험 출발',gear:'구매 / 장착',market:'광물 도감',quest:'목표 / 보상',inn:'자동 채굴'}[b.id],x+w/2,y+h+28,'#364d40',11)}
function flower(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;ellipse(Math.cos(a)*4,Math.sin(a)*4,3.4,3.4,'#f4dfc5')}ellipse(0,0,2.4,2.4,'#dfb96d');c.restore()}
function npc(x,y,color,hat=false){ellipse(x,y+5,10,4,'#243e3328');rr(x-8,y-18,16,20,3,color,'#4a6157');rr(x-7,y+1,5,9,1,'#465b59');rr(x+2,y+1,5,9,1,'#465b59');rr(x-7,y-30,14,13,4,'#cca582');rr(x-9,y-33,18,7,2,hat?'#cda54b':'#526b65');rr(x-4,y-25,9,3,1,'#394d47')}
function mineDraw(){if(window.DeepminePixelArt?.ready){pixelMineDraw();return}const a=areaInfo(),pal=a.theme;c.fillStyle='#c1c5bb';c.fillRect(0,0,gw*T,gh*T);const x0=Math.max(0,Math.floor((cam.x-vw/zoom/2)/T)),x1=Math.min(gw-1,Math.ceil((cam.x+vw/zoom/2)/T)),y0=Math.max(0,Math.floor((cam.y-vh/zoom/2)/T)),y1=Math.min(gh-1,Math.ceil((cam.y+vh/zoom/2)/T));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=tile(x,y),xx=x*T,yy=y*T,seen=discovered[y]?.[x],visible=dist(p,center(x,y))<view();if(!seen){rr(xx,yy,T+.4,T+.4,0,'#344945');continue}if(['dirt','rock','ore','bedrock'].includes(t.k)){rr(xx+2,yy+4,T-4,T-4,2,'#263b3944');rr(xx+2,yy+1,T-4,T-5,2,t.k==='bedrock'?'#43534f':t.k==='dirt'?'#8b8a74':'#717f7b','#53625a');ellipse(xx+13,yy+8,6,2.2,'#fff3');if(t.k==='ore'&&!t.hidden){if(t.core)ellipse(xx+21,yy+21,20,18,'#f3ddb788');oreFormationDraw(x,y,t);oreFractureDraw(x,y,t)}if(t.k==='ore'&&!t.hidden&&visible){rr(xx+1,yy+28,40,12,4,'#fff9e8');label(ores[t.ore].name,xx+21,yy+37,'#334c45',8)}if(t.k==='rock'){poly([[xx+9,yy+28],[xx+13,yy+14],[xx+28,yy+11],[xx+34,yy+28]],'#9aaba4','#586f65')}if(t.hp<t.max){rr(xx+7,yy+34,28,3,2,'#86957e66');rr(xx+7,yy+34,28*Math.max(0,t.hp/t.max),3,2,'#dba672')}}else{if(t.v===0){if(area==='grove'){rr(xx+15,yy+20,6,9,3,'#e7d8bd');ellipse(xx+18,yy+20,10,5,'#dda9a1')}else if(area==='tide'){c.strokeStyle='#90b9ba66';c.lineWidth=2;c.beginPath();c.arc(xx+20,yy+20,8,.2,2.7);c.stroke()}else if(area==='frost'){ellipse(xx+13,yy+19,2,2,'#fff9');ellipse(xx+30,yy+27,2,2,'#fff9')}else if(area==='astral'){label('✧',xx+20,yy+27,'#f9ecc4',16)}else if(area==='meadow')rr(xx+17,yy+20,6,2,0,'#a4aba0');else ellipse(xx+21,yy+21,3,1,'#a492c355')}if(t.k==='stairs'){rr(xx+3,yy+4,36,35,12,'#a3ac8e','#8d9c80');rr(xx+10,yy+7,4,29,2,'#f2e1bb');rr(xx+28,yy+7,4,29,2,'#f2e1bb');for(let i=0;i<3;i++)rr(xx+11,yy+10+i*9,20,4,2,'#fff0ce');rr(xx-8,yy-16,58,16,5,'#fff9dc');label('아래층 ↓',xx+21,yy-4,'#5f562f',10)}if(t.k==='chest'||t.k==='charger')caveUtility(t.k,xx+T/2,yy+T/2);if(t.relay||t.cart||t.lamp||t.flood||t.vent!==undefined||t.sealedBy||t.veinCache)drawFieldSite(t,xx+T/2,yy+T/2,visible);if(looseOreCount(t))drawLooseOre(t,xx+T/2,yy+T/2,visible);}if(!visible)rr(xx,yy,T+.3,T+.3,0,'#34494388')}
for(const e of enemies)if(dist(e,p)<=view())drawStoneBeetle(e);}
function playerDraw(){if(conceptPlayerDraw())return;if(window.DeepminePixelArt?.ready){pixelPlayerDraw();return}const moving=!!(input?.drag||keys.size||route.length),step=moving?Math.sin(walk)*3:0,skin=equipItem('skin'),col={basic:'#dca13f',bunny:'#748c9e',mole:'#9a7652',robot:'#4c9b91',star:'#80719b'}[skin.id];ellipse(p.x,p.y+8,14,5,'#172d3244');c.save();c.translate(p.x,p.y+(moving?Math.abs(step)*-.25:0));rr(-10,-24,20,24,3,'#415a61','#294047');rr(-12,-20,24,15,3,col,'#344b49');rr(-8,-20,3,14,0,'#ecd896');rr(5,-20,3,14,0,'#ecd896');rr(-10,0+step,8,11,2,'#30464a');rr(3,0-step,8,11,2,'#30464a');rr(-10,-38,20,16,5,'#cda582','#6c6957');rr(-12,-44,24,12,5,col,'#4c5b51');rr(-15,-34,30,4,1,'#3f5554');rr(-8,-29,16,5,1,'#334b51');rr(-2,-40,6,6,1,'#fff3b7');rr(-16,-19,6,20,2,'#516963');rr(11,-16,6,14,2,'#b69368');c.save();c.translate(p.face*17,-4);const swing=attackClock>0?Math.sin(attackClock/interval()*Math.PI):0;c.rotate(p.face*(-.3-swing*.9));if(equipItem('tool').icon==='drill'){rr(-7,-16,15,22,2,'#dca03c','#344a4d');poly([[-5,-16],[1,-31],[7,-16]],'#c4d6d7','#344a4d');rr(-3,6,7,8,1,'#40585c')}else{rr(-2,-14,5,29,1,'#a57c48','#514f3c');poly([[-16,-12],[-8,-20],[13,-19],[17,-11],[6,-14],[-4,-14]],'#b9cdd0','#3c575b');if(equipItem('tool').icon==='hammer')rr(-12,-21,26,14,1,'#7d969e','#334e58')}c.restore();c.restore();if(clock-skillRing<.6){const age=clock-skillRing;c.strokeStyle=`rgba(219,156,43,${1-age/.6})`;c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,25+age*150,0,7);c.stroke()}}
function townDraw(){if(!townCache){townCache=document.createElement('canvas');townCache.width=townWidth*1.5;townCache.height=1575;const main=c;c=townCache.getContext('2d');c.scale(1.5,1.5);pixelTownScene();c=main}c.save();c.imageSmoothingEnabled=false;c.drawImage(townCache,0,0,townWidth,1050);c.restore();if(near?.door)ellipse(near.door.x,near.door.y+4,18,6,'#f5d59466')}
function miningTarget(point){
 if(!point)return null;
 const tx=Math.floor(point.x/T),ty=Math.floor(point.y/T),t=tile(tx,ty);
 if(!discovered[ty]?.[tx]||!['ore','rock','dirt'].includes(t?.k))return null;
 if(dist(p,center(tx,ty))>view()*.9)return null;
 return {tx,ty,t};
}
function activeMiningTarget(){
 if(mode!=='mine'||paused||goal?.guide)return null;
 if(route.length)return miningTarget(goal)||miningTarget(route[0]);
 return recentMiningHit?.until>clock?miningTarget(recentMiningHit):null;
}
function updateMiningReadout(){
 const target=activeMiningTarget(),readout=$('miningReadout');
 readout.hidden=!target;
 if(!target)return;
 const {t}=target,visibleOre=t.k==='ore'&&!t.hidden;
 const name=visibleOre&&treasureId&&t.vein===treasureId?'보물 '+ores[t.ore].name:visibleOre&&t.rich?'고품질 '+ores[t.ore].name:visibleOre&&t.tagged?'금빛 '+ores[t.ore].name:t.geode?'거대 결정 '+t.geode+'단계':t.seamRoom?'빛나는 균열':visibleOre?ores[t.ore].name:t.k==='dirt'?'흙벽':'암반';
 const vein=visibleOre?veins.get(t.vein):null;
 const progress=t.geode&&t.limit>elapsed?' / 보너스 '+Math.ceil(t.limit-elapsed)+'초':vein?.total>1?` / 광맥 ${vein.total-vein.parts.size}/${vein.total}칸`:'';
 const max=Number.isFinite(t.max)?Math.max(t.max,t.hp):t.hp;
 const clearing=route.length>1&&miningTarget(route[0])&&goal?.tx===target.tx&&goal?.ty===target.ty;
 const details=`${clearing?'통로 확보 중 / ':''}${name} / 내구도 ${t.hp}/${max}${progress}`;
 const text=$('miningReadoutText');
 if(text.textContent!==details)text.textContent=details;
 $('miningReadoutBar').style.width=clamp(t.hp/max*100,0,100)+'%';
}
function drawPrecision(){
 if(!strikeReady()||nearest()||bagFull())return;
 const q=center(weakSpot.tx,weakSpot.ty),u=(elapsed-weakSpot.start)/(weakSpot.end-weakSpot.start);
 c.save();c.translate(q.x,q.y-35);
 rr(-36,-6,72,12,5,'#09171feb','#54756a');
 rr(-9,-4,23,8,2,'#46c899');
 block(Math.round(-32+64*u)-1,-6,3,12,'#fff6c4');
 for(let i=0;i<3;i++){
  const x=(i-1)*10;
  poly([[x,-17],[x+4,-13],[x,-9],[x-4,-13]],i<runReport.perfect%3?'#ffdd77':'#355461','#0a1c29');
 }
 c.restore();
}
function drawMiningTarget(){
 if(aimedOre()){
  const {x,y}=center(goal.tx,goal.ty);
  poly([[x-7,y-27],[x+7,y-27],[x,y-18]],'#ffe08a','#483522');
 }
 const target=activeMiningTarget();
 if(!target)return;
 const {tx,ty,t}=target,x=tx*T+4,y=ty*T+4,size=T-8;
 const color=t.k==='ore'&&!t.hidden?'#ffe3a1':'#b9eee4';
 c.save();c.lineWidth=2;c.lineCap='round';c.strokeStyle=color;
 for(const [sx,sy] of [[1,1],[-1,1],[1,-1],[-1,-1]]){
  const px=x+(sx<0?size:0),py=y+(sy<0?size:0);
  c.beginPath();c.moveTo(px,py+sy*7);c.lineTo(px,py);c.lineTo(px+sx*7,py);c.stroke();
 }
 c.restore();
}
function draw(){c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,vw,vh);c.fillStyle=mode==='town'?'#253b45':'#142333';c.fillRect(0,0,vw,vh);c.save();const shakeAmount=save.settings.shake?shake:0;
 const kick=save.settings.shake?Math.max(0,1-(clock-lastHit.at)/.19)**2*lastHit.push:0;
 const screenX=vw/2+Math.sin(clock*97)*shakeAmount*5+lastHit.dx*kick;
 const screenY=vh/2+Math.cos(clock*83)*shakeAmount*4+lastHit.dy*kick;
 renderedCamera={...cam,zoom,screenX,screenY};
 c.translate(screenX,screenY);c.scale(zoom,zoom);c.translate(-cam.x,-cam.y);if(mode==='town')townDraw();else mineDraw();if(route.length){c.strokeStyle=goal?.guide?'#94ddd0':'#7c9c8dbb';c.lineWidth=goal?.guide?2.5:2;c.setLineDash([3,8]);c.beginPath();c.moveTo(p.x,p.y);for(const n of route)c.lineTo(n.x,n.y);c.stroke();c.setLineDash([])}if(goal&&(mode==='town'||!miningTarget(goal))){const pulse=1+Math.sin(clock*5)*.12;c.strokeStyle='#b58a59';c.lineWidth=2;c.beginPath();c.ellipse(goal.x,goal.y,12*pulse,6*pulse,0,0,7);c.stroke()}if(mode==='town')townActorsDraw();else playerDraw();drawRockfall();drawMiningEffects();for(const a of particles)drawFragment(a);c.globalAlpha=1;for(const e of effects){const age=clock-e.born;const y=e.y-18-age*(e.emphasis?29:23);
 c.save();
 c.globalAlpha=Math.min(1,(.8-age)*5);
 c.textAlign='center';c.font=`700 ${e.emphasis?(age<.14?16:14):11}px system-ui`;
 c.strokeStyle='#111d2a';c.lineWidth=3;c.strokeText(e.text,e.x,y);
 c.fillStyle=e.color;c.fillText(e.text,e.x,y);c.restore()}if(mode==='mine'){
 const lamp=c.createRadialGradient(p.x,p.y-22,4,p.x,p.y-22,T*2.8);
 lamp.addColorStop(0,'#ffd89524');lamp.addColorStop(1,'#ffd89500');
 c.fillStyle=lamp;c.fillRect(p.x-T*3,p.y-22-T*3,T*6,T*6);
 const light=c.createRadialGradient(p.x,p.y,view()*.46,p.x,p.y,view()*1.03);light.addColorStop(0,'#101c2400');light.addColorStop(.72,'#101c244d');light.addColorStop(1,'#101c24');c.fillStyle=light;c.fillRect(cam.x-vw/zoom,cam.y-vh/zoom,vw/zoom*2,vh/zoom*2);if(!paused){drawMiningTarget();drawFind();drawGlint();drawPrecision()}}c.restore();if(shake>0&&save.settings.effects){c.fillStyle=`rgba(210,110,99,${shake*.12})`;c.fillRect(0,0,vw,vh)}}
// A tap follows only the connected seam. A drag or another tap replaces the route.
function continueSeam(n){
 if(mode!=='mine'||!n.chain||!save.settings.auto||bag.reduce((a,b)=>a+b,0)>=bagMax())return;
 const vein=veins.get(n.chain);
 if(!vein||!vein.parts.size)return;
 const cells=[{x:n.tx,y:n.ty}],seen=new Set([n.tx+','+n.ty]);
 for(const pos of cells){
  for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){
   const tx=pos.x+dx,ty=pos.y+dy,key=tx+','+ty,t=tile(tx,ty);
   if(!discovered[ty]?.[tx]||t?.vein!==n.chain||seen.has(key))continue;
   seen.add(key);
   if(t.k==='air'){cells.push({x:tx,y:ty,prev:pos});continue}
   if(t.k!=='ore'||t.hidden||!vein.parts.has(key))continue;
   // On a fork, walk back through the cleared seam only.
   const path=[];
   for(let node=pos;node.prev;node=node.prev)path.push({...center(node.x,node.y),tx:node.x,ty:node.y});
   goal={tx,ty,...center(tx,ty),chain:n.chain};
   route.push(...path.reverse(),goal);
   return;
  }
 }
}
function update(dt){
 animationTime+=dt;
 attackClock=Math.max(0,attackClock-dt);shake=Math.max(0,shake-dt*2);
 const {dx,dy}=moveIntent(),dashing=!!dash;
 let moved=false;
 if(dashing)moved=advanceDash(dt);
 else if(input?.drag){
 const len=Math.hypot(dx,dy);
 if(len>4){
  const speed=clamp((len-4)/30*save.settings.sensitivity,.2,1);
  moved=moveVec(dx,dy,dt*speed,save.settings.auto||actionHeld);
 }
}else if(dx||dy){moved=moveVec(dx,dy,dt,save.settings.auto||actionHeld)}else if(route.length){const n=route[0],d=dist(p,n);if(mode==='mine'&&n.tx!==undefined&&['dirt','rock','ore'].includes(tile(n.tx,n.ty)?.k)){if(d<T*1.5){if(!dig(n.tx,n.ty)){route=[];goal=null}}else moved=moveVec(n.x-p.x,n.y-p.y,Math.min(dt,(d-T*.95)/moveSpeed()))}else if(d<3||n.directHit){route.shift();if(!route.length){goal=null;if(mode==='mine')continueSeam(n);else if(atGate())updateUI()}}else{moved=moveVec(n.x-p.x,n.y-p.y,Math.min(dt,d/moveSpeed()));if(!moved){route=[];goal=null}}}
if(mode==='mine'){comboLeft=Math.max(0,comboLeft-dt);feverLeft=Math.max(0,feverLeft-dt);if(!comboLeft&&!feverLeft)combo=0;if(level()>runMilestone){runMilestone=level();toast(`광부 Lv.${level()}! 스탯 포인트가 늘었습니다.`)}elapsed+=dt;updateRockfall();tickBattery(dt);reveal();if(energy<20&&warning<1){warning=1;toast('배터리 20% 미만입니다. 귀환을 준비하세요.')}if(energy<8&&warning<2){warning=2;toast('배터리 8% 미만! 귀환하면 광물을 모두 지킬 수 있습니다.')}if(energy<=0){returnTown(false);return}if(!input&&!dashing&&!route.length&&attackClock<=0&&!nearest()&&(actionHeld||save.settings.auto)){
 const stationary=!input?.drag&&!keys.size&&!route.length;
 if(moved||stationary||actionHeld){
  const target=autoTarget(!actionHeld);
  if(target){
   const {angle,face}=p;
   dig(target.x,target.y);
   if(moved){p.angle=angle;p.face=face}
  }
 }
}for(const e of enemies){e.stepping=false;e.cool=Math.max(0,e.cool-dt);const d=dist(e,p);if(d<36){if(attackClock<=0&&!dashing){attackClock=interval();miningPose={x:e.x,y:e.y,cycle:attackClock};e.hp-=power();e.impact=elapsed;spawnFx(e.x,e.y,'#e5b6cf',`−${power()}`);tone()}if(e.cool<=0){energy=Math.max(0,energy-.7);e.cool=1.6;shake=.6;spawnFx(p.x,p.y,'#e8b5a5','배터리 −0.7%')}}else if(d<180){const step=dt*23,dx=(p.x-e.x)/d*step,dy=(p.y-e.y)/d*step;if(!solid(e.x+dx,e.y+dy)){e.x+=dx;e.y+=dy;e.travel=(e.travel||0)+step;e.heading=Math.atan2(dy,dx);e.stepping=true}}}enemies=enemies.filter(e=>{if(e.hp>0)return true;const gain=20+floor*5;save.coins+=gain;save.earned+=gain;runReport.loot+=gain;save.xp+=3;spawnFx(e.x,e.y,'#f2d69b',`+${gain}G`);return false});if(energy<=0){returnTown(false);return}const tx=Math.floor(p.x/T),ty=Math.floor(p.y/T),t=tile(tx,ty);collectLooseOre(tx,ty,t);if(t?.k==='chest')collectChest(t)}
if(mode==='mine'&&save.settings.autoReturn&&!dash&&bagFull()){quickReturn();return}
if(mode==='mine'){tickRelay(dt);checkDiscovery()}
if(sealFight)tickSeal(dt);
syncRigMotion(dt,moved);const halfW=vw/zoom/2,halfH=vh/zoom/2;
 const targetX=mode==='town'?townCameraAxis(p.x,townWidth,halfW):p.x;
 const targetY=mode==='town'?townCameraAxis(p.y,1050,halfH):p.y+Math.min(T*2,halfH*.2);const ease=1-Math.exp(-dt*13);cam.x+=(targetX-cam.x)*ease;cam.y+=(targetY-cam.y)*ease;}
function townCameraAxis(position,size,halfView){
 const margin=Math.min(size/2,Math.max(0,halfView-72));
 return clamp(position,margin,size-margin);
}
function resetRigMotion(){
 findEffect=null;lastSwift=-10;nextDiscoveryCheck=-1;
 fallingRock=null;weakSpot=null;
 relayGuide=null;glintQueued=false;glint=null;relayCount=0;relayLock=null;relayRetryAt=0;
 locomotion.lastMove=-10;locomotion.distance=0;locomotion.blend=0;locomotion.dashBlend=0;locomotion.moving=false;
 locomotion.visualPitch=motionPitch(p.angle);locomotion.rear=Math.sin(locomotion.visualPitch)<-.62;miningPose=null;recentMiningHit=null;attackClock=0;
 releasedPose=null;releaseLeft=0;dash=null;dashTrail=[];effects=[];particles=[];impactRings=[];lootFlights=[];hitStop=0;lastHit.at=-10;shake=0;
}
function syncRigMotion(dt,moved){
 locomotion.moving=moved;
 locomotion.dashBlend+=((dash?1:0)-locomotion.dashBlend)*(1-Math.exp(-dt*28));
 if(locomotion.dashBlend<.001)locomotion.dashBlend=0;
 if(miningPose&&(moved||miningPose.broken||(miningPose.contact&&!route.length&&!actionHeld&&!save.settings.auto)))miningPose.returning=true;
 locomotion.blend+=((moved?1:0)-locomotion.blend)*(1-Math.exp(-dt*20));
 locomotion.visualPitch+=(motionPitch(p.angle)-locomotion.visualPitch)*(1-Math.exp(-dt*14));
 const pitch=Math.sin(locomotion.visualPitch);
 locomotion.rear=pitch<(locomotion.rear?-.45:-.7);
 if(dash||attackClock>0){releasedPose=null;releaseLeft=0}
 else if(miningPose){
  releasedPose=miningPose.returning||moved?null:miningPose;
  releaseLeft=releasedPose ? .16 : 0;miningPose=null;
 }else{
  releaseLeft=Math.max(0,releaseLeft-dt);
  if(!releaseLeft)releasedPose=null;
 }
}
let nextPaint=0;
function frame(ms){
 // Keep static panels responsive without repainting the whole mine at display rate.
 if(paused&&last&&ms-last<80){requestAnimationFrame(frame);return}
 const dt=Math.min(.25,Math.max(0,(ms-(last||ms))/1000));last=ms;clock+=dt;if(!paused){hitStop=Math.max(0,hitStop-dt);let remaining=hitStop>0?0:dt;while(remaining>1e-9&&!paused&&hitStop<=0){const step=Math.min(.025,remaining);update(step);remaining-=step}}for(const a of particles){a.life-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=(a.spark?100:a.spin?300:170)*dt}particles=particles.filter(a=>a.life>0);impactRings=impactRings.filter(a=>clock-a.at<.35);lootFlights=lootFlights.filter(a=>clock-a.at<.55);dashTrail=dashTrail.filter(a=>clock-a.at<.24);effects=effects.filter(e=>clock-e.born<.8);if(!save.settings.eco||ms>=nextPaint-.5||paused){
 syncStrikeMeter();draw();drawWardrobePreview();
 nextPaint=save.settings.eco?Math.max(nextPaint+1000/30,ms+1000/30-1):0;
}
if(clock-uiTime>.15){uiTime=clock;updateUI()}if(clock-saveTime>3&&(!paused||saveFailed)){saveTime=clock;persist()}if(toastTime&&clock>toastTime){$('toast').classList.remove('show');toastTime=0}requestAnimationFrame(frame)}
$('shade').addEventListener('keydown',e=>{if(e.key!=='Tab')return;const nodes=[...$('sheet').querySelectorAll('button:not(:disabled),input,select,a[href],summary')];if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}});
try{const r=Object.prototype.hasOwnProperty.call(save,'activeRun')?save.activeRun:JSON.parse(localStorage.getItem(KEY+'_run')||'null');if(r)restoreRun(r)}catch{}resize();cam={x:p.x,y:p.y};updateUI();requestAnimationFrame(frame);if($('boot'))$('boot').hidden=true;if(!save.intro&&mode==='town'&&!save.trips&&!save.total&&!Object.keys(save.checkpoints||{}).length){save.intro=true;welcome();persist()}else if(mode==='mine'){manualPause=true;openSheet('pause','진행 중인 탐험이 있습니다','<p class="intro">저장된 위치에서 탐험을 이어갑니다.</p><button class="primary" id="resumeButton">이어서 탐험하기</button>');$('resumeButton').onclick=()=>{manualPause=false;closeSheet()}}
window.__deepmine={state:()=>({nickname:save.nickname,mode,floor,area,dashCooldown:mode==='mine'&&equipItem('feet')?.dash?dashCooldown():0,dashing:!!dash,skillCharge,combo,comboLeft,feverLeft,particles:particles.length,level:level(),rank:currentRank().id,rankName:currentRank().name,nextRank:nextRank()?.id||null,floorOreMined,floorGoal:floorGoal(),relayPending:mode==='mine'&&relayPending(),mastery:toolMasteryLevel(),freePoints:freePoints(),stats:{...save.stats},owned:[...save.owned],equipped:{...save.equipped},supplies:{...save.supplies},idle:save.idle?{...save.idle}:null,effective:{power:power(),interval:interval(),duration:duration(),bag:bagMax(),speed:moveSpeed(),crit:critChance()},p:{...p},paused,energy,coins:save.coins,total:save.total,route:route.length,bag:[...bag],up:{...save.up},goal:goal?{...goal}:null,near:near?.id,saveFailed,storageIssue:storageIssue?{...storageIssue}:null,backupFailed}),dig,beginDash,buyItem,equip,useSupply,beginIdle,claimIdle,idleReward,showShop,showIdle,showSupplies,start,moveTo:(x,y)=>mode==='town'?townPath(x,y):pathTo(x,y),returnTown,showGear,showStats,showMine,allocateStat,resetStats,useSkill,showMap,closeSheet,save:persist};
})();
