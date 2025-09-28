-- Thêm user admin (mật khẩu đang để plain text, bạn có thể hash sau)
INSERT INTO users (full_name, username, password, role)
VALUES ('admin', 'admin', '123456', 'admin')
ON CONFLICT (username) DO NOTHING;

-- Thêm user staff
INSERT INTO users (full_name, username, password, role)
VALUES ('Nhân viên', 'nhanvien', '123456', 'nhanvien')
ON CONFLICT (username) DO NOTHING;

-- Thêm kho hàng
INSERT INTO warehouses (name, location, description)
VALUES 
('Kho Hà Nội', 'Hà Nội', 'Kho chính miền Bắc'),
('Kho HCM', 'TP Hồ Chí Minh', 'Kho chính miền Nam')
ON CONFLICT (name) DO NOTHING;

-- Thêm sản phẩm
INSERT INTO products (name, sku, price, description)
VALUES 
('Gạo ST25', 'ST25-001', 18000, 'Gạo ngon nhất thế giới'),
('Nước mắm Nam Ngư', 'NMNGU-500', 20000, 'Chai 500ml'),
('Cà phê Trung Nguyên', 'CF-TN-250', 45000, 'Gói 250g')
ON CONFLICT (sku) DO NOTHING;

-- Lấy ID kho và sản phẩm để seed tồn kho
-- ⚠️ Postgres không hỗ trợ SELECT trực tiếp trong INSERT VALUES, 
-- nên ta dùng subquery.

-- Gạo ST25 tại Kho Hà Nội
INSERT INTO stocks (product_id, warehouse_id, quantity)
VALUES (
    (SELECT id FROM products WHERE sku = 'ST25-001'),
    (SELECT id FROM warehouses WHERE name = 'Kho Hà Nội'),
    100
)
ON CONFLICT DO NOTHING;

-- Nước mắm Nam Ngư tại Kho HCM
INSERT INTO stocks (product_id, warehouse_id, quantity)
VALUES (
    (SELECT id FROM products WHERE sku = 'NMNGU-500'),
    (SELECT id FROM warehouses WHERE name = 'Kho HCM'),
    200
)
ON CONFLICT DO NOTHING;

-- Cà phê Trung Nguyên tại Kho Hà Nội
INSERT INTO stocks (product_id, warehouse_id, quantity)
VALUES (
    (SELECT id FROM products WHERE sku = 'CF-TN-250'),
    (SELECT id FROM warehouses WHERE name = 'Kho Hà Nội'),
    50
)
ON CONFLICT DO NOTHING;

-- Tạo một phiếu bán hàng mẫu (bán 5 gói cà phê Trung Nguyên)
INSERT INTO sales (product_id, quantity, total_amount)
VALUES (
    (SELECT id FROM products WHERE sku = 'CF-TN-250'),
    5,
    5 * 45000
);