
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

    // Versione corta (commentata): inputNome.value.length >= 2
    let contaCaratteri = 0;
    for (let i = 0; i < inputNome.value.length; i++) { // scorro ogni carattere del nome
        contaCaratteri = contaCaratteri + 1;            // incremento il contatore
    }
    const nomeAbbastanzaLungo = contaCaratteri >= 2;    // almeno 2 caratteri?

    if (nomeAbbastanzaLungo) {
        inputNome.style.borderColor = 'green';
    } else {
        inputNome.style.borderColor = 'red';
    }
    controllaForm();
});


const inputPassword = document.getElementById('password');
const errorePassword = document.getElementById('password-errore');

inputPassword.addEventListener('input', function () {

    // Step 1: prendo il testo scritto nell'input
    const pw = inputPassword.value;

    // Step 2: controllo la lunghezza — .length conta i caratteri
    const lunga = pw.length >= 8;

    // Step 3: controllo se c'è almeno un numero
    // Versione corta con regex (commentata): const numero = /\d/.test(pw);
    let numero = false;
    for (let i = 0; i < pw.length; i++) {       // scorro ogni carattere
        const carattere = pw[i];                 // prendo il carattere in posizione i
        if (carattere >= '0' && carattere <= '9') { // confronto con i caratteri '0'-'9'
            numero = true;                       // trovato! imposto a true
        }
    }

    // Step 4: controllo se c'è almeno una lettera maiuscola
    // Versione corta con regex (commentata): const maiuscola = /[A-Z]/.test(pw);
    let maiuscola = false;
    for (let i = 0; i < pw.length; i++) {       // stessa logica del ciclo sopra
        const carattere = pw[i];
        if (carattere >= 'A' && carattere <= 'Z') { // confronto con le lettere 'A'-'Z'
            maiuscola = true;                    // trovato!
        }
    }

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

    // Versione corta (commentata): valore.includes('@') && valore.includes('.')
    let trovatoChiocciola = false;
    for (let i = 0; i < valore.length; i++) {  // scorro ogni carattere
        if (valore[i] === '@') {                // cerco il simbolo @
            trovatoChiocciola = true;
        }
    }
    let trovatoPunto = false;
    for (let i = 0; i < valore.length; i++) {  // scorro di nuovo per cercare il punto
        if (valore[i] === '.') {
            trovatoPunto = true;
        }
    }
    const valida = trovatoChiocciola && trovatoPunto; // valida solo se entrambi trovati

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

    // Versione corta (commentata): inputConferma.value === inputPassword.value
    let passwordUguali = true;
    if (inputConferma.value.length !== inputPassword.value.length) {
        // se hanno lunghezza diversa, sono sicuramente diverse
        passwordUguali = false;
    } else {
        // stessa lunghezza: confronto carattere per carattere
        for (let i = 0; i < inputConferma.value.length; i++) {
            if (inputConferma.value[i] !== inputPassword.value[i]) {
                passwordUguali = false; // trovata una differenza
            }
        }
    }

    if (passwordUguali) {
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

    // Versione corta (commentata): inputNome.value.length >= 2
    let contatoreNome = 0;
    for (let i = 0; i < inputNome.value.length; i++) {
        contatoreNome = contatoreNome + 1;
    }
    const nomeValido = contatoreNome >= 2;

    // Versione corta (commentata): inputEmail.value.includes('@') && inputEmail.value.includes('.')
    let emailHaChiocciola = false;
    let emailHaPunto = false;
    for (let i = 0; i < inputEmail.value.length; i++) {
        if (inputEmail.value[i] === '@') emailHaChiocciola = true;
        if (inputEmail.value[i] === '.') emailHaPunto = true;
    }
    const emailValida = emailHaChiocciola && emailHaPunto;

    // Versione corta (commentata): inputPassword.value.length >= 8
    let contatorePassword = 0;
    for (let i = 0; i < inputPassword.value.length; i++) {
        contatorePassword = contatorePassword + 1;
    }
    const passwordValida = contatorePassword >= 8;

    // Versione corta (commentata): inputConferma.value === inputPassword.value && inputConferma.value !== ''
    let confermaUguale = true;
    if (inputConferma.value.length !== inputPassword.value.length) {
        confermaUguale = false;
    } else {
        for (let i = 0; i < inputConferma.value.length; i++) {
            if (inputConferma.value[i] !== inputPassword.value[i]) {
                confermaUguale = false;
            }
        }
    }
    let confermanonVuota = false;
    if (inputConferma.value.length > 0) {   // almeno un carattere scritto
        confermanonVuota = true;
    }
    const confermaValida = confermaUguale && confermanonVuota;

    btnRegistrati.disabled = !(nomeValido && emailValida && passwordValida && confermaValida);
}
