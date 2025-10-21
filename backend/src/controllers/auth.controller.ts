import bcrypt from "bcryptjs";
import "dotenv/config";
import { RequestHandler } from "express";
import { google } from "googleapis";
import { auth2Client } from "helpers/google";
import jwt from "jsonwebtoken";
import { MyJwtPayload } from "middlewares/verifyToken.middleware";
import User from "models/user.model";

export const auth: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ email: res.__("auth.auth_fail") });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ email: res.__("auth.auth_fail") });

    const data = {
      id: user.id,
      email: user.email,
      username: user.username,
      email_verified_at: user.email_verified_at,
      is_active: user.is_active,
      role_access: user.role_access,
      created_at: user.createdAt,
      updated_at: user.updatedAt,
    };

    const accessToken = jwt.sign({ user: data }, process.env.ACCESS_TOKEN!, { expiresIn: "15m" });
    const refreshToken = jwt.sign({ user: data }, process.env.REFRESH_TOKEN!, { expiresIn: "1d" });

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      secure: false,
    });

    return res.status(200).json({ accessToken, user: data });
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: res.__("message.auth_fail") });
  }
};

export const refreshToken: RequestHandler = async (req, res) => {
  const refreshToken = req.cookies.refresh_token;
  if (!refreshToken) return res.sendStatus(401);

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN!) as MyJwtPayload;
    const userId = decoded.user?.id;

    const user = await User.findByPk(userId);
    if (!user) return res.sendStatus(403);

    const accessToken = jwt.sign({ user }, process.env.ACCESS_TOKEN!, { expiresIn: "15m" });
    return res.status(200).json({ accessToken, user });
  } catch (error) {
    return res.status(403).json({ message: res.__("message.refresh_token_fail") });
  }
};

export const logout: RequestHandler = async (req, res) => {
  try {
    const refreshToken = req.cookies.refresh_token;
    if (!refreshToken) return res.sendStatus(401);

    res.clearCookie("refresh_token");
    return res.status(200).json({ message: res.__("message.logout_success") });
  } catch (error) {
    return res.status(403).json({ message: res.__("message.logout_fail") });
  }
};

export const authGoogle: RequestHandler = async (req, res) => {
  try {
    const { code } = req.query;
    const { tokens } = await auth2Client.getToken(code as string);

    auth2Client.setCredentials(tokens);

    const auth2 = google.oauth2({
      auth: auth2Client,
      version: "v2",
    });

    const { data } = await auth2.userinfo.get();

    if (!data.email || !data.name)
      return res.status(400).json({ message: res.__("auth.not_found_user") });

    const password = process.env.DEFAULT_PASSWORD!;
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, salt);

    const [user, _created] = await User.findOrCreate({
      where: { email: data.email },
      defaults: {
        username: data.name,
        email: data.email,
        email_verified_at: new Date(),
        password: hashPassword,
        is_active: true,
        role_access: 1,
      },
    });

    const userData = {
      id: user.id,
      email: user.email,
      username: user.username,
      email_verified_at: user.email_verified_at,
      is_active: user.is_active,
      role_access: user.role_access,
      created_at: user.createdAt,
      updated_at: user.updatedAt,
    };

    const accessToken = jwt.sign({ user: userData }, process.env.ACCESS_TOKEN!, {
      expiresIn: "15m",
    });
    const refreshToken = jwt.sign({ user: userData }, process.env.REFRESH_TOKEN!, {
      expiresIn: "1d",
    });

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      secure: false,
    });

    return res.redirect(
      `${process.env.APP_URL}/auth-success?token=${accessToken}&email=${data.email}`,
    );
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: res.__("message.auth_fail") });
  }
};
