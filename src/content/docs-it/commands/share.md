---
title: Share — Invia un Link che Apre una Copia del Tuo Disegno tramite Google Drive
description: "La finestra Share salva il disegno sul tuo Google Drive e crea un link. Chiunque abbia il link apre una propria copia in KulmanLab, senza accedere, e il tuo disegno non cambia mai."
keywords: [condividere disegno CAD, condividere link DXF, condividere disegno online, condivisione CAD Google Drive, inviare link file CAD, KulmanLab share, vedere disegno CAD da link, condivisione tramite link]
group: file
order: 5
---

# Share

Il comando `Condividi` crea un link al disegno corrente. Attiva **Condivisione tramite link** e KulmanLab salva il disegno sul tuo Google Drive e ti dà un link; chiunque lo apra riceve **una copia propria** nel browser, senza accedere. Nulla di ciò che modifica raggiunge il tuo disegno.

## Come condividere un disegno

1. Clicca **Condividi con Google Drive** in alto a destra dello schermo, oppure digita `Condividi` nel terminale. Si apre la finestra **Condividi**.
2. Attiva **Condivisione tramite link**. La prima volta Google apre una finestra di accesso che chiede l'autorizzazione ai file che KulmanLab salva sul tuo Drive.
3. KulmanLab salva il disegno e mostra il link. Clicca **Copia** e invialo a chi deve vedere il disegno.

Chiudi la finestra con la ✕, cliccando fuori da essa o con `Esc`. Il link continua a funzionare dopo la chiusura della finestra.

## Cosa mostra la finestra

- **Il disegno.** Il nome del file, con i conteggi di **Oggetti**, **Layer** e **Layout** e la **Dimensione**, così vedi cosa viene condiviso.
- **Condivisione tramite link.** L'interruttore. Disattivato, il disegno non è condiviso. Attivato, chiunque abbia il link può aprirne una copia.
- **Una breve spiegazione.** Il disegno viene salvato come file nella cartella KulmanLab del tuo Google Drive, e KulmanLab vede solo i file che ha salvato lì esso stesso. Le persone aprono il link in KulmanLab senza accedere, ognuna riceve una copia propria, e disattivare la condivisione o eliminare il file impedisce al link di aprire il disegno.
- **Stato di sincronizzazione e link,** quando la condivisione è attiva (vedi sotto).

## Tenere aggiornato il link

Un link apre il disegno **com'era all'ultima sincronizzazione**, non com'è adesso. Quando la condivisione è attiva, la finestra mostra *Sincronizzato con Google Drive* con l'ora e confronta il file con il tuo disegno in base al contenuto:

| Messaggio | Significato |
|---|---|
| Il link apre il disegno com’è adesso. | Nulla è cambiato dall'ultima sincronizzazione. |
| Il disegno è cambiato da allora. Sincronizza per condividere le modifiche. | L'hai modificato. Il pulsante **Sincronizza ora** diventa quello evidenziato. |

Clicca **Sincronizza ora** per salvare di nuovo il disegno nello stesso file su Drive. Il link stesso non cambia mai.

Il file è un JSON del disegno, lo stesso file che [Export Manager](../export-manager/) scrive su Drive quando esporti quel disegno come JSON, quindi esportare lì aggiorna anche ciò che il link apre.

## Cosa vede l'altra persona

Aprendo il link si carica KulmanLab, si legge il file da Drive e lo si tiene come **nuovo disegno nel proprio browser**. Il terminale le dice: *Aperto {file}, ricevuto tramite link: è una copia propria in questo browser e l'originale non cambia.* La barra degli indirizzi torna all'indirizzo dell'app, e il disegno viene salvato nel suo [File Manager](../file-manager/) come qualsiasi altro.

Un link incollato in una scheda in cui KulmanLab è già aperto apre il disegno anche lì. Se il link è stato disattivato o il file eliminato, compare un avviso, *Il disegno condiviso non si può più aprire*, e si apre come al solito il suo disegno più recente. Se la connessione fallisce, l'avviso dice di controllarla e di riaprire il link.

## Interrompere la condivisione

Disattiva **Condivisione tramite link**, oppure elimina il file dal tuo Google Drive. Il link smette di aprire il disegno. Le copie già fatte restano a chi le ha fatte.

## Quando la condivisione fallisce

| Messaggio | Cosa fare |
|---|---|
| Google non ha consentito un link pubblico per questo file | Gli account di lavoro e scuola spesso bloccano la condivisione fuori dall'organizzazione. Usa un account personale, oppure [esporta](../export-manager/) il file e invialo. |
| L’accesso a Google Drive non è stato consentito | Hai chiuso o rifiutato la finestra di Google. Riattiva l'interruttore e consenti l'accesso. |
| La finestra di accesso Google è stata bloccata | Consenti i pop-up per il sito, poi riprova. |

## Da sapere

- Il file su Drive è impostato su **chiunque abbia il link può visualizzare**. Condividi il link solo con chi deve vedere il disegno.
- La condivisione richiede Google. Nei paesi in cui Google non è raggiungibile, il pulsante Condividi e il comando `Condividi` non vengono mostrati.

## Comandi correlati

- [Export Manager](../export-manager/) — salva un DXF o JSON sul computer o su Google Drive
- [Import](../import/) — apri un disegno dal computer o da Google Drive
- [File Manager](../file-manager/) — i disegni salvati nel browser, incluse le copie condivise che hai aperto
