import { db } from './src/lib/db';
import bcrypt from 'bcryptjs';

async function initializeAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = await db.admin.findFirst();
    
    if (existingAdmin) {
      console.log('Admin user already exists');
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash('Ra095213@#', 10);

    // Create admin user
    const admin = await db.admin.create({
      data: {
        password: hashedPassword
      }
    });

    console.log('Admin user created successfully:', admin.id);
  } catch (error) {
    console.error('Error creating admin:', error);
  } finally {
    await db.$disconnect();
  }
}

initializeAdmin();