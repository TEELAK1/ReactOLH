const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const User = require('./models/User');

const seedAdmin = async () => {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // Clear all existing users
        await User.deleteMany({});
        console.log('🗑️  Cleared all existing users');

        // Create admin user
        const admin = await User.create({
            name: 'System Administrator',
            email: 'admin@learninghub.com',
            password: 'ADMIN@123',
            role: 'admin'
        });

        console.log('✅ Admin account created successfully!');
        console.log('---------------------------------------------------');
        console.log('Admin Credentials:');
        console.log(`Email: ${admin.email}`);
        console.log('Password: ADMIN@123');
        console.log('Role: admin');
        console.log('---------------------------------------------------');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

seedAdmin();
