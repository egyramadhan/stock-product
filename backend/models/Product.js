const pool = require('../config/db');

class Product {
  static async getAll() {
    try {
      const [rows] = await pool.query('SELECT * FROM products');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(product) {
    try {
      const now = new Date();
      const [result] = await pool.query(
        'INSERT INTO products (name, price, stock) VALUES (?, ?, ?)',
        [product.name, product.price, product.stock]
      );
      
      // Get the created product with timestamps from the database
      const createdProduct = await this.getById(result.insertId);
      return createdProduct;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, product) {
    try {
      await pool.query(
        'UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?',
        [product.name, product.price, product.stock, id]
      );
      
      // Get the updated product with timestamps from the database
      const updatedProduct = await this.getById(id);
      return updatedProduct;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      await pool.query('DELETE FROM products WHERE id = ?', [id]);
      return { id };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Product;