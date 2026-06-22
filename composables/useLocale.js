const LOCALES = [
  { code: 'ru', name: 'Ru' },
  { code: 'kz', name: 'Kz' },
  { code: 'en', name: 'En' },
]

export function useLocale() {
  const currentLocale = useState('locale', () => 'ru')

  function setLocale(code) {
    currentLocale.value = code
  }

  return {
    locales: LOCALES,
    currentLocale,
    setLocale,
  }
}