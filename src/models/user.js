const bcrypt = require('bcryptjs');
const { runQuery, getOne } = require('../utils/db');

class User {
  static async create(email, password, name) {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const query = `INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)`;
    const result = await runQuery(query, [email, hashedPassword, name]);
    
    const user = await getOne(`SELECT id, email, name, role FROM users WHERE email = ?`, [email]);
    return user;
  }

  static async findByEmail(email) {
    return await getOne(`SELECT * FROM users WHERE email = ?`, [email]);
  }

  static async comparePassword(password, hash) {
    return await bcrypt.compare(password, hash);
  }

  static async getUserById(id) {
    return await getOne(`SELECT id, email, name, role FROM users WHERE id = ?`, [id]);
  }
}

module.exports = User;
