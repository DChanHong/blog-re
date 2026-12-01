# 11. GitHub 개발 블로그 이전

Status: Implemented - Pending Verification

## Goal
기존 팔레트로 토스 기술 블로그형 목록·본문을 만들고 현재 공개 글을 모두 이전한다.

## References
- 운영 /api/blog/posts, GitHub 블로그의 docs/migrations/velog-selection 및 langgraph-context.json
- toss.tech/category/engineering 및 toss.tech/article/agent-platform-foundation
- 기존 Plan 05의 목록과 원문 링크

## Current State
포트폴리오 공개 목록 103건, 고유 원문 101편, GitHub 블로그 시험 이전 1편.

## Decisions
2026-12-01 사용자가 권장안 전체 실행과 디자인 적용을 승인했다. 최신 글, 주제 탐색, 720px 본문, 모바일과 다크 모드를 제공한다.

## Scope
공개 글 본문, 메타데이터, 이미지, 글 사이 링크, Eleventy 템플릿, 포트폴리오 연결.

## Non-Goals
원본 삭제와 개별 글의 편집·통합은 후속 작업이다.

## Route and Navigation Changes
포트폴리오 글 메뉴 및 /writing과 /blog를 새 홈으로 연결하고 기존 상세 주소 103개를 대응하는 새 주소로 영구 연결한다.

## Data and Database Changes
공개 원문만 읽고 글별 이전 내역 및 기존 주소를 기록한다.

## SEO Changes
새 글 canonical·사이트맵을 검증하고 포트폴리오 사이트맵에서 이전 주소를 제외한다.

## File Changes
GitHub 블로그 src/posts, src/assets, src/_includes, src/index.njk, docs/migrations, scripts와 README.
포트폴리오 src/app 내 글 라우트 및 sitemap, src/components 내 글 메뉴와 src/lib/seo 내 검색 메타데이터.

## Implementation Steps
원문 대조 → 템플릿 개편 → 원문·자산 이전 → 확인 및 Pages 배포 → 포트폴리오 전환.

## Validation
npm run check, 글·URL·자산 대조, 데스크톱/모바일 브라우저, 포트폴리오 lint/build 및 운영 URL 확인.

## Acceptance Criteria
101편과 원본 작성일·본문·이미지 보존, 103개 주소 연결, 작은 화면 및 다크 모드에서 글 읽기 가능.

## Risks and Rollback
새 블로그 배포 성공 후에만 운영 연결을 바꾼다. 실패하면 각 변경 커밋을 되돌릴 수 있다.

## Follow-Up Plans
전체 공개 후 기존 검토표에 따라 보완·통합·보관 후보를 검토한다.

## Implementation Log
101편 원본 Markdown과 311개 이미지를 대조했다. 임시 업로드 표시 하나와 표에 붙어 있던 이미지 처리 내역을 글별 manifest에 남겼다. 103개 글 주소와 목록 검색 쿼리를 연결했다. GitHub Pages의 npm run check, 1440px·390px 홈/본문 및 필터·검색·테마 검증을 통과했다. 포트폴리오 전역 lint는 Plan 10에 기록된 prettier 플러그인 누락 예외를 적용하고 변경 파일을 별도 검사한다.
