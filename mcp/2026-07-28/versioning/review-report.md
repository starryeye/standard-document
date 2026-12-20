# MCP 2026-07-28 — 버전 관리 및 호환성 검수

[공식 Versioning and Compatibility](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning)의 비공식 한국어판입니다. Supertranslator 0.12.4로 원문을 확보하고 AI가 번역했습니다. 공식 사이트의 탐색 UI는 제외했으며, 본문 전체와 코드 예제·표·도식을 포함합니다.

- 요청별 버전 선언, HTTP 헤더, 미지원 오류 및 공통 버전 재시도를 대조했습니다. server의 `server/discover` 구현 의무와 client의 선택적 호출은 구분했습니다.
- extension을 한쪽만 지원하면 핵심 프로토콜 동작 또는 적절한 오류가 필요하다는 선택 조건을 보존했습니다. 알려진 Modern 오류로 인한 재시도와 Legacy fallback을 혼동하지 않았습니다.
- 호환성 표는 Client·Server 조합 9개를 모두 대조했습니다. stdio/HTTP의 다른 판별 조건, 프로세스·origin·세션 범위 및 동시 지원 재량을 확인했습니다.
- 원본 도식 한 장은 오프라인 이미지로 그대로 보존했고, 코드 예제 세 개는 원문과 바이트 단위로 같습니다. 한국어 대체 설명과 원본 크기 링크를 달았습니다.
- 1440·768·390px에서 읽기판 및 두 공개용 빌드를 검사했습니다. 그림 확대, 표의 열 배치, 목차 5개 항목, MCP 목록 및 Overview와의 양방향 탐색을 확인했습니다.

[공개 파일과 자산의 해시](publication.json)
