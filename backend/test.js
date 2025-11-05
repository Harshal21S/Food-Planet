const mongoose = require("mongoose");

const mongoURI = "mongodb+srv://hsakhare2153:test2153@cluster0.rle7jid.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

console.log("🔄 Trying to connect to MongoDB Atlas...");

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ Successfully connected to MongoDB Atlas!");
  mongoose.connection.close(() => console.log("🔌 Connection closed"));
})
.catch(err => {
  console.error("❌ Connection failed:", err.message);
  mongoose.connection.close(() => console.log("🔌 Connection closed"));
});
