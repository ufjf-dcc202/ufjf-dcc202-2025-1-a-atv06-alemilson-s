import { CELULA, posicaoValida, clonarTabuleiro } from "./estado.js";

const DIRECOES = [
  [ 0,  1], [ 0, -1], [ 1,  0], [-1,  0],
];

export function ehMovimentoValido(tabuleiro, deL, deC, paraL, paraC) {
  if (!posicaoValida(deL, deC) || !posicaoValida(paraL, paraC)) return false;
  if (tabuleiro[deL][deC] !== CELULA.PECA) return false;
  if (tabuleiro[paraL][paraC] !== CELULA.VAZIA) return false;

  const dL = paraL - deL;
  const dC = paraC - deC;
  const distanciaValida =
    (Math.abs(dL) === 2 && dC === 0) || (Math.abs(dC) === 2 && dL === 0);
  if (!distanciaValida) return false;

  const meioL = deL + Math.sign(dL);
  const meioC = deC + Math.sign(dC);
  if (tabuleiro[meioL][meioC] !== CELULA.PECA) return false;

  return true;
}

export function moverPeca(tabuleiro, deL, deC, paraL, paraC) {
  if (!ehMovimentoValido(tabuleiro, deL, deC, paraL, paraC)) return null;
  const novo = clonarTabuleiro(tabuleiro);
  const meioL = deL + Math.sign(paraL - deL);
  const meioC = deC + Math.sign(paraC - deC);
  novo[deL][deC]    = CELULA.VAZIA;
  novo[meioL][meioC] = CELULA.VAZIA;
  novo[paraL][paraC] = CELULA.PECA;
  return novo;
}

export function obterMovimentosValidos(tabuleiro) {
  const moves = [];
  for (let l = 0; l < 7; l++) {
    for (let c = 0; c < 7; c++) {
      if (tabuleiro[l][c] !== CELULA.PECA) continue;
      for (const [dl, dc] of DIRECOES) {
        const paraL = l + 2*dl;
        const paraC = c + 2*dc;
        if (ehMovimentoValido(tabuleiro, l, c, paraL, paraC)) {
          moves.push({ de: [l, c], para: [paraL, paraC] });
        }
      }
    }
  }
  return moves;
}

export function acabouJogo(tabuleiro) {
  return obterMovimentosValidos(tabuleiro).length === 0;
}