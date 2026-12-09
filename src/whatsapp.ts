/** '+55 (21) 99999-9999' vira 'https://wa.me/5521999999999', que abre a conversa. */
export function linkWhatsapp(telefone: string) {
  return `https://wa.me/${telefone.replace(/\D/g, '')}`
}
