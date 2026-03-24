import { Telegraf } from "telegraf";
import { registerStartHandler } from "@/modules/bot/handlers/start-handler";
import { TelegrafContext } from "@/shared/intefaces";
import { registerContactHandler } from "@/modules/bot/handlers/contact.handler";

export function registerBotHandlers(bot: Telegraf<TelegrafContext>) {
  registerStartHandler(bot);
  registerContactHandler(bot);
}