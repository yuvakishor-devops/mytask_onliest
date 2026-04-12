const request = require("supertest");
const app = require("./app");

describe("Aahar Service", () => {

  test("GET /health should return 200", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
  });

  test("GET /aahar should return message", async () => {
    const res = await request(app).get("/aahar");
    expect(res.text).toContain("aahar service is running");
  });

});
