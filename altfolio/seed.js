import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcryptjs from 'bcryptjs';
import User from './models/User.js';
import Investment from './models/Investment.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Investment.deleteMany({});
    console.log('Cleared existing data');

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@altfolio.com',
      password: 'password123',
      role: 'admin',
    });

    const viewerUser = await User.create({
      name: 'Viewer User',
      email: 'viewer@altfolio.com',
      password: 'password123',
      role: 'viewer',
    });

    console.log('Created users:', { admin: adminUser.email, viewer: viewerUser.email });

    const investments = await Investment.create([
      {
        assetName: 'Tech Startup Fund',
        assetType: 'Startup',
        investedAmount: 50000,
        currentValue: 75000,
        investmentDate: new Date('2023-01-15'),
        owners: [adminUser._id],
        createdBy: adminUser._id,
        description: 'Investment in emerging tech startups'
      },
      {
        assetName: 'Real Estate/Farmland Investment',
        assetType: 'Farmland',
        investedAmount: 100000,
        currentValue: 120000,
        investmentDate: new Date('2023-03-20'),
        owners: [adminUser._id, viewerUser._id],
        createdBy: adminUser._id,
        description: 'Joint farmland investment project'
      },
      {
        assetName: 'Cryptocurrency Fund',
        assetType: 'Crypto Fund',
        investedAmount: 30000,
        currentValue: 45000,
        investmentDate: new Date('2023-06-10'),
        owners: [adminUser._id],
        createdBy: adminUser._id,
        description: 'Diversified crypto holdings'
      },
      {
        assetName: 'Rare Art Collection',
        assetType: 'Collectible',
        investedAmount: 25000,
        currentValue: 28000,
        investmentDate: new Date('2023-07-05'),
        owners: [viewerUser._id],
        createdBy: viewerUser._id,
        description: 'Collectible art and artifacts'
      },
      {
        assetName: 'Private Equity Fund',
        assetType: 'Other',
        investedAmount: 150000,
        currentValue: 165000,
        investmentDate: new Date('2022-12-01'),
        owners: [adminUser._id],
        createdBy: adminUser._id,
        description: 'Private equity fund investment'
      },
    ]);

    console.log(`Created ${investments.length} sample investments`);
    console.log('Database seeded successfully!');

  } catch (error) {
    console.error('Error seeding database:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

seedDatabase();
