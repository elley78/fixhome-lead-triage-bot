import logging

from aiogram import Bot

from config import MANAGER_CHAT_ID, MASTERS_GROUP_CHAT_ID, TELEGRAM_BOT_TOKEN

logger = logging.getLogger(__name__)

bot = Bot(token=TELEGRAM_BOT_TOKEN)


def format_lead(lead: dict, source: str) -> str:
    lines = [f"Источник: {source}"]
    if lead.get("name"):
        lines.append(f"Имя: {lead['name']}")
    lines.append(f"Контакт: {lead['contact']}")
    lines.append(f"Услуга: {lead['service_type']}")
    lines.append(f"Оценка лида: {lead['lead_quality']}")
    lines.append(f"Описание: {lead['summary']}")
    return "\n".join(lines)


async def notify_lead(lead: dict, source: str) -> None:
    text = format_lead(lead, source)

    if lead["urgency"] == "Emergency":
        await bot.send_message(MASTERS_GROUP_CHAT_ID, f"🚨 СРОЧНАЯ ЗАЯВКА\n\n{text}")
    else:
        await bot.send_message(MANAGER_CHAT_ID, f"Новая заявка\n\n{text}")
