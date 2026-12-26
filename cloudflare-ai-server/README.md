# DinhTunz Unified Studio (54 Filter AI + 32 Khung Photobooth • Tự duyệt VietQR)

Gộp toàn bộ bộ lọc & khung vào **1 server Cloudflare Workers + D1 duy nhất**:
- **54 Filter AI** (`src/ai-filters.json` — gồm 20 *AI 3D Hot* + 34 *Sticker AI* đã lọc trùng, `prompt` giữ kín 100% trên server).
- **32 Khung Photobooth / Trend / Tết** (`public/frames/*.png` — đóng gói trực tiếp cùng server, **thu 1 lượt/lần lưu ảnh không watermark**, có watermark xem trước với khách thường).
- **Chế độ Admin không giới hạn**: bấm nút **`Admin`** trên web → nhập **`ADMIN_SECRET`** → dùng thoải mái cả **54 Filter AI** lẫn **32 Khung Photobooth** không trừ lượt, xem thống kê doanh thu và tạo nhanh mã nạp ngay trên điện thoại.
- Nút **`Lồng vào Khung`**: sau khi rửa ảnh AI xong, bấm 1 chạm là chuyển thẳng ảnh AI sang Ô #1 của Photobooth để lồng khung đăng Locket!
- Tặng **`FREE_QUOTA = 2` lượt đầu** (có thể đổi thành `4` trong Cloudflare Dashboard).
- Bán lượt **3.000đ / 1 lượt** (`PRICE_PER_CREDIT = 3000`), chọn nhanh 1 / 5 / 10 / 20 lượt hoặc số lượng tùy ý (1–500).
- **Tự động tạo mã VietQR** đúng số tiền + đúng nội dung **`DTZXXXXXX`**.
- **Tự động duyệt & cộng lượt sau 2–5 giây** qua **SePay Webhook** (có chống cộng đúp giao dịch bằng `UNIQUE(provider_tx_id)` + `WHERE status != 'paid'`).
- Vẫn giữ dự phòng **mã kích hoạt (`DTZ-...`)**, **duyệt tay qua Admin API**, và **mã khôi phục tài khoản (`KEY-...`)**.

---

## Bước 1: Tạo bảng D1 trên Cloudflare

Vào **Cloudflare Dashboard → Storage & databases → D1 SQLite Database → `dinhtunz-ai-db` → Console**, dán toàn bộ file **`schema.sql`** rồi bấm **Execute**.

*(Nếu trước đó đã chạy schema cũ, yên tâm chạy lại vì toàn bộ đều có `IF NOT EXISTS` — chỉ bổ sung thêm bảng `orders` và `payment_events`.)*

---

## Bước 2: Đẩy lên GitHub & Deploy Worker

1. Upload thư mục **`cloudflare-ai-server/`** lên nhánh `main` repo **`dtuandzxyz/dinhtunz`**.
2. Trong Cloudflare Worker **`dinhtunz`** → **Settings → Builds**:
   - **Root directory:** `cloudflare-ai-server`
   - **Deploy command:** `npx wrangler deploy`
3. Vào **Settings → Variables and Secrets** thêm các biến sau:

### Variables (Plaintext)
| Name | Ví dụ |
|---|---|
| `PRICE_PER_CREDIT` | `3000` |
| `FREE_QUOTA` | `2` (hoặc `4` tùy bạn) |
| `BANK_CODE` | `MB` / `VCB` / `TCB` / `ACB` / `TPB` / `VPB` / `BIDV` / `ICB`... |
| `BANK_ACCOUNT_NO` | Số tài khoản ngân hàng nhận tiền |
| `BANK_ACCOUNT_NAME` | Tên chủ tài khoản (VIẾT HOA KHÔNG DẤU) |
| `ADMIN_CONTACT` | `Hỗ trợ: @dtuandzxyz` |

### Secrets (Tích chọn `Secret` ☑)
| Name | Giá trị |
|---|---|
| `GEMINI_API_KEY` | API key Google AI Studio (`AIza...`, đã bật Paid Tier) |
| `SEPAY_API_KEY` | Chuỗi bí mật tự đặt — **phải khớp hệt** bên SePay Webhook |
| `ADMIN_SECRET` | Mật khẩu admin tự đặt |
| `SESSION_SECRET` | Chuỗi ngẫu nhiên tự đặt |

---

## Bước 3: Bật tự động duyệt bằng SePay (miễn phí, 3 phút)

1. Đăng ký tài khoản tại https://my.sepay.vn (gói miễn phí dư dùng cho 10–20 khách).
2. Liên kết tài khoản ngân hàng nhận tiền của bạn (hỗ trợ MBBank, VPBank, ACB, TPBank, BIDV, Vietcombank, OCB…).
3. Vào **Webhooks → Thêm webhook**:
   - **Sự kiện:** Có tiền vào (`in`).
   - **URL Webhook:**
     ```text
     https://dinhtunz.iamdinhtuan-info.workers.dev/api/webhook/sepay
     ```
   - **Xác thực:** Chọn **`API Key`** → dán đúng giá trị **`SEPAY_API_KEY`** (SePay sẽ tự gửi header `Authorization: Apikey <SEPAY_API_KEY>`).
4. Lưu lại. Khi khách quét VietQR trên web chuyển **3.000đ × số lượt** đúng nội dung `DTZXXXXXX`, hệ thống tự động cộng lượt trong 2–5 giây và đóng QR trên máy khách!

---

## API Admin dự phòng

Xem thống kê & 20 đơn gần nhất:
```bash
curl https://dinhtunz.iamdinhtuan-info.workers.dev/api/admin/stats \
  -H "Authorization: Bearer <ADMIN_SECRET>"
```

Duyệt tay 1 đơn (nếu khách lỡ chuyển sai nội dung CK):
```bash
curl -X POST https://dinhtunz.iamdinhtuan-info.workers.dev/api/admin/orders/DTZ123456/approve \
  -H "Authorization: Bearer <ADMIN_SECRET>"
```

Tạo mã nạp lượt thủ công:
```bash
curl -X POST https://dinhtunz.iamdinhtuan-info.workers.dev/api/admin/codes \
  -H "Authorization: Bearer <ADMIN_SECRET>" \
  -H "Content-Type: application/json" \
  -d '{"credits": 10, "count": 5, "maxUses": 1, "note": "Goi 10 luot - 30k"}'
```
