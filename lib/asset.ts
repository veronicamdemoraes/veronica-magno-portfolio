export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

/** Endereço de um arquivo da pasta public, certo também quando o site mora em /nome-do-repositorio. */
export const asset = (path: string) => `${BASE_PATH}${path}`
