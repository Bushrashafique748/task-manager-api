const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const dbURI = "mongodb://shafiquebushra229_db_user:TutorLink2026@ac-hg9n0m0-shard-00-00.7zzw6tr.mongodb.net:27017,ac-hg9n0m0-shard-00-01.7zzw6tr.mongodb.net:27017,ac-hg9n0m0-shard-00-02.7zzw6tr.mongodb.net:27017/task-manager-db?ssl=true&replicaSet=atlas-101tzo-shard-0&authSource=admin&appName=TutorLink-Cluster";

    await mongoose.connect(dbURI);
    console.log("MongoDB Atlas Connected to Task Manager DB! ✅");
  } catch (error) {
    console.error("Connection Failed: ❌", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;