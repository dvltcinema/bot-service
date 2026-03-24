import { Markup, Telegraf } from "telegraf";
import { type TelegrafContext } from "@/shared/intefaces";

export function registerStartHandler(bot: Telegraf<TelegrafContext>) {
  bot.start(async (ctx) => {
    const sessionId = ctx.startPayload;
    if (!sessionId) {
      return ctx.reply("Вітаю! Щоб продовжити будь-ласка авторизуйтесь на сайті!", Markup.inlineKeyboard(
        [[
          Markup.button.url("Авторизуватися", "https://dvltcinema.com/auth/login"),
        ]]
      ));
    }
    ctx.session.id = sessionId;

    await ctx.reply("Для завершення реєстрації надішліть свій номер телефону",
      Markup.keyboard([[
        Markup.button.contactRequest("Поширити номер")
      ]]));


  });

}