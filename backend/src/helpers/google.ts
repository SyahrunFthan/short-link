import dotenv from "dotenv";
import { google } from "googleapis";
dotenv.config();

const clientId = process.env.CLIENT_ID!;
const clientSecret = process.env.CLIENT_SECRET!;

const scopes = [
  "https://www.googleapis.com/auth/userinfo.profile",
  "https://www.googleapis.com/auth/userinfo.email",
];

export const auth2Client = new google.auth.OAuth2(
  clientId,
  clientSecret,
  "http://localhost:3000/auth/google/callback",
);

export const authorizationAuthUrl = auth2Client.generateAuthUrl({
  access_type: "offline",
  scope: scopes,
  include_granted_scopes: true,
});
