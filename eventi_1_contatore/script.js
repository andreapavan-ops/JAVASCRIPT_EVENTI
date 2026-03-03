let conteggio = 0;

const contatore = document.getElementById("contatore");
const btnClick = document.getElementById("btnClick");
const btnReset = document.getElementById("btnReset");

btnClick.addEventListener("click", function () {
    conteggio++;
    contatore.textContent = "Click: " + conteggio;
});

btnReset.addEventListener("click", function () {
    conteggio = 0;
    contatore.textContent = "Click: 0";
});

/*

## Esercizio 1 — Click tracker (⭐ facile)

Crea una pagina con:

- Un `<h2>` che mostra il numero di click: `"Click: 0"`
- Un `<button>` con testo "Cliccami"
- Un `<button>` con testo "Reset"

Ogni click sul primo bottone incrementa il contatore. Il bottone Reset lo riporta a 0.

**Output atteso:** il numero nel titolo si aggiorna ad ogni click.

**Suggerimenti:**

- Tieni il conteggio in una variabile `let conteggio = 0`
- Aggiorna il `textContent` dell'`<h2>` ogni volta che cambia
- Per il reset, riporta la variabile a 0 e aggiorna il display


*/







