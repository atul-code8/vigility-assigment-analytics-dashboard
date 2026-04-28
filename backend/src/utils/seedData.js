const bcrypt = require('bcryptjs');
const User = require('../models/User');
const FeatureClick = require('../models/FeatureClick');
const sequelize = require('../config/database');

const seed = async () => {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('Database connected for seeding...');

    // Create tables
    await sequelize.sync({ force: true });
    console.log('Database tables created.');

    // Clear existing data (optional, but good for consistent seeding)
    // await FeatureClick.destroy({ where: {} });
    // await User.destroy({ where: {} });

    const password = await bcrypt.hash('password123', 10);
    const genders = ['Male', 'Female', 'Other'];
    const features = ['date_picker', 'filter_age', 'filter_gender', 'export_csv', 'search_bar'];
    
    // Create 15 test users
    const users = [];
    for (let i = 1; i <= 15; i++) {
      users.push({
        username: `user${i}`,
        password,
        age: Math.floor(Math.random() * (65 - 18 + 1)) + 18,
        gender: genders[Math.floor(Math.random() * genders.length)]
      });
    }

    const createdUsers = await User.bulkCreate(users);
    console.log(`Created ${createdUsers.length} users.`);

    // Generate 75 random feature clicks
    const clicks = [];
    const now = new Date();
    for (let i = 0; i < 75; i++) {
      const user = createdUsers[Math.floor(Math.random() * createdUsers.length)];
      
      // Random date in the last 30 days
      const daysAgo = Math.floor(Math.random() * 30);
      const timestamp = new Date();
      timestamp.setDate(now.getDate() - daysAgo);

      clicks.push({
        user_id: user.id,
        feature_name: features[Math.floor(Math.random() * features.length)],
        timestamp
      });
    }

    await FeatureClick.bulkCreate(clicks);
    console.log(`Created ${clicks.length} feature clicks.`);

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seed();
