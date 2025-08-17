import { iniciarControles } from "./controle.js";

const refs = {
  elGrade:     document.getElementById("tabuleiro"),
  elPlacar:    document.getElementById("placar"),
  elMensagem:  document.getElementById("mensagem"),
  elReiniciar: document.getElementById("btn-reiniciar"),
};

iniciarControles(refs);
