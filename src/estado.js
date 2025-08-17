export const CELULA = {
  INVALIDA: -1,
  VAZIA: 0,
  PECA: 1,
};

export function criarTabuleiroInicial() {
  const I = CELULA.INVALIDA, V = CELULA.VAZIA, P = CELULA.PECA;
  return [
    [I, I, P, P, P, I, I],
    [I, I, P, P, P, I, I],
    [P, P, P, P, P, P, P],
    [P, P, P, V, P, P, P],
    [P, P, P, P, P, P, P],
    [I, I, P, P, P, I, I],
    [I, I, P, P, P, I, I],
  ];
}

export function clonarTabuleiro(tabuleiro) {
  return tabuleiro.map(l => l.slice());
}

export function contarPecas(tabuleiro) {
  let total = 0;
  for (const linha of tabuleiro) for (const cel of linha) if (cel === CELULA.PECA) total++;
  return total;
}

export function posicaoValida(l, c) {
  return l >= 0 && l < 7 && c >= 0 && c < 7;
}
