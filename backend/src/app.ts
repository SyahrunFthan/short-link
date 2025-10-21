import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import rateLimit from "express-rate-limit";
import i18n from "i18n";
import path from "path";
dotenv.config();

import { authorizationAuthUrl } from "helpers/google";
import AuthRouter from "routers/auth.router";
import UserRouter from "routers/user.router";
import db from "./configs/database";
// import createModel from "./models/user.model";

const app = express();
const port = process.env.PORT || 3000;

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: "Too many requests from this IP, please try again later",
});

try {
  db.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.log(error);
}

i18n.configure({
  locales: ["error_messages"],
  defaultLocale: "error_messages",
  directory: path.join(__dirname, "messages"),
  objectNotation: true,
});

app.use(express.json());
app.use(cookieParser());
app.use(limiter);
app.use(
  cors({
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    origin: process.env.APP_URL!,
  }),
);
app.use((req, _res, next) => {
  const lang = req.headers["accept-language"] || "id";
  i18n.setLocale(req, lang);
  next();
});
app.use(i18n.init);
app.get("/auth/google", (_req, res) => {
  res.redirect(authorizationAuthUrl);
});

app.use("/auth", AuthRouter);
app.use("/user", UserRouter);

app.listen(port, () => {
  console.log("Server is running on port http://localhost:3000");
});
