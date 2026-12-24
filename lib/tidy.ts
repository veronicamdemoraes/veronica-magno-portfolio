const LONGEST_PAIR = 24

/** Regra do site: nunca uma palavra sozinha na última linha.
 *  Une as duas últimas palavras de cada frase com um espaço fixo. */
function bindLastWords(text: string) {
  const words = text.match(/(\S+) (\S+)$/)
  if (!words || text.split(" ").length < 4) return text
  if (words[1].length + words[2].length >= LONGEST_PAIR) return text
  return `${text.slice(0, words.index)}${words[1]}\u00a0${words[2]}`
}

/** Aplica a regra a todos os textos de um objeto de conteúdo. */
export function tidy<T>(value: T): T {
  if (typeof value === "string") return bindLastWords(value) as T
  if (Array.isArray(value)) return value.map(tidy) as T
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, tidy(v)])
    ) as T
  return value
}
