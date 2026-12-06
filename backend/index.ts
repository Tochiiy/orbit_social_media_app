// Entry point (Express + HTTP/Socket server)
import express, { Request, Response } from "express";
import dotenv from "dotenv";
import connectDb from "./config/db";

dotenv.config();

const app = express();
const port: number | string = process.env.PORT || 5000;

app.get("/", (req: Request, res: Response) => {
  res.send("hello");
});

app.listen(port, () => {
    connectDb()
  console.log("server started");
});