import { session, Telegraf } from "telegraf";
import { CONFIG } from "@/config";
import { registerBotHandlers } from "@/modules/bot/handlers";
import { Session, type TelegrafContext } from "@/shared/intefaces";

export function createBot() {
  const bot = new Telegraf<TelegrafContext>(CONFIG.BOT_TOKEN);

  bot.use(
    session({
        defaultSession: (): Session => ({
          id: undefined,
        })
      }
    )
  );

  registerBotHandlers(bot);

  return bot;
}