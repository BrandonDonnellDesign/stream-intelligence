import { Worker } from "bullmq";
import IORedis from "ioredis";
const connection = process.env.REDIS_URL ? new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null }) : null;
if (!connection) console.info("[worker] REDIS_URL is not configured; worker is idle.");
else {
  const worker = new Worker("platform-ingestion", async job => {
    // Platform-specific ingestion handlers will be registered here.
    console.info(`[worker] received ${job.name}`, job.data);
  }, { connection });
  worker.on("completed", job => console.info(`[worker] completed ${job.id}`));
  worker.on("failed", (job, error) => console.error(`[worker] failed ${job?.id}`, error));
}
