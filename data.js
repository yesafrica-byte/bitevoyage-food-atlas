(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.FA_DATA=v})(typeof globalThis==='undefined'?this:globalThis,function(){
'use strict';
const regions={asia:'아시아',europe:'유럽',america:'아메리카',africa:'아프리카',oceania:'오세아니아'};
const countryRows=[
['KR','대한민국','asia'],['JP','일본','asia'],['CN','중국','asia'],['VN','베트남','asia'],['TH','태국','asia'],['MY','말레이시아','asia'],['SG','싱가포르','asia'],['ID','인도네시아','asia'],['PH','필리핀','asia'],['IN','인도','asia'],['NP','네팔','asia'],['TR','튀르키예','asia'],['JO','요르단','asia'],['LK','스리랑카','asia'],
['IT','이탈리아','europe'],['ES','스페인','europe'],['FR','프랑스','europe'],['PT','포르투갈','europe'],['GB','영국','europe'],['DE','독일','europe'],['CH','스위스','europe'],['AT','오스트리아','europe'],['PL','폴란드','europe'],['GR','그리스','europe'],['SE','스웨덴','europe'],['CZ','체코','europe'],
['MX','멕시코','america'],['US','미국','america'],['CA','캐나다','america'],['PE','페루','america'],['BR','브라질','america'],['AR','아르헨티나','america'],['CO','콜롬비아','america'],['CL','칠레','america'],['CR','코스타리카','america'],['CU','쿠바','america'],
['MA','모로코','africa'],['EG','이집트','africa'],['ET','에티오피아','africa'],['KE','케냐','africa'],['ZA','남아프리카공화국','africa'],['GH','가나','africa'],['TN','튀니지','africa'],
['AU','호주','oceania'],['NZ','뉴질랜드','oceania'],['FJ','피지','oceania']];
const flag=c=>[...c].map(x=>String.fromCodePoint(x.charCodeAt(0)+127397)).join('');
const countries=Object.fromEntries(countryRows.map(([id,name,region])=>[id,{id,name,region,flag:flag(id)}]));
const types={rice:'밥·곡물',noodle:'면·국물',bread:'빵·만두',meat:'육류 요리',seafood:'해산물',vegetable:'채소·곁들임',dessert:'디저트'};
const tastes={savory:'감칠맛',spicy:'매콤한 맛',aromatic:'향신료',mild:'부드러운 맛',fresh:'상큼한 맛',sweet:'달콤한 맛'};
const icons={rice:'🍚',noodle:'🍜',bread:'🥟',meat:'🍖',seafood:'🐟',vegetable:'🥗',dessert:'🍰'};
// Representative travel association, not claim of exclusive national origin.
// id, country, Korean name, local/international name, category, taste tags, typical ingredients, concise description, travel note
const rows=[
['bibimbap','KR','비빔밥','Bibimbap','rice','savory,spicy','밥, 나물, 달걀, 고추장, 참기름','여러 재료를 밥 위에 올리고 기호에 맞게 비벼 먹는 한 그릇 요리.','전주식 비빔밥과 돌솥비빔밥의 차이를 찾아보세요.'],
['tteokbokki','KR','떡볶이','Tteokbokki','rice','spicy,savory','쌀떡 또는 밀떡, 고추장, 어묵','쫄깃한 떡을 달고 매콤한 양념에 조리하는 대표 분식.','분식집과 전통시장에서 지역별 양념과 떡 식감을 비교해 보세요.'],
['sushi','JP','스시','Sushi','rice','mild,fresh','식초로 간한 밥, 생선 또는 다른 고명, 김','새콤하게 간한 밥에 다양한 재료를 조합하는 일본 음식.','도쿄의 니기리와 지역별 초밥 형태를 살펴보세요.'],
['ramen','JP','라멘','Ramen','noodle','savory,aromatic','밀면, 육수, 간장 또는 된장, 고명','국물의 풍미와 면의 식감, 고명으로 개성을 만드는 면 요리.','후쿠오카 돈코츠와 홋카이도 미소 라멘을 비교해 보세요.'],
['peking-duck','CN','베이징 오리구이','Peking duck','meat','savory,mild','오리, 얇은 전병, 파, 소스','바삭한 껍질이 특징인 오리구이를 전병과 곁들여 먹는 요리.','베이징 여행에서 오리구이를 즐기는 식문화에 관심을 가져 보세요.'],
['xiaolongbao','CN','샤오룽바오','Xiaolongbao','bread','savory,mild','밀가루 피, 돼지고기, 육즙','얇은 만두피 안에 고기와 따뜻한 육즙을 담은 찐만두.','상하이 일대의 만두와 딤섬 문화를 탐색해 보세요.'],
['pho','VN','쌀국수 포','Phở','noodle','aromatic,savory','쌀면, 소고기 또는 닭고기, 육수, 허브','은은한 향신료 육수에 쌀면과 고기를 담는 베트남식 국수.','하노이와 남부식 쌀국수의 육수와 고명 차이를 비교하세요.'],
['banh-mi','VN','반미','Bánh mì','bread','savory,fresh','바게트, 고기 또는 기타 속재료, 절임 채소, 허브','바삭한 빵에 다양한 속재료와 산뜻한 채소를 채운 샌드위치.','베트남 도시별 반미의 속재료를 찾아보세요.'],
['pad-thai','TH','팟타이','Pad thai','noodle','savory,fresh','쌀면, 달걀, 숙주, 타마린드, 땅콩','새콤달콤한 소스와 볶은 쌀면, 고소한 고명의 조합.','태국 시장과 식당의 팟타이 스타일을 비교하세요.'],
['tom-yum','TH','똠얌꿍','Tom yum goong','noodle','spicy,fresh,aromatic','새우, 레몬그라스, 라임, 고추, 갈랑갈','새콤하고 매운맛에 허브 향이 어우러진 새우 수프.','방콕과 해안 지역에서 국물 스타일을 살펴보세요.'],
['nasi-lemak','MY','나시 르막','Nasi lemak','rice','aromatic,spicy','코코넛 밥, 삼발, 멸치, 땅콩, 달걀','코코넛 향 밥에 삼발과 다양한 곁들임을 더하는 요리.','말레이시아의 아침 식사와 길거리 음식을 탐험해 보세요.'],
['chicken-rice','SG','하이난 치킨라이스','Hainanese chicken rice','rice','mild,savory','닭고기, 향을 낸 밥, 생강, 칠리 소스','부드러운 닭고기와 향긋한 밥, 소스를 곁들이는 음식.','싱가포르 호커센터에서 다양한 스타일을 살펴보세요.'],
['rendang','ID','른당','Rendang','meat','aromatic,spicy','소고기, 코코넛밀크, 향신료','고기와 코코넛밀크, 향신료를 오랫동안 조리하는 풍미 깊은 음식.','수마트라 미낭카바우 음식과 파당식 식사를 알아보세요.'],
['adobo','PH','아도보','Adobo','meat','savory,fresh','닭 또는 돼지고기, 식초, 간장, 마늘','식초와 마늘 등을 활용해 고기를 조리는 필리핀식 가정 음식.','지역과 가정마다 달라지는 아도보 양념을 살펴보세요.'],
['biryani','IN','비리야니','Biryani','rice','aromatic,spicy','쌀, 고기 또는 채소, 향신료','향신료와 다양한 속재료를 층층이 조합하는 쌀 요리.','하이데라바드 등 지역별 비리야니의 차이를 알아보세요.'],
['masala-dosa','IN','마살라 도사','Masala dosa','bread','aromatic,spicy','쌀·렌틸 반죽, 감자, 향신료, 처트니','얇게 구운 도사에 향신료를 넣은 감자를 채우는 남인도 음식.','남인도 아침 식사와 삼바르, 처트니 조합을 탐색하세요.'],
['momo','NP','모모','Momo','bread','savory,aromatic','밀가루 피, 고기 또는 채소, 소스','고기나 채소를 채워 찌거나 굽는 히말라야권 만두.','카트만두에서 모모와 매콤한 소스 조합을 알아보세요.'],
['doner','TR','되네르 케밥','Döner kebab','meat','savory,aromatic','얇게 썬 구운 고기, 빵, 채소','회전하며 구운 고기를 얇게 잘라 다양한 방식으로 먹는 요리.','이스탄불에서 빵과 함께 먹는 방식과 접시 요리를 비교하세요.'],
['mansaf','JO','만사프','Mansaf','rice','savory,aromatic','양고기, 쌀, 자미드 발효 유제품','쌀과 양고기에 자미드 소스를 곁들이는 요르단의 전통 음식.','함께 나누어 먹는 식문화와 전통 요리를 알아보세요.'],
['hoppers','LK','호퍼스','Hoppers / Appa','bread','mild,aromatic','쌀가루 반죽, 코코넛밀크, 달걀(선택)','그릇 모양으로 구운 얇은 쌀 반죽 음식.','스리랑카의 아침 식사와 코코넛 음식에 관심을 가져 보세요.'],
['pizza','IT','마르게리타 피자','Pizza Margherita','bread','savory,mild','밀 반죽, 토마토, 모차렐라, 바질','토마토와 치즈, 바질의 단순한 조합이 돋보이는 피자.','나폴리 피자 문화와 지역별 반죽 차이를 살펴보세요.'],
['carbonara','IT','카르보나라','Carbonara','noodle','savory,mild','파스타, 달걀, 페코리노, 구안찰레, 후추','달걀과 치즈를 이용해 농후한 소스를 만드는 파스타.','로마의 파스타 문화와 전통적인 재료 조합을 알아보세요.'],
['gelato','IT','젤라토','Gelato','dessert','sweet,mild','우유 또는 물, 설탕, 과일·견과 등','다양한 맛을 즐길 수 있는 이탈리아식 냉동 디저트.','제철 과일 맛과 피스타치오 등 여러 맛을 비교해 보세요.'],
['paella','ES','파에야','Paella','rice','savory,aromatic','쌀, 육수, 사프란 또는 향신료, 고기·해산물 등','넓은 팬에서 쌀을 익혀 만드는 스페인식 쌀 요리.','발렌시아 전통 방식과 해산물 파에야를 구분해 보세요.'],
['tortilla','ES','감자 토르티야','Tortilla de patatas','vegetable','mild,savory','감자, 달걀, 올리브유, 양파(선택)','감자와 달걀을 두툼하게 익혀 만드는 오믈렛.','스페인 타파스 문화에서 감자 토르티야를 발견해 보세요.'],
['croissant','FR','크루아상','Croissant','dessert','mild,sweet','밀가루, 버터, 이스트','버터층을 켜켜이 접어 바삭하고 결이 살아 있는 빵.','프랑스의 불랑주리에서 아침 빵 문화를 살펴보세요.'],
['ratatouille','FR','라타투이','Ratatouille','vegetable','fresh,aromatic','가지, 주키니, 토마토, 피망, 허브','남프랑스에서 즐기는 채소 중심의 스튜 또는 조림.','프로방스 지역의 채소와 허브 요리를 탐색하세요.'],
['pastel','PT','파스텔 드 나타','Pastel de nata','dessert','sweet,mild','페이스트리, 달걀노른자, 우유, 설탕','겹겹이 바삭한 타르트 껍질과 부드러운 커스터드 디저트.','리스본의 커피와 에그타르트 문화를 살펴보세요.'],
['fish-chips','GB','피시 앤 칩스','Fish and chips','seafood','savory,mild','흰살생선, 튀김옷, 감자','바삭하게 튀긴 생선과 두껍게 썬 감자튀김을 함께 먹는 음식.','영국의 해안 도시와 테이크아웃 식문화를 알아보세요.'],
['currywurst','DE','커리부어스트','Currywurst','meat','savory,aromatic','소시지, 토마토 소스, 카레 가루','소시지에 카레 향 소스를 얹어 먹는 길거리 음식.','베를린의 소시지와 길거리 음식 문화를 탐색하세요.'],
['fondue','CH','치즈 퐁뒤','Cheese fondue','vegetable','savory,mild','치즈, 빵, 와인(방식에 따라), 마늘','녹인 치즈에 빵을 찍어 함께 즐기는 음식.','알프스 지역의 치즈와 함께 식사하는 문화를 알아보세요.'],
['schnitzel','AT','비너 슈니첼','Wiener Schnitzel','meat','savory,mild','송아지고기, 밀가루, 달걀, 빵가루, 레몬','얇게 편 송아지고기에 빵가루를 입혀 튀기는 요리.','빈에서 전통 슈니첼과 다른 고기 버전을 비교하세요.'],
['pierogi','PL','피에로기','Pierogi','bread','savory,mild','반죽, 감자·치즈 또는 고기 등 속재료','다양한 속재료를 넣고 삶거나 굽는 폴란드식 만두.','크라쿠프와 바르샤바에서 지역별 피에로기를 찾아보세요.'],
['moussaka','GR','무사카','Moussaka','meat','savory,aromatic','가지, 다진 고기, 토마토, 베샤멜','가지와 고기 등을 층층이 쌓아 구운 요리의 그리스식 형태.','그리스식 오븐 요리와 지중해 채소를 함께 탐색하세요.'],
['meatballs','SE','스웨덴 미트볼','Köttbullar','meat','savory,mild','다진 고기, 감자, 소스, 링곤베리','미트볼을 감자와 소스, 새콤한 잼 등에 곁들여 먹는 요리.','스웨덴 가정식과 북유럽 베리 문화를 함께 살펴보세요.'],
['goulash','CZ','체코식 굴라시','Guláš','meat','savory,aromatic','소고기, 양파, 파프리카, 덤플링','고기를 풍미 깊게 조린 스튜의 체코식 형태.','프라하에서 빵 덤플링과 곁들이는 음식을 알아보세요.'],
['tacos','MX','타코 알 파스토르','Tacos al pastor','bread','savory,aromatic','토르티야, 양념 돼지고기, 양파, 파인애플','작은 토르티야에 양념한 고기와 고명을 담는 타코.','멕시코 도시의 타코 가게에서 다양한 속재료를 탐색하세요.'],
['mole','MX','몰레 포블라노','Mole poblano','meat','aromatic,spicy','건고추, 향신료, 씨앗·견과, 초콜릿(방식에 따라), 닭고기','여러 재료를 섞은 진한 소스를 고기 등에 곁들이는 요리.','푸에블라의 몰레와 축제 음식 문화를 살펴보세요.'],
['burger','US','치즈버거','Cheeseburger','bread','savory,mild','번, 패티, 치즈, 채소, 소스','구운 패티에 치즈 등을 곁들여 빵에 담는 샌드위치.','미국의 다이너와 지역별 버거 스타일을 비교해 보세요.'],
['bbq','US','스모크 바비큐','Smoked barbecue','meat','savory,aromatic','소고기 또는 돼지고기, 향신료, 소스','고기를 천천히 훈연해 깊은 향을 내는 요리.','텍사스와 남부 지역의 바비큐 방식 차이를 알아보세요.'],
['poutine','CA','푸틴','Poutine','vegetable','savory,mild','감자튀김, 치즈 커드, 그레이비','감자튀김 위에 치즈 커드와 따뜻한 소스를 더하는 음식.','퀘벡의 캐주얼 음식과 변형 메뉴를 탐색해 보세요.'],
['ceviche','PE','세비체','Ceviche','seafood','fresh,spicy','생선, 라임 또는 레몬, 양파, 고추','생선과 산뜻한 감귤류, 채소를 조합하는 페루식 해산물 요리.','페루 해안의 세비체 문화를 알아보세요. 생선 요리의 안전은 현지에서 따로 확인하세요.'],
['feijoada','BR','페이조아다','Feijoada','rice','savory,aromatic','검은콩, 돼지고기, 밥, 곁들임','콩과 고기를 끓여 밥과 곁들이는 브라질식 스튜.','브라질의 함께 나누는 식탁 문화를 탐색하세요.'],
['asado','AR','아사도','Asado','meat','savory,aromatic','소고기 등 고기, 소금, 곁들임','여러 부위의 고기를 불에 구워 나누어 먹는 방식.','아르헨티나의 구이와 치미추리 문화를 알아보세요.'],
['arepa','CO','아레파','Arepa','bread','mild,savory','옥수수 반죽, 치즈 또는 다양한 속재료','둥근 옥수수 반죽을 구워 여러 재료와 곁들이는 음식.','콜롬비아와 베네수엘라에서 다양한 아레파 형태를 즐깁니다.'],
['pastel-choclo','CL','파스텔 데 초클로','Pastel de choclo','rice','savory,sweet','옥수수, 다진 고기, 양파, 달걀 등','고기 등의 속을 옥수수 반죽으로 덮어 구운 칠레식 요리.','칠레의 옥수수 요리와 가정식을 알아보세요.'],
['gallo-pinto','CR','가요 핀토','Gallo pinto','rice','savory,aromatic','밥, 콩, 양파, 고추류','쌀과 콩을 함께 볶거나 섞어 먹는 중미 음식.','코스타리카와 니카라과의 지역별 아침 식사 방식을 살펴보세요.'],
['ropa-vieja','CU','로파 비에하','Ropa vieja','meat','savory,aromatic','찢은 소고기, 토마토, 양파, 피망','소고기를 부드럽게 조리해 가늘게 찢고 소스와 곁들이는 음식.','아바나의 가정식과 콩·쌀 요리를 탐색하세요.'],
['tagine','MA','타진','Tagine','meat','aromatic,savory','고기 또는 채소, 향신료, 레몬 등','원뿔형 뚜껑이 달린 토기와 관련된 천천히 익히는 요리.','모로코 시장의 향신료와 여러 타진 조합을 살펴보세요.'],
['couscous','MA','쿠스쿠스','Couscous','rice','aromatic,mild','세몰리나, 채소, 고기 등','작은 세몰리나 알갱이를 쪄 채소나 고기와 먹는 북아프리카 음식.','모로코를 비롯한 마그레브 여러 나라가 공유하는 식문화를 알아보세요.'],
['koshari','EG','코샤리','Koshari','rice','savory,aromatic','쌀, 렌틸, 파스타, 토마토 소스, 튀긴 양파','여러 곡물과 콩, 소스를 한 그릇에 섞는 이집트 음식.','카이로의 캐주얼 식당과 길거리 음식을 탐색하세요.'],
['injera','ET','인제라','Injera','bread','fresh,aromatic','테프 등 곡물 반죽, 곁들일 스튜','발효 반죽을 넓고 부드럽게 구워 여러 스튜와 함께 먹는 빵.','에티오피아와 에리트레아의 공동 식탁 문화를 알아보세요.'],
['ugali','KE','우갈리','Ugali','rice','mild,savory','옥수수 가루, 물, 곁들일 채소·고기','옥수수 가루를 익혀 단단한 식감을 낸 동아프리카 주식.','케냐의 채소·고기 곁들임과 함께 먹는 방법을 살펴보세요.'],
['bobotie','ZA','보보티','Bobotie','meat','aromatic,savory','다진 고기, 향신료, 달걀, 우유','향신료로 간한 다진 고기에 달걀 혼합물을 덮어 굽는 요리.','남아프리카의 다양한 식문화와 가정식에 관심을 가져 보세요.'],
['jollof','GH','졸로프 라이스','Jollof rice','rice','spicy,aromatic','쌀, 토마토, 고추, 양파, 향신료','토마토와 향신료로 밥을 익히는 서아프리카 음식.','가나·나이지리아 등 여러 나라가 즐기는 다양한 졸로프를 알아보세요.'],
['brik','TN','브릭','Brik','bread','savory,mild','얇은 반죽, 달걀, 참치 또는 다른 속재료','얇은 반죽에 속을 넣고 접어 튀기는 튀니지식 음식.','튀니지의 지중해 음식과 간식 문화를 탐색하세요.'],
['pavlova','AU','파블로바','Pavlova','dessert','sweet,fresh','머랭, 크림, 과일','바삭하고 부드러운 머랭 위에 크림과 과일을 얹는 디저트.','호주와 뉴질랜드 모두에서 즐기는 디저트로, 기원에 관한 견해는 다양합니다.'],
['meat-pie','AU','미트 파이','Meat pie','bread','savory,mild','페이스트리, 고기, 그레이비','바삭한 파이 반죽에 고기와 소스를 채운 간편한 음식.','호주 베이커리와 스포츠 관람 간식 문화를 알아보세요.'],
['hangi','NZ','항이','Hāngī','meat','savory,mild','고기, 감자 등 뿌리채소','달군 돌과 땅속 공간을 이용해 재료를 익히는 마오리 전통 방식.','뉴질랜드의 문화 체험과 함께 전통 조리 방식을 알아보세요.'],
['kokoda','FJ','코코다','Kokoda','seafood','fresh,mild','생선, 감귤류, 코코넛밀크, 양파 등','생선과 감귤의 상큼함, 코코넛 풍미를 조합하는 피지 음식.','피지 해안의 생선 음식 문화를 알아보세요. 식재료 안전은 별도 확인하세요.']
];
const sources={ceviche:'https://ich.unesco.org/en/RL/practices-and-meanings-associated-with-the-preparation-and-consumption-of-ceviche-an-expression-of-peruvian-traditional-cuisine-01952',couscous:'https://ich.unesco.org/en/RL/knowledge-know-how-and-practices-pertaining-to-the-production-and-consumption-of-couscous-01602','chicken-rice':'https://www.visitsingapore.com/ko_kr/things-to-do/dining/local-food-and-drinks/'};
const dishes=rows.map(([id,country,name,local,type,flavors,ingredients,desc,travel])=>({id,country,name,local,type,tastes:flavors.split(','),ingredients,desc,travel,region:countries[country].region,source:sources[id]||''}));
const base='https://www.bitevoyage.com';
const links={window:base+'/2026/12/travel-window-holiday-leave-planner.html',quest:base+'/2026/12/world-voyage-quest-geography-travel-quiz.html',domestic:base+'/2025/07/korea-random-travel-picker-map-version.html',international:base+'/2025/07/global-random-travel-picker.html',date:base+'/2025/10/couple-date-random-course-generator-korea.html',market:base+'/2025/09/korea-5day-market-guide.html',parking:base+'/2026/12/korea-real-time-parking-finder.html',short:base+'/2026/08/short-haul-destinations-within-5-hours-from-korea.html',budget:base+'/2026/06/travel-budget-calculator.html',language:base+'/2026/11/travel-language-quest-free-english-japanese-chinese-korean.html'};
return {dishes,countries,regions,types,tastes,icons,links};
});
