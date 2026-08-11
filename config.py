import os

from dotenv import load_dotenv

load_dotenv()

ANTHROPIC_API_KEY = os.environ["ANTHROPIC_API_KEY"]
AIRTABLE_API_KEY = os.environ["AIRTABLE_API_KEY"]
AIRTABLE_BASE_ID = os.environ["AIRTABLE_BASE_ID"]
TELEGRAM_BOT_TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]

# Куда слать внутренние уведомления о заявках (не путать с ответом клиенту)
MASTERS_GROUP_CHAT_ID = int(os.environ["MASTERS_GROUP_CHAT_ID"])
MANAGER_CHAT_ID = int(os.environ["MANAGER_CHAT_ID"])

AIRTABLE_TABLE_NAME = "Leads"

CLAUDE_MODEL = "claude-haiku-4-5-20251001"
