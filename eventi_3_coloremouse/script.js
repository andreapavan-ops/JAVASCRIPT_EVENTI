
/*

## Esercizio 3 — Cambio colore al passaggio del mouse (⭐ facile)

Crea una griglia di 16 quadrati (4×4). Quando il mouse passa sopra un quadrato, questo cambia colore casualmente. Aggiungi un bottone "Reset" che riporta tutti i quadrati al colore originale.

**CSS suggerito per la griglia:**

```css
.griglia { display: grid; grid-template-columns: repeat(4, 100px); gap: 4px; }
.quadrato { width: 100px; height: 100px; background: #ddd; border-radius: 4px; transition: background-color 0.2s; }
```

**Suggerimenti:**

- Crea i 16 `<div>` con un ciclo e `createElement`, aggiungendoli a un contenitore `.griglia`
- Ascolta l'evento `mouseenter` su ogni quadrato (sono pochi, non serve delegation)
- Per un colore casuale: ``rgb(${Math.random()*255|0}, ${Math.random()*255|0}, ${Math.random()*255|0})``
(`|0` è un trucco per arrotondare a intero)


*/


const griglia = document.getElementById("griglia");
const resetBtn = document.getElementById("reset");

const COLORE_ORIGINALE = "#ddd";

for (let i = 0; i < 16; i++) {
    const quadrato = document.createElement("div");
    quadrato.classList.add("quadrato");

    quadrato.addEventListener("mouseenter", function () {
        const r = Math.random() * 255 | 0;
        const g = Math.random() * 255 | 0;
        const b = Math.random() * 255 | 0;
        quadrato.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    });

    griglia.appendChild(quadrato);
}

resetBtn.addEventListener("click", function () {
    document.querySelectorAll(".quadrato").forEach(function (q) {
        q.style.backgroundColor = COLORE_ORIGINALE;
    });
});

 

