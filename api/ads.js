// Vercel Serverless Function for MongoDB
// File: api/ads.js

const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = 'ads-lanka-mart';
const COLLECTION_NAME = 'ads';

let cachedClient = null;

async function connectToDatabase() {
    if (cachedClient) {
        return cachedClient;
    }

    const client = new MongoClient(MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });

    await client.connect();
    cachedClient = client;
    return client;
}

module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    try {
        const client = await connectToDatabase();
        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        if (req.method === 'GET') {
            // Get all ads
            const ads = await collection.find({}).toArray();
            res.status(200).json({
                success: true,
                ads: ads
            });
        } else if (req.method === 'POST') {
            // Create new ad
            const result = await collection.insertOne(req.body);
            res.status(201).json({
                success: true,
                id: result.insertedId
            });
        } else if (req.method === 'PUT') {
            // Update ad
            const { id } = req.query;
            const result = await collection.updateOne(
                { _id: new ObjectId(id) },
                { $set: req.body }
            );
            res.status(200).json({
                success: true,
                modifiedCount: result.modifiedCount
            });
        } else if (req.method === 'DELETE') {
            // Delete ad
            const { id } = req.query;
            const result = await collection.deleteOne(
                { _id: new ObjectId(id) }
            );
            res.status(200).json({
                success: true,
                deletedCount: result.deletedCount
            });
        } else {
            res.status(405).json({
                success: false,
                error: 'Method not allowed'
            });
        }
    } catch (error) {
        console.error('MongoDB error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
