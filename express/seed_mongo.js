/**
 * Run using:
 *   MONGO_URL="mongodb://localhost:27017/capstone" node seed_mongo.js
 */

const { MongoClient } = require('mongodb');

const url = process.env.MONGO_URL || 'mongodb://localhost:27017/capstone';
const client = new MongoClient(url);

async function seed() {
  try {
    await client.connect();
    const db = client.db();

    const dealers = db.collection('dealers');
    const reviews = db.collection('reviews');

    await dealers.deleteMany({});
    await reviews.deleteMany({});

    const dealerDocs = [
      { id: 'd1', name: 'Sunrise Motors', city: 'Wichita', state: 'KS', address: '123 Main St' },
      { id: 'd2', name: 'River Auto', city: 'Topeka', state: 'KS', address: '45 River Rd' },
      { id: 'd3', name: 'Lakeside Cars', city: 'Omaha', state: 'NE', address: '9 Lake Ave' }
    ];

    const reviewDocs = [
      { dealerId: 'd1', reviewer: 'Alice', purchase: true, review: 'Great service', sentiment: 'positive' },
      { dealerId: 'd1', reviewer: 'Bob', purchase: false, review: 'Bad experience', sentiment: 'negative' },
      { dealerId: 'd2', reviewer: 'Charlie', purchase: true, review: 'Good enough', sentiment: 'neutral' }
    ];

    await dealers.insertMany(dealerDocs);
    await reviews.insertMany(reviewDocs);

    console.log("Seeding complete.");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seed();
