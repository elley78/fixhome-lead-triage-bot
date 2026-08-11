(() => {
  "use strict";

  const STORAGE_KEY = "fixhome-lang";
  const DEFAULT_LANG = "en";
  let currentLang = DEFAULT_LANG;

  const translations = {
    en: {
      "panel.nameplate": "FIXHOME WARSZAWA — SERVICE PANEL",
      "hero.h1": "Flip the right switch. We'll take it from there.",
      "hero.sub": "Tell us what's broken — plumbing, electrical, or anything in between. Emergencies get routed the second you submit; everything else gets scheduled calmly.",
      "form.circuitLegend": "CIRCUIT — What needs fixing?",
      "service.plumbing": "PLUMBING",
      "service.electrical": "ELECTRICAL",
      "service.renovation": "RENOVATION",
      "service.painting": "PAINTING",
      "service.other": "OTHER",
      "form.nameLabel": "NAME",
      "form.namePlaceholder": "Jan Kowalski",
      "form.contactLabel": "CONTACT",
      "form.contactPlaceholder": "Phone or Telegram @username",
      "form.descLabel": "WHAT'S GOING ON",
      "form.descPlaceholder": "A pipe burst under the kitchen sink and water's spreading...",
      "form.emergencyLabel": "EMERGENCY — can't wait",
      "form.emergencyHelper": "Flip this only if it's urgent: flooding, no power, gas smell. We'll notify a master immediately.",
      "form.stateStandard": "STANDARD",
      "form.stateUrgent": "URGENT",
      "form.submit": "SUBMIT REQUEST",
      "form.requiredNote": "* All fields are required, except Emergency.",
      "errors.requiredField": "This field is required.",
      "errors.requiredService": "Pick one to continue.",
      "errors.submitFailed": "Couldn't submit your request. Please check your connection and try again, or call us directly.",
      "success.heading": "REQUEST LOGGED",
      "success.headingUrgent": "URGENT REQUEST LOGGED",
      "success.body": "Thanks — we've logged your request. Our team will reach out shortly.",
      "success.bodyUrgent": "Thanks — your request has been logged as urgent. We'll be in touch as soon as possible.",
      "success.reset": "Submit another request",
      "how.heading": "How a request finds its master",
      "how.step1Label": "REPORT",
      "how.step1Text": "Send us the problem — through this form or our Telegram bot. Takes under a minute.",
      "how.step2Label": "TRIAGE",
      "how.step2Text": "Our system reads the description and flags it emergency or standard in seconds.",
      "how.step3Label": "DISPATCH",
      "how.step3Text": "Emergencies ping the on-call master right away. Standard jobs get scheduled without the noise.",
      "services.heading": "What we fix",
      "services.sub": "Flat call-out rates, Warsaw-wide. Final price depends on the job.",
      "services.plumbingPrice": "from 120 zł",
      "services.plumbingDesc": "Leaks, clogs, burst pipes, installations.",
      "services.electricalPrice": "from 100 zł",
      "services.electricalDesc": "Wiring faults, outlets, breaker panels, lighting.",
      "services.renovationPrice": "from 200 zł",
      "services.renovationDesc": "Small repairs to full room refreshes.",
      "services.paintingPrice": "from 90 zł/m²",
      "services.paintingDesc": "Interior walls, ceilings, trim.",
      "services.otherPrice": "quote on request",
      "services.otherDesc": "Anything else around the house.",
      "services.priceNote": "Final price confirmed after a quick assessment.",
      "footer.callLabel": "Call us:",
      "footer.telegramLabel": "Telegram:",
      "footer.copyright": "© 2026 FixHome Warszawa.",
      "footer.credit": "Portfolio demo project — FixHome Warszawa is a fictional company."
    },
    ru: {
      "panel.nameplate": "FIXHOME WARSZAWA — ПАНЕЛЬ ЗАЯВОК",
      "hero.h1": "Включите нужный автомат. Дальше — наша работа.",
      "hero.sub": "Опишите, что сломалось — сантехника, электрика или что угодно ещё. Срочные заявки уходят мастеру сразу, остальные спокойно планируются.",
      "form.circuitLegend": "ЦЕПЬ — Что нужно починить?",
      "service.plumbing": "САНТЕХНИКА",
      "service.electrical": "ЭЛЕКТРИКА",
      "service.renovation": "РЕМОНТ",
      "service.painting": "ПОКРАСКА",
      "service.other": "ДРУГОЕ",
      "form.nameLabel": "ИМЯ",
      "form.namePlaceholder": "Иван Иванов",
      "form.contactLabel": "КОНТАКТ",
      "form.contactPlaceholder": "Телефон или Telegram @username",
      "form.descLabel": "ЧТО ПРОИСХОДИТ",
      "form.descPlaceholder": "Прорвало трубу под кухонной мойкой, вода расходится по полу...",
      "form.emergencyLabel": "ЭКСТРЕННО — не может ждать",
      "form.emergencyHelper": "Включайте, только если это срочно: потоп, нет света, запах газа. Мастер получит сигнал немедленно.",
      "form.stateStandard": "ОБЫЧНО",
      "form.stateUrgent": "СРОЧНО",
      "form.submit": "ОТПРАВИТЬ ЗАЯВКУ",
      "form.requiredNote": "* Все поля обязательны, кроме отметки «Срочно».",
      "errors.requiredField": "Обязательное поле.",
      "errors.requiredService": "Выберите один вариант.",
      "errors.submitFailed": "Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз, либо позвоните нам напрямую.",
      "success.heading": "ЗАЯВКА ПРИНЯТА",
      "success.headingUrgent": "СРОЧНАЯ ЗАЯВКА ПРИНЯТА",
      "success.body": "Спасибо — заявка зарегистрирована. Мы свяжемся с вами в ближайшее время.",
      "success.bodyUrgent": "Спасибо — заявка зарегистрирована как срочная. Свяжемся с вами как можно скорее.",
      "success.reset": "Оформить ещё одну заявку",
      "how.heading": "Как заявка находит своего мастера",
      "how.step1Label": "ЗАЯВКА",
      "how.step1Text": "Опишите проблему — через эту форму или нашего Telegram-бота. Меньше минуты.",
      "how.step2Label": "ТРИАЖ",
      "how.step2Text": "Система читает описание и за секунды определяет: экстренно или в обычном порядке.",
      "how.step3Label": "МАРШРУТ",
      "how.step3Text": "Экстренные заявки сразу уходят дежурному мастеру. Обычные — спокойно встают в расписание.",
      "services.heading": "Что мы чиним",
      "services.sub": "Единый выезд по Варшаве. Итоговая цена зависит от объёма работ.",
      "services.plumbingPrice": "от 120 zł",
      "services.plumbingDesc": "Течи, засоры, порывы труб, установка сантехники.",
      "services.electricalPrice": "от 100 zł",
      "services.electricalDesc": "Неисправности проводки, розетки, щитки, освещение.",
      "services.renovationPrice": "от 200 zł",
      "services.renovationDesc": "От мелкого ремонта до обновления комнаты целиком.",
      "services.paintingPrice": "от 90 zł/m²",
      "services.paintingDesc": "Стены, потолки, откосы.",
      "services.otherPrice": "цена по запросу",
      "services.otherDesc": "Всё остальное по дому.",
      "services.priceNote": "Итоговая стоимость подтверждается после оценки заявки.",
      "footer.callLabel": "Звоните:",
      "footer.telegramLabel": "Telegram:",
      "footer.copyright": "© 2026 FixHome Warszawa.",
      "footer.credit": "Демо-проект для портфолио — FixHome Warszawa — вымышленная компания."
    }
  };

  function applyLanguage(lang) {
    const dict = translations[lang];
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    localStorage.setItem(STORAGE_KEY, lang);
  }

  function initLanguage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const lang = translations[saved] ? saved : DEFAULT_LANG;
    applyLanguage(lang);

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang-btn")));
    });
  }

  function initUrgencyToggle() {
    const toggle = document.getElementById("urgency-toggle");
    const row = document.getElementById("emergency-row");
    const stateOff = row.querySelector(".state-off");
    const stateOn = row.querySelector(".state-on");
    if (!toggle) return;

    const sync = () => {
      const urgent = toggle.checked;
      row.setAttribute("data-urgent", String(urgent));
      stateOff.classList.toggle("is-active", !urgent);
      stateOn.classList.toggle("is-active", urgent);
    };

    toggle.addEventListener("change", sync);
    sync();
  }

  // Manual, translated validation — replaces native browser validity bubbles,
  // which render in the browser/OS language and would break the RU/EN
  // completeness the rest of the page holds to.
  function validateForm(form) {
    let firstInvalid = null;

    const serviceError = document.getElementById("service-error");
    const serviceRadios = form.querySelectorAll('input[name="service"]');
    const serviceValid = Boolean(form.querySelector('input[name="service"]:checked'));
    serviceError.hidden = serviceValid;
    serviceRadios.forEach((radio) => radio.setAttribute("aria-invalid", String(!serviceValid)));
    if (!serviceValid) firstInvalid = firstInvalid || serviceRadios[0];

    ["name", "contact", "description"].forEach((fieldName) => {
      const field = form.elements[fieldName];
      const errorEl = document.getElementById(fieldName + "-error");
      const valid = field.value.trim().length > 0;
      errorEl.hidden = valid;
      field.setAttribute("aria-invalid", String(!valid));
      if (!valid) firstInvalid = firstInvalid || field;
    });

    return { valid: !firstInvalid, firstInvalid };
  }

  // FastAPI backend, started separately (uvicorn main:app --reload — default
  // port 8000). CORS on the backend is wide open (allow_origins=["*"]), so a
  // cross-origin fetch from the static landing page is expected.
  const API_BASE_URL = "http://localhost:8000";

  function serviceValueToServiceType(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function initForm() {
    const form = document.getElementById("lead-form");
    const panelSuccess = document.getElementById("panel-success");
    const successHeading = document.getElementById("success-heading");
    const successBody = document.getElementById("success-body");
    const successLed = document.getElementById("success-led");
    const resetBtn = document.getElementById("reset-form");
    const urgencyToggle = document.getElementById("urgency-toggle");
    const submitBtn = form.querySelector(".submit-lever");
    const submitError = document.getElementById("submit-error");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const { valid, firstInvalid } = validateForm(form);
      if (!valid) {
        firstInvalid.focus();
        return;
      }

      submitError.hidden = true;
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");

      const serviceValue = form.querySelector('input[name="service"]:checked').value;
      const payload = {
        name: form.elements.name.value.trim(),
        contact: form.elements.contact.value.trim(),
        service_type: serviceValueToServiceType(serviceValue),
        description: form.elements.description.value.trim(),
        urgency_hint: urgencyToggle.checked ? "Emergency" : "Standard",
      };

      try {
        const response = await fetch(`${API_BASE_URL}/submit-lead`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) throw new Error(`Backend responded with ${response.status}`);

        const result = await response.json();
        // The backend classifies urgency from the full description via
        // Claude — it's authoritative, not the client-side checkbox hint.
        const urgent = result.urgency === "Emergency";
        const dict = translations[currentLang];

        successHeading.textContent = urgent ? dict["success.headingUrgent"] : dict["success.heading"];
        successBody.textContent = urgent ? dict["success.bodyUrgent"] : dict["success.body"];
        successLed.classList.toggle("led-normal", !urgent);
        successLed.classList.toggle("led-alert", urgent);

        form.hidden = true;
        panelSuccess.hidden = false;
        panelSuccess.focus();
      } catch (error) {
        console.error("Не удалось отправить заявку:", error);
        submitError.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
      }
    });

    resetBtn.addEventListener("click", () => {
      form.reset();
      document.querySelectorAll(".field-error").forEach((el) => { el.hidden = true; });
      form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
      document.getElementById("emergency-row").setAttribute("data-urgent", "false");
      document.querySelector(".state-off").classList.add("is-active");
      document.querySelector(".state-on").classList.remove("is-active");
      form.hidden = false;
      panelSuccess.hidden = true;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    initUrgencyToggle();
    initForm();
  });
})();
