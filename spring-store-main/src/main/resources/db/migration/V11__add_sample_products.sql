-- Insert sample categories
INSERT INTO categories (name) VALUES ('Laptops');
INSERT INTO categories (name) VALUES ('Desktops');
INSERT INTO categories (name) VALUES ('Monitors');
INSERT INTO categories (name) VALUES ('Accessories');

-- Insert sample products
-- Laptops
INSERT INTO products (name, description, price, category_id) 
VALUES ('Dell XPS 15', 'High-performance laptop with Intel i7, 16GB RAM, 512GB SSD', 1299.99, 1);

INSERT INTO products (name, description, price, category_id) 
VALUES ('MacBook Pro 14"', 'Apple M2 Pro chip, 16GB RAM, 1TB SSD, stunning Retina display', 1999.99, 1);

INSERT INTO products (name, description, price, category_id) 
VALUES ('Lenovo ThinkPad X1', 'Business laptop with Intel i5, 8GB RAM, 256GB SSD', 899.99, 1);

INSERT INTO products (name, description, price, category_id) 
VALUES ('HP Pavilion 15', 'Budget-friendly laptop with AMD Ryzen 5, 8GB RAM, 512GB SSD', 649.99, 1);

-- Desktops
INSERT INTO products (name, description, price, category_id) 
VALUES ('Gaming PC RTX 4070', 'High-end gaming desktop with RTX 4070, Intel i9, 32GB RAM, 2TB SSD', 2499.99, 2);

INSERT INTO products (name, description, price, category_id) 
VALUES ('Dell OptiPlex Desktop', 'Business desktop with Intel i7, 16GB RAM, 1TB HDD', 799.99, 2);

INSERT INTO products (name, description, price, category_id) 
VALUES ('Mac Mini M2', 'Compact desktop with Apple M2 chip, 8GB RAM, 256GB SSD', 599.99, 2);

-- Monitors
INSERT INTO products (name, description, price, category_id) 
VALUES ('Samsung 27" 4K Monitor', '4K UHD display, HDR support, 60Hz refresh rate', 349.99, 3);

INSERT INTO products (name, description, price, category_id) 
VALUES ('LG UltraWide 34"', 'Curved ultrawide monitor, 3440x1440, 144Hz', 499.99, 3);

-- Accessories
INSERT INTO products (name, description, price, category_id) 
VALUES ('Logitech MX Master 3', 'Wireless ergonomic mouse with precision tracking', 99.99, 4);

INSERT INTO products (name, description, price, category_id) 
VALUES ('Mechanical Keyboard RGB', 'Gaming keyboard with RGB backlight, Cherry MX switches', 129.99, 4);
