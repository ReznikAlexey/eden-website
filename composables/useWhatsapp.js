import { WHATSAPP } from '~/constants/contacts'

export function useWhatsapp() {
  function openWhatsapp() {
    window.open(`https://wa.me/${WHATSAPP}`, '_blank')
  }

  return { openWhatsapp }
}
