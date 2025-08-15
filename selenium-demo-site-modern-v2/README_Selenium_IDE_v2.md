# Selenium Demo Shop – Bản Modern (v2)

Giao diện nâng cấp: glassmorphism, gradient, dark/light mode, responsive. Vẫn giữ nguyên `data-test` để bạn dùng Selenium IDE ổn định.

## Chạy trang
- Giải nén, mở `index.html` (không cần server).
- Nút 🌙/☀️ để đổi dark/light, trạng thái được lưu bằng `localStorage`.

## Demo credentials
- Email: `test@example.com`
- Password: `123456`

## Vẫn giữ selector cũ (một phần)
Ví dụ: `[data-test="search-input"]`, `[data-test="results-count"]`, `[data-test="product-name"]`, `[data-test="add-to-cart"]`, `[data-test="cart-count"]`, `[data-test="login-error"]`, v.v.

## Điểm mới để thực hành thêm
- `data-test="theme-toggle"`: test toggle theme.
- Skeleton loading giả lập thumb chi tiết SP.
- CTA/Stats ở hero để assert text/visibility.

Chúc bạn test vui vẻ!
