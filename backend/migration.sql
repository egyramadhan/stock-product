-- Migration to add updated_at column to products table
ALTER TABLE products ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Update existing records to set updated_at to the same as created_at
UPDATE products SET updated_at = created_at;