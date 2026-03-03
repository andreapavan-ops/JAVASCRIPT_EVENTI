
/*

## Esercizio 2 — Visualizzatore di tasti (⭐ facile · 10 min)

Crea una pagina che mostra in tempo reale quale tasto l'utente sta premendo sulla tastiera.

La pagina deve avere:

- Un `<div>` grande al centro che mostra il carattere del tasto premuto (es. "A", "Enter", "→")
- Sotto, tre `<span>` che mostrano: `key`, `code` e se Shift/Ctrl/Alt sono premuti

**Esempio:** premendo Shift+A, il display mostra:

```
A
key: A  |  code: KeyA  |  Shift: ✅  Ctrl: ❌  Alt: ❌
```

**Suggerimenti:**

- Ascolta l'evento `keydown` su `document`
- Usa `e.key` per il carattere e `e.code` per il codice fisico
- Usa `e.shiftKey`, `e.ctrlKey`, `e.altKey` per i modificatori
- Per le frecce, `e.key` restituisce `"ArrowUp"`, `"ArrowDown"`, ecc. — potresti sostituirli con `↑`, `↓`, `←`, `→` per l'aspetto visivo


*/


const display = document.getElementById("display");
const spanKey = document.getElementById("spanKey");
const spanCode = document.getElementById("spanCode");
const spanModifiers = document.getElementById("spanModifiers");

const arrowMap = {
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→"
};

document.addEventListener("keydown", function (e) {
    const visibleKey = arrowMap[e.key] || e.key;

    display.textContent = visibleKey;
    spanKey.textContent = "key: " + e.key;
    spanCode.textContent = "code: " + e.code;
    spanModifiers.textContent =
        "Shift: " + (e.shiftKey ? "✅" : "❌") +
        "  Ctrl: " + (e.ctrlKey ? "✅" : "❌") +
        "  Alt: " + (e.altKey ? "✅" : "❌");
});



