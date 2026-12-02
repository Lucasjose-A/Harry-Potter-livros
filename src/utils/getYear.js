// Extrai o ano de publicação de forma tolerante a formatos diferentes
// (ex.: "Jun 26, 1997", "1997-06-26" ou "26/06/1997").
export function getYear(releaseDate) {
  if (!releaseDate) {
    return "Ano não informado";
  }

  const match = String(releaseDate).match(/\b(\d{4})\b/);
  if (match) {
    return match[1];
  }

  const date = new Date(releaseDate);
  return Number.isNaN(date.getTime())
    ? "Ano não informado"
    : String(date.getFullYear());
}
