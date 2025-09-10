 import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { ApiError } from "./utils/ApiError.js";

// Import routes
import userRoutes from "./Routes/user.routes.js";
 

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true,
}));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

// Health check (only once)
app.get("/health", (req, res) => res.status(200).json({ status: "OK" }));

// Mount routes
app.use("/user", userRoutes);


 
// 404 handler (optional but recommended)
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});



// ✅ Global error middleware (must come after all routes)
app.use((err, req, res, next) => {
  console.error(err); // log for dev/prod

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors || [],
      data: err.data || null,
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
  }

  // fallback for unknown errors
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    errors: [],
    data: null,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

export { app };
