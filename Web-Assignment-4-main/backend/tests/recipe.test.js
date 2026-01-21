require('dotenv').config();
const request = require("supertest");
const app = require("../app");
const mongoose = require("mongoose");
const Recipe = require("../models/Recipe");
const User = require("../models/User");

let token;
jest.setTimeout(30000);

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  // Create admin user for testing
  const admin = await User.create({
    name: "Admin",
    email: "admin@test.com",
    password: "123456",
    role: "admin",
  });

  // Login admin to get JWT
  const res = await request(app)
    .post("/api/auth/login")
    .send({ email: "admin@test.com", password: "123456" });

  token = res.body.token;
});

afterAll(async () => {
  if (mongoose.connection.db) {
    await mongoose.connection.db.dropDatabase(); // drops only the test DB
  }
  await mongoose.connection.close();
});

describe("Recipe API", () => {
  let recipeId;

  test("POST /api/recipes - create recipe", async () => {
    const res = await request(app)
      .post("/api/recipes")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Test Recipe", description: "Test description" });

    expect(res.statusCode).toBe(201);
    expect(res.body.data.title).toBe("Test Recipe");
    recipeId = res.body.data._id;
  });

  test("PATCH /api/recipes/:id - update recipe", async () => {
    const res = await request(app)
      .patch(`/api/recipes/${recipeId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ description: "Updated description" });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.description).toBe("Updated description");
  });
});

console.log("Test DB URI:", process.env.MONGO_URI_TEST);
console.log("Connected to Test DB");