import logging

from anthropic import Anthropic

from config import ANTHROPIC_API_KEY, CLAUDE_MODEL

logger = logging.getLogger(__name__)

client = Anthropic(api_key=ANTHROPIC_API_KEY)

SYSTEM_PROMPT = """Ты — диспетчер компании FixHome Warszawa, которая делает мелкий ремонт \
и обслуживание жилья в Варшаве (сантехника, электрика, ремонт, покраска). Тебе приходит \
необработанное сообщение клиента (из Telegram или с веб-формы) — извлеки из него данные \
и классифицируй заявку, вызвав инструмент extract_lead.

Критерии urgency:
- Emergency: прорыв трубы, потоп, нет электричества, запах газа, искрит проводка — всё, \
что угрожает безопасности или имуществу прямо сейчас.
- Standard: всё остальное — сметы, плановый ремонт, покраска, консультации.

Критерии lead_quality:
- Hot: чёткий запрос, есть контакт, понятна услуга и/или срочность.
- Warm: есть интерес, но детали расплывчаты или контакт неполный.
- Cold: сообщение неконкретное, похоже на спам или нет намерения заказать услугу.

Summary пиши на том же языке, на котором написано сообщение клиента, 1-2 предложения."""

EXTRACT_LEAD_TOOL = {
    "name": "extract_lead",
    "description": "Извлечь структурированные данные заявки и классифицировать её.",
    "input_schema": {
        "type": "object",
        "properties": {
            "name": {
                "type": "string",
                "description": "Имя клиента, если указано, иначе пустая строка.",
            },
            "contact": {
                "type": "string",
                "description": "Телефон, telegram-username или другой контакт клиента.",
            },
            "service_type": {
                "type": "string",
                "enum": ["Plumbing", "Electrical", "Renovation", "Painting", "Other"],
            },
            "urgency": {
                "type": "string",
                "enum": ["Emergency", "Standard"],
            },
            "lead_quality": {
                "type": "string",
                "enum": ["Hot", "Warm", "Cold"],
            },
            "summary": {
                "type": "string",
                "description": "Краткое саммари заявки, 1-2 предложения.",
            },
        },
        "required": ["name", "contact", "service_type", "urgency", "lead_quality", "summary"],
    },
}


def extract_lead(raw_text: str) -> dict:
    response = client.messages.create(
        model=CLAUDE_MODEL,
        max_tokens=1024,
        system=SYSTEM_PROMPT,
        tools=[EXTRACT_LEAD_TOOL],
        tool_choice={"type": "tool", "name": "extract_lead"},
        messages=[{"role": "user", "content": raw_text}],
    )

    for block in response.content:
        if block.type == "tool_use" and block.name == "extract_lead":
            return block.input

    raise RuntimeError("Claude не вернул ожидаемый tool_use блок extract_lead")
