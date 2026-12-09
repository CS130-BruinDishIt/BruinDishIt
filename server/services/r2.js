import { S3Client } from "@aws-sdk/client-s3";

// Upload images to Cloudflare R2
const r2 = new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID, // like a username for R2
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY, // like a password for R2
    },
});

export default r2;