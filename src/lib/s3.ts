import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

const s3Client = new S3Client({
  endpoint: process.env.DO_SPACES_ENDPOINT,
  region: process.env.DO_SPACES_REGION || "nyc3",
  credentials: {
    accessKeyId: process.env.DO_SPACES_ACCESS_KEY || "",
    secretAccessKey: process.env.DO_SPACES_SECRET_KEY || "",
  },
  forcePathStyle: false,
});

export async function uploadToSpaces(
  file: Buffer,
  fileName: string,
  contentType: string
): Promise<string> {
  const bucket = process.env.DO_SPACES_BUCKET || "";
  const key = `properties/${Date.now()}-${fileName}`;

  await s3Client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: file,
      ContentType: contentType,
      ACL: "public-read",
    })
  );

  const endpoint = process.env.DO_SPACES_ENDPOINT || "";
  const cdnUrl = endpoint.replace("https://", `https://${bucket}.`);
  return `${cdnUrl}/${key}`;
}

export async function deleteFromSpaces(url: string): Promise<void> {
  const bucket = process.env.DO_SPACES_BUCKET || "";
  const endpoint = process.env.DO_SPACES_ENDPOINT || "";
  const cdnUrl = endpoint.replace("https://", `https://${bucket}.`);

  const key = url.replace(`${cdnUrl}/`, "");

  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    })
  );
}

export { s3Client };
