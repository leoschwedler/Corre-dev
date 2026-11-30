let nextId = 0;

/** Gera ids unicos para ligar rotulos, mensagens e controles. */
export function uniqueId(prefix: string): string {
  nextId += 1;
  return `${prefix}-${nextId}`;
}
