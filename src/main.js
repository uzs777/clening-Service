import express from 'express';
import { config } from 'dotenv';
config();

import { connectDB } from './config/db.js';
const app = express();
const PORT = Number(process.env.PORT);

app.use(express.json());

await connectDB();


app.listen(PORT, () => console.log('server running on port', PORT));