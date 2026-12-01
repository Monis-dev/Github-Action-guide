import { describe, test, expect } from "@jest/globals";
import request from "supertest";
import app from "./app.js";

describe("API Endpoint", () => {
  test("Test 1", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "OK-Automated Deploy Works" });
  });
  test("Test 2", async () => {
    const res = await request(app).get("/calculate?a=5&b=7");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 12 });
  });
  test("Test 3", async () => {
    const res = await request(app).get("/calculate?a=5&b=hello");
    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ status: "Unable to estabilish connection" });
  });
});
