import * as dotenv from 'dotenv'
import * as process from "node:process";

dotenv.config();

export const CONFIG = {
  BOT_TOKEN: process.env.BOT_TOKEN ?? "",
  AUTH_GRPC_URL: process.env.AUTH_GRPC_URL ?? ""
}