import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());


// Health Check Route
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Backend Running Successfully",
  });
});

export default app;
