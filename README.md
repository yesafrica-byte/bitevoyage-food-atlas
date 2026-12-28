# BiteVoyage WORLD FOOD ATLAS V1.0
세계 46개국, 60가지 음식의 미식 여행 탐색 및 기록 도구.
- GitHub Pages: main / root, 정적 파일 그대로 배포
- 음식 WebP 60장, 표지, 히어로, PWA 아이콘 4개 포함
- 이미지: AI 음식 표현 예시. 실제 식당 사진이 아님.
- 데이터: 대표 음식과 지역의 여행상 연관성. 기원에 대한 독점 권리 주장을 하지 않음.
- 지역/국가/종류/맛/검색/저장·경험 필터, 오늘의 미식(KST), 중복 방지 랜덤 추천, 버킷리스트 기록
- 개인정보 서버 전송 없음: 앱에서 미식 기록은 브라우저 localStorage에 저장
- 독립 실행판에서 서비스 워커 사용. Blogger에는 iframe + bridge 사용.
- Blogger 게시글 게시 후 실제 URL을 config.js postUrl에 반영, sw.js VERSION을 갱신하여 캐시 업데이트. #food-atlas 앵커 유지.
- 광고는 Blogger 외부 본문에서만 로드. 광고 미표시 또는 수익은 환경 및 AdSense 정책 등 여러 요인에 따라 달라짐.
