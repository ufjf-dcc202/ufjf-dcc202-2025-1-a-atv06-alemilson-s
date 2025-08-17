import { CELULA, criarTabuleiroInicial, contarPecas } from "./estado.js";
import { moverPeca, acabouJogo, ehMovimentoValido } from "./regras.js";

function renderizarTabuleiro(elGrade, tabuleiro, selecaoAtual) {
  elGrade.innerHTML = "";
  for (let l = 0; l < 7; l++) {
    for (let c = 0; c < 7; c++) {
      const cel = document.createElement("button");
      cel.type = "button";
      cel.className = "celula";
      cel.dataset.l = String(l);
      cel.dataset.c = String(c);
      cel.setAttribute("role", "gridcell");

      const valor = tabuleiro[l][c];
      if (valor === CELULA.INVALIDA)      cel.classList.add("celula--invalida");
      else if (valor === CELULA.VAZIA)    cel.classList.add("celula--vazia");
      else                                cel.classList.add("celula--peca");

      if (selecaoAtual && selecaoAtual[0] === l && selecaoAtual[1] === c) {
        cel.classList.add("celula--selecionada");
      }
      elGrade.appendChild(cel);
    }
  }
}

function atualizarPlacar(elPlacar, total) {
  elPlacar.textContent = `Peças: ${total}`;
}

function mostrarMensagem(elMsg, texto) {
  elMsg.textContent = texto || "";
}

export function iniciarControles({ elGrade, elPlacar, elMensagem, elReiniciar }) {
  let tabuleiro = criarTabuleiroInicial();
  let selecao = null;

  function reexibir() {
    renderizarTabuleiro(elGrade, tabuleiro, selecao);
    atualizarPlacar(elPlacar, contarPecas(tabuleiro));
    if (acabouJogo(tabuleiro)) {
      const rest = contarPecas(tabuleiro);
      mostrarMensagem(elMensagem, rest === 1 ? "Parabéns! Resta uma peça 🎉" : "Sem movimentos. Fim de jogo.");
    } else {
      mostrarMensagem(elMensagem, "");
    }
  }

  function tratarCliqueCelula(ev) {
    const btn = ev.target.closest(".celula");
    if (!btn || btn.classList.contains("celula--invalida")) return;

    const l = Number(btn.dataset.l);
    const c = Number(btn.dataset.c);

    if (tabuleiro[l][c] === CELULA.PECA) {
      selecao = [l, c];
      reexibir();
      return;
    }

    if (tabuleiro[l][c] === CELULA.VAZIA && selecao) {
      const [deL, deC] = selecao;
      if (ehMovimentoValido(tabuleiro, deL, deC, l, c)) {
        const novo = moverPeca(tabuleiro, deL, deC, l, c);
        if (novo) tabuleiro = novo;
      }
      selecao = null;
      reexibir();
    }
  }

  elGrade.addEventListener("click", tratarCliqueCelula);
  elReiniciar.addEventListener("click", () => {
    tabuleiro = criarTabuleiroInicial();
    selecao = null;
    reexibir();
  });

  reexibir();
}