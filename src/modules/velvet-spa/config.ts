/**
 * Конфигурация модуля Velvet SPA (интерфейс на английском; виджеты таблицы — только через env).
 */

export const velvetSpaConfig = {
  id: 'velvet-spa',

  displayName: {
    ru: 'СПА-САЛОН',
    en: 'SPA',
  },

  route: '/',

  tourStorageKey: 'tour_seen_velvet_spa',

  env: {
    apiUrl: 'NEXT_PUBLIC_API_URL',
    sheetId: 'NEXT_PUBLIC_VELVET_SPA_SHEET_ID',
    scriptUrl: 'NEXT_PUBLIC_VELVET_SPA_SCRIPT_URL',
    bookingsGid: 'NEXT_PUBLIC_VELVET_SPA_BOOKINGS_GID',
  },

  initialMessages: {
    ru: 'Добро пожаловать в Velvet SPA! Я помогу вам выбрать процедуру, забронировать сеанс или ответить на любые вопросы. Чем могу быть полезна?',
    en: 'Welcome to Velvet SPA! I can help you choose a treatment, book a session, or answer any questions. How can I assist you?',
  },

  tourIds: {
    desktop: 'tour-chat-input-desktop-velvet-spa',
    mobile: 'tour-chat-input-mobile-velvet-spa',
  },

  gradientColor: 'silver' as const,

  logos: {
    text: './assets/logos/velvet-text-logo.png',
    icon: './assets/logos/carable-icon.png',
  },

  /** Тексты тура (английский UI сайта) */
  tour: {
    welcome: {
      title: 'Welcome to Demo Mode',
      description:
        'This is a demonstration of the SPA AI Administrator. Here you can not only chat with the agent, but also see how it manages the database in real-time.',
    },
    widgets: {
      title: 'Live Database',
      descriptionDesktop:
        "The bot doesn't invent data. It reads the table and makes changes to it. Watch the records here during the dialogue.",
      descriptionMobile:
        "The bot doesn't invent data. It reads the table and makes changes to it. Watch the records here during the dialogue. Tap the header above to collapse the table for convenience.",
    },
    exit: {
      title: 'Return to Ketly',
      description:
        'When you finish testing, click here to return to the main page and discuss implementing such an agent for your business.',
    },
    buttons: {
      next: 'Next →',
      prev: '← Previous',
      done: 'Done',
    },
  },
} as const;
