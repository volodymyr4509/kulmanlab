---
title: "Comando ObjectSnapSettings — Le impostazioni disegno in una sola finestra"
description: "Il comando ObjectSnapSettings apre la finestra Impostazioni disegno — snap ad oggetto, tracciamento angolare, puntamento snap ad oggetto, griglia, input digitato, lazo e visualizzazione —, ognuna spiegata accanto all’elenco con un piccolo disegno."
keywords: ["impostazioni snap ad oggetto CAD", "snap tangente CAD", "snap perpendicolare CAD", "impostazioni disegno", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Il comando `ImpostazioniSnap` apre la finestra **Impostazioni disegno**, che raccoglie le impostazioni di disegno della barra di controllo. Ogni impostazione è spiegata accanto all’elenco, con un piccolo disegno tracciato come lo traccia la tela. Aprila con il pulsante a ingranaggio della barra di controllo o digita `ImpostazioniSnap`. Cambiare un’impostazione qui equivale ad attivare il suo pulsante nella barra, e ha effetto subito; **OK** mantiene le modifiche, mentre **Annulla** o la chiusura della finestra ripristina la situazione precedente.

## Le impostazioni

La finestra ha quattro gruppi. Sotto **Snap ad oggetto**, ogni snap è rientrato sotto l’interruttore **OSNAP** e si attenua mentre quell’interruttore è disattivato, mantenendo la sua spunta così da tornare com’era.

### Snap ad oggetto

| Impostazione | Cosa fa |
|---|---|
| `OSNAP` | Attiva o disattiva in una volta tutti gli snap al disegno: punti, intersezioni, tangenti, perpendicolari, parallele, estensioni e punti più vicini. Ognuno mantiene la propria impostazione. Snap alla griglia, puntamento snap ad oggetto e tracciamento angolare non cambiano. Si attiva e disattiva anche con **F3**. Attivo per impostazione predefinita. |
| `INT` | Il cursore si aggancia dove si incrociano due linee, archi, cerchi o altre forme. Mentre il cursore è tenuto su un angolo, si aggancia anche dove quella direzione incrocia qualcosa di disegnato. Attivo per impostazione predefinita. |
| `TANG` | Mentre una linea parte da un punto, avvicina il cursore a dove toccherebbe appena un cerchio, un arco, un’ellisse o una spline e si aggancia lì. Funziona in Linea, Polilinea e altri comandi, e trascinando l’estremità di una linea o polilinea. Disattivato per impostazione predefinita. |
| `PERP` | Mentre una linea parte da un punto, avvicina il cursore a una linea, un arco, un cerchio, un’ellisse, una spline o una polilinea e si aggancia dove la nuova linea la incontra ad angolo retto, indicato da un angolo retto verde. Funziona in Linea, Polilinea e altri comandi, trascinando l’estremità di una linea o polilinea e attraverso le viewport del layout. Disattivato per impostazione predefinita. |
| `PAR` | Mentre una linea parte da un punto, ferma per un attimo il cursore su una linea retta per contrassegnarla con un più. Poi, quando la nuova linea le corre parallela, il cursore viene tenuto su un raggio tratteggiato che ne riporta l’angolo e una lunghezza digitata posiziona il punto a quella distanza. I contrassegni restano fino alla fine del comando. Funziona anche con il tracciamento angolare disattivato. Disattivato per impostazione predefinita. |
| `EXT` | Una linea retta, o un segmento rettilineo di polilinea, che termina nel punto da cui il comando disegna o in un punto fissato prosegue oltre quell’estremità. Muovendosi lungo il prolungamento, il cursore viene tenuto sul prolungamento punteggiato, con indicato il suo angolo, e si aggancia dove incontra ciò che è disegnato, dove due prolungamenti si incontrano e dove il raggio di un blocco angolare ne incrocia uno. Una lunghezza digitata mentre ci si trova su di esso posiziona il punto a quella distanza oltre l’estremità della linea. Disattivato per impostazione predefinita. |
| `NEAR` | Quando nessun altro snap è vicino, il cursore si posa sul punto più vicino di ciò che ha sotto: una linea, un arco, un cerchio, un’ellisse, una spline o una polilinea, oppure le linee di un blocco, di una quota o di una linea di richiamo. Funziona in ogni comando e trascinando un grip. Disattivato per impostazione predefinita. |

Una polilinea chiusa si aggancia anche al centro dell’area che racchiude, tenendo conto dei suoi archi, così che una forma arrotondata abbia il suo vero centro.

Questi snap competono per distanza: vince quello più vicino al cursore. Un punto perpendicolare sotto il cursore vince su un blocco parallelo, a meno che non si stia digitando una lunghezza lungo il raggio.

### Puntamento

| Impostazione | Cosa fa |
|---|---|
| `ANGL` | Quando il cursore si avvicina a uno di questi angoli dall’ultimo punto, si blocca in quella direzione, mostrata da un raggio tratteggiato. Mentre è bloccato, digita una lunghezza e premi Invio per posare il punto a quella distanza. Quando più raggi sono a portata — un passo angolare, una linea contrassegnata, un prolungamento — vince il più vicino al cursore. |
| `OTRACK` | **Puntamento snap ad oggetto.** Lascia il cursore un attimo su un punto di snap per fissarlo, indicato da un più verde. Un punto fissato emette linee guida orizzontali e verticali, e il cursore si aggancia ad esse e ai loro incroci. L’ultimo punto fissato può anche fare da punto di partenza: quando il cursore si blocca su un angolo da esso, digita una lunghezza e premi Invio per posare il punto a quella distanza. |

### Griglia

| Impostazione | Cosa fa |
|---|---|
| `GRID` | Mostra la griglia di sfondo. La sua spaziatura cambia con lo zoom. Disattivarla non ferma lo snap alla griglia. |
| `SNAP` | Il cursore salta al punto di griglia più vicino, indicato da un più color accento, così i punti scelti cadono su coordinate tonde. Uno snap a un oggetto vicino al cursore ha comunque la precedenza. Il passo della griglia segue lo zoom. |

### Input e visualizzazione

| Impostazione | Cosa fa |
|---|---|
| `REL` | Un punto X,Y digitato si misura dall’ultimo punto scelto, come se iniziasse con @. Backspace toglie la @ per un punto nelle coordinate del disegno. Disattivato, digita tu la @ per uno scostamento. |
| `LASSO` | Premi e trascina su uno spazio vuoto per tracciare un lazo libero attorno a ciò che vuoi, invece di un rettangolo. Ciò che il lazo racchiude viene selezionato. |
| `LWT` | Disegna le linee con il loro spessore, così quelle più pesanti appaiono più spesse. Disattivato, ogni linea è disegnata sottile, il che può rendere più leggibile un disegno fitto. |

**ANGL** ha una riga propria per il passo: scegli 10°, 20°, 30°, 45° o 90°, oppure scegli **Personalizzato** e digita qualsiasi angolo da 1° a 180°.

## Nella barra di controllo

`LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` e `OTRACK` sono pulsanti della barra, disegnati come segni anziché parole: grigi quando sono disattivati, del colore di risalto quando sono attivi. Passaci sopra per vedere il nome e, per `ANGL`, l’angolo in uso. Le etichette di questa finestra nominano gli stessi pulsanti. In un layout con un viewport selezionato, il blocco e la scala del viewport sono i primi sulla barra. Gli snap ad oggetto stanno in un elenco dietro il pulsante con un quadrato e una piccola maniglia nell’angolo, prima del pulsante di isolamento oggetti e dell’ingranaggio; è acceso mentre lo snap ad oggetto è attivo. Ogni riga dell’elenco mostra il simbolo che la tela usa per quello snap, il suo nome e una spunta. Un divisore isola **Snap ad oggetto**, e le righe sotto si attenuano mentre è disattivato. Una riga semplicemente deselezionata non si attenua; si attenuano solo le righe il cui interruttore sopra è disattivato. Premi **F3** in qualsiasi momento, anche a comando in corso o mentre digiti, per attivare e disattivare lo snap ad oggetto.

Impostazioni predefinite: snap ad oggetto, intersezione, visualizzazione della griglia, puntamento snap ad oggetto e spessori di linea sono attivi; il tracciamento angolare parte da 45°. Snap alla griglia, tangente, perpendicolare, parallelo, estensione, più vicino, input relativo e lazo sono disattivati. **Ripristina predefiniti** riporta ogni impostazione a come parte.

---

*Correlati: [Puntamento snap ad oggetto](../../interface/vector-pins/), [Tracciamento della distanza](../../interface/distance-tracking/), [Griglia e Snap](../../interface/grid-snap/), [Inserimento coordinate](../../interface/coordinate-entry/)*
