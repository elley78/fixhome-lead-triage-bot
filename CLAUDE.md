# FixHome Bot — AI Lead Triage & Workflow Automation

Демо-проект №3 для портфолио Upwork Тима. Полный план и обоснование выбора — см. `План_Демо3_LeadTriage.md` в этой же папке (прочитай его первым, здесь только техническая выжимка для старта кодинга).

## Легенда

Вымышленная компания **"FixHome Warszawa"** — мелкий ремонт и обслуживание жилья в Варшаве (сантехника, электрика, ремонт, покраска). Заявки приходят в Telegram и через форму на сайте; "горящие" (прорыв трубы, нет света) должны мгновенно долетать до мастеров, обычные — фиксироваться без спешки.

## Архитектура

```
[Telegram-сообщение]        [Веб-форма на сайте]
        \                         /
         v                       v
          [Backend: приём заявки]
                    |
                    v
   [Claude API: извлечение + классификация]
    - имя, контакт, тип услуги
    - срочность: emergency / standard
    - оценка лида: hot / warm / cold
    - краткое саммари
                    |
                    v
           [Запись в Airtable]
                    |
        +-----------+-----------+
        |                       |
    emergency                standard
        |                       |
        v                       v
 [Telegram: мгновенный    [Telegram: обычное
  алерт в группу мастеров] уведомление менеджеру]
```

- **Backend:** Python, FastAPI — единая точка входа для обоих каналов, гоняет запросы через одну и ту же функцию классификации.
- **Telegram-бот:** aiogram.
- **AI:** Claude API, извлечение через tool use (функция `extract_lead` с JSON-схемой полей ниже).
- **Хранилище:** Airtable, REST API через `pyairtable`.
- **Веб-форма:** простой HTML/CSS/JS, POST на backend-эндпоинт.

## Airtable — база уже создана

- Base: **FixHome Warszawa**, таблица **Leads** (Base ID в `.env`, поле `AIRTABLE_BASE_ID`).
- Поля (уже настроены руками в UI, здесь для справки): `Name` (text), `Summary` (long text), `Contact` (text), `Service Type` (single select: Plumbing/Electrical/Renovation/Painting/Other), `Urgency` (single select: Emergency/Standard), `Lead Quality` (single select: Hot/Warm/Cold), `Source` (single select: Telegram/Website), `Timestamp` (created time).

## Ключи и конфиг

- Все секреты — только в `.env` (уже заполнен: `ANTHROPIC_API_KEY`, `TELEGRAM_BOT_TOKEN`, `AIRTABLE_API_KEY`, `AIRTABLE_BASE_ID`). Никогда не хардкодить в коде, никогда не коммитить — `.gitignore` уже настроен.
- Читать через `python-dotenv` или аналог, не выводить значения в логи/консоль.

## Осознанно НЕ делаем (не выходить за рамки MVP)

- Без ежедневного дайджеста/cron — только real-time уведомления.
- Без авторизации/мультипользовательского доступа.
- Без email-канала.

## После сдачи

Черновик кейса для портфолио Upwork (`upwork-portfolio.md`) — по образцу того, что уже сделан в `ClaudeChatBot` (см. соседний проект на Рабочем столе для стиля/структуры).
