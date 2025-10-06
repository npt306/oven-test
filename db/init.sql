-- ===============================================
-- Product API - Database Initialization
-- Simple init script for products table
-- ===============================================

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    description TEXT,
    price NUMERIC NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_code ON products(code);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);

-- Insert some basic test data
INSERT INTO products (name, code, description, price) VALUES 
('iPhone 15 Pro', 'IPHONE15PRO', 'Latest iPhone with advanced camera system', 999.99),
('Samsung Galaxy S24', 'SGS24', 'Premium Android smartphone', 899.99),
('MacBook Air M2', 'MBA-M2', 'Lightweight laptop perfect for everyday use', 1199.99),
('iPad Air', 'IPAD-AIR', 'Versatile tablet for work and entertainment', 599.99),
('AirPods Pro', 'AIRPODS-PRO', 'Wireless earbuds with noise cancellation', 249.99);

-- Display confirmation
SELECT 'Products table created and initialized with test data!' as status;
SELECT COUNT(*) as total_products FROM products;