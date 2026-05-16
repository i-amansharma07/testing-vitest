import { expect, it, describe, test, vi } from "vitest";
import request from "supertest";
import { app } from "../index.js";
import { prisma } from "../__mocks__/db.js";
//mocking helps us to mock the external service and do not actually call them for testing
//Unit testing : As in unit testing we test a unit which can be a function, peice of logic and all
//we dont need to call external services while performing unit test cases hence we mock them out.

// vi.mock("../db", () => ({
//   prisma: {
//     sum: {
//       create: vi.fn(),
//     },
//   },
// }));

vi.mock("../db");

describe("POST /sum", () => {
  it("Should return the sum of 2 numbers", async () => {
    prisma.sum.create.mockResolvedValue({
      id: 1,
      a: 1,
      b: 1,
      result: 3,
    });

    //added spy on create function of prisma.sum
    vi.spyOn(prisma.sum, "create");

    // we call sum end point with a=1 and b=2
    const res = await request(app).post("/sum").send({ a: 1, b: 2 });

    // now spy will check wether a gets value as 1 and b as 2 or not while 
    // execution of the sum endpoint, using this we can have more precise testing 
    //as if some dev make some wrong changes  of the endpoint then tests will fail
    expect(prisma.sum.create).toHaveBeenCalledWith({
      data: {
        a: 1,
        b: 2,
        result: 3,
      },
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(3);
  });

  it("Should return 411 status code", async () => {
    const res = await request(app).post("/sum").send({ c: 1, d: 2 });

    expect(res.statusCode).toBe(411);
    expect(res.body.msg).toBe("Invalid inputs");
  });
});
