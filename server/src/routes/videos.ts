import { Router } from "express";
import videos from "../data/videos.json";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ success: true, data: videos, message: "Videos fetched" });
});

export default router;
