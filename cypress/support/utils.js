export const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export const precoParaNumero = (texto) => {
  if (typeof texto === 'number') return texto
  const formatado = texto.replace(/[^\d,.]/g, '').trim()
  if (formatado.includes(',')) {
    return parseFloat(formatado.replace(/\./g, '').replace(',', '.'))
  }
  return parseFloat(formatado)
}
