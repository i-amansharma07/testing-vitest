//https://app.100xdevs.com/courses/3/309/318
import express from "express";
import { z } from "zod";
import { prisma } from "./db";

export const app = express();
app.use(express.json());

const sumInput = z.object({
  a: z.number(),
  b: z.number(),
});

app.post("/sum", async (req, res) => {
  try {
    const parseInput = sumInput.safeParse(req.body);

    if (!parseInput.success) {
      return res.status(411).json({
        msg: "Invalid inputs",
      });
    }

    if (!parseInput.data?.a || !parseInput.data.b) {
      return res.status(400).json({
        msg: "bad input",
      });
    }

    const sum = parseInput.data.a + parseInput.data.b;

    const dbReq = await prisma.sum.create({
      data: {
        a: parseInput.data.a,
        b: parseInput.data.b,
        result: sum,
      },
    });


    const x = 10;

    return res.status(200).json({
      answer: sum,
      id: dbReq.id,
    });
  } catch (error: any) {
    console.error(error?.message);
    return res.status(500);
  }
});
