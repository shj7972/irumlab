export interface BlogPost {
    slug: string;
    title: string;
    description: string;
    date: string;
    updatedAt?: string;
    category: string;
    tags: string[];
    content: string; // HTML content
    readingTime: number; // minutes
}

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: "pubg-nickname-ideas",
        title: "배틀그라운드 닉네임 추천 모음: 쿨한 배그 영어 아이디와 규칙",
        description: "배틀그라운드(배그)에 어울리는 밀리터리·간결·유머 스타일 영어 닉네임과 PC 닉네임 규칙, 스쿼드 콜 팁까지 정리했습니다.",
        date: "2026-08-31",
        updatedAt: "2026-12-29",
        category: "게임 닉네임",
        tags: ["배그닉네임", "배틀그라운드닉네임", "배그아이디추천", "게임닉네임", "배그영어이름"],
        readingTime: 6,
        content: `
<h2>배틀그라운드 닉네임, 어떻게 지어야 할까?</h2>
<p>배틀그라운드는 100명이 생존을 겨루는 밀리터리 배틀로얄입니다. 킬 피드와 랭킹 화면에 뜨는 <strong>배그 닉네임은 전적 검색까지 이어지는 퍼스널 브랜드</strong>입니다. 밀리터리 컨셉이 기본인 게임이라 군사적·전술한 느낌의 영어 닉네임이 특히 잘 어울립니다.</p>

<h3>배그 닉네임 3대 스타일</h3>
<ul>
<li><strong>밀리터리/전술 스타일</strong> — SniperWolf, GhostRecon처럼 총기·전술 용어 활용</li>
<li><strong>쿨하고 간결한 스타일</strong> — 짧은 단일 단어로 세련된 이미지 (Frost, Onyx, Rogue)</li>
<li><strong>유쾌한 유머 스타일</strong> — 죽어도 웃기는 이름, 파밍하다 죽어도 웃음 한 판</li>
</ul>

<h3>밀리터리·전술 느낌 배그 닉네임 추천</h3>
<ul>
<li>SniperWolf, GhostRecon, SilentOps, NightRaider, SteelRain</li>
<li>TacticalBear, AlphaSquad, BravoSix, DeltaForce, EchoTango</li>
<li>HeadshotHero, ChickenDinner, WinnerWinner, LastZoneKing, FinalCircle</li>
<li>ZoneRunner, BlueZone, RedZoneKing, AirdropHunter, LootGoblin</li>
<li>AWMsniper, Kar98King, M416Master, AKMaddict, SCARLover</li>
<li>PanDeflector, FryingPanDuel, Level3Helmet, VestCarrier, MedkitMaster</li>
<li>EnergyDrink, PainKiller99, FirstAidKid, BandageBoy, BoostMaster</li>
</ul>

<h3>쿨하고 간결한 배그 영어 닉네임 추천</h3>
<ul>
<li>Frost, Onyx, Rogue, Viper, Saber</li>
<li>Blizzard, Tempest, Cyclone, Avalanche, Inferno</li>
<li>Shadow, Phantom, Specter, Wraith, Revenant</li>
<li>Falcon, Hawk, Raven, Condor, Osprey</li>
<li>Predator, Apex, Alpha, Vanguard, Renegade</li>
<li>Outlaw, Drifter, Wanderer, Nomad, Maverick</li>
<li>ColdSteel, IronSight, TrueSight, DeadEye, QuickScope</li>
<li>NoScopeKing, ClutchGod, ClutchMaster, SoloSquad, DuoSlayer</li>
<li>SquadLeader, TeamCarrier, MVPHunter, RankPusher, Conqueror</li>
</ul>

<h3>유머러스한 배그 닉네임 추천</h3>
<ul>
<li>FryingPanMaster, PanWarrior, PanDuelist, PanKing, PanSlayer</li>
<li>PochinkiBoss, SchoolDropper, MilitaryBaseKing, GeorgopolThug, PrimorskHunter</li>
<li>BridgeCamper, GrassCamper, BushWookie, TreeHugger, RockHider</li>
<li>LootOnlyDie, NoLootRush, PunchMaster, FistFighter, KickBoxer</li>
<li>RunFromZone, ZoneDodger, CircleRunner, BlueZoneSwimmer, RedZoneDancer</li>
</ul>

<h3>배그 닉네임 지을 때 팁</h3>
<ul>
<li><strong>길이 제한 확인</strong>: 배그 PC 닉네임은 영문 기준 4~16자까지 가능하지만, 로딩 화면과 킬 피드에서 짧은 이름이 더 눈에 띕니다.</li>
<li><strong>전적 검색을 생각하라</strong>: 친구가 전적을 찾아볼 때 부르기 쉬운 이름이 유리합니다.</li>
<li><strong>밈과 신조어 활용</strong>: 치킨(승리), 파밍, 프라이팬 같은 배그 밈이 들어가면 공감을 얻습니다.</li>
<li><strong>금지어 주의</strong>: 비속어·혐오 표현은 계정 제재 대상입니다.</li>
</ul>

<h3>AI로 나만의 배그 닉네임 만들기</h3>
<p>위 목록에서 마음에 드는 이름이 없다면 직접 조합하는 편이 빠릅니다. 이룸랩 <a href="/naming/english/game">게임 영어 닉네임 제조기</a>에 키워드(예: 저격, 닭, 강철)를 넣으면 배그 감성의 영어 닉네임을 즉시 추천받을 수 있습니다. 무료, 로그인 없이 바로 사용 가능합니다.</p>

<div style="background: #fef3c7; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #92400e; margin: 0 0 8px;">🐔 치킨 먹을 배그 닉네임, AI로 뽑기</p>
<a href="/naming/english/game" style="display: inline-block; background: #b45309; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 배그 닉네임 생성 →</a>
</div>

<h2>배그 닉네임, 실제 적용 전 확인할 것</h2>
<table>
<tr><th>항목</th><th>내용 (PC 버전 공식 기준)</th></tr>
<tr><td>길이</td><td>4~16자</td></tr>
<tr><td>사용 가능 문자</td><td>영문·숫자·하이픈(-)·밑줄(_)만 가능 (하이픈·밑줄 시작 불가, 한글·공백 불가)</td></tr>
<tr><td>개명</td><td>상점 닉네임 변경권(유료) 사용 — 첫 무료 변경권 지급 여부는 인벤토리 먼저 확인</td></tr>
<tr><td>이전 이름 보호</td><td>변경 후 일정 기간(7일) 이전 닉네임 재사용 제한</td></tr>
</table>
<p>배그는 킬 피드·랭킹·전적 검색에 이름이 지속적으로 노출됩니다. 모바일 버전은 PC와 허용 문자 규칙이 다르므로 생성 화면 안내를 함께 확인하세요.</p>

<h3>스쿼드에서 실제로 잘 불리는지 테스트</h3>
<p>팀 콜은 이렇게 이뤄집니다 — "00님 12시 방향!". 짧고 발음이 명확한 이름일수록 콜이 정확해집니다. 후보를 정했다면 보이스 채팅에서 친구에게 실제로 불러보게 하세요. 2음절 안쪽으로 끊어지는 이름이 교전 중 전달에 유리합니다.</p>

<h3>닉네임 결정 전 체크리스트 6단계</h3>
<ol>
<li>길이 4~16자 준수 및 12자 이내 유지 — 채팅·킬 피드에서 잘림 방지</li>
<li>0(영)과 O(오), I(아이)와 l(엘) 혼동 철자 조합 피하기</li>
<li>이미 사용 중인 인기 조합(King99 등) 중복 확인</li>
<li>뜻이 이상한 외국어 단어인지 검색 확인</li>
<li>PC 버전은 한글·공백 불가이므로 영문 표기로 확정</li>
<li>클랜·친구와의 통일성(접두사/접미사) 최종 결정</li>
</ol>

<h3>배그 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 대문자·소문자는 구분되나요?</strong><br>표시상 구분되지만, 검색·인지도에는 영향이 거의 없습니다. CamelCase(NightRaider) 조합이 가장 읽기 쉽습니다.</p>
<p><strong>Q. 배그 PC에서도 한글 닉네임을 쓸 수 있나요?</strong><br>배틀그라운드 PC 버전은 영문·숫자·하이픈·밑줄만 허용되며 한글과 공백은 사용할 수 없습니다. 모바일 버전은 앱 내 안내를 확인하세요.</p>
<p><strong>Q. 닉네임을 바꾸면 전적은 유지되나요?</strong><br>전적은 계정에 귀속되어 유지됩니다. 다만 전적 검색은 새 닉네임 기준으로 이루어지므로, 예전 이름으로 검색하면 찾을 수 없게 됩니다.</p>
`
    },
    {
        slug: "cafe-name-ideas",
        title: "카페 이름 짓기: 좋은 카페 상호 50선과 네이밍 공식",
        description: "창업 카페 이름 짓는 법과 좋은 카페 상호 50선 모음. 지역명 조합, 감성 단어 조합, 도메인과 상표 확인까지 카페 네이밍의 모든 것을 정리했습니다.",
        date: "2026-08-31",
        category: "브랜드 네이밍",
        tags: ["카페이름", "카페상호추천", "창업네이밍", "카페창업", "상호짓기"],
        readingTime: 6,
        content: `
<h2>카페 창업, 이름이 절반이다</h2>
<p>카페는 상호가 곧 첫 번째 마케팅입니다. 길에서 간판을 3초 본 사람이 기억하고, 인스타그램 태그를 붙이고, 다시 찾아오는 힘이 상호에서 나옵니다. 좋은 카페 이름은 <strong>발음 쉽고, 기억에 남고, SNS 태그가 자연스러운 이름</strong>입니다.</p>

<h3>카페 이름 짓는 4대 공식</h3>
<ol>
<li><strong>[지역명] + [감성 단어]</strong> — 성수연가, 연희다방처럼 동네 브랜드화</li>
<li><strong>[재료/음료] + [분위기 단어]</strong> — 원두와 나무, 콩과 우유 같은 직감적 조합</li>
<li><strong>조어/신조어</strong> — 음성학적으로 부드러운 자모 조합으로 독창적 브랜드(프리미엄 전략)</li>
<li><strong>외국어 차용</strong> — 프랑스어·이탈리아어 감성 단어로 프리미엄 분위기 연출</li>
</ol>

<h3>지역+감성 조합 카페 이름 예시 20선</h3>
<ul>
<li>연희다방, 성수연가, 망원숲, 한남정원, 서촌담</li>
<li>부산바다식당 카페, 해운대달카페, 광안리별, 송도구름, 영도노을</li>
<li>제주감귤밭, 애월해변, 좌천바람, 표선하늘, 성산일출</li>
</ul>

<h3>감성 단어 조합 카페 이름 30선</h3>
<ul>
<li>구름우유, 별빛콩, 달빛내림, 안개사이, 이슬머무는</li>
<li>숲속레터, 바람기억, 파도가격, 해안선, 밀물표기</li>
<li>오늘의향, 아침창가, 저물녘, 노을지기, 새벽다방</li>
<li>책상가장자리, 창가자리, 세번째컵, 여섯시반, 일곱층향</li>
<li>계절의끝, 초여름, 늦여름밤, 초겨울편지, 온겨울노트</li>
</ul>

<h3>영문·혼합 카페 이름 25선</h3>
<ul>
<li>Cafe Onhwa, Bean &amp; Bloom, Roast Atelier, Daily Grind, Cup &amp; Crumb</li>
<li>Morning Fog, Slow Pour, Third Space, Quiet Hours, Velvet Bean</li>
<li>Nine O'Clock, 6AM Roasters, Half Moon Coffee, Paper Cup Project, Cuppa Club</li>
<li>Maison du Cafe, Creme de Bean, La Petite Tasse, Bello Caffe, Amor Aroma</li>
</ul>

<h3>카페 상호 결정 전 체크리스트 5가지</h3>
<ol>
<li><strong>중복 상호 검색</strong> — 네이버 지도·인스타그램에서 같은 이름 카페가 있는지 먼저 확인</li>
<li><strong>도메인·인스타 핸들</strong> — 홈페이지(.kr/.com)와 @계정이 비어 있는지 체크</li>
<li><strong>상표권 검색</strong> — KIPRIS(kipris.or.kr)에서 유사 상표 등록 여부 확인</li>
<li><strong>간판 시뮬레이션</strong> — 한글 4~8자면 간판 가독성이 좋습니다. 너무 긴 이름은 메뉴판·컵 인쇄 비용도 올립니다</li>
<li><strong>부정적 연상 테스트</strong> — 이름을 말했을 때 웃음이 나오는 조합인지, 어색한 발음은 아닌지 주변에 물어보기</li>
</ol>

<h3>AI로 카페 이름 뽑아보기</h3>
<p>수십 개 후보가 필요하면 AI가 편합니다. 이룸랩 <a href="/naming/brand">AI 브랜드 네이밍</a>에서 업종 '카페', 키워드(예: 감성, 바다, 힐링), 타겟층만 입력하면 지역·분위기 기반 상호 후보를 즉시 생성해 드립니다. 상호 결정 전 도메인·상표 체크팁도 함께 제공합니다.</p>

<div style="background: #fef3c7; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #92400e; margin: 0 0 8px;">☕ 동네 1등 카페, 이름부터 잡기</p>
<a href="/naming/brand" style="display: inline-block; background: #92400e; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 카페 상호 생성 →</a>
</div>

<h2>카페 이름, 실제 창업에서 걸러지는 순간들</h2>
<p>이름을 정하면 두 가지 일이 동시에 생깁니다. <strong>사업자 등록(상호)이 이루어지고</strong>, <strong>고객의 입소문 단위가 정해집니다</strong>. 배달앱·네이버 지도·인스타 해시태그 — 이 세 곳에 같은 이름으로 노출되므로, 이름은 창업 계획서의 예산보다 먼저 확정해야 할 항목입니다.</p>

<h3>상호 충돌 확인: 이 순서로 하면 10분이면 끝</h3>
<ol>
<li><strong>네이버 지도·카카오맵 검색</strong> — 같은 지역에 동일·유사 상호가 있는지 확인 (근처에 같은 이름 카페가 있으면 지도 검색에서 유입이 갈립니다)</li>
<li><strong>특허로 상표 검색</strong> — 카페·음료 관련 상표류(30류, 43류)에서 동일·유사 상표 확인</li>
<li><strong>인스타 해시태그 검색</strong> — #[상호명] 게시물이 이미 있는지 확인 (기존 인지도가 크면 피하는 게 안전)</li>
<li><strong>도메인·SNS ID</strong> — 판촉·온라인 판매 계획이 있다면 함께 확보</li>
</ol>

<h3>카페 이름, 지역 유입을 노린다면</h3>
<p>배달·방문 고객은 "지역명 + 감성 단어" 조합에 반응합니다. 예: 성수 연남 홍대 같은 지역 접두사는 <strong>지도 검색 유입</strong>에 유리하고, 고유한 감성 단어는 <strong>SNS 화보성</strong>에 유리합니다. 둘 중 무엇을 먼저 노릴지가 이름 방향을 결정합니다.</p>
<table>
<tr><th>전략</th><th>이름 스타일</th><th>예시</th></tr>
<tr><td>지도 검색 유입</td><td>지역명 + 감성 단어</td><td>성수다방, 연남동밤</td></tr>
<tr><td>SNS 화보성</td><td>감성 단어만</td><td>물락, 흘러가는밤, 숲우</td></tr>
<tr><td>재방문·단골</td><td>담백한 우리말</td><td>매일다방, 아침창가</td></tr>
</table>

<h3>카페 상호 자주 묻는 질문</h3>
<p><strong>Q. 상호에 카페·커피라는 단어를 넣어야 하나요?</strong><br>필수는 아니지만, 지도·배달앱 검색에는 "카페"를 포함한 상호가 유리한 경우가 많습니다. 고유한 이름 뒤에 부제로 "카페"를 두는(예: 물락 카페) 절충도 흔합니다.</p>
<p><strong>Q. 프랜차이즈 이름과 비슷하면 문제되나요?</strong><br>유사 상표로 분쟁 위험이 있습니다. 스타벅스·투썬플레이스 등 대형 브랜드의 유사 표기는 특히 피하세요. 상표류 확인은 특허로 검색이 정석입니다.</p>
<p><strong>Q. 이름 바꾸기 어려운가요?</strong><br>사업자 상호 변경은 가능하지만, 간판·SNS·지도 등록 모두 다시 정리해야 합니다. 창업 초기 1~2주를 심사에 충분히 쓰는 게 가장 저렴합니다.</p>

<h3>이름이 좋은 카페의 공통점</h3>
<p>말하기 쉽고, 쓰기 쉽고, 검색에 잡히고, 입구 간판에서 한 번에 읽힙니다. 후보가 좁혀지면 지인 3~5명에게 "이 이름의 카페면 어떤 카페일 것 같아?" 라고 물어보세요. 대답이 내 생각과 가장 가까운 후보가 정답입니다.</p>
`
    },



    {
        slug: "lol-nickname-ideas",
        title: "롤 영어 닉네임 추천 모음: 포지션별 LoL 아이디와 Riot ID 규칙",
        description: "리그오브레전드(롤)용 포지션별·스타일별 영어 닉네임 추천과 통합된 Riot ID 규칙·변경 방법까지 정리했습니다.",
        date: "2026-08-31",
        updatedAt: "2026-12-29",
        category: "게임 닉네임",
        tags: ["롤닉네임", "롤영어닉네임", "롤아이디추천", "리그오브레전드", "게임닉네임"],
        readingTime: 7,
        content: `
<h2>롤(리그 오브 레전드) 닉네임, 왜 영어로 해야 할까?</h2>
<p>롤에서 닉네임은 단순한 아이디가 아니라 <strong>게임 내 퍼스널 브랜드</strong>입니다. 챔피언을 고르는 순간부터 킬을 내는 순간까지, 강렬한 롤 영어 닉네임은 상대방에게 심리적 압박을 주고 팀원들에게 신뢰를 줍니다. 최근에는 한국어 닉네임보다 발음이 쉽고 국제전에서도 통하는 영어 닉네임을 선호하는 플레이어가 늘고 있습니다.</p>

<h3>롤 닉네임 짓는 4가지 공식</h3>
<p>좋은 롤 영어 닉네임에는 공식이 있습니다:</p>
<ul>
<li><strong>[어두운 형용사] + [동물/자연 명사]</strong>: DarkWolf, SilentViper, FrozenRaven</li>
<li><strong>[신화/전설 인물]</strong>: Odin, Fenrir, Valkyrie, Nemesis, Hades</li>
<li><strong>[단일 강한 단어]</strong>: Viper, Phantom, Eclipse, Reaper, Wraith</li>
<li><strong>[컨셉 조합]</strong>: NightReaper, VoidWalker, StormRider, ShadowBlade</li>
</ul>

<h3>포지션별 롤 영어 닉네임 추천</h3>
<p><strong>탑(Top)</strong> — 앞라인에서 버티고 싸우는 느낌: Titanforge, Ironclad, MountainKing, Fortress, Bulwark</p>
<p><strong>정글(Jungle)</strong> — 사냥과 은밀함: Stalker, Prowler, NightHunter, Ambusher, Wildclaw</p>
<p><strong>미드(Mid)</strong> — 화력과 존재감: Inferno, Pyroclasm, ArcaneStorm, Spellbinder, Voidcaller</p>
<p><strong>원딜(ADC)</strong> — 정밀한 저격: SnipeQueen, Marksman, Bullseye, SilverBolt, Deadeye</p>
<p><strong>서포터(Support)</strong> — 팀을 지키는 존재: GuardianAngel, Lifeline, Aegis, Sanctum, ShieldMaiden</p>

<h3>강렬한 롤 영어 닉네임 추천</h3>
<ul>
<li>DarkWolf, NightReaper, VoidWalker, IronGhost, StormRider</li>
<li>ShadowViper, SilentBlade, FrozenThrone, CrimsonFang, AbyssWalker</li>
<li>PhantomStrike, GrimHarvest, DreadKnight, ChaosBringer, SoulReaper</li>
<li>ThunderFist, FrostViper, Blackout, Nightmare, DoomSayer</li>
<li>Wraithblade, Grimlock, IronMaw, VenomStrike, DeathMark</li>
<li>HexHunter, BloodMoon, DarkPulse, RageQuitter, KillSwitch</li>
<li>LoneWolf, SharpShooter, GhostProtocol, SilentStorm, DarkAegis</li>
<li>VoidReaper, Cinderfall, Frostbite, Nightblade, Shadowfax</li>
<li>EclipseLord, VoidHunter, DarkSentinel, Grimfang, WardenOfDusk</li>
<li>Stormcaller, AshenOne, RuinBlade, VexWarden, Nighthold</li>
</ul>

<h3>귀엽고 유쾌한 롤 닉네임 (서브 계정용)</h3>
<ul>
<li>NoodleKnight, DuckDynasty, BaoZiPuff, MochiSlayer, TofuTank</li>
<li>KimchiRush, PotatoPower, BananaBlade, CookieClash, WaffleWarrior</li>
<li>SneezyPanda, GigglingGrape, JumpyJelly, SleepySnail, WobblyWorm</li>
<li>FluffyDoom, ChunkyMonkey, GrumpyCat, SillyGoose, LazyBear</li>
<li>PingPongKing, RamenRaider, SushiSlayer, TacoTerror, BaguetteBoss</li>
<li>SnowPea, DumplingDiva, BubbleTeaBoss, SpicyCabbage, MangoMuncher</li>
<li>PandaHugger, ChickenChaser, MelonMasher, CornCobKing, PancakePunch</li>
</ul>

<h3>신화·전설 컨셉 롤 닉네임</h3>
<ul>
<li>Odin, Thor99, LokiTrick, FenrirFang, ValkyrieStorm</li>
<li>AresWarbringer, HadesCrown, ZeusBolt, PoseidonWave, ApolloSun</li>
<li>KrakenWake, HydraVenom, ChimeraFlame, SphinxRiddle, PhoenixRise</li>
<li>GrimReaper, DeathAngel, HellFire, AngelOfDeath, DemonicRush</li>
<li>NemesisX, KarmaPolice, FateWeaver, DestinyEdge, ChronosBreak</li>
</ul>

<h3>롤 닉네임 지을 때 주의사항</h3>
<ul>
<li><strong>금지어 피하기</strong>: 욕설, 혐오 표현, 유명인 실명은 계정 제재 대상입니다.</li>
<li><strong>너무 긴 이름 피하기</strong>: 채팅에서 짧고 부르기 쉬운 이름이 기억에 남습니다.</li>
<li><strong>특수문자 남용 금지</strong>: xX_Name_Xx 같은 구식 장식은 가독성을 떨어뜨립니다.</li>
<li><strong>챔피언 컨셉 연결</strong>: 즐겨 쓰는 챔피언과 어울리는 닉네임이면 몰입감이 배가됩니다.</li>
</ul>

<h3>AI로 나만의 롤 닉네임 만들기</h3>
<p>위 목록에서 마음에 드는 이름이 없다면 직접 조합하는 편이 빠릅니다. 이룸랩의 <a href="/naming/english/game">게임 영어 닉네임 제조기</a>는 키워드 하나만 넣어도 롤 게임성에 맞는 강렬한 닉네임을 무료로 생성해 드립니다.</p>

<div style="background: #eef2ff; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #4338ca; margin: 0 0 8px;">🎮 라이엇 계정에 바로 쓸 나만의 롤 닉네임</p>
<a href="/naming/english/game" style="display: inline-block; background: #4338ca; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">AI 롤 닉네임 생성하기 →</a>
</div>

<h2>롤 닉네임, 실제 적용 화면 체크 (Riot ID 기준)</h2>
<table>
<tr><th>항목</th><th>내용 (라이엇 게임즈 공식 기준)</th></tr>
<tr><td>체계</td><td>게임 이름(3~16자) + #태그라인(3~5자) — 2023년 11월 소환사명 폐지 후 통합</td></tr>
<tr><td>사용 가능</td><td>한글·영문·숫자 (연속 공백·일부 특수문자 불가)</td></tr>
<tr><td>변경 비용·주기</td><td>무료, 마지막 변경 후 90일마다 1회 변경 가능 (유료 즉시 변경 불가)</td></tr>
<tr><td>주의사항</td><td>변경 후 KR, NA1 등 지역 코드는 태그라인으로 재사용 불가 · 롤·발로란트·TFT 공통 적용</td></tr>
</table>
<p>롤은 한 판에 10명의 닉네임이 화면에 뜨는 게임입니다. 읽기 쉬운 닉네임이 콜·채팅에서 명확하게 전달되며, 오피지지 등 전적 검색에도 새 Riot ID 기준으로 노출됩니다.</p>

<h3>포지션 콜과 발음 — 파밍 이상의 차이</h3>
<p>"미드 어디? — 00이 미드 갈게요" 같은 상황에서 닉네임이 불러주기 어려우면 팀원이 "그 미드" 같은 지칭을 쓰게 됩니다. 닉네임이 단절감 없이 부를 수 있는 형태(Aeonin, Vexis처럼 2~3음절)일수록 게임 초반 협업이 매끄러워집니다.</p>

<h3>롤 닉네임 결정 전 체크리스트 6단계</h3>
<ol>
<li>2~3음절, 부르기 쉬운 발음인지</li>
<li>게임 이름 + 고유 #태그라인 조합이 겹치지 않는지</li>
<li>어색한 뜻의 외국어 단어인지 구글 검색 확인</li>
<li>대문자·소문자 조합(CamelCase)이 읽기 쉬운지</li>
<li>90일 동안 그대로 써도 부담 없는지 (변경 쿨다운 고려)</li>
<li>주 챔피언 컨셉과 어울리는지(선택)</li>
</ol>

<h3>롤 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 한글 닉네임과 영어 닉네임 중 어느 쪽이 좋나요?</strong><br>한글 닉네임이 국내 커뮤니티에서 인지도가 높고 친근합니다. 다만 해외 서버·해외 친구와 게임하거나 전적 표기 가독성을 중시한다면 영어가 유리합니다.</p>
<p><strong>Q. 신화 속 이름(Odin, Ares 등)을 쓰면 좋은가요?</strong><br>컨셉이 강한 신화 이름은 개성이 확실하지만, 단일 단어는 흔하게 겹칠 수 있습니다. Riot ID 태그라인을 개성 있게 두거나 두 번째 단어를 조합(AresVex 등)하는 편이 실용적입니다.</p>
<p><strong>Q. Riot ID를 바꿔도 랭크·전적은 유지되나요?</strong><br>유지됩니다. 전적은 계정에 귀속되며, 전적 검색 사이트에서는 새 Riot ID(게임 이름#태그) 기준으로 조회됩니다.</p>
`
    },
    {
        slug: "valorant-nickname-ideas",
        title: "발로란트 닉네임 추천 모음: 에이전트별 영어 아이디와 Riot ID 규칙",
        description: "발로란트에 어울리는 짧은 영어 닉네임과 요원별 컨셉 아이디, Riot ID 90일 무료 변경 규칙과 보이스 콜 팁을 정리했습니다.",
        date: "2026-08-31",
        updatedAt: "2026-12-29",
        category: "게임 닉네임",
        tags: ["발로란트닉네임", "발로닉네임추천", "발로란트영어이름", "FPS닉네임", "게임아이디"],
        readingTime: 6,
        content: `
<h2>발로란트 닉네임의 특별함</h2>
<p>발로란트는 에이전트별 개성이 강한 전략 FPS입니다. 스킬을 쓰고 투자하는 시간이 많은 만큼, <strong>팀 배너와 킬 로그에 자주 뜨는 닉네임</strong>은 그만큼 눈에 띕니다. 짧고 발음이 쉬우면서 강렬한 영어 닉네임이 발로란트에서 가장 인기입니다.</p>

<h3>발로란트 닉네임 공식 3가지</h3>
<ul>
<li><strong>짧은 단일 단어</strong>: Ghost, Cipher, Flash, Zero, Nova</li>
<li><strong>[전술 용어] + [동물/사물]</strong>: ReconWolf, BlitzFang, EchoFox</li>
<li><strong>[숫자 조합]</strong>: Xx_Blade_xX보다 Blade7 같은 심플한 숫자 조합이 세련됨</li>
</ul>

<h3>쿨하고 강렬한 발로란트 닉네임 추천</h3>
<ul>
<li>Cipher, Nova, Pulse, Ember, Frost</li>
<li>Blitz, Onyx, Vex, Sable, Drift</li>
<li>ReconWolf, EchoFox, SaberSquad, NightOps, StormUnit</li>
<li>ZeroHour, GhostUnit, DarkMatter, BlackIce, SilentScope</li>
<li>QuickDraw, SharpShooter, HeadHunter, Crosshair, Reflex</li>
<li>AceClutch, FragMaster, EntryFrag, PostPlant, SpikePlanter</li>
<li>ViperVenom, SageBloom, PhoenixRise, JettDash, ReynaReign</li>
<li>BreachWall, SovaArrow, CypherCam, KilljoyTurret, OmenVeil</li>
<li>Flashbang, SmokeScreen, SlowOrb, ReconBolt, TrapWire</li>
<li>RadiantEdge, Ascendant, ImmortalMind, DiamondCut, PlatinumGrind</li>
</ul>

<h3>요원 컨셉 닉네임 (에이전트 스타일)</h3>
<p>주로 쓰는 에이전트가 있다면 그 컨셉을 살리는 것도 좋은 방법입니다:</p>
<ul>
<li><strong>제트(Jett) 팬</strong>: WindBlade, DashQueen, Updraft, Tailwind, CloudRunner</li>
<li><strong>레이나(Reyna) 팬</strong>: SoulHarvest, Devour, Dismiss, EyeOfReyna, VampireQueen</li>
<li><strong>소바(Sova) 팬</strong>: HunterBolt, OwlEye, ReconDrone, ShockDart, TrackerArrow</li>
<li><strong>세이지(Sage) 팬</strong>: HealingWall, SnowLotus, ReviveMaster, GuardianSage, Resurrect</li>
<li><strong>바이퍼(Viper) 팬</strong>: ToxicScreen, PoisonCloud, AcidRain, VenomousGreen, PitViper</li>
</ul>

<h3>한국형 감성 발로란트 닉네임</h3>
<p>영어 닉네임에 한국어 감성을 더한 조합입니다:</p>
<ul>
<li>HanRiver, SeoulStorm, KimchiSniper, HwarangBlade, TaekwonKick</li>
<li>MoonlightSword, HanokStyle, BingsuBoss, KimbapKnife, TaegeukMark</li>
<li>GangnamStyle99, NamsanTower, HangangWolf, SeorakClaw, HallaPeak</li>
</ul>

<h3>발로란트 닉네임 짤 때 피해야 할 것</h3>
<ul>
<li><strong>에이전트 실명 그대로</strong>: Jett, Sage 같은 이름은 이미 많이 쓰이고 사칭으로 보일 수 있어 변형하는 편이 좋습니다</li>
<li><strong>속어·비속어</strong>: 신고 및 계정 제재 대상이 될 수 있습니다</li>
<li><strong>숫자로만 구성</strong>: 기억하기 어렵고 스팸 계정처럼 보입니다</li>
<li><strong>유명 스트리머·프로 선수 닉네임 모방</strong>: 동일 닉네임은 혼동을 줄 수 있어 피하세요</li>
</ul>

<h3>AI로 나만의 발로란트 닉네임 만들기</h3>
<p>위 목록에서 마음에 드는 이름이 없다면 직접 조합하는 편이 빠릅니다. 이룸랩 <a href="/naming/english/game">게임 영어 닉네임 제조기</a>에 좋아하는 키워드(예: 불꽃, 어둠, 눈)만 넣으면 발로란트 스타일의 짧은 영어 닉네임을 무료로 생성합니다.</p>

<div style="background: #fef2f2; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #b91c1c; margin: 0 0 8px;">🔫 라디언트에 어울리는 나만의 닉네임</p>
<a href="/naming/english/game" style="display: inline-block; background: #b91c1c; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">AI 발로란트 닉네임 생성 →</a>
</div>

<h2>발로란트 닉네임, Riot ID 규칙과 변경 방법</h2>
<table>
<tr><th>항목</th><th>내용 (라이엇 게임즈 공식 기준)</th></tr>
<tr><td>길이</td><td>게임 이름 3~16자 + 태그라인(#) 3~5자</td></tr>
<tr><td>변경 방법·비용</td><td>account.riotgames.com에서 <strong>무료 변경</strong> (마지막 변경 후 90일마다 1회)</td></tr>
<tr><td>계정 연동</td><td>같은 라이엇 계정의 롤·발로란트·TFT에 동일한 Riot ID가 동시 적용</td></tr>
<tr><td>중복 규칙</td><td>게임 이름은 같아도 태그라인(#)이 다르면 사용 가능</td></tr>
</table>
<p>발로란트 닉네임 변경은 무료이지만 <strong>90일 쿨다운</strong>이 있으므로, 팀 활동이나 대회 일정이 있다면 미리 정해두는 편이 좋습니다.</p>

<h3>에이전트 컨셉 조합 팁</h3>
<p>주로 쓰는 에이전트가 있다면 그 에이전트의 키워드를 닉네임에 녹이는 방식도 인기입니다.</p>
<ul>
<li><strong>제트(Jett) 컨셉</strong> — 속도·바람 계열: Zephyr, BlitzRun, Turbo</li>
<li><strong>소바(Sova) 컨셉</strong> — 정보·사격 계열: ReconEye, BoltMark, LongshotK</li>
<li><strong>세이지(Sage) 컨셉</strong> — 치유·지혜 계열: IvoryHeal, SageWhisper</li>
<li><strong>피닉스(Phoenix) 컨셉</strong> — 불꽃·재 계열: EmberRise, AshBloom</li>
</ul>

<h3>닉네임 결정 전 체크리스트 5단계</h3>
<ol>
<li>두 단어 조합이면 대소문자(CamelCase)로 가독성이 살아나는지</li>
<li>게임 이름 3~16자, 태그라인 3~5자 규칙을 지키는지</li>
<li>롤·TFT 등 같은 라이엇 계정 게임에서도 그대로 써도 괜찮은지</li>
<li>보이스 콜에서 2~3음절로 명확히 불리는지</li>
<li>90일 동안 바꿀 수 없어도 후회 없는 이름인지</li>
</ol>

<h3>발로란트 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 발로란트 닉네임 변경은 유료인가요?</strong><br>아닙니다. 라이엇 계정 페이지(account.riotgames.com)에서 무료로 Riot ID를 변경할 수 있으며, 변경 후 90일이 지나야 다시 바꿀 수 있습니다.</p>
<p><strong>Q. 롤과 발로란트에 서로 다른 닉네임을 쓸 수 있나요?</strong><br>같은 라이엇 계정이라면 불가능합니다. Riot ID는 계정 단위로 통합 적용되므로 롤·발로란트·TFT 모두 같은 이름이 표시됩니다.</p>
<p><strong>Q. 태그라인(#KR1 등)도 바꿀 수 있나요?</strong><br>네, 90일 주기 변경 시 게임 이름과 태그라인을 함께 변경할 수 있습니다. 다만 한 번 변경하면 KR1 같은 지역 코드는 다시 태그라인으로 지정할 수 없습니다.</p>
`
    },
    {
        slug: "brand-name-generator-guide",
        title: "브랜드 이름 짓는 법: 업종별 네이밍 공식부터 도메인·상표 확인까지",
        description: "창업 브랜드 이름을 지을 때 꼭 확인할 5가지 조건, 업종별 어감 공식, 도메인·SNS·상표 사전 점검과 결정 후 48시간 체크리스트를 정리했습니다.",
        date: "2026-08-31",
        updatedAt: "2026-12-29",
        category: "브랜드 네이밍",
        tags: ["브랜드네이밍", "상호추천", "창업이름", "도메인추천", "브랜드이름짓기"],
        readingTime: 7,
        content: `
<h2>창업 성공률을 좌우하는 브랜드 네이밍</h2>
<p>스타트업과 소상공인 창업에서 브랜드 이름은 <strong>첫 마케팅 자산</strong>입니다. 이름은 결정 순간보다 명함·간판·포장·도메인·상표 출원처럼 <strong>사용 단계에서 비용이 발생</strong>하므로, 창업 초기 1~2주를 이름 검증에 쓰는 것이 가장 저렴한 투자입니다.</p>

<h3>좋은 브랜드 이름의 5가지 조건</h3>
<ol>
<li><strong>발음이 쉬워야 합니다</strong> — 전화로 말했을 때 철자를 되묻지 않을 정도(보통 2~4음절)</li>
<li><strong>업종을 암시하되 한정 짓지 않습니다</strong> — "서울김치찌개집"처럼 품목·지역에 묶이면 사업 확장 시 걸림돌이 됩니다</li>
<li><strong>타겟 고객의 언어로 말합니다</strong> — 20대 대상 브랜드와 50대 대상 브랜드의 어휘·어감은 달라야 합니다</li>
<li><strong>도메인·SNS ID 동시 확보</strong> — .com/.co.kr 도메인과 인스타그램·유튜브 핸들을 함께 확인합니다</li>
<li><strong>상표권 충돌 없음</strong> — 특허정보검색서비스(KIPRIS)에서 동일·유사 상표 여부를 반드시 조회합니다</li>
</ol>

<h3>업종별 브랜드 네이밍 공식과 어감표</h3>
<table>
<tr><th>업종</th><th>어울리는 어감·공식</th><th>피해야 할 패턴</th></tr>
<tr><td>IT·SaaS</td><td>단어 합성·음성학 조어(빠름·연결·정리 계열)</td><td>발음 불가 약자 나열</td></tr>
<tr><td>카페·베이커리</td><td>따뜻함·공간감(지역명 또는 재료+분위기 조합)</td><td>차갑거나 기술적인 어휘</td></tr>
<tr><td>패션·뷰티</td><td>고유어 감성·미니멀 창작 조어</td><td>과장된 효능 암시·긴 이름</td></tr>
<tr><td>식품·건기식</td><td>원료·성분 힌트 + 정직·신뢰 단어</td><td>수명 짧은 유행어</td></tr>
</table>

<h3>AI 브랜드 네이밍 활용 순서</h3>
<ol>
<li>이룸랩 <a href="/naming/brand">AI 브랜드 네이밍</a>에서 업종·핵심 키워드·타겟·언어 선호(한글/영어/혼합)를 선택해 후보 10개 이상을 뽑습니다.</li>
<li>가족·지인 5명에게 소리 내어 말해 보고, 한 번에 철자를 맞히는지 테스트합니다.</li>
<li>구글·네이버·앱스토어에서 동명 브랜드나 부정적 연상이 없는지 확인합니다.</li>
<li>키프리스(KIPRIS) 상표 조회 후 .com/.co.kr 도메인과 SNS 핸들을 점검합니다. 상표 조회와 출원 비용·절차는 <a href="/blog/brand-trademark-kipris-domain">창업 브랜드 상표권 실무 가이드</a>에 자세히 정리해 두었습니다.</li>
</ol>

<div style="background: #eef2ff; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #4338ca; margin: 0 0 8px;">🚀 창업할 브랜드 이름, AI로 후보부터 뽑아보세요</p>
<a href="/naming/brand" style="display: inline-block; background: #4338ca; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 브랜드 네이밍 →</a>
</div>

<h2>이름 확정 후 48시간 내 할 일과 최종 체크리스트</h2>
<p>후보가 좁혀졌다면 계약·간판 제작 전에 아래 순서대로 선점과 검증을 마치는 편이 안전합니다.</p>
<ol>
<li><strong>상표 조회 및 출원 검토</strong> — 동일 상품류 내 선등록 상표가 없는지 확인하고, 본격 운영 전 출원 여부를 결정합니다.</li>
<li><strong>도메인 즉시 확보</strong> — .com과 .kr/.co.kr을 함께 확보해 두면 오타·사칭 유입을 막을 수 있습니다. .com이 매진이라면 .kr·.co 또는 접두·접미사 변형(get-, -hq)을 검토하세요.</li>
<li><strong>SNS 핸들 선점</strong> — 인스타그램·유튜브·틱톡 등에서 같은 아이디를 확보합니다.</li>
<li><strong>사업자 상호·등기 확인</strong> — 인터넷등기소에서 같은 지역·업종 내 동일 상호 여부를 점검합니다.</li>
</ol>

<h3>브랜드 네이밍 자주 묻는 질문</h3>
<p><strong>Q. 개인사업자 상호와 브랜드 이름을 다르게 해도 되나요?</strong><br>가능합니다. 사업자 상호는 세금·계약용이고 브랜드 이름은 고객 노출용입니다. 다만 계좌명·영수증 등에 상호가 표시될 수 있으므로 지나치게 어색하지 않게 정리하는 편이 좋습니다.</p>
<p><strong>Q. AI가 추천한 이름을 그대로 써도 법적으로 문제없나요?</strong><br>AI 추천은 아이디어 후보 단계입니다. 실제 사용 전 KIPRIS 상표 검색과 인터넷등기소 상호 확인은 반드시 직접 진행해야 합니다.</p>
<p><strong>Q. 브랜드 이름에 '최고·1등' 같은 표현을 넣어도 되나요?</strong><br>표시광고법상 객관적 근거 없는 우월성 표현은 문제가 될 수 있고, 상표 식별력도 떨어집니다. 은유적·독자적 조합이 안전합니다.</p>
<p><strong>Q. 이름에 지역명을 넣으면 유리한가요?</strong><br>단일 매장 중심이라면 지역 검색에 유리하지만, 향후 타 지역 확장 시 제약이 됩니다. 이름 자체보다는 부제나 소개 문구에 지역명을 넣는 절충안도 많이 쓰입니다.</p>
`
    },
    {
        slug: "2026-baby-name-trends",
        title: "2026년 인기 아기 이름 트렌드와 성씨별 작명 체크리스트",
        description: "2026년 남아·여아 인기 이름 트렌드, 성씨별 발음 조합 팁, 출생신고 전 최종 점검 5단계와 자주 묻는 질문을 정리했습니다.",
        date: "2026-02-21",
        updatedAt: "2026-12-29",
        category: "작명 트렌드",
        tags: ["아기이름", "2026트렌드", "남자아기이름", "여아아기이름", "작명"],
        readingTime: 7,
        content: `
<h2>2026년, 어떤 이름이 인기일까?</h2>
<p>출생신고 통계를 살펴보면 이름 트렌드가 해마다 조금씩 이동합니다. 2026년에는 <strong>짧고 부르기 좋으면서도 한자 의미가 분명한 이름</strong>, 그리고 영어로도 자연스럽게 발음되는 2음절 이름이 강세입니다.</p>

<h3>남아 인기 이름 흐름</h3>
<p>남아 이름은 '준(俊)', '우(宇)', '윤(潤)', '호(浩)' 음절이 꾸준한 강세입니다. 두 글자 이름이 주류를 이루며, 발음이 맑고 뜻이 단단한 한자 조합을 선호합니다.</p>
<ol>
<li><strong>서준(瑞俊)</strong> — 상서로울 서 + 준걸 준</li>
<li><strong>도윤(道潤)</strong> — 길 도 + 윤택할 윤</li>
<li><strong>시우(是宇)</strong> — 옳을 시 + 집 우</li>
<li><strong>하준(夏俊)</strong> — 여름 하 + 준걸 준</li>
<li><strong>이안(伊安)</strong> — 저 이 + 편안 안</li>
<li><strong>준서(俊瑞)·지호(智浩)·주원(周元)·건우(建宇)·은우(殷宇)</strong> — 포용력과 단정한 어감으로 꾸준히 상위권 유지</li>
</ol>

<h3>여아 인기 이름 흐름</h3>
<p>여아 이름은 부드러운 모음과 현대적인 어감이 조화를 이루는 '아', '윤', '서', '린' 계열이 인기가 높습니다.</p>
<ol>
<li><strong>이서(伊瑞)</strong> — 저 이 + 상서로울 서</li>
<li><strong>서아(舒亞)</strong> — 펼 서 + 버금 아</li>
<li><strong>지아(智亞)</strong> — 지혜 지 + 버금 아</li>
<li><strong>하윤(夏潤)</strong> — 여름 하 + 윤택할 윤</li>
<li><strong>아린(雅璘)</strong> — 아름다울 아 + 옥 린</li>
</ol>

<h3>2026년 작명 트렌드 키워드</h3>
<ul>
<li><strong>자연 친화적 의미</strong> — 하늘, 바다, 빛 등 자연을 담은 한자·순우리말</li>
<li><strong>젠더 뉴트럴</strong> — 서윤, 하윤, 시우, 지안처럼 성별 경계가 부드러운 이름</li>
<li><strong>글로벌 발음 호환</strong> — 이안(Ian), 리아(Lia), 유나(Yuna) 등 해외에서도 부르기 쉬운 발음</li>
<li><strong>사주 오행 조화</strong> — 트렌디한 발음 위에 <a href="/blog/saju-ohaeng-naming-guide">사주 오행·용신 한자</a>를 결합하는 방식</li>
</ul>

<h3>성씨별 발음 조합 팁</h3>
<p>아무리 인기 있는 이름이라도 성씨와 붙였을 때 발음이 뭉개지거나 연음이 어색하면 부르기 힘듭니다.</p>
<table>
<tr><th>성씨</th><th>주의할 조합</th><th>자연스러운 발음 예</th></tr>
<tr><td>김</td><td>ㅁ 받침이 바로 겹치는 시작 음절(김만 등)</td><td>김도윤, 김서준</td></tr>
<tr><td>이</td><td>'이'로 시작해 음절이 겹치는 경우(이이안 등)</td><td>이준서, 이하윤</td></tr>
<tr><td>박</td><td>ㅂ·ㅍ 파열음이 바로 이어지는 조합</td><td>박시우, 박서아</td></tr>
<tr><td>최</td><td>ㅊ·ㅌ 소리가 연달아 겹치는 조합</td><td>최준혁, 최지아</td></tr>
</table>

<h3>출생신고 전 최종 점검 5단계</h3>
<ol>
<li><strong>성+이름 10회 연호 테스트</strong> — 소리 내어 빠르게 불러 발음이 뭉개지지 않는지 확인합니다.</li>
<li><strong>영문 이니셜·로마자 표기 확인</strong> — 여권 표기와 이니셜이 어색한 단어가 되지 않는지 점검합니다.</li>
<li><strong>동명·부정적 연상 검색</strong> — 포털에 검색해 뜻하지 않은 동명 이슈가 없는지 확인합니다.</li>
<li><strong>인명용 한자·뜻 확인</strong> — <a href="/blog/korean-name-meaning">이름 한자 뜻 풀이 가이드</a>와 대법원 인명용 한자 조회로 등록 가능 여부를 확인합니다.</li>
<li><strong>사주 오행 균형 확인</strong> — 출생 시각이 확정된 뒤 부족한 오행을 보완하는 한자로 최종 압축합니다.</li>
</ol>

<h2>아기 이름, 부모님이 자주 묻는 질문</h2>
<p>이름은 한 번 지으면 평생 쓰기 때문에 몇 주에 걸쳐 후보를 비교하는 편이 좋습니다.</p>

<h3>Q. 이름은 출산 전에 지어야 하나요, 출산 후에 지어도 되나요?</h3>
<p>둘 다 가능합니다. 출생신고는 출생 후 1개월 이내에 하면 되므로, <strong>임신 중 5~10개 후보 압축 → 출산 후 출생 시각 확정 및 오행 보완 검토 → 최종 결정</strong> 순서가 가장 여유롭습니다.</p>

<h3>Q. 한글 이름과 한자 이름 중 어느 쪽이 좋은가요?</h3>
<p>가족관계등록부에는 한글만 등록할 수도 있고, 인명용 한자를 함께 기재할 수도 있습니다. 최근에는 부르기 좋은 한글 발음을 먼저 정한 뒤 뜻과 오행이 맞는 대표 한자를 매칭하는 방식이 많습니다.</p>

<h3>Q. 이름을 지었는데 나중에 바꾸고 싶으면 개명이 쉬운가요?</h3>
<p>가능하지만 법원의 허가 절차가 필요하고, 미성년자는 부모가 함께 신청해야 합니다. 출생신고 전에 충분히 검토하는 편이 가장 좋으며, 구체적인 법원 절차는 <a href="/blog/court-name-change-electronic-litigation">가정법원 개명 전자소송 실무 가이드</a>에서 확인할 수 있습니다.</p>

<p>후보 압축부터 사주 오행 보완까지 한 번에 확인하려면 <a href="/naming">무료 AI 아기 작명 도구</a>를 활용해 보세요.</p>
`
    },
    {
        slug: "saju-ohaeng-naming-guide",
        title: "사주오행과 용신 한자 작명 실전 가이드: 좋은 이름 고르는 순서",
        description: "사주 오행(목화토금수)의 원리부터 억부·조후용신 판단, 자원오행·음령오행·획수 우선순위, 대법원 인명용 한자 확인과 불용한자 기준까지 실전 작명 순서를 정리했습니다.",
        date: "2026-02-21",
        updatedAt: "2026-12-29",
        category: "작명 이론",
        tags: ["사주", "오행", "용신", "한자작명", "성명학", "인명용한자"],
        readingTime: 9,
        content: `
<h2>용신부터 정해야 한자가 정해집니다</h2>
<p>사주(四柱)는 태어난 연·월·일·시의 천간과 지지 여덟 글자로 이루어지며, 각 글자는 <strong>목(木)·화(火)·토(土)·금(金)·수(水)</strong> 다섯 기운(오행)을 가집니다. 작명에서 가장 먼저 정하는 것이 <strong>용신(用神)</strong>, 즉 사주에서 부족하거나 치우친 기운을 조절해 주는 핵심 오행입니다.</p>
<p>용신을 정하지 않고 "뜻이 좋은 한자"만 먼저 고르면 사주 방향과 어긋날 수 있습니다. 실제 작명은 <strong>출생 시각 확정 → 사주 분석·용신 결정 → 인명용 한자 후보 → 발음(음령오행)·획수 검토</strong> 순서로 진행합니다.</p>

<h3>1단계: 출생 시각 확정과 일간 강약 확인 (억부용신)</h3>
<p>연·월·일·시 중 시간이 어긋나면 시주(時柱)가 달라져 오행 분포 자체가 바뀝니다. 출생증명서의 분 단위 시각을 기준으로 삼고, 태어난 날의 천간인 <strong>일간(日干)</strong>의 강약을 살핍니다.</p>
<ul>
<li><strong>신강(身强)</strong> — 일간이 주변 글자의 도움을 많이 받아 기운이 강한 상태. 넘치는 기운을 덜어주는 오행(식상·재성·관성)을 용신 후보로 봅니다.</li>
<li><strong>신약(身弱)</strong> — 일간이 약한 상태. 부족한 힘을 보태주는 오행(인성·비겁)을 용신 후보로 봅니다.</li>
</ul>

<h3>2단계: 태어난 계절과 오행 분포 확인 (조후용신)</h3>
<p>단순히 글자 개수가 0개인 오행만 채우는 것은 정확하지 않습니다. 한여름(사오미월)에 火가 겹겹인 사주는 水로 열기를 식히는 것이 우선이고, 한겨울(해자축월)에 水가 지나친 사주는 火로 온기를 보태는 것이 급합니다. 억부와 조후가 다를 때는 <strong>조후를 먼저 보고 억부로 균형을 맞추는</strong> 경우가 많습니다. 또한 이미 4개 이상 과다한 오행은 이름 한자에서 피하는 것이 기본입니다.</p>

<h2>한자를 고르는 실전 5단계</h2>
<h3>① 뜻이 먼저입니다</h3>
<p>아무리 오행이 맞아도 뜻이 어둡거나 부정적인 연상이 있는 한자는 쓰지 않습니다. 평생 불리는 이름이므로 뜻풀이를 소리 내어 읽었을 때 자연스러운지부터 확인하세요.</p>

<h3>② 대법원 인명용 한자인지 확인합니다</h3>
<p>출생신고와 개명에는 <strong>대법원이 지정한 인명용 한자</strong>만 등록할 수 있습니다. 대법원 전자가족관계등록시스템의 인명용 한자 조회에서 글자와 허용 독음을 반드시 확인하세요.</p>

<h3>③ 자원오행으로 용신을 채웁니다</h3>
<p>한자의 부수와 글자 뜻(자원오행)이 지닌 오행으로 용신을 보완합니다.</p>
<table>
<tr><th>오행</th><th>성질·계절</th><th>대표 부수·한자 예</th><th>이름에 쓸 때의 느낌</th></tr>
<tr><td>목(木)</td><td>봄·성장·인자함</td><td>木·林·松·東·秀·根·建</td><td>자라남, 곧음, 생기</td></tr>
<tr><td>화(火)</td><td>여름·열정·예의</td><td>火·日·光·熙·炫·智·道</td><td>밝음, 열정, 드러남</td></tr>
<tr><td>토(土)</td><td>환절기·안정·신뢰</td><td>土·山·圭·基·宇·恩·允</td><td>안정, 중심, 신뢰</td></tr>
<tr><td>금(金)</td><td>가을·결단·의리</td><td>金·鉉·鎬·瑞(玉)·正·眞</td><td>단단함, 결단, 정교함</td></tr>
<tr><td>수(水)</td><td>겨울·지혜·유연함</td><td>水·氵·雨·河·潤·浩·賢</td><td>흐름, 지혜, 유연함</td></tr>
</table>

<h3>④ 소리(음령오행)와 획수(수리성명학)를 검토합니다</h3>
<p>한글 초성의 소리를 오행에 배당하는 것이 음령오행입니다(ㄱ·ㅋ=木, ㄴ·ㄷ·ㄹ·ㅌ=火, ㅇ·ㅎ=土, ㅅ·ㅈ·ㅊ=金, ㅁ·ㅂ·ㅍ=水). 성(姓)과 이름의 소리 흐름이 자연스럽고 발음이 뭉개지지 않는지 먼저 확인한 뒤, 원격·형격·이격·정격(81수리) 획수 조합을 보조 지표로 살핍니다.</p>
<p>흔한 실수는 <strong>획수만 보고 한자를 고르는 것</strong>입니다. 원획법·필획법에 따라 획수가 달라지고 유파마다 해석도 갈리므로, 뜻과 발음·오행이 좋은 후보 중에서 획수가 무리하지 않은 조합을 고르는 편이 안전합니다.</p>

<h3>⑤ 불용한자는 유래와 근거를 확인합니다</h3>
<p>인터넷에 떠도는 '이름에 쓰면 안 되는 불용한자' 목록은 유파마다 기준이 다르고 유래가 불명확한 경우도 많습니다. 뜻이 좋고 실제 인명용으로 널리 쓰이는 글자라면 목록만 보고 배제하기보다 이유를 따져 판단하세요.</p>

<h2>예시로 보는 조합 과정</h2>
<p>일간이 庚金인데 火가 과다하고 水가 부족한 사주라면, 조후상 水로 열기를 식히고 金을 돕는 방향이 됩니다. 이때 水 계열 한자(潤, 浩, 河)와 金 계열 한자(瑞, 鉉)를 후보로 올리고, 성씨의 초성·받침과 이어졌을 때 발음이 자연스러운지 최종 확인합니다. 같은 사주라도 성씨에 따라 최적 후보는 달라집니다.</p>

<h2>작명 전 자가 체크리스트</h2>
<ol>
<li>내 사주의 용신 오행이 무엇인지 한 문장으로 설명할 수 있는가</li>
<li>후보 한자가 모두 대법원 인명용 한자 목록에 있는가</li>
<li>한자 뜻풀이에 부정적이거나 어색한 연상이 없는가</li>
<li>성+이름 3음절을 여러 번 불렀을 때 발음이 자연스러운가</li>
<li>획수 조합에 극단적으로 피해야 할 배열이 없는가</li>
</ol>

<h3>사주 작명 자주 묻는 질문</h3>
<p><strong>Q. 오행이 하나도 없는 사주인데, 없는 오행이 무조건 용신인가요?</strong><br>아닙니다. 오행 결핍이 있더라도 일간의 강약과 계절(조후)에 따라 실제로 필요한 용신은 달라질 수 있습니다. 만세력 전체 구조를 함께 봐야 정확합니다.</p>
<p><strong>Q. 한자 없이 순우리말 이름은 안 되나요?</strong><br>가능합니다. 한글 이름도 등록에 전혀 문제가 없으며, 이 경우 음령오행(발음의 조화)과 부르기 쉬운 어감을 중심으로 고르면 됩니다.</p>
<p><strong>Q. 성인이 개명할 때도 같은 원리를 쓰나요?</strong><br>이름 설계 원리는 같습니다. 다만 법원 허가와 신고 절차가 수반되므로 <a href="/blog/court-name-change-electronic-litigation">가정법원 개명 전자소송 실무 가이드</a>를 함께 확인해 두세요.</p>

<div style="background: #eff6ff; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #1d4ed8; margin: 0 0 8px;">🔎 사주 오행 분석과 한자 이름 후보, AI로 먼저 확인해 보세요</p>
<a href="/naming" style="display: inline-block; background: #1e3a8a; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 AI 작명 시작하기 →</a>
</div>
`
    },
    {
        slug: "game-english-nickname-ideas",
        title: "게임 영어 닉네임 짓는 법: 장르별 추천 스타일과 플랫폼 규칙 비교",
        description: "롤, 배그, 발로란트, 마인크래프트, 오버워치 등 장르별 게임 영어 닉네임 조합 공식과 실제 게임별 글자 수·변경 규칙 비교, AI 제조기 활용법을 정리했습니다.",
        date: "2026-03-15",
        updatedAt: "2026-12-29",
        category: "영어 닉네임",
        tags: ["게임닉네임", "영어닉네임제조기", "롤닉네임", "배그닉네임", "발로란트닉네임"],
        readingTime: 6,
        content: `
<h2>게임 영어 닉네임, 왜 중요한가?</h2>
<p>게임에서 닉네임은 나의 첫인상입니다. 강렬하고 독창적인 영어 닉네임은 상대방에게 인상을 남기고, 팀원에게 보이스 콜이 쉬운 이름으로 기억됩니다. 프로게이머들의 닉네임을 보면 2~3음절의 짧고 강한 단어, 또는 발음이 명쾌한 조합을 사용하는 경우가 많습니다.</p>

<h3>장르별 게임 영어 닉네임 스타일</h3>

<h4>MOBA (롤, 도타2)</h4>
<p>전략과 실력을 강조하는 닉네임이 인기입니다. 단일 강한 단어나 신화·역사 속 인물명을 활용합니다.</p>
<ul>
<li><strong>강렬한 단어형</strong>: Viper, Shadow, Phantom, Wraith, Nemesis</li>
<li><strong>신화 기반</strong>: Ares, Odin, Thor, Hades, Fenrir</li>
<li><strong>어둠·공간 계열</strong>: Abyssal, Void, Dusk, Eclipse, Raven</li>
</ul>

<h4>배틀로얄 (배그, 에이펙스, 포트나이트)</h4>
<p>생존과 사냥을 연상시키는 단어가 잘 어울립니다.</p>
<ul>
<li><strong>사냥꾼 스타일</strong>: Hunter, Apex, Predator, Sniper, Reaper</li>
<li><strong>자연/동물</strong>: Wolf, Eagle, Hawk, Cobra, Lynx</li>
<li><strong>군사·전술 계열</strong>: Ghost, Bravo, Delta, Recon, Ranger</li>
</ul>

<h4>FPS (발로란트, 오버워치, CS2)</h4>
<p>빠른 반응과 정밀함을 강조하는 닉네임이 선호됩니다.</p>
<ul>
<li><strong>속도/정밀</strong>: Flash, Blitz, Swift, Pixel, Ace</li>
<li><strong>냉혹한 이미지</strong>: Frost, Zero, Null, Static, Cipher</li>
</ul>

<h3>좋은 게임 닉네임 제조 공식</h3>
<ol>
<li><strong>[형용사] + [명사]</strong>: DarkWolf, SilentBlade, IronGhost</li>
<li><strong>[신화/역사 이름] + 짧은 숫자</strong>: Ares77, Thor99, Fenrir0</li>
<li><strong>단일 강한 단어</strong>: Phantom, Viper, Eclipse, Nemesis</li>
<li><strong>컨셉 기반 조합</strong>: NightReaper, VoidWalker, StormRider</li>
</ol>

<h3>피해야 할 게임 닉네임 패턴</h3>
<ul>
<li>너무 흔한 단어 (King, Pro, Best, Master) — 이미 중복이 많아 숫자만 길어짐</li>
<li>발음하기 어려운 철자 조합 — 팀원이 보이스 채팅에서 콜하기 어려움</li>
<li>실명·출생연도 포함 조합 — 전적 검색·SNS 검색으로 개인정보 노출 위험</li>
</ul>

<h3>AI 영어 닉네임 제조기 활용법</h3>
<p>이룸랩의 <a href="/naming/english/game">게임 영어 닉네임 제조기</a> 또는 <a href="/naming/english">전체 영어 닉네임 생성기</a>에 원하는 스타일과 키워드(예: 늑대, 서리, 번개)를 입력하면 바로 쓸 수 있는 후보를 무료로 생성할 수 있습니다.</p>

<h2>주요 게임별 닉네임 공식 규칙 비교</h2>
<p>여러 게임에서 같은 닉네임을 쓰고 싶다면 가장 좁은 규칙(영문·숫자 12자 이내)에 맞추는 편이 안전합니다.</p>
<table>
<tr><th>게임 / 플랫폼</th><th>길이·허용 문자</th><th>변경 규칙</th></tr>
<tr><td>라이엇 ID (롤·발로란트·TFT)</td><td>게임 이름 3~16자 + #태그라인 3~5자</td><td>무료, 마지막 변경 후 90일마다 1회</td></tr>
<tr><td>배틀그라운드 (PC)</td><td>4~16자, 영문·숫자·-·_만 (한글·공백 불가)</td><td>상점 닉네임 변경권(유료)</td></tr>
<tr><td>마인크래프트 (자바 에디션)</td><td>3~16자, 영문·숫자·_만</td><td>무료, 30일에 1회 변경</td></tr>
<tr><td>배틀태그 (오버워치 등)</td><td>3~12자 + #숫자 태그 (숫자 시작 불가)</td><td>최초 1회 무료 후 변경권 유료</td></tr>
<tr><td>디스코드</td><td>사용자명 2~32자(소문자·숫자·.·_), 표시 이름 1~32자</td><td>사용자명 주 2회, 표시 이름 수시 변경</td></tr>
</table>
<p>※ 각 운영사 정책은 변경될 수 있으므로 최종 생성·변경 화면의 안내를 함께 확인하세요.</p>

<h3>장르별 어울리는 스타일 요약</h3>
<ul>
<li><strong>FPS(발로란트·배그)</strong> — 짧고 강한 단일 단어(Echo, Wraith, Hawk) 또는 전술 컨셉 조합(SilentOps)</li>
<li><strong>MOBA(롤)</strong> — 닉네임 콜이 잦으므로 2~3음절, 발음 쉬운 조합(Vexis, Kaelo)</li>
<li><strong>샌드박스(마인크래프트)</strong> — 밝고 개성 있는 조합(PixelFern, LumenOak)</li>
<li><strong>MMORPG</strong> — 세계관 감성 장기 컨셉(Aetherwind, Duskmantle)</li>
</ul>

<h3>팀 게임에서 실제로 중요한 것: 보이스 콜 적합성</h3>
<p>팀 게임에서는 경기 중 팀원이 내 이름을 수십 번 부릅니다. 2~3음절 이하이면서 철자와 발음이 일치하는 이름일수록 콜 오류가 줄어듭니다.</p>

<h3>게임 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 숫자를 넣어도 괜찮나요?</strong><br>출생연도 전체(1998 등)는 개인정보가 드러나므로 피하고, 꼭 필요하다면 1~2자리 숫자나 단어 변형(Frost → FrostRift)을 활용하세요.</p>
<p><strong>Q. 대문자·소문자 조합은 어떻게 하는 게 좋나요?</strong><br>두 단어를 붙일 때는 CamelCase(NightRaider)가 전부 소문자·대문자보다 킬 피드에서 훨씬 읽기 쉽습니다.</p>
<p><strong>Q. 여러 게임에서 같은 닉네임을 쓰려면?</strong><br>특수문자·공백·한글을 빼고 영문과 숫자만으로 4~12자 이내로 맞추면 배그·롤·발로란트·마인크래프트 대부분에서 통과합니다.</p>
`
    },
    {
        slug: "instagram-english-nickname-ideas",
        title: "인스타그램 영어 닉네임 추천: 감성 스타일과 핸들·표시 이름 설정법",
        description: "인스타그램 감성에 맞는 영어 닉네임 스타일, 사용자 이름(핸들)과 표시 이름 분리 전략, 중복 시 변형 접미사와 설정 규칙을 정리했습니다.",
        date: "2026-03-15",
        updatedAt: "2026-12-29",
        category: "영어 닉네임",
        tags: ["인스타그램닉네임", "영어닉네임", "영어이름생성기", "SNS닉네임", "감성닉네임"],
        readingTime: 6,
        content: `
<h2>인스타그램에 어울리는 영어 닉네임이 따로 있다</h2>
<p>인스타그램은 감성과 심미성이 중요한 플랫폼입니다. 게임용 강렬한 닉네임보다는 <strong>부드럽고 기억에 남으며 세련된</strong> 영어 이름이 팔로워에게 더 좋은 인상을 줍니다. 좋은 인스타그램 영어 닉네임은 계정의 분위기를 결정하는 브랜딩이기도 합니다.</p>

<h3>인스타그램 영어 닉네임 스타일별 추천</h3>

<h4>감성/무드 계열</h4>
<p>감정과 분위기를 담은 단어들은 팔로워에게 깊은 인상을 남깁니다.</p>
<ul>
<li>Luna, Lyra, Aurora, Celeste, Iris</li>
<li>Aura, Haze, Mist, Dew, Soleil</li>
<li>Velvet, Linen, Satin, Mellow, Serene</li>
</ul>

<h4>자연 영감 계열</h4>
<p>자연물에서 따온 이름은 트렌디하고 유니크합니다.</p>
<ul>
<li>Fern, Ivy, Sage, Willow, Cedar</li>
<li>River, Stone, Cliff, Ember, Flint</li>
<li>Bloom, Petal, Frost, Dawn, Dusk</li>
</ul>

<h4>미니멀/쿨한 계열</h4>
<p>짧고 강렬한 단어 하나로 개성을 표현합니다.</p>
<ul>
<li>Zen, Ash, Rex, Nox, Rye</li>
<li>Ace, Bay, Cay, Dax, Fox</li>
</ul>

<h4>부계정/익명 계열</h4>
<p>본계정과 분위기를 다르게 가져가고 싶을 때 사용하는 스타일입니다.</p>
<ul>
<li>Ghost, Echo, Mirror, Alias, Anon</li>
<li>Blank, Void, Static, Glitch, Flux</li>
</ul>

<h3>인스타그램 닉네임 만들기 팁</h3>
<ol>
<li><strong>계정 콘셉트와 일치</strong>시키세요 — 일상 계정이라면 친근한 이름, 사진 계정이라면 감성적인 이름</li>
<li><strong>2~3음절(15자 이내)</strong>이 프로필에서 잘리지 않고 기억하기 좋습니다</li>
<li><strong>숫자 사용은 최소화</strong> — 뒤에 무의미한 숫자를 길게 붙이면 기억하기 어려워집니다</li>
<li><strong>구글·인스타 검색</strong>으로 동명의 유명인이나 브랜드가 없는지 확인하세요</li>
</ol>

<h3>AI 영어 닉네임 생성기로 나만의 이름 찾기</h3>
<p>이룸랩의 <a href="/naming/english/instagram">인스타그램 영어 닉네임 생성기</a>에 좋아하는 키워드(예: 달빛, 필름, 카페)와 분위기를 고르면 감성적인 영어 이름 후보를 바로 추천받을 수 있습니다. 게임·유튜브 등 다른 플랫폼까지 함께 맞추고 싶다면 <a href="/naming/english">전체 영어 닉네임 제조기</a>를 이용해 보세요.</p>

<h2>인스타그램 닉네임, 실제 가입 화면부터 알아두어야 할 것</h2>
<p>인스타그램에는 두 가지 "이름"이 존재합니다. <strong>사용자 이름(핸들, @아이디)</strong>과 <strong>표시 이름(Name)</strong>입니다. 검색·태그·멘션·프로필 URL은 사용자 이름 기준으로 동작하고, 프로필 상단에 크게 노출되는 것은 표시 이름입니다. 찾기 쉬운 영문 ID는 핸들에, 감성적인 표현이나 한글 키워드는 표시 이름에 두는 <strong>이중 전략</strong>이 효과적입니다.</p>

<h3>사용자 이름(핸들)과 표시 이름 비교</h3>
<table>
<tr><th>구분</th><th>사용자 이름(핸들, @ID)</th><th>표시 이름(Name)</th></tr>
<tr><td>역할</td><td>검색·멘션·프로필 주소</td><td>프로필 화면 상단 노출</td></tr>
<tr><td>허용 규칙</td><td>최대 30자, 영문·숫자·마침표(.)·밑줄(_)만 (연속 마침표 불가, 고유해야 함)</td><td>한글·공백·이모지 허용, 중복 가능</td></tr>
<tr><td>변경 제한</td><td>변경 후 14일 이내 이전 핸들로 되돌리기 가능</td><td>14일 동안 최대 2회 변경 가능</td></tr>
<tr><td>예시</td><td>moonlight.h</td><td>문라이트 무드 · 필름기록</td></tr>
</table>

<h3>아이디가 겹칠 때 유용한 스타일 접미사 12개</h3>
<p>원하는 단어가 이미 사용 중이라면, 무작정 숫자를 붙이기보다 아래 접미사를 조합하는 편이 자연스럽습니다.</p>
<ul>
<li><strong>무드 계열</strong>: _mood, .vibes, .core, _daily</li>
<li><strong>사진 컨셉</strong>: _film, .shots, _diary, .gram</li>
<li><strong>주제 컨셉</strong>: _cafe, .foodie, _travel, .fit</li>
</ul>
<p>예: 원하는 이름이 <em>moonlake</em>였다면 → moonlake.film, moonlake_mood처럼 핵심 단어를 유지한 채 변형하는 편이 인지도 관리에 유리합니다.</p>

<h3>인스타 계정 용도별 추천 닉네임 스타일</h3>
<ul>
<li><strong>일상 기록 계정</strong> — 부드럽고 친근한 감성. 예: softlight, mellowday, mylittlewinter</li>
<li><strong>사진 프로필</strong> — 촬영 컨셉이 드러나는 이름. 예: lensdiary, filmframe, grainstory</li>
<li><strong>여행 계정</strong> — 이동·풍경 감성. 예: wanderwave, roamnotes, skymile</li>
<li><strong>먹방·카페</strong> — 식문화 키워드. 예: cafecatch, spoonful, latebrunch</li>
<li><strong>운동·핏</strong> — 에너지 있는 톤. 예: ironvibe, pulsefit, movemore</li>
</ul>

<h3>이미 쓰는 사람이 있을 때 체크 순서</h3>
<ol>
<li>검색 결과에서 동명 계정 확인 — 활동 중인 인지도 높은 계정이면 피하기</li>
<li>표기 변형(예: moonlake → moon_lake, moonlake.film)이 자연스러운지 확인</li>
<li>유튜브·틱톡 등 다른 SNS 핸들과 통일할 수 있는지 최종 결정</li>
</ol>

<h3>인스타 영어 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 영어가 서툰데 어떤 단어를 골라야 하나요?</strong><br>2~3음절 이하이면서 국내에서도 익숙한 단어(mood, vibe, day, light, soft)를 중심으로 고르면 부담이 없습니다. 철자가 헷갈리는 조합은 피하세요.</p>
<p><strong>Q. 핸들을 바꾸면 팔로워·게시물이 사라지나요?</strong><br>사라지지 않습니다. 다만 변경 직후 멘션·검색 반영에 시간이 걸릴 수 있고, 외부에 공유된 기존 프로필 링크는 바뀝니다. 변경 후 14일 안에는 이전 핸들로 되돌릴 수 있습니다.</p>
<p><strong>Q. 사용자 이름에 이모지를 넣을 수 있나요?</strong><br>아니요. 핸들은 영문·숫자·밑줄·마침표만 가능합니다. 이모지는 '표시 이름' 필드나 프로필 소개에서 활용하세요.</p>
`
    },
    {
        slug: "nickname-for-boys",
        title: "남자 영어 닉네임 200선: 멋있고 강렬한 영어 이름 모음",
        description: "게임, 인스타그램, 유튜브에서 쓸 수 있는 남자 영어 닉네임 200개 총정리. 강렬한 스타일부터 쿨하고 멋있는 남성 영어 닉네임 추천 모음입니다.",
        date: "2026-06-18",
        category: "영어 닉네임",
        tags: ["남자영어닉네임", "남성닉네임추천", "게임닉네임", "멋있는닉네임", "영어닉네임모음"],
        readingTime: 6,
        content: `
<h2>남자 영어 닉네임, 어떤 스타일이 있을까?</h2>
<p>남자 영어 닉네임은 크게 <strong>강렬한/다크 계열</strong>, <strong>신화/영웅 계열</strong>, <strong>자연/동물 계열</strong>, <strong>쿨하고 미니멀한 계열</strong>로 나눌 수 있습니다. 사용 목적(게임, SNS, 메신저)에 따라 어울리는 스타일이 다릅니다.</p>

<h3>강렬한/다크 계열 남자 영어 닉네임 50선</h3>
<p>게임, 방송에서 강한 인상을 주고 싶다면 이 스타일이 좋습니다.</p>
<ul>
<li>ShadowViper, DarkWolf, VoidWalker, NightReaper, IronGhost</li>
<li>StormRider, BlackHawk, DeathBlade, SilentKiller, FrostBite</li>
<li>Phantom, Eclipse, Nemesis, Wraith, Cipher</li>
<li>AbyssalLord, VoidKnight, DarkSoul, ShadowReaper, NightWalker</li>
<li>ChaosLord, DoomBringer, Devastator, Annihilator, Obliterator</li>
<li>BloodMoon, IronFang, SteelWrath, CrimsonBlade, ObsidianEdge</li>
<li>NightmareFuel, SilentGhost, DarkMatter, Shadowstep, Voidborn</li>
<li>Blackout, Lockdown, Deadshot, Ironside, Rampage</li>
<li>GrimReaper, SoulCrusher, BoneCracker, MindBreaker, SpineChiller</li>
<li>Executioner, Terminator, Eliminator, Liquidator, Exterminator</li>
</ul>

<h3>신화/영웅 계열 남자 영어 닉네임 50선</h3>
<p>역사적 인물이나 신화 속 캐릭터에서 영감을 받은 강렬한 남성 닉네임입니다.</p>
<ul>
<li>Ares, Zeus, Thor, Odin, Loki</li>
<li>Fenrir, Ragnar, Achilles, Leonidas, Caesar</li>
<li>Hercules, Spartacus, Maximus, Gladiator, Centurion</li>
<li>Valkyrie, Berserker, Viking, Warlord, Chieftain</li>
<li>Titan, Colossus, Goliath, Atlas, Kronos</li>
<li>Artemis (성별 중립), Apollo, Hermes, Hephaestus, Dionysus</li>
<li>Anubis, Osiris, Ra, Horus, Seth</li>
<li>Merlin, Excalibur, Galahad, Lancelot, Arthur</li>
<li>Samurai, Shogun, Ronin, Kensei, Bushido</li>
<li>Vanguard, Sentinel, Paladin, Crusader, Templar</li>
</ul>

<h3>자연/동물 계열 남자 영어 닉네임 50선</h3>
<p>자연과 동물에서 따온 남성적인 영어 닉네임입니다.</p>
<ul>
<li>Wolf, Eagle, Hawk, Cobra, Lynx</li>
<li>Bear, Lion, Tiger, Panther, Jaguar</li>
<li>Falcon, Raven, Condor, Phoenix, Dragon</li>
<li>Thunder, Lightning, Storm, Blizzard, Tornado</li>
<li>Glacier, Volcano, Avalanche, Earthquake, Tsunami</li>
<li>WildWolf, SilverFox, BlackBear, GoldenEagle, IronHawk</li>
<li>MountainLion, DesertFox, ArcticWolf, JungleCat, OceanShark</li>
<li>NightRaven, DawnEagle, StormHawk, SilentWolf, ShadowPanther</li>
<li>Viper, Mamba, Anaconda, Python, Rattler</li>
<li>Shark, Barracuda, Swordfish, Marlin, Orca</li>
</ul>

<h3>쿨하고 미니멀한 남자 영어 닉네임 50선</h3>
<p>짧고 강한 단어로 개성을 표현하는 현대적인 남성 닉네임입니다.</p>
<ul>
<li>Ace, Rex, Dax, Fox, Jax</li>
<li>Blaze, Knox, Cruz, Ryze, Zen</li>
<li>Ash, Bay, Cay, Finn, Gus</li>
<li>Hex, Ink, Jet, Lex, Max</li>
<li>Nero, Orion, Pixel, Quill, Ridge</li>
<li>Sage, Trek, Vex, Wick, Yule</li>
<li>Zero, Zion, Axel, Blake, Cole</li>
<li>Dean, Evan, Flynn, Grant, Hugo</li>
<li>Ivan, Jake, Kane, Lars, Marc</li>
<li>Nash, Owen, Penn, Quade, Reid</li>
</ul>

<h3>AI로 나만의 남자 영어 닉네임 만들기</h3>
<p>위에서 마음에 드는 스타일을 찾았나요? 이룸랩의 <a href="/naming/english">영어 닉네임 제조기</a>를 이용하면 내가 원하는 스타일과 키워드를 입력하여 세상에 없는 나만의 남자 영어 닉네임을 즉시 생성할 수 있습니다.</p>

<div style="background: #f3f0ff; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #6d28d9; margin: 0 0 8px;">🎮 지금 바로 나만의 남자 영어 닉네임 만들기</p>
<a href="/naming/english" style="display: inline-block; background: #7c3aed; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료로 만들기 →</a>
</div>

<h2>남자 영어 닉네임, 실사용 환경별 접미사 조합</h2>
<p>게임·SNS·메신저마다 닉네임 취급이 다릅니다. 이미 원하는 이름이 있는 경우 아래 접미사를 붙이면 대부분의 플랫폼에서 중복을 피할 수 있습니다.</p>
<table>
<tr><th>플랫폼</th><th>닉네임 규칙</th><th>추천 접미사 조합</th></tr>
<tr><td>게임(롤·배그 등)</td><td>3~16자, 특수문자 제한</td><td>_KR, .exe, Zzz, HQ, _XD</td></tr>
<tr><td>인스타그램</td><td>공백·이모지 불가(ID 기준)</td><td>.vibes, _daily, .core, _mood</td></tr>
<tr><td>디스코드</td><td>서버별 별칭 가능</td><td>_kk, .exe, 42, _real</td></tr>
<tr><td>티스토리·블로그</td><td>자유롭게 사용</td><td>블로그 이름 그대로 사용</td></tr>
</table>

<h3>남자 영어 닉네임 짓는 4단계 프로세스</h3>
<ol>
<li><strong>키워드 추출</strong> — 내가 좋아하는 것 3개(예: 밤, 비, 검)를 영어로: Night, Rain, Sword</li>
<li><strong>단어 조합</strong> — 형용사+명사 조합: Silent Rain → SilentRain</li>
<li><strong>발음 테스트</strong> — 소리 내어 3번 불러보기. 혀에 안 맞으면 탈락</li>
<li><strong>중복 확인</strong> — 쓰려는 플랫폼에서 검색 후 접미사 붙여 확정</li>
</ol>

<h3>남자 영어 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 성(姓)의 이니셜을 넣는 것도 괜찮나요?</strong><br>간결하고 개성 있는 방식입니다. 예: 김민준 → kmj_mjun. 다만 이니셜 조합이 어색한 단어가 되지 않는지 확인(KSJ 등)이 필요합니다.</p>
<p><strong>Q. 닉네임에 실명을 쓰면 위험한가요?</strong><br>게임·SNS에서 실명 사용 자체는 흔합니다. 다만 실명+생년월일 조합은 개인정보 노출이 커지므로 피하고, 실명을 쓰더라도 발음 애칭 형태(Jong → JJ)로 변형하는 편이 안전합니다.</p>
<p><strong>Q. 같은 닉네임을 여러 플랫폼에서 통일하는 게 좋나요?</strong><br>통일하면 친구가 여러 플랫폼에서 찾기 쉬워 브랜드 인지도가 쌓입니다. 다만 플랫폼별 문자 규칙이 달라 약간의 변형(접미사)은 허용됩니다.</p>
`
    },
    {
        slug: "nickname-for-girls",
        title: "여자 영어 닉네임 200선: 예쁘고 감성적인 영어 이름 모음",
        description: "인스타그램, 게임, SNS에서 쓸 수 있는 여자 영어 닉네임 200개 총정리. 예쁘고 감성적인 여성 영어 닉네임 추천 모음입니다.",
        date: "2026-06-18",
        category: "영어 닉네임",
        tags: ["여자영어닉네임", "여성닉네임추천", "예쁜영어닉네임", "감성닉네임", "인스타닉네임"],
        readingTime: 6,
        content: `
<h2>여자 영어 닉네임, 어떤 스타일이 어울릴까?</h2>
<p>여자 영어 닉네임은 <strong>감성/무드 계열</strong>, <strong>자연 영감 계열</strong>, <strong>귀엽고 친근한 계열</strong>, <strong>미니멀/쿨한 계열</strong>로 나눌 수 있습니다. 인스타그램 감성 계정에는 Luna, Velvet 스타일이, 게임에서는 좀 더 강렬한 이름이 잘 어울립니다.</p>

<h3>감성/무드 계열 여자 영어 닉네임 50선</h3>
<p>분위기 있는 계정, 감성 사진, 여행 계정에 잘 어울리는 영어 닉네임입니다.</p>
<ul>
<li>Luna, Lyra, Aurora, Celeste, Iris</li>
<li>Aura, Haze, Mist, Dew, Soleil</li>
<li>Velvet, Linen, Satin, Mellow, Serene</li>
<li>LunaAura, VelvetMist, CelesteDew, AuroraBell, IvyBloom</li>
<li>FernGlow, MellowRise, SoleilHaze, WillowDusk, PetalDrift</li>
<li>MidnightBelle, StarDust, MoonGlow, NightBloom, DuskRose</li>
<li>SilverMoon, GoldenDawn, CrimsonSky, VioletHaze, IndigoMist</li>
<li>DreamWeaver, CloudNine, SkyDancer, StarChaser, MoonWatcher</li>
<li>Ethereal, Luminous, Radiant, Iridescent, Translucent</li>
<li>Seraphina, Celestia, Elara, Lyria, Zephyrine</li>
</ul>

<h3>자연 영감 계열 여자 영어 닉네임 50선</h3>
<p>자연에서 영감을 받은 트렌디하고 유니크한 여성 닉네임입니다.</p>
<ul>
<li>Fern, Ivy, Sage, Willow, Cedar</li>
<li>River, Stone, Cliff, Ember, Flint</li>
<li>Bloom, Petal, Frost, Dawn, Dusk</li>
<li>Meadow, Prairie, Forest, Ocean, Horizon</li>
<li>Blossom, Clover, Heather, Jasmine, Lavender</li>
<li>Coral, Pearl, Amber, Opal, Ruby</li>
<li>Aspen, Birch, Maple, Olive, Hazel</li>
<li>Sparrow, Robin, Wren, Dove, Finch</li>
<li>Brook, Creek, Lake, Rain, Snow</li>
<li>Solstice, Equinox, Zenith, Nadir, Aurora</li>
</ul>

<h3>귀엽고 친근한 여자 영어 닉네임 50선</h3>
<p>밝고 긍정적인 에너지를 담은 귀여운 여성 영어 닉네임입니다.</p>
<ul>
<li>MochiBun, CottonCloud, BubblePop, HoneyBee, PuffyPaw</li>
<li>CandyBell, MapleSprout, TofuPuff, DaisyPop, PeachyGlow</li>
<li>SugarPlum, HoneyDew, CherryBomb, LemonDrop, BerryBliss</li>
<li>PixieDust, FairyTale, TwinkleStar, GlitterGirl, SparklePop</li>
<li>PinkCloud, PastePuff, SoftBell, WarmGlow, GentleBreeze</li>
<li>BunnyHop, PuppyLove, KittenSoft, LambChop, TeddyPuff</li>
<li>SweetPea, HoneyPot, SugarCoat, CandyFloss, JellyBean</li>
<li>Cinnamon, Nutmeg, Vanilla, Caramel, Butterscotch</li>
<li>Poppet, Cupcake, Muffin, Cookie, Brownie</li>
<li>Twirl, Swirl, Spin, Bounce, Skip</li>
</ul>

<h3>미니멀/쿨한 여자 영어 닉네임 50선</h3>
<p>짧고 세련된 단어로 강한 개성을 표현하는 현대적인 여성 닉네임입니다.</p>
<ul>
<li>Zen, Ash, Nox, Rye, Faye</li>
<li>Ace, Bay, Cay, Dee, Eve</li>
<li>Joy, Kay, Lee, Mae, Noa</li>
<li>Pax, Quinn, Ray, Sky, Tae</li>
<li>Uma, Viv, Wren, Xia, Yuki</li>
<li>Zoe, Ari, Bea, Clio, Drew</li>
<li>Elle, Flo, Gal, Hana, Ida</li>
<li>Juno, Kira, Lila, Mira, Nova</li>
<li>Ora, Pia, Rae, Sia, Tia</li>
<li>Uma, Vee, Wren, Xo, Yara</li>
</ul>

<h3>AI로 나만의 여자 영어 닉네임 만들기</h3>
<p>이룸랩의 <a href="/naming/english">영어 닉네임 제조기</a>에서 인스타그램 플랫폼을 선택하고 감성적/귀여운 스타일로 설정하면, 위 예시보다 훨씬 다양한 여자 영어 닉네임을 즉시 추천받을 수 있습니다.</p>

<div style="background: #fdf2f8; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #db2777; margin: 0 0 8px;">✨ 나만의 예쁜 영어 닉네임 지금 만들기</p>
<a href="/naming/english/instagram" style="display: inline-block; background: linear-gradient(to right, #ec4899, #8b5cf6); color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">인스타 닉네임 만들기 →</a>
</div>

<h2>여자 영어 닉네임, 무드 조합 사전처럼 쓰기</h2>
<p>여자 영어 닉네임은 <strong>무드 단어 + 명사</strong> 조합이 대부분을 차지합니다. 아래 무드 사전에서 1개, 명사 사전에서 1개를 뽑아 조합하면 조합 수가 수백 개로 확장됩니다.</p>
<table>
<tr><th>무드 단어</th><th>어울리는 명사</th><th>조합 예시</th></tr>
<tr><td>soft, little, honey, moon</td><td>lake, bloom, tune, day</td><td>softlake, moonbloom, honeytune</td></tr>
<tr><td>sunny, pale, mint, rose</td><td>tea, wind, film, rain</td><td>minttea_, sunnyfilm, palerain</td></tr>
<tr><td>velvet, satin, coral, daisy</td><td>letter, song, cloud, sea</td><td>velvetletter, coralsong, daisycloud</td></tr>
</table>

<h3>인스타·블로그·게임에서의 활용 차이</h3>
<ul>
<li><strong>인스타그램</strong> — 공백·이모지가 이름 필드에서 허용되므로 "영문 ID + 이모지" 조합이 가능</li>
<li><strong>블로그·커뮤니티</strong> — 닉네임 자체가 길어도 노출 제한이 적어 무드 표현을 풍부하게</li>
<li><strong>게임</strong> — 짧고 부르기 쉬운 2음절 선호(Sera, Mio, Luna) + 필요 시 접미사</li>
</ul>

<h3>여자 영어 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 귀엽고 어린 느낌 vs 세련되고 성숙한 느낌, 무엇을 써야 할까요?</strong><br>주 사용 환경에 따라 다릅니다. 게임·친구용은 귀여운 톤, 직장·SNS 프로필용은 세련된 톤이 만족도가 높습니다. 용도별로 닉네임을 분리 운영해도 좋습니다.</p>
<p><strong>Q. 이니셜·이름 애칭을 활용하는 방법도 있나요?</strong><br>있습니다. 본명의 애칭화가 가장 자연스러운 닉네임이 됩니다. 예: 서연 → Yeon, 유진 → Eugeen. 실제 아는 사람이 부를 발음이므로 어색하지 않은 형태를 고르세요.</p>
<p><strong>Q. 닉네임이 이미 쓰이고 있을 때 가장 자연스러운 변형은?</strong><br>원 단어를 유지한 채 .vibes, _daily 같은 소프트 접미사를 붙이는 방식이 가장 자연스럽습니다. 숫자 붙이기(123)보다 인상이 유지됩니다.</p>
`
    },
    {
        slug: "korean-name-meaning",
        title: "내 이름 한자 뜻 풀이: 이름에 숨겨진 의미 완벽 가이드",
        description: "내 이름의 한자 뜻을 알아보고 싶으신가요? 이름 한자 풀이 방법과 자주 쓰이는 작명 한자의 의미를 총정리했습니다. 이름에 담긴 부모님의 소망을 찾아보세요.",
        date: "2026-06-18",
        category: "작명 이론",
        tags: ["이름뜻", "이름한자", "한자풀이", "이름의미", "작명한자"],
        readingTime: 5,
        content: `
<h2>내 이름의 한자, 왜 중요한가?</h2>
<p>한국의 이름은 대부분 한자(漢字)를 기반으로 지어집니다. 같은 발음 '준'이라도 俊(준걸 준), 準(기준 준), 濬(깊을 준) 등 수십 가지 한자가 있으며, 어떤 한자를 선택했느냐에 따라 이름의 의미가 완전히 달라집니다. 부모님이 어떤 마음으로 이름을 지었는지 알고 싶다면 한자 풀이가 필수입니다.</p>

<h3>자주 쓰이는 이름 한자 — 남자</h3>
<p>남자 이름에 자주 등장하는 한자와 그 의미입니다:</p>
<ul>
<li><strong>俊(준)</strong> — 준걸, 뛰어난 인물. 리더십과 탁월함을 의미합니다.</li>
<li><strong>宇(우)</strong> — 하늘, 우주. 넓은 포용력과 큰 뜻을 담습니다.</li>
<li><strong>浩(호)</strong> — 크고 넓음. 수(水) 오행으로 지혜와 유연함을 상징합니다.</li>
<li><strong>建(건)</strong> — 세우다, 건강. 목(木) 오행으로 성장과 발전을 뜻합니다.</li>
<li><strong>瑞(서)</strong> — 상서로움, 길한 징조. 금(金) 오행으로 귀하고 복된 이름자입니다.</li>
<li><strong>道(도)</strong> — 길, 도리. 화(火) 오행으로 올바른 방향을 의미합니다.</li>
<li><strong>賢(현)</strong> — 어질고 현명함. 수(水) 오행으로 지혜를 상징합니다.</li>
<li><strong>正(정)</strong> — 바르고 정직함. 금(金) 오행으로 의리와 결단력을 뜻합니다.</li>
</ul>

<h3>자주 쓰이는 이름 한자 — 여자</h3>
<p>여자 이름에 자주 등장하는 한자와 그 의미입니다:</p>
<ul>
<li><strong>恩(은)</strong> — 은혜, 고마움. 토(土) 오행으로 신뢰와 중용을 상징합니다.</li>
<li><strong>智(지)</strong> — 지혜, 슬기로움. 화(火) 오행으로 밝은 미래를 뜻합니다.</li>
<li><strong>慧(혜)</strong> — 지혜롭고 영리함. 수(水) 오행으로 총명함을 상징합니다.</li>
<li><strong>雅(아)</strong> — 우아하고 품위 있음. 아름다운 여성성을 담습니다.</li>
<li><strong>璘(린)</strong> — 옥이 빛나는 모양. 귀하고 아름다운 존재를 뜻합니다.</li>
<li><strong>娜(나)</strong> — 아름답고 우아함. 화(火) 오행으로 밝은 에너지를 담습니다.</li>
<li><strong>瑛(영)</strong> — 옥의 빛. 토(土) 오행으로 안정과 조화를 상징합니다.</li>
<li><strong>舒(서)</strong> — 펼치다, 여유롭다. 삶이 풍요롭기를 바라는 마음을 담습니다.</li>
</ul>

<h3>이름 한자 풀이 방법</h3>
<ol>
<li><strong>주민등록증 확인</strong> — 주민등록증에는 한자 이름이 병기되어 있습니다.</li>
<li><strong>호적 서류 확인</strong> — 가족관계증명서에 한자 이름이 기재됩니다.</li>
<li><strong>부모님께 여쭤보기</strong> — 직접 여쭤보면 부모님의 뜻을 가장 정확히 알 수 있습니다.</li>
<li><strong>온라인 한자 사전 활용</strong> — 네이버 한자사전에서 발음으로 검색하면 해당 한자의 뜻을 확인할 수 있습니다.</li>
</ol>

<h3>이름 한자가 없는 경우</h3>
<p>최근에는 '한글 이름'으로 출생신고를 하는 경우도 많습니다. 순우리말 이름(예: 하늘, 바다, 아람, 다솜)은 한자 풀이가 없지만, 우리말 자체의 아름다운 의미를 갖습니다.</p>

<h3>새 이름을 짓고 싶다면?</h3>
<p>현재 이름이 마음에 들지 않거나 개명을 고려 중이라면, 이룸랩의 <a href="/naming">AI 사주 작명 서비스</a>를 이용해보세요. 사주를 분석하고 오행의 균형에 맞는 좋은 한자 이름을 추천해 드립니다.</p>

<div style="background: #eff6ff; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #1d4ed8; margin: 0 0 8px;">📝 사주에 맞는 새 이름 짓기</p>
<a href="/naming" style="display: inline-block; background: #1e3a8a; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">AI 작명 시작하기 →</a>
</div>

<h2>이름 한자 뜻 풀이, 실전 3분 가이드</h2>
<p>성+이름 각 글자의 대표 한자를 찾아 뜻을 풀어보는 것부터 시작합니다. 한글 하나에 여러 한자가 대응할 수 있으므로, 등본(가족관계등록부 처리증명서 등)에 기재된 <strong>대표 한자를 기준으로 풀이</strong>해야 정확합니다.</p>

<h3>글자 뜻 풀이 순서</h3>
<ol>
<li><strong>성씨 한자</strong> — 문중·본관에서 내려온 고유 한자입니다. 성씨 한자는 바꿀 수 없으므로 "뜻"의 기준선 역할을 합니다.</li>
<li><strong>이름 첫 글자(돌림자 여부 포함)</strong> — 돌림자가 있다면 문중에서 정한 한자입니다.</li>
<li><strong>이름 두 번째 글자</strong> — 부모가 고른 자유 영역. 여기서 뜻·오행·발음을 절충합니다.</li>
<li><strong>전체 연결</strong> — 세 글자의 뜻이 이어졌을 때 하나의 문장처럼 읽히는지 확인 (예: 金성 + 敬(경 존경) + 秉(병 잡다) → 존경할 만한 것을 굳게 잡는 사람).</li>
</ol>

<h3>이름에서 자주 쓰는 급수별 한자 — 뜻 요약표</h3>
<table>
<tr><th>한자</th><th>발음</th><th>뜻</th><th>이름에 쓰일 때 느낌</th></tr>
<tr><td>書</td><td>서</td><td>글·공부</td><td>학문적, 단정한</td></tr>
<tr><td>柔</td><td>유</td><td>부드럽다</td><td>온화한 (여아 선호)</td></tr>
<tr><td>健</td><td>건</td><td>튼튼하다</td><td>건강한 (남아 선호)</td></tr>
<tr><td>智</td><td>지</td><td>슬기롭다</td><td>총명한</td></tr>
<tr><td>恩</td><td>은</td><td>은혜</td><td>따뜻한, 감사하는</td></tr>
<tr><td>燦</td><td>찬</td><td>빛나다</td><td>빛나는, 밝은</td></tr>
<tr><td>律</td><td>율</td><td>법칙·질서</td><td>곧은, 원칙적인</td></tr>
<tr><td>賢</td><td>현</td><td>현명하다</td><td>지혜로운</td></tr>
</table>
<p>전체 한자 뜻풀이는 본문 표를 참고하고, 실제 등기 한자는 공적 문서로 확인하세요.</p>

<h3>한자 뜻 풀이 시 주의할 점 3가지</h3>
<ol>
<li><strong>유사 한자 혼동 주의</strong> — 恩(은혜 은)과 殷(넉넉할 은)은 발음이 같아도 뜻이 다릅니다. 등본에 적힌 한자를 그대로 보고 풀이하세요.</li>
<li><strong>뜻만 좋으면 되는 게 아닙니다</strong> — 뜻이 "죽음·병" 등 부정적이지 않은지, 발음이 슬픈 단어와 연음되지 않는지 함께 확인합니다.</li>
<li><strong>한자 획수는 보조 기준</strong> — 수리성명학의 획수 길흉은 별도 체계입니다. 뜻·발음이 먼저고 획수는 참고로만 활용하는 것이 무리가 없습니다.</li>
</ol>

<h3>이름 한자, 우리 아이에게 새로 짓는 방법</h3>
<p>신생아 작명이라면 한글 이름 후보에 대응하는 한자를 여러 개 후보로 두고, 뜻과 사주 오행에 맞는 것을 고릅니다. 이룸랩의 <a href="/naming">AI 작명 서비스</a>는 사주 오행과 한자 뜻을 동시에 반영해 후보를 추천합니다.</p>
`
    },
    {
        slug: "overwatch-nickname-ideas",
        title: "오버워치 닉네임 추천 모음: 히어로별 영어 아이디와 배틀태그 규칙",
        description: "오버워치에 어울리는 영웅별·짧은 영어 닉네임 추천과 배틀태그 규칙·변경 안내까지 정리했습니다.",
        date: "2026-09-08",
        updatedAt: "2026-12-29",
        category: "게임 닉네임",
        tags: ["오버워치닉네임", "오버워치아이디", "오버워치영어이름", "게임닉네임", "히어로닉네임"],
        readingTime: 6,
        content: `
<h2>오버워치 닉네임, 어떻게 지어야 할까?</h2>
<p>오버워치는 히어로 슈터다. 대사와 감정 표현, 플레이어 카드까지 화면에 이름이 계속 뜨는 게임이라 <strong>오버워치 닉네임은 플레이어의 캐릭터성</strong> 그 자체입니다. 특히 주로 쓰는 히어로가 있다면 그 영웅과 연결된 이름이 정체성을 확실히 만들어 줍니다.</p>

<h3>오버워치 닉네임 3대 스타일</h3>
<ul>
<li><strong>히어로 연결 스타일</strong> — 주력 영웅에서 따온 이름 (D.Va 매니아라면 NerfThis, BunnyHopper)</li>
<li><strong>히어로 콜사인 스타일</strong> — 팀 지원·포지션 컨셉의 이름 (MainTank, PocketHealer)</li>
<li><strong>쿨하고 짧은 스타일</strong> — 발음 편하고 외우기 쉬운 영어 아이디</li>
</ul>

<h3>쿨하고 짧은 영어 닉네임 50선</h3>
<ul>
<li>Volt, Nova, Pulse, Echo, Zenith</li>
<li>Astra, Orbit, Comet, Halo, Prism</li>
<li>Blitz, Surge, Flux, Recoil, Vector</li>
<li>Nyx, Lumen, Onyx, Frost, Ember</li>
<li>Drift, Bolt, Quake, Rift, Surge</li>
<li>Titan, Viper, Fang, Rook, Sable</li>
<li>Zephyr, Nimbus, Cipher, Echo, Wisp</li>
<li>Vantage, Talon, Sabre, Nimbus, Vertex</li>
<li>Arc, Glow, Bolt, Rune, Lark</li>
<li>Onyx, Halo, Nova, Rune, Vex</li>
</ul>

<h3>히어로 컨셉 닉네임 50선</h3>
<ul>
<li>WinstonJump, GorillaScience, BubbleMaster, PrimalRage, TeslaCannon</li>
<li>DvaMain, NerfThis, BunnyHopper, MechQueen, SelfDestruct</li>
<li>GenjiBlade, DragonStrike, ShurikenKing, CyborgNinja, DeflectPro</li>
<li>HanzoMain, ScatterArrow, DragonArrows, StormBow, SniperHanzo</li>
<li>ReinCharge, HammerDown, FireStrike, EarthShatter, ShieldWall</li>
<li>ReaperMain, DeathBlossom, ShadowStep, WraithKing, SoulHarvest</li>
<li>MercyMain, GuardianAngel, ResurrectPro, Valkyrie, HealBeam</li>
<li>LucioMain, SoundBarrier, SpeedBoost, WallRider, BeatDrop</li>
<li>TracerMain, PulseBomb, BlinkMaster, RecallPro, TimeJumper</li>
<li>ZaryaMain, ParticleWall, GravSurge, EnergyTank, BubbleQueen</li>
</ul>

<h3>유머러스한 오버워치 닉네임 30선</h3>
<ul>
<li>GroupUpWithMe, PressQToWin, NeedHealing, ImBehindYou, ulteconomy</li>
<li>PotGStealer, FeedOrCarry, SilverRankHell, DiamondDreamer, BronzeLegend</li>
<li>PayloadHugger, CartPusher, OvertimeKing, SuddenDeathPro, GoldenGun</li>
<li>EmoteSpammer, SprayArtist, VictoryPoseDance, HelloSpammer, ThanksDva</li>
<li>AntiFunPolice, ComplainMain, BalancePatch, NerfGenji, BuffMercy</li>
</ul>

<h3>오버워치 닉네임 지을 때 팁</h3>
<ul>
<li><strong>주력 히어로를 정해라</strong>: 최애 히어로가 있으면 이름이 곧 정체성이 됩니다. "저 XX 유저"라고 불리는 재미가 있습니다.</li>
<li><strong>발음 쉬운 이름이 유리</strong>: 팀원이 부르기 쉬운 이름은 커뮤니케이션에도 도움이 됩니다.</li>
<li><strong>밈 활용</strong>: 너프디바, 낫힐링 같은 오버워치 밈은 유저들 사이에서 즉시 공감을 얻습니다.</li>
<li><strong>영어 기준 12~16자</strong>: 너무 길면 채팅창에서 잘리니 짧게 유지하세요.</li>
</ul>

<h3>AI로 나만의 오버워치 닉네임 만들기</h3>
<p>위 목록에서 마음에 드는 게 없다면 직접 조합하는 편이 빠릅니다. 이룸랩 <a href="/naming/english/game">게임 영어 닉네임 제조기</a>에 키워드(예: 히어로, 전장, 쉴드)를 넣으면 오버워치 감성의 영어 닉네임을 무료로 생성할 수 있습니다.</p>

<div style="background: #fef9c3; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #854d0e; margin: 0 0 8px;">🎮 오버워치 감성 닉네임, AI로 뽑기</p>
<a href="/naming/english/game" style="display: inline-block; background: #a16207; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 오버워치 닉네임 생성 →</a>
</div>

<h2>오버워치 닉네임, 배틀태그 규칙</h2>
<table>
<tr><th>항목</th><th>내용</th></tr>
<tr><td>배틀태그</td><td>3~12자 내외 + #숫자 태그 (숫자로 시작 불가)</td></tr>
<tr><td>사용 가능</td><td>한글·영문·숫자 (공백·특수기호 불가)</td></tr>
<tr><td>개명</td><td>최초 1회 무료 변경 후 배틀태그 변경권(유료) 사용</td></tr>
<tr><td>표시</td><td>인게임·전적 사이트에서 배틀태그 기준 노출</td></tr>
</table>
<p>오버워치는 히어로 슈터 특성상 킬 피드·하이라이트에 닉네임이 반복 노출됩니다. 짧고 또렷한 이름을 추천합니다.</p>

<h3>히어로 컨셉 조합 아이디어</h3>
<ul>
<li><strong>트레이서 컨셉</strong> — 시간·속도: TimeSkip, BlinkRun, NowLater</li>
<li><strong>라인하르트 컨셉</strong> — 방패·의무: IronOath, Wallward, Aegisknight</li>
<li><strong>루시우 컨셉</strong> — 음악·리듬: BeatBoost, SoundWave, RhythmX</li>
<li><strong>D.Va 컨셉</strong> — 게임·기계: MechaBabe, NovaByte, CyberPop</li>
</ul>

<h3>오버워치 닉네임 자주 묻는 질문</h3>
<p><strong>Q. 배틀태그에 공백을 넣을 수 있나요?</strong><br>불가능합니다. CamelCase(NightRaider)처럼 대소문자로 구분하세요.</p>
<p><strong>Q. 한글 배틀태그도 괜찮나요?</strong><br>가능합니다. 다만 해외 유저와 매칭되는 환경이라면 영어 닉네임이 소통에 유리합니다.</p>
<p><strong>Q. 히어로 이름 그대로(트레이서 등)를 써도 되나요?</strong><br>태그(#)가 다르면 사용 자체는 가능하지만 이미 매우 흔하므로, 약간의 변형(TracerTime 등)을 주는 편이 개성이 살아납니다.</p>
`
    },
    {
        slug: "youtube-channel-name-ideas",
        title: "유튜브 채널명 짓기: 카테고리별 추천 예시와 네이밍 공식",
        description: "유튜브 채널 이름 짓는 법과 카테고리별 채널명 예시, 핸들(@)과 채널명 구분 규칙, 검색·브랜딩을 함께 잡는 체크리스트를 정리했습니다.",
        date: "2026-09-08",
        updatedAt: "2026-12-29",
        category: "브랜드 네이밍",
        tags: ["유튜브채널명", "채널이름추천", "유튜브네이밍", "채널명짓기", "브랜드네이밍"],
        readingTime: 5,
        content: `
<h2>유튜브 채널명, 왜 중요한가</h2>
<p>유튜브는 채널명이 곧 <strong>검색 키워드이자 브랜드</strong>입니다. 구독자가 추천을 타고 들어왔을 때 채널명이 카테고리를 설명하지 못하면 구독 전환율이 떨어집니다. 반대로 발음 쉽고 주제가 드러나는 이름은 검색 유입과 구독을 동시에 끌어올립니다.</p>

<h3>채널명 3대 공식</h3>
<ol>
<li><strong>[주제 단어] + [역할 단어]</strong> — 요리하는 아빠, 주식하는 딸처럼 주제와 페르소나를 동시에 표현</li>
<li><strong>[이름/닉네임] + [콘텐츠 태그]</strong> — 코딩하는 지식인처럼 개인 브랜드 구축</li>
<li><strong>조어 브랜드</strong> — 독창적 조어로 프리미엄 이미지 (예: 마이크로큐, 티아이엠)</li>
</ol>

<h3>카테고리별 추천 채널명 예시</h3>
<ul>
<li><strong>재테크/투자</strong>: 월급쟁이 투자일기, 커피 한잔 투자, 숫자로 읽는 경제, 복리연구소, 첫 월급 투자법</li>
<li><strong>IT/개발</strong>: 코드 한 스푼, 개발자의 노트, 테크 산책, 버그헌터, 화면 너머의 세계</li>
<li><strong>라이프스타일</strong>: 오늘의 정리, 미니멀 하루, 주말 요리 연구소, 방 구조 대장, 작은 습관 연구</li>
<li><strong>게임</strong>: 한 판만 더, 공략 저장소, 조작감 연구원, 랭크 올려주는 방, 맵의 모든 것</li>
<li><strong>리뷰/추천</strong>: 써보고 말하는, 비교하는 사람들, 구매 전에, 가성비 탐정, 직구 다이어리</li>
</ul>

<h3>채널명 짓는 체크리스트</h3>
<ul>
<li><strong>검색 가능성</strong>: 채널명에 주제 단어가 들어가면 검색 노출에 유리합니다. 다만 너무 흔한 단어 조합은 상위 노출 경쟁이 치열합니다.</li>
<li><strong>발음과 철자</strong>: 말로 전달했을 때 바로 철자가 나오는 이름이 좋습니다. 숫자·특수문자는 최소화.</li>
<li><strong>확장성</strong>: 주제를 좁게 한정하는 이름(예: 롤만 다루는 채널)은 나중에 주제 확장 시 발목을 잡습니다.</li>
<li><strong>핸들(@) 확인</strong>: 핸들은 영문 기준 3~30자(한글 1~10자)이며 밑줄·하이픈·마침표는 맨 앞·끝에 올 수 없습니다. 채널명과 핸들을 맞춰두면 검색·공유에 유리합니다.</li>
<li><strong>상표·유사 채널 확인</strong>: 기존 인기 채널과 유사한 이름은 법적 리스크와 혼동을 유발합니다.</li>
</ul>

<h3>AI로 채널명 짓기</h3>
<p>이룸랩 <a href="/naming/english/youtube">유튜브 채널명 생성기</a>나 <a href="/naming/brand">브랜드 네이밍 도구</a>에 주제 키워드를 넣으면 채널 감성에 맞는 후보를 무료로 추천받을 수 있습니다.</p>

<div style="background: #fce7f3; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #9d174d; margin: 0 0 8px;">📺 채널명 고민 끝, AI로 뽑기</p>
<a href="/naming/english/youtube" style="display: inline-block; background: #be185d; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 유튜브 채널명 생성 →</a>
</div>

<h2>채널명 변경, 실제로 일어나는 일들</h2>
<p>채널명은 언제든 바꿀 수 있지만, 바꾸는 순간 3가지가 달라집니다. 첫째, <strong>검색 인지도가 초기화</strong>됩니다 — 기존 이름으로 검색하던 시청자가 못 찾을 수 있어요. 둘째, <strong>영상 워터마크·인트로에 박혀 있는 기존 이름</strong>은 그대로 남습니다. 셋째, 구독자 알림에는 변경이 표시되지 않으므로 커뮤니티 탭에 별도 공지가 필요합니다. 즉, 초반에 정확한 채널명을 정해두는 것이 가장 저렴한 선택입니다.</p>

<h3>카테고리별 채널명 실전 조합 공식</h3>
<table>
<tr><th>카테고리</th><th>조합 공식</th><th>예시</th></tr>
<tr><td>VLOG</td><td>이름/별명 + 일상 단어</td><td>민수로그, 하루저장</td></tr>
<tr><td>게임</td><td>닉네임 + 게임 감성 단어</td><td>루틴의 게임창고, 츄의 픽셀</td></tr>
<tr><td>먹방</td><td>의성어 + 먹는 대상</td><td>바삭로그, 냠냠통구이</td></tr>
<tr><td>지식·정보</td><td>쉬운 단어 + 도메인 개념</td><td>5분경제, 쉬운과학</td></tr>
<tr><td>리뷰</td><td>기준 + 대상</td><td>끝까지써봄, 진짜써본사람</td></tr>
</table>

<h3>이미 쓰는 채널명과 겹칠 때 — 3단계 체크</h3>
<ol>
<li><strong>유튜브 검색으로 동명 채널 확인</strong> — 구독자 수 많은 동명 채널이 있으면 과감히 피하세요. 시청자가 엉뚱한 채널로 유입됩니다.</li>
<li><strong>핸들(@handle) 확인</strong> — 채널명과 핸들이 동일하지 않아도 되지만, 둘 다 정리해 두면 검색·공유에 유리합니다.</li>
<li><strong>타 플랫폼 통일 여부 결정</strong> — 인스타·틱톡·커뮤니티에서 같은 이름으로 통일하면 1인 미디어 브랜딩이 훨씬 쉬워집니다.</li>
</ol>

<h3>채널명 자주 묻는 질문</h3>
<p><strong>Q. 채널명에 띄어쓰기를 써도 되나요?</strong><br>가능합니다. 다만 검색·URL 공유 시 핸들(@)은 띄어쓰기 없이 정해야 하므로, 채널명(띄어쓰기 가능)과 핸들(공백 없음)을 따로 정리하는 것이 좋습니다.</p>
<p><strong>Q. 채널명은 길수록 불리한가요?</strong><br>모바일 화면 기준 20자 정도까지는 온전히 노출됩니다. 길어질수록 댓글·검색 결과에서 잘리므로 10자 내외를 권합니다.</p>
<p><strong>Q. 본명을 그대로 쓰는 것도 괜찮나요?</strong><br>개인 브랜드를 키우는 콘셉트라면 오히려 유리합니다. 다만 익명 콘텐츠(다른 목소리·아바타 등)를 계획 중이라면 가칭을 쓰는 게 나중에 콘셉트 변경이 쉽습니다.</p>

<h3>채널명 결정 전 최종 점검 5단계</h3>
<ol>
<li>발음했을 때 3초 안에 알아듣는가</li>
<li>댓글에서 부를 때 촌스럽지 않은가(구독자가 쓸 이름이기도 함)</li>
<li>동명 상위 채널이 없는가</li>
<li>영어 발음도 자연스러운가(해외 유입 대비)</li>
<li>5년 후에도 어색하지 않은가(유행어 과다 사용 주의)</li>
</ol>
`
    },
    {
        slug: "company-name-ideas",
        title: "회사 이름 짓기: 업종별 추천 사명과 등기·상표 확인 절차",
        description: "창업 회사 이름 짓는 법과 업종별 추천 사명 예시, 4대 네이밍 공식, 인터넷등기소 상호 조회·도메인·상표 확인 절차를 정리했습니다.",
        date: "2026-09-08",
        updatedAt: "2026-12-29",
        category: "브랜드 네이밍",
        tags: ["회사이름", "사명추천", "창업네이밍", "회사명짓기", "브랜드네이밍"],
        readingTime: 6,
        content: `
<h2>회사 이름, 왜 중요한가</h2>
<p>회사 이름은 첫 투자보다 첫 인상입니다. 고객이 처음 듣는 3초 안에 <strong>업종, 신뢰도, 기억점</strong>이 결정됩니다. 좋은 사명은 발음 쉽고, 검색되고, 도메인을 확보할 수 있는 이름입니다.</p>

<h3>회사 이름 4대 공식</h3>
<ol>
<li><strong>[업종] + [가치 단어]</strong> — 스마트 물류, 청년 주택처럼 바로 이해되는 조합</li>
<li><strong>조어(신조어)</strong> — 발음 좋은 자모 조합으로 독창적 브랜드 (프리미엄 전략)</li>
<li><strong>[창업자 이름/닉네임] + [접미사]</strong> — 개인 브랜드 기반 사업</li>
<li><strong>[지역명] + [품목]</strong> — 지역 기반 신뢰 형성 (전통시장·동네 상권에 유리)</li>
</ol>

<h3>업종별 추천 사명 예시</h3>
<ul>
<li><strong>IT/소프트웨어</strong>: 넥스트웨이브, 코드바다, 스마트루트, 클라우드나침반, 데이터 다방</li>
<li><strong>카페/외식</strong>: 모닝브루, 곳간키친, 온도 셰프, 소금과 후추, 이웃식탁</li>
<li><strong>콘텐츠/미디어</strong>: 스토리팩토리, 시선연구소, 화면 너머, 말말말 스튜디오, 프레임하우스</li>
<li><strong>교육/아카데미</strong>: 미래공부방, 첫걸음 아카데미, 생각채우기, 질문학교, 배움창고</li>
<li><strong>뷰티/패션</strong>: 피부정원, 옷고미, 톤앤톤, 미러미러, 조용한 옷장</li>
<li><strong>커머스/유통</strong>: 바구니, 선물상자, 도착했어요, 매일의 장보기, 채워주는 가게</li>
<li><strong>컨설팅/서비스</strong>: 길잡이 컨설팅, 숫자로 말하는, 정리된 하루, 해결사 모임, 흐름의 회사</li>
</ul>

<h3>사명 짓는 체크리스트</h3>
<ul>
<li><strong>사업자등록명 vs 브랜드명 분리 허용</strong>: 등기는 정식 사명, 마케팅은 브랜드명으로 나누면 유연해집니다.</li>
<li><strong>발음 테스트</strong>: 전화로 말했을 때 상대방이 바로 철자를 맞히는지 확인하세요.</li>
<li><strong>도메인 확보</strong>: .com/.co.kr/.kr 우선 확인. 사명과 도메인이 일치하면 검색 신뢰도가 올라갑니다.</li>
<li><strong>상표 검색</strong>: 특허정보검색서비스(KIPRIS)에서 유사 상표 확인 후 결정하세요. 자세한 절차는 <a href="/blog/brand-trademark-kipris-domain">상표권 조회·출원 실무 가이드</a>를 참고하세요.</li>
<li><strong>확장성</strong>: 초기 품목을 한정하는 이름(예: "OO커피")은 사업 확장 시 발목을 잡습니다.</li>
</ul>

<h3>AI로 사명 찾기</h3>
<p>이룸랩 <a href="/naming/brand">브랜드 네이밍 도구</a>에 업종과 키워드(예: 신뢰, 속도, 정직)를 넣으면 한글·영문 사명 후보를 무료로 추천받을 수 있습니다.</p>

<div style="background: #e0f2fe; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #0c4a6e; margin: 0 0 8px;">🏢 회사 이름 고민 끝, AI로 뽑기</p>
<a href="/naming/brand" style="display: inline-block; background: #0369a1; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 사명 생성 →</a>
</div>

<h2>회사 이름 실전 절차 — 등기 전 꼭 거쳐야 할 것들</h2>
<p>법인 설립은 이름이 아니라 <strong>이름+업종+본점 소재지</strong>의 조합으로 등기됩니다. 같은 상호라도 본점 소재지가 다르면 동시 등기가 가능하지만, 사실상 같은 지역·업종에서 동일 상호는 피하는 것이 안전합니다. 이름이 정해졌다면 아래 절차 순서대로 확인하세요.</p>

<h3>법인·사업자 상호 확정 절차</h3>
<ol>
<li><strong>관할 등기소(인터넷등기소) 상호 검색</strong> — 같은 특별시·광역시 내 동일 상호·동일 업종 확인</li>
<li><strong>키프리스(KIPRIS) 상표 검색</strong> — 주력 업종의 상품류·서비스류 동일·유사 여부 확인</li>
<li><strong>도메인·SNS ID 확보</strong> — 회사명.com·.kr, 인스타·유튜브 ID를 설립 전 구매</li>
<li><strong>설립 등기·사업자 등록</strong> — 정관·주주 명부 등 서류 작성 후 등기 신청</li>
<li><strong>CI/BI 제작</strong> — 로고·명함·계약서 서식에 상호 일괄 적용</li>
</ol>

<h3>업종별 사명 어감 요약표</h3>
<table>
<tr><th>업종</th><th>어울리는 어감</th><th>예시 키워드</th></tr>
<tr><td>IT·소프트웨어</td><td>빠름·정교·연결</td><td>로, 플로우, 링크, 코어</td></tr>
<tr><td>제조·부품</td><td>단단·신뢰·정밀</td><td>정, 강, 정밀, 테크</td></tr>
<tr><td>유통·무역</td><td>순환·개방·연결</td><td>월드, 커머스, 허브</td></tr>
<tr><td>서비스·컨설팅</td><td>명확한 문제 해결</td><td>해, 솔루션, 파트너스</td></tr>
<tr><td>식품·농업</td><td>정직·매일·자연</td><td>밥상, 마을, 농, 정직</td></tr>
</table>

<h3>사명 관련 자주 묻는 질문</h3>
<p><strong>Q. 개인사업자도 사명을 마음대로 지을 수 있나요?</strong><br>가능합니다. 다만 이미 등록된 동일 업종·동일 상호는 피하는 게 안전하며, 일부 업종(부동산중개업 등)의 상호 제한 규정은 별도 확인이 필요합니다.</p>
<p><strong>Q. 사명에 영어를 섞거나 영문 사명을 써도 되나요?</strong><br>마케팅·해외 거래용 영문 사명을 별도로 두는 것은 일반적입니다. 다만 사업자등록증·법인등기는 한글 표기가 원칙인 경우가 많으므로, 등기용 상호와 영문 브랜드명을 구분해 관리하는 편이 안전합니다.</p>
<p><strong>Q. 사명과 브랜드(제품) 이름을 다르게 하는 게 좋은가요?</strong><br>일반적으로 다르게 운영합니다. 사명은 계약·세금·등기에 쓰고, 소비자에게는 제품·서비스 브랜드가 노출됩니다.</p>
<p><strong>Q. 나중에 사명을 바꿀 수 있나요?</strong><br>개인사업자는 정정·재등록, 법인은 정관 변경 및 상호 변경 등기로 바꿀 수 있습니다. 다만 이미 배포된 계약서·명함·계좌·인지도 재정비 비용이 크므로 초기에 신중히 정하는 것이 좋습니다.</p>
`
    },
    {
        slug: "court-name-change-electronic-litigation",
        title: "가정법원 개명 허가, 전자소송 셀프 접수 실무 (2026년 기준)",
        description: "관할 법원 찾기부터 전자소송 접수 화면 순서, 증명서 발급, 인지대·송달료, 보정명령 대응, 허가 후 1개월 내 개명신고와 명의변경까지. 직접 신청할 때 실제로 막히는 지점을 정리했습니다.",
        date: "2026-12-14",
        updatedAt: "2026-12-29",
        category: "작명 가이드",
        tags: ["개명", "전자소송", "가정법원", "개명허가", "개명신고", "셀프개명"],
        readingTime: 9,
        content: `
<h2>개명은 주민센터가 아니라 법원에서 시작합니다</h2>
<p>이름을 바꾸는 절차는 크게 두 단계입니다. 먼저 <strong>주소지 관할 가정법원에서 개명 허가</strong>를 받고, 허가 결정문을 받은 뒤 1개월 안에 <strong>가족관계등록부에 개명 신고</strong>를 해야 법적으로 이름이 바뀝니다. 법원은 범죄 은폐·채무 면탈 같은 권리남용 목적이 없다면 개명을 비교적 폭넓게 허가하며, 최근에는 대법원 전자소송으로 비대면 셀프 접수가 가능합니다.</p>

<h3>1. 관할 법원 확인</h3>
<p>원칙은 <strong>주소지 관할 가정법원</strong>입니다. 등록기준지가 아니라 현재 주소가 기준입니다. 가정법원이 없는 지역은 지방법원이나 지원이 담당하므로, 법원 홈페이지의 관할 법원 찾기에서 한 번 확인하세요. 재외국민이거나 국내 주소가 없으면 등록기준지 관할 법원에 신청합니다.</p>

<h3>2. 증명서는 '상세'로 미리 발급</h3>
<p>전자소송은 서류를 파일로 올리는 방식이라, 증명서를 먼저 PDF로 모아두면 접수가 빨라집니다. 대법원 전자가족관계등록시스템(efamily.scourt.go.kr)과 정부24에서 무료로 발급받을 수 있습니다.</p>
<ul>
<li>사건본인(이름을 바꿀 사람)의 기본증명서·가족관계증명서 각 1통 — 주민등록번호 뒷자리까지 표시되는 <strong>상세</strong> 발급</li>
<li>부·모의 가족관계증명서 각 1통 (부모가 사망한 경우 제적등본 등으로 대체)</li>
<li>주민등록등본 또는 초본</li>
<li>성년 자녀가 있으면 그 자녀의 가족관계증명서</li>
<li>개명 사유를 뒷받침하는 자료(족보, 재직·경력증명서, 실제 사용 증빙 등 해당하는 경우)</li>
</ul>
<p>증명서가 오래되었거나 일부가 가려져 있으면 보정 요구가 옵니다. 발급일이 최근이고 내용이 빠짐없는 것을 쓰는 편이 결국 빠릅니다.</p>

<h3>3. 전자소송 접수 순서</h3>
<ol>
<li>ecfs.scourt.go.kr 접속 → 본인 명의 인증서로 로그인</li>
<li>서류 제출 → 가사 사건 → 가족관계등록비송 → <strong>개명허가신청서</strong> 선택</li>
<li>제출 법원(주소지 관할) 지정, 사건본인 인적사항 입력</li>
<li>변경 전 이름과 변경 후 이름(한글·한자) 입력 — 한자는 인명용 한자와 일치해야 함</li>
<li>개명 사유 작성 후 증명서 파일 첨부</li>
<li>인지대·송달료 결제 → 제출 → 사건번호 확인</li>
</ol>
<p>접수 뒤에는 같은 화면의 '내 사건'에서 진행 상황과 보정 요구를 확인할 수 있습니다. 보정 기한을 넘기면 사건이 늦어지므로, 접수 직후와 결정 전에 한 번씩 확인하는 습관이 좋습니다.</p>

<h3>4. 비용: 인지대 + 송달료</h3>
<table>
<tr><th>항목</th><th>금액(2026년 기준)</th><th>비고</th></tr>
<tr><td>인지대</td><td>1,000원 (전자 제출 시 10% 감액 900원)</td><td>신청서 1건 기준</td></tr>
<tr><td>송달료</td><td>1회분 5,640원 × 6회 = 33,840원</td><td>2026년 7월 1일 우편요금 인상 반영</td></tr>
<tr><td>합계</td><td>약 34,700원</td><td>사건 진행에 따라 회차가 달라질 수 있음</td></tr>
</table>
<p>금액은 우편요금 개정에 따라 바뀌므로, 결제 화면에 표시되는 금액이 최종입니다. 법무사 대행을 쓰면 별도 보수가 붙습니다.</p>

<h3>5. 개명 사유는 사실대로, 구체적으로</h3>
<p>법원은 개명을 허가할 만한 상당한 이유가 있는지, 그리고 범죄 은폐·법령상 제한 회피·강제집행 면탈 같은 권리남용 목적이 있는지를 봅니다(대법원 2005. 11. 16. 2005스26 결정이 기본 틀). 그래서 사유는 거창하게 꾸미기보다 실제 겪은 불편을 시간 순서로 적는 편이 낫습니다.</p>
<ul>
<li>어릴 때부터 이름 때문에 놀림을 받았거나, 발음·표기가 어려워 소개할 때마다 설명해야 했던 경험</li>
<li>동명이인 때문에 행정·금융에서 혼동이 생긴 사례</li>
<li>실제로 쓰는 이름이 따로 있고, 그 이름으로 활동한 기간과 근거(명함, 거래처 자료 등)</li>
<li>개명 후 사용할 이름과 그 뜻</li>
</ul>
<p>감정적인 표현을 길게 늘어놓기보다, 언제 어떤 상황에서 어떤 불편이 있었는지를 5~10줄로 담백하게 정리하는 것이 실무에서 통합니다.</p>

<h3>6. 결정까지 걸리는 시간과 보정 대응</h3>
<p>법으로 정해진 처리 기한은 없습니다. 법원별 사건 양과 사실조회 필요 여부에 따라 몇 주에서 몇 달까지 차이가 납니다. 늦어질 때 가장 흔한 원인은 <strong>보정 요구를 놓치는 것</strong>이므로, 진행 내역에 보정 표시가 있으면 바로 서류를 보완하세요. 법원은 필요하면 경찰서 전과 조회, 신용정보 조회, 출입국 사실 조회를 하기도 합니다.</p>

<h3>7. 허가 후: 신고와 명의변경</h3>
<p>결정문을 받은 날부터 <strong>1개월 이내</strong>에 개명 신고를 해야 합니다. 기한을 넘기면 정당한 이유가 없는 한 5만 원 이하의 과태료가 부과될 수 있습니다. 신고는 등록기준지·주소지·현재지 어디서나 할 수 있고, 전자가족관계등록시스템에서 온라인으로도 가능합니다.</p>
<table>
<tr><th>순서</th><th>할 일</th><th>준비물</th></tr>
<tr><td>1</td><td>개명 신고(온라인 또는 주민센터)</td><td>결정문, 신분증(온라인은 인증서)</td></tr>
<tr><td>2</td><td>주민등록증 재발급</td><td>주민등록초본(개명 이력), 사진</td></tr>
<tr><td>3</td><td>운전면허증·여권 변경</td><td>새 신분증, 기존 면허증·여권</td></tr>
<tr><td>4</td><td>은행·카드·보험·통신 명의 변경</td><td>새 신분증, 개명 이력이 표시된 초본</td></tr>
<tr><td>5</td><td>부동산 등기부 표시변경, 자격증 갱신</td><td>해당 기관 안내 확인</td></tr>
</table>
<p>신분증이 나와야 금융·통신 명의변경이 진행되므로, 2번까지는 서둘러 처리하는 편이 좋습니다. 회사·학교·거래처에 알리는 일은 그 뒤에 하면 됩니다.</p>

<h3>8. 미성년자 개명은 서류가 조금 다릅니다</h3>
<p>미성년 자녀는 법정대리인(부모)이 신청하는 것이 일반적이며, 자녀 본인의 증명서와 부모 각각의 가족관계증명서가 필요합니다. 부모가 함께 신청하는지, 한쪽만 신청할 때 다른 쪽 동의가 필요한지는 법원 안내에 따라 다르므로 접수 전에 확인하세요. 의사능력이 있는 미성년자는 직접 신청할 수도 있습니다.</p>

<h2>자주 묻는 질문</h2>
<p><strong>Q. 전자소송으로 하면 더 빨리 허가되나요?</strong><br>접수 방법의 차이일 뿐, 심사가 생략되지는 않습니다. 다만 서류 준비와 보정 대응이 빨라져 전체 일정이 당겨지는 효과는 있습니다.</p>
<p><strong>Q. 개명이 기각되면 끝인가요?</strong><br>결정문에 적힌 이유를 확인하고, 기간 안에 불복(즉시항고)하거나 사유·자료를 보완해 다시 신청할 수 있습니다. 반복 신청은 사유를 더 엄격하게 보므로, 처음에 자료를 충실히 준비하는 편이 낫습니다.</p>
<p><strong>Q. 채무나 전과가 있으면 안 되나요?</strong><br>있어도 신청 자체는 가능합니다. 다만 채무 면탈·범죄 은폐 목적이 아니라는 점을 소명해야 하므로, 변제 완료 확인서 같은 자료를 준비하거나 전문가 상담을 받는 편이 안전합니다.</p>
<p><strong>Q. 새 이름의 한자는 어떻게 확인하나요?</strong><br>대법원 인명용 한자 목록에 있는 글자만 등록됩니다. 신청서에 한자를 적기 전에 전자가족관계등록시스템의 인명용 한자 조회에서 글자와 독음을 확인하세요.</p>

<div style="background: #eff6ff; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #1d4ed8; margin: 0 0 8px;">✏️ 개명할 새 이름, 사주에 맞춰 먼저 정해두세요</p>
<a href="/naming" style="display: inline-block; background: #1e3a8a; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 AI 작명 시작하기 →</a>
</div>
`
    },
    {
        slug: "brand-trademark-kipris-domain",
        title: "창업 브랜드 상표권: 키프리스 조회부터 도메인 선점까지 실무 순서",
        description: "브랜드 이름을 정한 뒤 상호·상표·도메인·SNS 핸들을 어떤 순서로 확인해야 할까요. 키프리스 유사 상표 검색법, 상품류 선택, 출원·등록 비용(2026년 기준), 도메인 선점과 흔한 실수를 정리했습니다.",
        date: "2026-12-14",
        category: "브랜드 네이밍",
        tags: ["상표출원", "키프리스", "브랜드네이밍", "도메인", "창업", "상표권"],
        readingTime: 8,
        content: `
<h2>이름을 정했다면, 확인할 것이 네 가지 남았습니다</h2>
<p>브랜드 이름을 짓는 일은 감각의 영역이지만, 그 이름을 실제로 쓸 수 있는지는 확인의 영역입니다. 같은 이름이라도 <strong>상호(등기·사업자등록)</strong>, <strong>상표권</strong>, <strong>도메인</strong>, <strong>SNS 핸들</strong>은 서로 다른 제도로 관리됩니다. 하나가 비어 있어도 다른 하나가 막혀 있으면 사업 중간에 이름을 바꿔야 하는 상황이 생깁니다.</p>
<p>확인 순서는 <strong>상표 → 도메인 → 상호 → SNS 핸들</strong>을 권합니다. 상표가 가장 되돌리기 어렵고, 도메인은 선점이 곧 권리이기 때문입니다.</p>

<h2>1. 키프리스에서 유사 상표를 찾는 법</h2>
<p>특허청의 키프리스(kipris.or.kr)에서 무료로 조회할 수 있습니다. 검색창에 이름을 넣어 똑같은 상표가 없는지만 보는 것으로는 부족합니다. 심사에서는 <strong>외관·호칭(발음)·관념(뜻)</strong> 세 가지를 함께 봅니다.</p>
<ul>
<li><strong>표기를 바꿔가며 검색</strong> — 한글, 영문 대소문자, 띄어쓰기 유무, 붙여쓰기, 발음이 비슷한 표기(예: 루나 / LUNA / LUNNA)</li>
<li><strong>핵심 단어로 검색</strong> — 두 단어를 합친 이름이라면 식별력이 있는 부분만 떼어 검색(예: MOONLIT CAFE → MOONLIT, CAFE 각각)</li>
<li><strong>상품류를 함께 확인</strong> — 같은 이름이라도 상품·서비스가 다르면 등록될 수 있습니다. 반대로 상품류가 달라도 거래 실정상 유사하면 문제가 됩니다.</li>
<li><strong>권리 상태 확인</strong> — 등록, 출원 중, 소멸(포기·취소)을 구분해서 봅니다. 3년 이상 사용되지 않은 등록 상표는 불사용취소심판으로 정리할 수 있는 경우도 있습니다.</li>
</ul>
<p>검색 결과가 비슷하다고 무조건 포기할 필요는 없습니다. 다만 유사 판단은 법률 해석이 들어가는 영역이라, 사업 규모가 크거나 이름이 브랜드의 핵심 자산이라면 변리사 상담 비용을 아끼지 않는 편이 낫습니다.</p>

<h2>2. 상품류와 지정상품이 권리 범위를 정합니다</h2>
<p>상표는 '이름'만 등록하는 것이 아니라 <strong>어떤 상품·서비스에 쓰는지</strong>와 함께 등록합니다. 니스 국제분류의 45개 류(1~34류 상품, 35~44류 서비스) 중 내 사업에 해당하는 류를 골라 지정상품을 적습니다.</p>
<table>
<tr><th>업종 예시</th><th>대표 상품류</th><th>함께 검토할 류</th></tr>
<tr><td>카페·음료</td><td>30류(커피·차), 32류(음료)</td><td>43류(음식점 서비스), 35류(판매업)</td></tr>
<tr><td>화장품</td><td>3류</td><td>35류(온라인 판매), 44류(뷰티 서비스)</td></tr>
<tr><td>의류</td><td>25류</td><td>35류(판매업), 18류(가방)</td></tr>
<tr><td>앱·소프트웨어</td><td>9류(소프트웨어), 42류(개발·제공)</td><td>35류, 41류(교육·콘텐츠)</td></tr>
</table>
<p>중요한 점은 <strong>지정상품은 출원 후 넓힐 수 없다</strong>는 것입니다. 빠뜨린 상품은 추가 출원으로 따로 내야 하고, 그사이 다른 사람이 선점하면 막을 방법이 없습니다. 지금 하는 사업과 1~2년 안에 확장할 사업까지 포함해 정하세요.</p>

<h2>3. 상표 출원 비용 (2026년 기준)</h2>
<table>
<tr><th>구분</th><th>금액</th><th>비고</th></tr>
<tr><td>출원료(전자출원, 1상품류)</td><td>52,000원</td><td>고시 상품명칭만 지정하면 46,000원</td></tr>
<tr><td>지정상품 가산</td><td>1류당 10개 초과분마다 2,000원</td><td>상품을 많이 넣을수록 비용 증가</td></tr>
<tr><td>설정등록료(등록 결정 후)</td><td>1상품류 201,000원</td><td>2회 분할 납부 시 회당 122,000원</td></tr>
<tr><td>우선심사 신청(선택)</td><td>1상품류 160,000원</td><td>심사 대기 단축</td></tr>
</table>
<p>즉 1개 류를 전자출원하고 등록까지 가면 <strong>출원료 약 5만 원 + 등록료 약 20만 원</strong>이 기본입니다. 여기에 지방세(등록면허세)가 별도로 붙을 수 있습니다. 금액은 「특허료 등의 징수규칙」 기준이며 개정될 수 있으니, 납부 화면의 금액을 확인하세요.</p>

<h2>4. 출원 절차와 걸리는 시간</h2>
<ol>
<li><strong>특허고객번호 발급</strong> — 특허로(patent.go.kr)에서 출원인 정보를 등록합니다.</li>
<li><strong>상표 확정</strong> — 이름과 로고를 정합니다. 로고만 출원할지, 이름+로고 조합으로 출원할지에 따라 보호 범위가 달라집니다.</li>
<li><strong>상품류·지정상품 선택</strong> — 위 표를 참고해 정합니다.</li>
<li><strong>전자출원·출원료 납부</strong> — 출원서를 제출하고 다음 날까지 수수료를 냅니다.</li>
<li><strong>심사</strong> — 거절이유가 있으면 의견서 제출·보정으로 대응합니다. 대기 기간은 출원량에 따라 달라지며, 우선심사를 신청하면 단축됩니다.</li>
<li><strong>등록 결정 → 설정등록료 납부</strong> — 이 단계까지 마쳐야 상표권이 생깁니다. 등록 후 10년, 갱신으로 연장합니다.</li>
</ol>
<p>셀프 출원이 어려운 지점은 서류 작성이 아니라 판단입니다. 식별력(흔한 설명적 단어는 등록이 어렵습니다), 선등록 상표와의 유사 판단, 지정상품 범위 — 이 세 가지에서 막히는 경우가 많습니다.</p>

<h2>5. 도메인과 SNS 핸들까지 함께 확보하세요</h2>
<p>도메인은 상표와 별개로 <strong>먼저 등록한 사람이 권리</strong>를 가집니다. 상표를 출원했다고 해서 원하는 도메인을 가져올 수 있는 것은 아닙니다.</p>
<ul>
<li><strong>.com과 .co.kr을 동시에 확인</strong> — 한쪽이 비어 있어도 다른 쪽이 선점되어 있으면 나중에 오해를 부릅니다. 국내 고객 중심이면 .co.kr, 글로벌·검색 노출을 생각하면 .com도 함께.</li>
<li><strong>철자 변형도 확인</strong> — 하이픈 유무, 복수형, 오타 가능성이 높은 표기. 경쟁사가 오타 도메인을 잡으면 트래픽이 새어 나갑니다.</li>
<li><strong>SNS 핸들 동일하게</strong> — 인스타그램·유튜브·X 등에서 같은 아이디를 확보해 두면 브랜드 일관성이 생깁니다. 핸들은 나중에 바꿀 수 있지만, 외부에 공유된 링크가 달라집니다.</li>
<li><strong>갱신일 관리</strong> — 도메인은 만료 후 유예기간이 지나면 바로 풀립니다. 자동 갱신을 켜두세요.</li>
</ul>

<h2>6. 자주 하는 실수</h2>
<ul>
<li><strong>상품류를 좁게 잡는 것</strong> — 등록은 됐지만 실제 사업 영역을 보호하지 못합니다.</li>
<li><strong>상표 조회 없이 간판부터 만드는 것</strong> — 선등록 상표가 있으면 이름을 바꿔야 하고, 간판·메뉴판·포장재 비용이 다시 듭니다.</li>
<li><strong>설명적 단어만으로 이름 짓기</strong> — '맛있는 커피'처럼 상품 품질을 설명하는 말은 식별력이 없어 등록이 어렵습니다. 고유한 조어를 만들거나 단어를 결합하세요.</li>
<li><strong>영문 사명만 확인하는 것</strong> — 한글 표기와 발음이 비슷한 선등록 상표가 있으면 여전히 문제가 됩니다.</li>
</ul>

<h2>자주 묻는 질문</h2>
<p><strong>Q. 상표 출원만 하면 다른 사람이 못 쓰나요?</strong><br>출원 중에는 권리가 확정되지 않습니다. 등록 결정 후 설정등록료를 내야 상표권이 생기고, 그때부터 권리를 주장할 수 있습니다.</p>
<p><strong>Q. 개인도 출원할 수 있나요?</strong><br>가능합니다. 사업자등록이 없어도 개인 명의로 출원할 수 있고, 관납료는 누가 내도 같습니다.</p>
<p><strong>Q. 도메인을 먼저 사고 상표를 나중에 내도 되나요?</strong><br>순서는 자유지만, 상표 조회 없이 도메인부터 사면 이름을 바꿀 때 도메인 비용이 낭비됩니다. 이름 후보 단계에서 상표 조회를 먼저 하는 편이 안전합니다.</p>
<p><strong>Q. 이름을 영어로 지으면 상표 등록이 더 쉬운가요?</strong><br>언어보다 식별력이 중요합니다. 흔한 영어 단어 조합은 오히려 등록이 어렵고, 의미가 없어도 발음이 독특한 조어가 등록에 유리한 경우가 많습니다.</p>

<div style="background: #fef3c7; border-radius: 12px; padding: 16px; margin-top: 20px; text-align: center;">
<p style="font-weight: bold; color: #92400e; margin: 0 0 8px;">🚀 상표·도메인까지 고려한 브랜드 이름, AI로 후보부터</p>
<a href="/naming/brand" style="display: inline-block; background: #b45309; color: white; padding: 10px 24px; border-radius: 8px; font-weight: bold; text-decoration: none;">무료 브랜드 네이밍 시작 →</a>
</div>
`
    },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
    return BLOG_POSTS.find(p => p.slug === slug);
}

