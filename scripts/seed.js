const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://globespotmlm:globespotmlm@cluster0.qwwrkho.mongodb.net/yuvacomputercrm';

const SuperAdminSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  role: String,
}, { timestamps: true });

const SuperAdmin = mongoose.models.SuperAdmin || mongoose.model('SuperAdmin', SuperAdminSchema);

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully!');

    // Check if SuperAdmin already exists
    const existingSuperAdmin = await SuperAdmin.findOne({ email: 'superadmin@skystar.co.in' });
    
    if (existingSuperAdmin) {
      console.log('SuperAdmin already exists!');
      console.log('Email:', existingSuperAdmin.email);
      process.exit(0);
    }

    // Create SuperAdmin
    const hashedPassword = await bcrypt.hash('superadmin123@', 10);
    
    const superAdmin = await SuperAdmin.create({
      email: 'superadmin@skystar.co.in',
      password: hashedPassword,
      name: 'Super Admin',
      role: 'superadmin',
    });

    console.log('\n✅ SuperAdmin created successfully!');
    console.log('========================');
    console.log('Email:', superAdmin.email);
    console.log('Password: superadmin123@');
    console.log('========================\n');
    console.log('You can now login with these credentials.');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
