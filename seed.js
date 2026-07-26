const db = require('./src/utils/db');
const User = require('./src/models/user');
require('dotenv').config();

async function seedDatabase() {
  console.log('Seeding database...');

  // Check if user exists
  const existingUser = await db.getAll('SELECT * FROM users LIMIT 1');
  if (existingUser.length > 0) {
    console.log('Database already seeded, skipping.');
    return;
  }

  // Create admin user
  try {
    const adminUser = await User.create(
      'admin@nexaflow.com',
      'AdminPass123!',
      'Admin User'
    );
    console.log('✓ Admin user created:', adminUser.email);
  } catch (err) {
    console.error('Error seeding admin user:', err.message);
  }

  // Create regular user
  try {
    const regularUser = await User.create(
      'user@nexaflow.com',
      'UserPass456!',
      'Regular User'
    );
    console.log('✓ Regular user created:', regularUser.email);
  } catch (err) {
    console.error('Error seeding regular user:', err.message);
  }

  console.log('Seeding completed!');
  db.close();
}

seedDatabase().catch(console.error);
