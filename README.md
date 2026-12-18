# Bình Thuận Vivu

Website cẩm nang & bảng xếp hạng địa phương Bình Thuận (clone bố cục & hệ thiết kế từ `topthaibinh.vn`), xây dựng với **Next.js (App Router + Tailwind CSS v4)**, **Golang REST API**, và **MongoDB Atlas**.

## Cấu trúc dự án

- `backend/` — Go 1.27 REST API + MongoDB Driver v2 + auto-seed dữ liệu Bình Thuận (`places`, `reviews`, `articles`, `submissions`).
- `frontend/` — Next.js 16 (TypeScript, Tailwind CSS v4, `Be Vietnam Pro`).

## Chạy local

### 1. Backend (Golang)
```bash
cd backend
cp .env.example .env
# Cập nhật MONGODB_URI trong .env
go run ./cmd/server
```
API chạy tại `http://localhost:8081`.

### 2. Frontend (Next.js)
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Website chạy tại `http://localhost:3000`.
