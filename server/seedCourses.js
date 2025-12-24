const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');

const seedData = async () => {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await Course.deleteMany({});
        console.log('🗑️  Cleared existing courses');

        // Find admin user to use as instructor
        const admin = await User.findOne({ email: 'admin@learninghub.com' });
        if (!admin) {
            console.error('❌ Admin user not found. Please run seed.js first.');
            process.exit(1);
        }

        // Sample courses
        const courses = [
            {
                title: 'Advanced React Development',
                description: 'Master React by building real-world applications with hooks, context, and modern patterns.',
                category: 'Web Development',
                price: 49.99,
                image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.8,
                students: 1245,
                totalLessons: 42
            },
            {
                title: 'Node.js Masterclass',
                description: 'Build scalable backend applications with Node.js, Express, and MongoDB.',
                category: 'Web Development',
                price: 59.99,
                image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.6,
                students: 892,
                totalLessons: 38
            },
            {
                title: 'Full Stack Web Development',
                description: 'Complete guide to building full-stack applications from scratch.',
                category: 'Web Development',
                price: 79.99,
                image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.9,
                students: 2103,
                totalLessons: 50
            },
            {
                title: 'Python for Data Science',
                description: 'Learn data analysis, visualization, and machine learning with Python.',
                category: 'Data Science',
                price: 69.99,
                image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.7,
                students: 1567,
                totalLessons: 45
            },
            {
                title: 'UI/UX Design Fundamentals',
                description: 'Design beautiful and user-friendly interfaces with modern design principles.',
                category: 'Design',
                price: 39.99,
                image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.5,
                students: 743,
                totalLessons: 32
            },
            {
                title: 'Mobile App Development with React Native',
                description: 'Build iOS and Android apps using React Native and JavaScript.',
                category: 'Mobile Development',
                price: 64.99,
                image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.6,
                students: 654,
                totalLessons: 40
            },
            {
                title: 'Digital Marketing Mastery',
                description: 'Master SEO, social media marketing, and content strategy.',
                category: 'Marketing',
                price: 44.99,
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.4,
                students: 892,
                totalLessons: 28
            },
            {
                title: 'Business Strategy & Leadership',
                description: 'Develop leadership skills and learn strategic business management.',
                category: 'Business',
                price: 54.99,
                image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
                instructor: admin._id,
                status: 'published',
                rating: 4.7,
                students: 1032,
                totalLessons: 35
            }
        ];

        await Course.insertMany(courses);
        console.log('✅ Sample courses created successfully!');
        console.log(`📚 Created ${courses.length} courses`);
        console.log('---------------------------------------------------');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

seedData();
