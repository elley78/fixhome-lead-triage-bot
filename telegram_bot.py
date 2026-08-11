import asyncio
import logging

from aiogram import Bot, Dispatcher
from aiogram.filters import CommandStart
from aiogram.types import ChatMemberUpdated, Message

from airtable_client import create_lead
from config import TELEGRAM_BOT_TOKEN
from lead_classifier import extract_lead
from notifier import notify_lead

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

bot = Bot(token=TELEGRAM_BOT_TOKEN)
dp = Dispatcher()


def build_contact_hint(message: Message) -> str:
    if message.from_user.username:
        return f"@{message.from_user.username}"
    return f"Telegram ID {message.from_user.id} ({message.from_user.full_name})"


@dp.my_chat_member()
async def handle_my_chat_member(update: ChatMemberUpdated) -> None:
    logger.info(
        "Статус бота в чате изменён: chat_id=%s chat_type=%s chat_title=%r new_status=%s",
        update.chat.id, update.chat.type, update.chat.title, update.new_chat_member.status,
    )


@dp.message(CommandStart())
async def handle_start(message: Message) -> None:
    await message.answer(
        "Здравствуйте! Опишите проблему — я передам заявку мастеру.\n"
        "Например: «Прорвало трубу под раковиной на кухне, вода на полу»."
    )


@dp.message()
async def handle_lead_message(message: Message) -> None:
    logger.info("Входящее Telegram-сообщение: chat_id=%s chat_type=%s", message.chat.id, message.chat.type)

    if not message.text:
        await message.answer("Пожалуйста, опишите проблему текстом.")
        return

    raw_text = f"Telegram-контакт клиента: {build_contact_hint(message)}\n{message.text}"

    try:
        classified = extract_lead(raw_text)
    except Exception:
        logger.exception("Не удалось классифицировать сообщение из Telegram")
        await message.answer("Не удалось обработать заявку, попробуйте ещё раз чуть позже.")
        return

    try:
        record_id = create_lead(classified, source="Telegram")
    except Exception:
        logger.exception("Не удалось записать заявку в Airtable")
        await message.answer("Не удалось сохранить заявку, попробуйте ещё раз чуть позже.")
        return

    logger.info("Заявка из Telegram сохранена: record_id=%s urgency=%s", record_id, classified["urgency"])

    try:
        await notify_lead(classified, source="Telegram")
    except Exception:
        logger.exception("Заявка сохранена, но не удалось отправить Telegram-уведомление")

    if classified["urgency"] == "Emergency":
        await message.answer("Заявка принята как срочная — мастер получит сигнал немедленно.")
    else:
        await message.answer("Заявка принята, мы свяжемся с вами в ближайшее время.")


async def main() -> None:
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
