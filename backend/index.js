require("dotenv").config({ quiet: true });

const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

async function connectDatabase() {
  if (!MONGODB_URI) {
    console.warn("MONGODB_URI is not set. Database routes will return 503.");
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}

connectDatabase().finally(() => {
  app.listen(PORT, () => {
    console.log(`Ad auction API listening on port ${PORT}`);
  });
});
