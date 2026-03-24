import { createBot } from "@/modules/bot/bot.factory";
import * as process from "node:process";

export function bootstrap() {
  try {
    const bot = createBot();

    bot.launch();

    console.log("🚀 Telegram bot started")
  } catch (error) {
    console.error("Failed to start bot: ", error);
    process.exit(1);
  }
}

bootstrap();