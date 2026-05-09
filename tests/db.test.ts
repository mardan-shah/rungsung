import { beforeEach, describe, expect, test, mock } from "bun:test";

const envState = {
  mongodbUri: "mongodb://example.test:27017",
  mongodbDbName: "rungsang-test",
};

let connectBehavior: (uri: string, options: Record<string, unknown>) => Promise<unknown>;
const connectCalls: Array<{ uri: string; options: Record<string, unknown> }> = [];

mock.module("@/lib/env", () => ({
  env: envState,
}));

mock.module("mongoose", () => ({
  default: {
    connect: (uri: string, options: Record<string, unknown>) => {
      connectCalls.push({ uri, options });
      return connectBehavior(uri, options);
    },
  },
}));

const { connectToDatabase } = await import("../lib/db");

function resetDbCache() {
  if (globalThis.__mongooseCache__) {
    globalThis.__mongooseCache__.connection = null;
    globalThis.__mongooseCache__.promise = null;
  }
}

describe("connectToDatabase", () => {
  beforeEach(() => {
    envState.mongodbUri = "mongodb://example.test:27017";
    envState.mongodbDbName = "rungsang-test";
    connectCalls.length = 0;
    resetDbCache();
    connectBehavior = async () => ({ kind: "mock-connection" });
  });

  test("throws when MONGODB_URI is missing", async () => {
    envState.mongodbUri = undefined as unknown as string;

    await expect(connectToDatabase()).rejects.toThrow(
      "Missing required environment variable: MONGODB_URI",
    );
    expect(connectCalls).toHaveLength(0);
  });

  test("reuses the cached mongoose connection after the first successful connect", async () => {
    const first = await connectToDatabase();
    const second = await connectToDatabase();

    expect(first).toBe(second);
    expect(connectCalls).toHaveLength(1);
    expect(connectCalls[0]).toEqual({
      uri: "mongodb://example.test:27017",
      options: {
        dbName: "rungsang-test",
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      },
    });
  });

  test("clears the cached promise after a failed connection so a later retry can succeed", async () => {
    let attempt = 0;
    connectBehavior = async () => {
      attempt += 1;

      if (attempt === 1) {
        throw new Error("temporary connection failure");
      }

      return { kind: "recovered-connection" };
    };

    await expect(connectToDatabase()).rejects.toThrow("temporary connection failure");
    const recovered = await connectToDatabase();

    expect(recovered).toEqual({ kind: "recovered-connection" });
    expect(connectCalls).toHaveLength(2);
  });
});
