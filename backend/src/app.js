import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import userRoutes from "./routes/user.routes.js";
import memoryRoutes from "./routes/memory.routes.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/users",userRoutes);
app.use("/api/v1/memories",memoryRoutes);

export default app;