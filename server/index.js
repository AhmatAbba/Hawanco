import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { getDb } from './db.js';
import { ObjectId } from 'mongodb';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const port = Number(process.env.API_PORT || 4000);
const collectionName = process.env.MONGODB_COLLECTION_TODOS || 'todos';

app.use(cors());
app.use(express.json());

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, 'uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

app.get('/health', (_req, res) => {
    res.json({ ok: true });
});

app.post('/api/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    const file_url = `http://localhost:${port}/uploads/${req.file.filename}`;
    res.json({ file_url });
});


app.get('/api/products', async (_req, res) => {
    try {
        const db = await getDb();
        const products = await db.collection('products').find({}).toArray();
        // Convert _id to id to match frontend expectation
        const formatted = products.map(p => ({ ...p, id: p._id.toString() }));
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const db = await getDb();
        const product = await db.collection('products').findOne({ _id: new ObjectId(req.params.id) });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json({ ...product, id: product._id.toString() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/products', async (req, res) => {
    try {
        const db = await getDb();
        const doc = { ...req.body, created_date: new Date() };
        const result = await db.collection('products').insertOne(doc);
        res.status(201).json({ ...doc, id: result.insertedId.toString() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/products/:id', async (req, res) => {
    try {
        const db = await getDb();
        const { id, _id, ...updateData } = req.body;
        await db.collection('products').updateOne({ _id: new ObjectId(req.params.id) }, { $set: updateData });
        res.json({ ...updateData, id: req.params.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/products/:id', async (req, res) => {
    try {
        const db = await getDb();
        await db.collection('products').deleteOne({ _id: new ObjectId(req.params.id) });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Categories endpoints
app.get('/api/categories', async (_req, res) => {
    try {
        const db = await getDb();
        const categories = await db.collection('categories').find({}).toArray();
        const formatted = categories.map(c => ({ ...c, id: c._id.toString() }));
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/categories/:id', async (req, res) => {
    try {
        const db = await getDb();
        const category = await db.collection('categories').findOne({ _id: new ObjectId(req.params.id) });
        if (!category) return res.status(404).json({ error: 'Category not found' });
        res.json({ ...category, id: category._id.toString() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/categories', async (req, res) => {
    try {
        const db = await getDb();
        const doc = { ...req.body, created_date: new Date() };
        const result = await db.collection('categories').insertOne(doc);
        res.status(201).json({ ...doc, id: result.insertedId.toString() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/categories/:id', async (req, res) => {
    try {
        const db = await getDb();
        const { id, _id, ...updateData } = req.body;
        await db.collection('categories').updateOne({ _id: new ObjectId(req.params.id) }, { $set: updateData });
        res.json({ ...updateData, id: req.params.id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/categories/:id', async (req, res) => {
    try {
        const db = await getDb();
        await db.collection('categories').deleteOne({ _id: new ObjectId(req.params.id) });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Mongo API listening on http://127.0.0.1:${port}`);
});
