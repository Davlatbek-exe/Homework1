import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        title: 'Work that we produce for our clients',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
    },
    ru: {
      translation: {
        title: 'Работа, которую мы делаем для наших клиентов',
        description: 'Лорем ипсум долор сит амет, консектетур адиписцинг элит.',
      },
    },
    uz: {
      translation: {
        title: 'Mijozlarimiz uchun qiladigan ishlarimiz',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
    },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
