import express from "express";
import type { Express, Request, Response } from "express";

export const app: Express = express();

app.get(
  "/",
  (req: Request, res: Response<{ status: number; message: string }>): void => {
    res
      .status(200)
      .json({ status: 200, message: "Welcome to Library Management System" });
  },
);
