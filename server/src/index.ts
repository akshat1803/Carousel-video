import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import videosRouter from "./routes/videos";
import likeRouter from "./routes/like";
import shareRouter from "./routes/share";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? true }));
app.use(express.json());

// Serve local video files as static assets
app.use("/videos", express.static(path.join(__dirname, "../videos")));

app.use("/api/videos", videosRouter);
app.use("/api/like", likeRouter);
app.use("/api/share", shareRouter);

const PORT = process.env.PORT ?? 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
