import { beforeEach, describe, expect, test, mock } from "bun:test";

const envState = {
  s3Endpoint: "https://storage.example.com/rungsang-assets",
  s3BucketName: "rungsang-assets",
  s3AccessKeyId: "access-key",
  s3SecretAccessKey: "secret-key",
  s3PublicUrl: "https://cdn.example.com",
};

const sendCalls: unknown[] = [];

class PutObjectCommand {
  input: Record<string, unknown>;

  constructor(input: Record<string, unknown>) {
    this.input = input;
  }
}

class DeleteObjectCommand {
  input: Record<string, unknown>;

  constructor(input: Record<string, unknown>) {
    this.input = input;
  }
}

class S3Client {
  config: Record<string, unknown>;

  constructor(config: Record<string, unknown>) {
    this.config = config;
  }

  send(command: unknown) {
    sendCalls.push(command);
    return Promise.resolve({ ok: true });
  }
}

mock.module("@/lib/env", () => ({
  env: envState,
}));

mock.module("node:crypto", () => ({
  randomUUID: () => "fixed-uuid",
}));

mock.module("@aws-sdk/client-s3", () => ({
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
}));

const {
  buildObjectKey,
  deleteObject,
  getPublicImageUrl,
  hasS3Config,
  uploadPublicImage,
} = await import("../lib/r2");

describe("r2 helpers", () => {
  beforeEach(() => {
    envState.s3Endpoint = "https://storage.example.com/rungsang-assets";
    envState.s3BucketName = "rungsang-assets";
    envState.s3AccessKeyId = "access-key";
    envState.s3SecretAccessKey = "secret-key";
    envState.s3PublicUrl = "https://cdn.example.com";
    sendCalls.length = 0;
  });

  test("buildObjectKey preserves folder segments while slugifying names", () => {
    const key = buildObjectKey("products/custom pieces", "Bridal Dress.WEBP");

    expect(key).toBe("products/custom-pieces/bridal-dress-fixed-uuid.webp");
  });

  test("hasS3Config requires the full public and credential config", () => {
    expect(hasS3Config()).toBe(true);

    envState.s3PublicUrl = undefined as unknown as string;
    expect(hasS3Config()).toBe(false);
  });

  test("uploadPublicImage uploads to the configured bucket and returns the public URL", async () => {
    const result = await uploadPublicImage({
      buffer: Buffer.from("image-bytes"),
      contentType: "image/webp",
      filename: "Lookbook Hero.png",
      folder: "site/home",
    });

    expect(result).toEqual({
      key: "site/home/lookbook-hero-fixed-uuid.png",
      url: "https://cdn.example.com/site/home/lookbook-hero-fixed-uuid.png",
    });
    expect(sendCalls).toHaveLength(1);
    expect((sendCalls[0] as PutObjectCommand).input).toEqual({
      Bucket: "rungsang-assets",
      Key: "site/home/lookbook-hero-fixed-uuid.png",
      Body: Buffer.from("image-bytes"),
      ContentType: "image/webp",
    });
  });

  test("getPublicImageUrl normalizes a bare host into an https URL", () => {
    envState.s3PublicUrl = "s3.rungsang.com";

    expect(getPublicImageUrl("products/item.webp")).toBe(
      "https://s3.rungsang.com/products/item.webp",
    );
  });

  test("deleteObject is a no-op without S3 config and sends a delete command when configured", async () => {
    envState.s3AccessKeyId = undefined as unknown as string;
    await deleteObject("products/item.webp");
    expect(sendCalls).toHaveLength(0);

    envState.s3AccessKeyId = "access-key";
    await deleteObject("products/item.webp");
    expect(sendCalls).toHaveLength(1);
    expect((sendCalls[0] as DeleteObjectCommand).input).toEqual({
      Bucket: "rungsang-assets",
      Key: "products/item.webp",
    });
  });

  test("getPublicImageUrl throws when NEXT_PUBLIC_S3_URL is missing", () => {
    envState.s3PublicUrl = undefined as unknown as string;

    expect(() => getPublicImageUrl("products/item.webp")).toThrow(
      "Missing required environment variable: NEXT_PUBLIC_S3_URL",
    );
  });
});
