import mongoose from 'mongoose';
import Post from './models/post.js';
import User from './models/user.js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing posts
    await Post.deleteMany({});
    console.log('Cleared existing posts');

    // Create a dummy user for the posts if none exists
    let user = await User.findOne({ email: 'admin@wanderlust.com' });
    if (!user) {
      user = await User.create({
        userName: 'admin',
        fullName: 'Admin User',
        email: 'admin@wanderlust.com',
        password: 'Password123!', // Matches regex: upper, lower, digit, special, min 8
        role: 'ADMIN',
      });
      console.log('Created dummy admin user');
    }

    const postsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'data', 'sample_posts.json'), 'utf-8')
    );

    const formattedPosts = postsData.map((post: any) => {
      const { _id, timeOfPost, ...rest } = post;
      return {
        ...rest,
        _id: _id.$oid,
        timeOfPost: timeOfPost.$date,
        authorId: user._id,
      };
    });

    await Post.insertMany(formattedPosts);
    console.log(`Successfully seeded ${formattedPosts.length} posts`);

    process.exit(0);
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
}

seedData();
