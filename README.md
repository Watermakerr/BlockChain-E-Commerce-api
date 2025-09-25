# BlockChain E-commerce API

Express.js API với PostgreSQL và JWT authentication.

## Cài Đặt

```bash
# 1. Cài dependencies
npm install

# 2. Setup database
cp .env.example .env
# Chỉnh sửa .env với thông tin PostgreSQL

# 3. Tạo SSL certificates cho HTTPS (optional)
openssl req -nodes -new -x509 -keyout key.pem -out cert.pem -subj "/C=VN/ST=HCM/L=HCM/O=Dev/CN=localhost"

# 4. Khởi tạo bảng trong DB


# 5. Start server
npm run dev
```

## 🔐 SSL Certificates

### Windows (PowerShell/CMD):
```bash
openssl req -nodes -new -x509 -keyout key.pem -out cert.pem -subj "/C=VN/ST=HCM/L=HCM/O=Dev/CN=localhost"
```
## API Routes

### Basic
- `GET /` - Welcome message  
- `GET /health` - Health check
- `GET /docs` - API Documentation

### Auth
- `POST /auth/register` - Đăng ký
- `POST /auth/login` - Đăng nhập

### Debug  
- `GET /debug/users` - Xem users
- `DELETE /debug/clear-users` - Xóa users


## Truy cập API

- **HTTP:** `http://localhost:3000/docs` 
- **HTTPS:** `https://localhost:3443/docs` (cần tạo certificates trước)

Swagger Documentation: `/docs`