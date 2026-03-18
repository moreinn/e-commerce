import Redis from "ioredis";
import "./env.js";

export const redis = new Redis(process.env.UPSTASH_REDIS_URL);
