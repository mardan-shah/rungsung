import { PutObjectCommand, DeleteObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
import { buildPublicImageUrl, slugify } from "@/lib/common";
import { env } from "@/lib/env";

function sanitizeEndpoint(endpoint: string) {
  const trimmed = endpoint.trim().replace(/\/+$/, "");

  if (!trimmed) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);

    if (env.s3BucketName && url.pathname.replace(/^\/+|\/+$/g, "") === env.s3BucketName) {
      url.pathname = "";
    }

    return url.toString().replace(/\/+$/, "");
  } catch {
    return trimmed;
  }
}

function getS3Client() {
  if (
    !env.s3Endpoint ||
    !env.s3BucketName ||
    !env.s3AccessKeyId ||
    !env.s3SecretAccessKey
  ) {
    return null;
  }

  return new S3Client({
    endpoint: sanitizeEndpoint(env.s3Endpoint),
    region: "auto",
    forcePathStyle: true,
    credentials: {
      accessKeyId: env.s3AccessKeyId,
      secretAccessKey: env.s3SecretAccessKey,
    },
  });
}

export function hasS3Config() {
  return Boolean(
    env.s3Endpoint &&
      env.s3BucketName &&
      env.s3AccessKeyId &&
      env.s3SecretAccessKey &&
      env.s3PublicUrl,
  );
}

export function buildObjectKey(folder: string, filename: string) {
  const extensionMatch = filename.toLowerCase().match(/\.[a-z0-9]+$/);
  const extension = extensionMatch?.[0] ?? ".bin";
  const baseName = filename.replace(/\.[^.]+$/, "") || "asset";
  const normalizedFolder = folder
    .split(/[\\/]+/)
    .map((segment) => slugify(segment))
    .filter(Boolean)
    .join("/");
  const fileName = `${slugify(baseName)}-${randomUUID()}${extension}`;

  return normalizedFolder ? `${normalizedFolder}/${fileName}` : fileName;
}

export function getPublicImageUrl(key: string) {
  if (!env.s3PublicUrl) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_S3_URL");
  }

  return buildPublicImageUrl(env.s3PublicUrl, key);
}

export async function uploadPublicImage({
  buffer,
  contentType,
  filename,
  folder,
}: {
  buffer: Buffer;
  contentType: string;
  filename: string;
  folder: string;
}) {
  const client = getS3Client();

  if (!client || !env.s3BucketName) {
    throw new Error("S3 storage is not configured.");
  }

  const key = buildObjectKey(folder, filename);

  await client.send(
    new PutObjectCommand({
      Bucket: env.s3BucketName,
      Key: key,
      Body: buffer,
      ContentType: contentType,
    }),
  );

  return {
    key,
    url: getPublicImageUrl(key),
  };
}

export async function deleteObject(key: string) {
  const client = getS3Client();

  if (!client || !env.s3BucketName) {
    return;
  }

  await client.send(
    new DeleteObjectCommand({
      Bucket: env.s3BucketName,
      Key: key,
    }),
  );
}
