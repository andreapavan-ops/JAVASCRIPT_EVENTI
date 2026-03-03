
/*

## Esercizio 4 — Form di registrazione con validazione live (⭐⭐ medio)

Crea un form di registrazione con i seguenti campi e regole di validazione **in tempo reale**:

| Campo | Regola | Feedback |
| --- | --- | --- |
| Nome | Almeno 2 caratteri | Bordo verde/rosso |
| Email | Deve contenere `@` e `.` | Bordo verde/rosso + messaggio errore |
| Password | Almeno 8 caratteri, almeno 1 numero | Barra di forza (debole/media/forte) |
| Conferma password | Deve corrispondere alla password | Messaggio "Le password non corrispondono" |

Il bottone "Registrati" è **disabilitato** finché tutti i campi non sono validi.

**Suggerimenti:**

- Usa l'evento `input` su ogni campo per validare in tempo reale
- Per la barra di forza della password: debole (< 8 caratteri), media (≥ 8 caratteri), forte (≥ 8 caratteri + numero + lettera maiuscola)
- Per controllare se contiene un numero: `/\d/.test(password)` (espressione regolare)
- Per controllare la maiuscola: `/[A-Z]/.test(password)`
- Dopo ogni validazione, chiama una funzione `controllaForm()` che abilita/disabilita il bottone controllando tutti i campi
- Per disabilitare il bottone: `btn.disabled = true` / `btn.disabled = false`


*/

const inputNome = document.getElementById('nome');

inputNome.addEventListener('input', function () {
    if (inputNome.value.length >= 2) {
        inputNome.style.borderColor = 'green';
    } else {
        inputNome.style.borderColor = 'red';
    }
    controllaForm();
});

const inputPassword = document.getElementById('password');
const errorePassword = document.getElementById('password-errore');

inputPassword.addEventListener('input', function () {
    const pw = inputPassword.value;
    const lunga = pw.length >= 8;
    const numero = /\d/.test(pw);
    const maiuscola = /[A-Z]/.test(pw);

    if (!lunga) {
        inputPassword.style.borderColor = 'red';
        errorePassword.textContent = 'Debole — minimo 8 caratteri';
        errorePassword.style.color = 'red';
    } else if (!numero && !maiuscola) {
        inputPassword.style.borderColor = 'orange';
        errorePassword.textContent = 'Media — aggiungi un numero o una maiuscola';
        errorePassword.style.color = 'orange';
    } else {
        inputPassword.style.borderColor = 'green';
        errorePassword.textContent = 'Forte';
        errorePassword.style.color = 'green';
    }
    controllaForm();
});

const inputEmail = document.getElementById('email');
const erroreEmail = document.getElementById('email-errore');

inputEmail.addEventListener('input', function () {
    const valore = inputEmail.value;
    const valida = valore.includes('@') && valore.includes('.');

    if (valida) {
        inputEmail.style.borderColor = 'green';
        erroreEmail.textContent = '';
    } else {
        inputEmail.style.borderColor = 'red';
        erroreEmail.textContent = "L'email deve contenere @ e un punto";
    }
    controllaForm();
});

const inputConferma = document.getElementById('conferma-password');
const erroreConferma = document.getElementById('conferma-errore');

inputConferma.addEventListener('input', function () {
    if (inputConferma.value === inputPassword.value) {
        inputConferma.style.borderColor = 'green';
        erroreConferma.textContent = '';
    } else {
        inputConferma.style.borderColor = 'red';
        erroreConferma.textContent = 'Le password non corrispondono';
    }
    controllaForm();
});

const btnRegistrati = document.getElementById('btn-registrati');

function controllaForm() {
    const nomeValido = inputNome.value.length >= 2;
    const emailValida = inputEmail.value.includes('@') && inputEmail.value.includes('.');
    const passwordValida = inputPassword.value.length >= 8;
    const confermaValida = inputConferma.value === inputPassword.value && inputConferma.value !== '';

    btnRegistrati.disabled = !(nomeValido && emailValida && passwordValida && confermaValida);
}
