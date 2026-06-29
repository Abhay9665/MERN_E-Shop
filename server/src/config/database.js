const mongoose = require('mongoose');
class DatabaseConnection {
  constructor() {
    if (DatabaseConnection.instance) {
      return DatabaseConnection.instance;
    }

    this.isConnected = false;
    DatabaseConnection.instance = this;
  }

  // Connect to MongoDB
  async connect() {
    if (this.isConnected) {
      return mongoose.connection;
    }

    const mongoUrl = process.env.MONGODB_URI;


    await mongoose.connect(mongoUrl);
    this.isConnected = true;

    console.log('MongoDB connected successfully');

    return mongoose.connection;
  }

  // Close the MongoDB connection
  async disconnect() {
    if (!this.isConnected) {
      return;
    }

    await mongoose.disconnect();
    this.isConnected = false;
    console.log('MongoDB disconnected');
  }
}

module.exports = new DatabaseConnection();