export function getAllPosts(): BlogPost[] {
    return [...BLOG_POSTS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** 같은 카테고리의 글을 우선 배치해 주제 클러스터 내부 링크를 구성한다. */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
    const current = getPostBySlug(slug);
    const others = getAllPosts().filter(p => p.slug !== slug);
    if (!current) return others.slice(0, limit);
    const sameCategory = others.filter(p => p.category === current.category);
    const otherCategory = others.filter(p => p.category !== current.category);
    return [...sameCategory, ...otherCategory].slice(0, limit);
}

export interface BlogToolCta {
    href: string;
    title: string;
    description: string;
    buttonLabel: string;
}

/** 글의 주제와 직접 연결되는 도구 페이지 CTA를 반환한다. */
export function getToolCtaForPost(post: BlogPost): BlogToolCta {
    if (post.slug === "youtube-channel-name-ideas") {
        return {
            href: "/naming/english/youtube",
            title: "유튜브 채널명 직접 만들어 보기",
            description: "콘텐츠 주제와 키워드를 입력하면 기억하기 쉬운 채널명 후보를 무료로 제안합니다.",
            buttonLabel: "유튜브 채널명 생성기",
        };
    }
    if (post.slug === "instagram-english-nickname-ideas") {
        return {
            href: "/naming/english/instagram",
            title: "인스타그램 영어 닉네임 만들어 보기",
            description: "계정 분위기와 좋아하는 키워드로 감성적인 영어 핸들 후보를 추천받아 보세요.",
            buttonLabel: "인스타 닉네임 생성기",
        };
    }
    if (post.category === "게임 닉네임" || post.slug === "game-english-nickname-ideas") {
        return {
            href: "/naming/english/game",
            title: "게임 영어 닉네임 직접 만들어 보기",
            description: "장르와 키워드를 입력하면 롤·발로란트·배그에 어울리는 영어 닉네임을 바로 생성합니다.",
            buttonLabel: "게임 닉네임 제조기",
        };
    }
    if (post.category === "영어 닉네임") {
        return {
            href: "/naming/english",
            title: "AI 영어 닉네임 제조기 사용해 보기",
            description: "플랫폼·스타일·키워드를 조합해 나만의 영어 닉네임 후보를 무료로 받아보세요.",
            buttonLabel: "영어 닉네임 제조기",
        };
    }
    if (post.category === "브랜드 네이밍") {
        return {
            href: "/naming/brand",
            title: "AI 브랜드 네이밍으로 후보 뽑아 보기",
            description: "업종과 키워드에 맞는 브랜드·상호 후보와 도메인·상표 점검 포인트를 함께 확인하세요.",
            buttonLabel: "무료 브랜드 네이밍",
        };
    }
    return {
        href: "/naming",
        title: "사주 오행 기반 AI 작명해 보기",
        description: "생년월일시로 부족한 오행을 찾고, 발음과 뜻을 고려한 이름 후보를 무료로 확인하세요.",
        buttonLabel: "무료 AI 작명 시작하기",
    };
}
