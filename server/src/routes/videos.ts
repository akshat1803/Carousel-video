import { Router } from "express";
import videos from "../data/videos.json";

const router = Router();

const isProd = process.env.NODE_ENV === "production";

router.get("/", (_req, res) => {
  const data = (videos as any[]).map((v) => ({
    ...v,
    url: isProd && v.cdnUrl ? v.cdnUrl : v.url,
  }));
  res.json({ success: true, data, message: "Videos fetched" });
});

export default router;
