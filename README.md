# FixHome Bot — AI Lead Triage & Workflow Automation

Демо-проект (портфолио): автоматическая классификация и маршрутизация заявок для
вымышленной компании **FixHome Warszawa** (мелкий ремонт и обслуживание жилья в
Варшаве — сантехника, электрика, ремонт, покраска).

Заявки приходят из двух каналов — Telegram-бот и веб-форма на лендинге — и обе
проходят через одну и ту же цепочку: извлечение данных и классификация через
Claude API → запись в Airtable → маршрутизация уведомления в зависимости от
срочности.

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

- **Backend:** Python, FastAPI (`main.py`) — единый эндпоинт `POST /submit-lead`
  для обоих каналов.
- **Telegram-бот:** aiogram, long polling (`telegram_bot.py`) — переиспользует
  ту же функцию классификации напрямую, без второго HTTP-прыжка.
- **AI:** Claude API, извлечение через tool use (`lead_classifier.py`,
  функция `extract_lead`).
- **Хранилище:** Airtable, REST API через `pyairtable` (`airtable_client.py`).
- **Веб-форма:** статический HTML/CSS/JS-лендинг (`index.html`, `styles.css`,
  `script.js`), POST на backend-эндпоинт.

## Запуск

```bash
pip install -r requirements.txt
cp .env.example .env   # заполнить реальными ключами
uvicorn main:app --reload          # backend, порт 8000
python telegram_bot.py             # Telegram-бот (в отдельном терминале)
python -m http.server 5500         # лендинг, порт 5500 (опционально)
```

Нужная база Airtable — таблица `Leads` со полями: `Name`, `Summary`, `Contact`,
`Service Type` (single select: Plumbing/Electrical/Renovation/Painting/Other),
`Urgency` (single select: Emergency/Standard), `Lead Quality` (single select:
Hot/Warm/Cold), `Source` (single select: Telegram/Website), `Timestamp`
(created time) — создаётся руками в UI Airtable.

## Осознанно не входит в MVP

- Ежедневный дайджест/cron — только real-time уведомления.
- Авторизация/мультипользовательский доступ.
- Email-канал.

## Статус

Фазы 1–4 завершены и прогнаны живыми end-to-end тестами (веб-форма → backend →
Claude → Airtable → Telegram, оба сценария и оба канала). Подробности хода
работы — в `План_Реализации.md`.
