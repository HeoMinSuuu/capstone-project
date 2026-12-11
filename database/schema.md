# Firebase Cloud Firestore Database Schema

## 1. `users` (회원 정보 컬렉션)
- **Document ID**: `uid` (Firebase Auth 사용자 고유 UID, String)
- **Fields**:
  - `userName` (String): 사용자 표시 이름
  - `nickname` (String): 닉네임
  - `userId` (String): 로그인용 사용자 아이디 (영문/숫자/_ 3~20자)
  - `name` (String): 실명
  - `birthdate` (String): 생년월일
  - `email` (String): 이메일 주소
  - `privacyConsent` (Boolean): 개인정보 수집 및 이용 동의 여부
  - `createdAt` (Timestamp): 가입 일시

### 1-1. `users/{uid}/fridge` (내 냉장고 보유 식재료 서브컬렉션)
- **Document ID**: 자동 생성 ID (String)
- **Fields**:
  - `name` (String): 식재료 이름
  - `timestamp` (Timestamp): 등록 일시

### 1-2. `users/{uid}/favorites` (찜한 레시피 및 AI 추천 레시피 서브컬렉션)
- **Document ID**: 자동 생성 ID (String)
- **Fields**:
  - `title` (String): 레시피 제목
  - `content` (String): HTML 포맷팅된 레시피 상세 본문
  - `rawText` (String): 복사 및 텍스트 출력용 원본 레시피 텍스트
  - `timestamp` (Timestamp): 저장 일시

### 1-3. `users/{uid}/scraps` (스크랩한 커뮤니티 유저 레시피 서브컬렉션)
- **Document ID**: `postId` (원본 `community` 게시글 Document ID, String)
- **Fields**:
  - `title` (String): 스크랩한 레시피 제목
  - `content` (String): 스크랩한 레시피 본문 내용
  - `imageUrl` (String): 레시피 이미지 Data URL (없을 시 빈 문자열)
  - `nickname` (String): 원작성자 닉네임
  - `scrapedAt` (Timestamp): 스크랩 일시

---

## 2. `community` (유저 레시피 공유 게시판 컬렉션)
- **Document ID**: 자동 생성 ID (String)
- **Fields**:
  - `title` (String): 게시글(레시피) 제목
  - `content` (String): 게시글(레시피) 본문 내용
  - `imageUrl` (String): 첨부 이미지 Data URL (선택)
  - `uid` (String): 작성자 Firebase Auth UID
  - `nickname` (String): 작성자 닉네임
  - `createdAt` (Timestamp): 최초 작성 일시
  - `updatedAt` (Timestamp): 최종 수정 일시 (수정 시 추가)