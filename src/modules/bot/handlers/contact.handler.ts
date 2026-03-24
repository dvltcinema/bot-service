import { type TelegrafContext } from "@/shared/intefaces";
import { type Telegraf } from "telegraf";
import { TelegramCompleteRequest, TelegramCompleteResponse } from "@dvltcinema/contracts/gen/ts/auth";
import { authClient } from "@/infrastructure/grpc/auth.client";
import { callUnary } from "@/shared/utils";

export function registerContactHandler(bot: Telegraf<TelegrafContext>) {

  bot.on("contact", async (ctx) => {
    const phone = ctx.message.contact.phone_number;
    if (!ctx.chat.id || !ctx.session.id) {
      return ctx.reply("Сталася помилка. Будь ласка поверніться на сайт")
    }

    const request: TelegramCompleteRequest = {
      sessionId: ctx.session.id,
      phone
    }

    const { sessionId } = await callUnary<TelegramCompleteResponse>(authClient.telegramComplete.bind(authClient),request);

    await ctx.reply("Реєстрація успішна!", {
      reply_markup: {
        inline_keyboard: [[
          {
            text: "Повернутися на сайт",
            url: `https://dvltcinema.com/auth/tg-finalize?sessionId=${sessionId}`
          },
        ]],
        remove_keyboard: true
      }
    })

  })
}