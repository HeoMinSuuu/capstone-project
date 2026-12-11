# Firebase Database Schema

## 1. users (회원 정보)
- uid (String): 사용자 고유 ID
- email (String): 이메일
- createdAt (Timestamp): 가입일

## 2. recipes (게시글/레시피 정보)
- id (String): 게시글 고유 ID
- title (String): 제목
- content (String): 내용
- authorId (String): 작성자 ID
- createdAt (Timestamp): 작성일