import { MongoClient } from 'mongodb';

let dbInstance;
let client;

export async function getDb() {
    if (dbInstance) {
        return dbInstance;
    }

    const uri = process.env.MONGODB_URI;
    if (!uri || uri === 'your_mongodb_connection_string_here') {
        throw new Error('Set MONGODB_URI in .env before using the MongoDB API.');
    }

    const dbName = process.env.MONGODB_DB_NAME || 'website_db';
    client = client || new MongoClient(uri);
    await client.connect();
    dbInstance = client.db(dbName);
    return dbInstance;
}
