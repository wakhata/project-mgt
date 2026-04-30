import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { clerkMiddleware } from '@clerk/express';

const app = express();

app.use(clerkMiddleware());
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => res.send("Server is live"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));