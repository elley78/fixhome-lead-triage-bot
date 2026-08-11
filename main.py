import logging

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from airtable_client import create_lead
from lead_classifier import extract_lead
from notifier import notify_lead

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="FixHome Bot — Lead Triage")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["POST"],
    allow_headers=["*"],
)


class LeadSubmission(BaseModel):
    name: str | None = None
    contact: str
    service_type: str | None = None
    description: str
    urgency_hint: str | None = None


def build_raw_text(lead: LeadSubmission) -> str:
    lines = []
    if lead.name:
        lines.append(f"Имя: {lead.name}")
    lines.append(f"Контакт: {lead.contact}")
    if lead.service_type:
        lines.append(f"Тип услуги (выбрано клиентом): {lead.service_type}")
    lines.append(f"Описание: {lead.description}")
    if lead.urgency_hint:
        lines.append(f"Срочность (по мнению клиента): {lead.urgency_hint}")
    return "\n".join(lines)


@app.post("/submit-lead")
async def submit_lead(lead: LeadSubmission):
    raw_text = build_raw_text(lead)

    try:
        classified = extract_lead(raw_text)
    except Exception:
        logger.exception("Не удалось классифицировать заявку через Claude API")
        raise HTTPException(status_code=500, detail="Не удалось обработать заявку")

    try:
        record_id = create_lead(classified, source="Website")
    except Exception:
        logger.exception("Не удалось записать заявку в Airtable")
        raise HTTPException(status_code=500, detail="Не удалось сохранить заявку")

    logger.info("Заявка сохранена: record_id=%s urgency=%s", record_id, classified["urgency"])

    try:
        await notify_lead(classified, source="Website")
    except Exception:
        logger.exception("Заявка сохранена, но не удалось отправить Telegram-уведомление")

    return {
        "status": "success",
        "urgency": classified["urgency"],
        "lead_quality": classified["lead_quality"],
        "message": "Заявка принята, мастер скоро свяжется с вами."
        if classified["urgency"] == "Emergency"
        else "Заявка принята, мы свяжемся с вами в ближайшее время.",
    }
