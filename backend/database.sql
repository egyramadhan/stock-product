CREATE DATABASE IF NOT EXISTS db_stock_product;

USE db_stock_product;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert some sample data
INSERT INTO products (name, price, stock) VALUES
  ('Laptop', 999.99, 10),
  ('Smartphone', 499.99, 20),
  ('Headphones', 99.99, 30);