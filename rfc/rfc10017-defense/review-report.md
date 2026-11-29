# RFC 10017 방어 가이드 — 공개 교정 검수

[IETF 공식 원문](https://datatracker.ietf.org/doc/html/rfc10017) · [독립 읽기판](https://starryeye.github.io/standard-document/rfc/rfc10017-defense/) · [블로그](https://starryeye.github.io/rfc/rfc10017-defense/)

2026년 8월 RFC의 방어 중심 비공식 발췌·해설이며 완역본이 아니다. 기존 가이드는 보존하고, 원문과 대조해 다음을 보강했다.

1. [§6](https://datatracker.ietf.org/doc/html/rfc10017#section-6)·[§7.1](https://datatracker.ietf.org/doc/html/rfc10017#section-7.1): 비교표 앞에 OAuth가 필요한지부터 판단하는 설명을 추가했다. 같은 도메인의 단순한 앱에서 서버 측 쿠키 세션은 선택지이며, OAuth를 금지한다는 뜻은 아니다.
2. [§6.3.2.1–2](https://datatracker.ietf.org/doc/html/rfc10017#section-6.3.2): 해당 client에 PKCE를 강제하도록 인가 서버를 설정하면 이를 redirect URI CSRF 방어에 쓸 수 있다. 고유 state 검증과 OIDC 사용 시 nonce 검증도 설명했다. 브라우저 public client의 PKCE 구현 의무와는 별개다. [§7.2](https://datatracker.ietf.org/doc/html/rfc10017#section-7.2)의 브라우저 앱용 access token 발급 위치도 덧붙였다.
3. [§6.1.2.3](https://datatracker.ietf.org/doc/html/rfc10017#section-6.1.2.3)·[§6.1.3.2](https://datatracker.ietf.org/doc/html/rfc10017#section-6.1.3.2): 프런트엔드 코드에 토큰이 노출되지 않는다는 설명은 유지했다. access token을 담는 client-side 세션의 쿠키에는 내용 암호화가 권고된다는 조건을 설명하고, HTTP에서 설정된 쿠키임을 나타내는 접두사 권고를 보강했다.
4. [§9.1](https://datatracker.ietf.org/doc/html/rfc10017#section-9.1)·[§6.2.2.3](https://datatracker.ietf.org/doc/html/rfc10017#section-6.2.2.3): access token을 단일 리소스로 제한하는 권고, 상위 scope를 가진 캐시 토큰을 그대로 반환하지 않는 비권고, 더 좁은 토큰 요청 권고와 인가 서버의 지원 재량을 구분했다.

두 공개판은 동일한 본문을 사용한다. Jekyll 블로그와 독립판 미리보기를 1440·768·390px에서 확인했다. 모바일에서는 토큰 열을 50%, API 호출자 열을 22%로 조정했다. 수정 문구·표·목차 이동과 가로 넘침을 실제 화면에서 검수했다. 원문 캡처, 수정 전 HTML, 최종 HTML 및 공유 본문의 SHA-256은 [공개 기록](publication.json)에 있다.
