const { User } = require('./server'); // Import your model

async function getAllUsers() {
  try {
    const users = await User.findAll();
    
    // Sequelize returns an array of objects
    console.log("All users:", JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Failed to retrieve data:', error);
  }
}

getAllUsers();