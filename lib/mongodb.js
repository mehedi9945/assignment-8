import { MongoClient } from "mongodb";

if (!process.env.MONGODB_URI) {
  // Let's not throw, so the app doesn't crash if they don't have it set yet.
  console.warn('Invalid/Missing environment variable: "MONGODB_URI"');
}

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/mango-library";
const options = {};

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect().catch(err => {
      console.warn("MongoDB connection failed (mocking DB):", err.message);
    });
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect().catch(err => {
    console.warn("MongoDB connection failed (mocking DB):", err.message);
  });
}

export default clientPromise;
