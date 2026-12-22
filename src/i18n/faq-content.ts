export type FaqItem = { q: string; a: string };
export type FaqSection = { headingKey: string; items: FaqItem[] };

export const faqContent: Record<string, FaqSection[]> = {
  en: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Is KulmanLab really free?', a: 'Yes — completely free. No subscription, no credit card, no hidden plan. The full feature set is available to everyone with no limits.' },
        { q: 'Do I need to create an account?', a: 'No. There is no login, no sign-up, and no email required. Open the app and start drawing immediately.' },
        { q: 'What browsers are supported?', a: 'Any modern desktop browser — Chrome, Firefox, Safari, and Edge all work. KulmanLab is desktop-only; mobile and tablet are not currently supported.' },
        { q: 'Does it work offline?', a: 'Partly. Once open, the app keeps working without an internet connection. You need a connection to open or reload it, and to use Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Where are my drawings stored?', a: "In your browser's IndexedDB — on your own device. Nothing is uploaded unless you choose to save or share it through Google Drive. Each browser on each device has its own independent storage." },
        { q: 'What happens if I clear my browser data?', a: 'Your saved drawings will be lost. Always export a JSON copy of anything important before clearing browser storage.' },
        { q: 'Can I open .dwg files?', a: 'KulmanLab supports DXF (Drawing Exchange Format), not the proprietary DWG format. Most desktop CAD applications can export DXF, so export from your source app first.' },
        { q: 'Which export formats are available?', a: 'DXF and JSON via Export — DXF for round-tripping with other CAD tools, JSON for full-fidelity saves (including dimensions and leaders) within KulmanLab. Print separately exports PNG, JPEG, WebP, or PDF images, with an optional area crop and monochrome toggle.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Does it have a command terminal?', a: 'Yes. Type commands directly — LINE, CIRCLE, MOVE, TRIM, and 50+ others. The terminal supports history (arrow keys), autocomplete (Tab), and exact numeric input.' },
        { q: 'Is there layer support?', a: 'Full layer management: create, rename, freeze, lock, and isolate layers. Set color, linetype, and lineweight per layer. All layer data is preserved in DXF export.' },
        { q: 'What dimension types are available?', a: 'Linear, aligned, radius, diameter, angular, and continue dimensions. All stored as standard DXF DIMENSION entities compatible with other DXF-capable CAD tools.' },
        { q: 'Can I edit geometry with grips?', a: 'Yes. Select any entity to reveal grip handles at key points — endpoints, midpoints, centers, arc ends. Drag to reshape directly on the canvas, or type a value while dragging for exact placement.' },
        { q: 'Is real-time collaboration supported?', a: 'Not currently. KulmanLab is a single-user tool, but you can share a drawing by link through Google Drive; whoever opens it gets their own copy.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Are KulmanLab DXF files compatible with other CAD software?', a: 'Yes. KulmanLab reads and writes AC1032 DXF — a widely supported version. Files open correctly in LibreCAD, QCAD, BricsCAD, FreeCAD, and any other DXF-capable tool.' },
        { q: 'What is the difference between DXF and DWG?', a: 'DXF is an open, text-based exchange format designed for interoperability. DWG is a proprietary binary format. KulmanLab uses DXF, which is readable by virtually every CAD tool.' },
        { q: 'Can KulmanLab replace my desktop CAD software?', a: 'For 2D drafting — yes. KulmanLab has a full command terminal, layers, snapping, dimensions, grip editing, and DXF compatibility. It does not support 3D, xrefs, or parametric constraints.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Does KulmanLab collect my drawing data?', a: 'No. Nothing is uploaded unless you choose to save or share it through Google Drive. KulmanLab uses Google Analytics for anonymous usage metrics (page views, session counts) — no drawing content is involved.' },
        { q: 'Are cookies used?', a: 'Cookies are used for Google Analytics, which collects anonymous usage metrics (page views, session counts).' },
      ],
    },
  ],

  de: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Ist KulmanLab wirklich kostenlos?', a: 'Ja — vollständig kostenlos. Kein Abonnement, keine Kreditkarte, kein versteckter Plan. Der vollständige Funktionsumfang steht jedem ohne Einschränkungen zur Verfügung.' },
        { q: 'Muss ich ein Konto erstellen?', a: 'Nein. Es gibt kein Login, keine Registrierung und keine E-Mail-Adresse erforderlich. Öffnen Sie die App und beginnen Sie sofort mit dem Zeichnen.' },
        { q: 'Welche Browser werden unterstützt?', a: 'Jeder moderne Desktop-Browser — Chrome, Firefox, Safari und Edge funktionieren alle. KulmanLab ist nur für Desktop; Mobil und Tablet werden derzeit nicht unterstützt.' },
        { q: 'Funktioniert es offline?', a: 'Teilweise. Einmal geöffnet, funktioniert die App auch ohne Internetverbindung weiter. Zum Öffnen oder Neuladen und für Google Drive ist eine Verbindung nötig.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Wo werden meine Zeichnungen gespeichert?', a: 'Im IndexedDB Ihres Browsers — auf Ihrem eigenen Gerät. Es wird nichts hochgeladen, es sei denn, Sie speichern oder teilen es selbst über Google Drive. Jeder Browser auf jedem Gerät hat seinen eigenen unabhängigen Speicher.' },
        { q: 'Was passiert, wenn ich meine Browserdaten lösche?', a: 'Ihre gespeicherten Zeichnungen gehen verloren. Exportieren Sie immer eine JSON-Kopie von allem Wichtigen, bevor Sie den Browser-Speicher leeren.' },
        { q: 'Kann ich .dwg-Dateien öffnen?', a: 'KulmanLab unterstützt DXF (Drawing Exchange Format), nicht das proprietäre DWG-Format. Die meisten Desktop-CAD-Anwendungen können DXF exportieren, exportieren Sie also zuerst aus Ihrer Quell-App.' },
        { q: 'Welche Exportformate sind verfügbar?', a: 'DXF und JSON über Export — DXF für den Austausch mit anderen CAD-Tools, JSON für vollständige Sicherungen (inklusive Bemaßungen und Führungslinien) innerhalb von KulmanLab. Separat exportiert Print PNG-, JPEG-, WebP- oder PDF-Bilder, mit optionalem Bildausschnitt und Schwarz-Weiß-Modus.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Hat es ein Befehlsterminal?', a: 'Ja. Geben Sie Befehle direkt ein — LINE, CIRCLE, MOVE, TRIM und über 50 weitere. Das Terminal unterstützt Verlauf (Pfeiltasten), Autovervollständigung (Tab) und exakte numerische Eingabe.' },
        { q: 'Gibt es Layer-Unterstützung?', a: 'Vollständige Layer-Verwaltung: Erstellen, Umbenennen, Einfrieren, Sperren und Isolieren von Layern. Farbe, Linientyp und Linienstärke pro Layer festlegen. Alle Layer-Daten werden beim DXF-Export erhalten.' },
        { q: 'Welche Bemaßungstypen sind verfügbar?', a: 'Linear-, Ausgerichtete, Radius-, Durchmesser-, Winkel- und Fortsetzungsmaße. Alle als standardmäßige DXF-DIMENSION-Entitäten gespeichert, kompatibel mit anderen DXF-fähigen CAD-Tools.' },
        { q: 'Kann ich Geometrie mit Griffen bearbeiten?', a: 'Ja. Wählen Sie eine Entität aus, um Griffpunkte an wichtigen Stellen anzuzeigen — Endpunkte, Mittelpunkte, Zentren, Bogenenden. Ziehen Sie direkt auf der Zeichenfläche zur Neugestaltung oder geben Sie während des Ziehens einen Wert ein.' },
        { q: 'Wird Echtzeit-Zusammenarbeit unterstützt?', a: 'Derzeit nicht. KulmanLab ist ein Einzelbenutzer-Tool, aber Sie können eine Zeichnung per Link über Google Drive teilen; wer sie öffnet, erhält eine eigene Kopie.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Sind KulmanLab-DXF-Dateien mit anderer CAD-Software kompatibel?', a: 'Ja. KulmanLab liest und schreibt AC1032 DXF — eine weit verbreitete Version. Dateien öffnen sich korrekt in LibreCAD, QCAD, BricsCAD, FreeCAD und jedem anderen DXF-fähigen Tool.' },
        { q: 'Was ist der Unterschied zwischen DXF und DWG?', a: 'DXF ist ein offenes, textbasiertes Austauschformat für Interoperabilität. DWG ist ein proprietäres Binärformat. KulmanLab verwendet DXF, das von praktisch jedem CAD-Tool gelesen werden kann.' },
        { q: 'Kann KulmanLab meine Desktop-CAD-Software ersetzen?', a: 'Für 2D-Zeichnungen — ja. KulmanLab verfügt über ein vollständiges Befehlsterminal, Layer, Fangen, Bemaßungen, Griffbearbeitung und DXF-Kompatibilität. Es unterstützt kein 3D, Xrefs oder parametrische Einschränkungen.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Sammelt KulmanLab meine Zeichnungsdaten?', a: 'Nein. Es wird nichts hochgeladen, es sei denn, Sie speichern oder teilen es selbst über Google Drive. KulmanLab verwendet Google Analytics für anonyme Nutzungsmetriken (Seitenaufrufe, Sitzungsanzahl) — kein Zeichnungsinhalt ist beteiligt.' },
        { q: 'Werden Cookies verwendet?', a: 'Cookies werden für Google Analytics verwendet, das anonyme Nutzungsmetriken erfasst (Seitenaufrufe, Sitzungsanzahl).' },
      ],
    },
  ],

  es: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: '¿KulmanLab es realmente gratuito?', a: 'Sí — completamente gratuito. Sin suscripción, sin tarjeta de crédito, sin plan oculto. El conjunto completo de funciones está disponible para todos sin límites.' },
        { q: '¿Necesito crear una cuenta?', a: 'No. No hay inicio de sesión, ni registro, ni correo electrónico necesario. Abre la app y empieza a dibujar de inmediato.' },
        { q: '¿Qué navegadores son compatibles?', a: 'Cualquier navegador de escritorio moderno — Chrome, Firefox, Safari y Edge funcionan todos. KulmanLab es solo para escritorio; móvil y tablet no están soportados actualmente.' },
        { q: '¿Funciona sin conexión?', a: 'En parte. Una vez abierta, la app sigue funcionando sin conexión a internet. Necesitas conexión para abrirla o recargarla y para usar Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: '¿Dónde se guardan mis dibujos?', a: 'En el IndexedDB de tu navegador — en tu propio dispositivo. No se sube nada salvo que decidas guardarlo o compartirlo mediante Google Drive. Cada navegador en cada dispositivo tiene su propio almacenamiento independiente.' },
        { q: '¿Qué pasa si borro los datos del navegador?', a: 'Tus dibujos guardados se perderán. Exporta siempre una copia JSON de todo lo importante antes de borrar el almacenamiento del navegador.' },
        { q: '¿Puedo abrir archivos .dwg?', a: 'KulmanLab admite DXF (Drawing Exchange Format), no el formato propietario DWG. La mayoría de las aplicaciones CAD de escritorio pueden exportar DXF, así que exporta primero desde tu aplicación de origen.' },
        { q: '¿Qué formatos de exportación están disponibles?', a: 'DXF y JSON mediante Export — DXF para intercambio con otras herramientas CAD, JSON para guardados con fidelidad completa (incluidas cotas y líneas de referencia) dentro de KulmanLab. Por separado, Print exporta imágenes PNG, JPEG, WebP o PDF, con recorte de área opcional y modo monocromo.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: '¿Tiene terminal de comandos?', a: 'Sí. Escribe comandos directamente — LINE, CIRCLE, MOVE, TRIM y más de 50 otros. El terminal admite historial (teclas de flecha), autocompletado (Tab) y entrada numérica exacta.' },
        { q: '¿Hay soporte de capas?', a: 'Gestión completa de capas: crear, renombrar, congelar, bloquear y aislar capas. Establece color, tipo de línea y grosor por capa. Todos los datos de capa se conservan en la exportación DXF.' },
        { q: '¿Qué tipos de cotas están disponibles?', a: 'Cotas lineales, alineadas, de radio, diámetro, angulares y en cadena. Todas almacenadas como entidades DIMENSION estándar de DXF, compatibles con otras herramientas CAD con soporte DXF.' },
        { q: '¿Puedo editar geometría con puntos de control?', a: 'Sí. Selecciona cualquier entidad para revelar los puntos de control en posiciones clave — extremos, puntos medios, centros, extremos de arco. Arrastra para modificar directamente en el lienzo, o escribe un valor mientras arrastras para posicionamiento exacto.' },
        { q: '¿Se admite colaboración en tiempo real?', a: 'Actualmente no. KulmanLab es una herramienta monousuario, pero puedes compartir un dibujo mediante un enlace de Google Drive; quien lo abre recibe su propia copia.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: '¿Los archivos DXF de KulmanLab son compatibles con otro software CAD?', a: 'Sí. KulmanLab lee y escribe DXF AC1032 — una versión ampliamente compatible. Los archivos se abren correctamente en LibreCAD, QCAD, BricsCAD, FreeCAD y cualquier otra herramienta con soporte DXF.' },
        { q: '¿Cuál es la diferencia entre DXF y DWG?', a: 'DXF es un formato de intercambio abierto y basado en texto diseñado para la interoperabilidad. DWG es un formato binario propietario. KulmanLab usa DXF, que puede ser leído por prácticamente cualquier herramienta CAD.' },
        { q: '¿Puede KulmanLab reemplazar mi software CAD de escritorio?', a: 'Para dibujo 2D — sí. KulmanLab tiene un terminal de comandos completo, capas, ajuste, cotas, edición con puntos de control y compatibilidad DXF. No admite 3D, referencias externas ni restricciones paramétricas.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: '¿KulmanLab recopila los datos de mis dibujos?', a: 'No. No se sube nada salvo que decidas guardarlo o compartirlo mediante Google Drive. KulmanLab usa Google Analytics para métricas de uso anónimas (visitas a páginas, recuentos de sesiones) — no se involucra ningún contenido de dibujo.' },
        { q: '¿Se usan cookies?', a: 'Se usan cookies para Google Analytics, que recopila métricas de uso anónimas (vistas de página, número de sesiones).' },
      ],
    },
  ],

  fr: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab est-il vraiment gratuit ?', a: "Oui — complètement gratuit. Pas d'abonnement, pas de carte de crédit, pas de plan caché. L'ensemble complet des fonctionnalités est disponible pour tous sans limite." },
        { q: 'Faut-il créer un compte ?', a: "Non. Il n'y a pas de connexion, pas d'inscription et aucun email requis. Ouvrez l'application et commencez à dessiner immédiatement." },
        { q: 'Quels navigateurs sont pris en charge ?', a: "Tout navigateur de bureau moderne — Chrome, Firefox, Safari et Edge fonctionnent tous. KulmanLab est uniquement pour bureau ; le mobile et la tablette ne sont pas pris en charge actuellement." },
        { q: 'Fonctionne-t-il hors ligne ?', a: "En partie. Une fois ouverte, l'application continue de fonctionner sans connexion internet. Il faut une connexion pour l'ouvrir ou la recharger, et pour utiliser Google Drive." },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Où mes dessins sont-ils stockés ?', a: "Dans le IndexedDB de votre navigateur — sur votre propre appareil. Rien n'est envoyé en ligne, sauf si vous choisissez de l'enregistrer ou de le partager via Google Drive. Chaque navigateur sur chaque appareil a son propre stockage indépendant." },
        { q: "Que se passe-t-il si j'efface les données de mon navigateur ?", a: "Vos dessins sauvegardés seront perdus. Exportez toujours une copie JSON de tout ce qui est important avant d'effacer le stockage du navigateur." },
        { q: 'Puis-je ouvrir des fichiers .dwg ?', a: "KulmanLab prend en charge le DXF (Drawing Exchange Format), pas le format propriétaire DWG. La plupart des applications CAO de bureau peuvent exporter en DXF, exportez donc d'abord depuis votre application source." },
        { q: "Quels formats d'export sont disponibles ?", a: "DXF et JSON via Export — DXF pour l'échange avec d'autres outils CAO, JSON pour une sauvegarde à fidélité totale (y compris cotes et lignes de repère) dans KulmanLab. Séparément, Print exporte des images PNG, JPEG, WebP ou PDF, avec une zone de recadrage optionnelle et un mode monochrome." },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Y a-t-il un terminal de commandes ?', a: "Oui. Tapez des commandes directement — LINE, CIRCLE, MOVE, TRIM et plus de 50 autres. Le terminal prend en charge l'historique (touches fléchées), la complétion automatique (Tab) et la saisie numérique précise." },
        { q: 'Y a-t-il une gestion des calques ?', a: "Gestion complète des calques : créer, renommer, geler, verrouiller et isoler des calques. Définissez la couleur, le type de ligne et l'épaisseur par calque. Toutes les données de calque sont préservées dans l'export DXF." },
        { q: 'Quels types de cotes sont disponibles ?', a: "Linéaires, alignées, de rayon, de diamètre, angulaires et en chaîne. Toutes stockées comme entités DIMENSION DXF standard compatibles avec d'autres outils CAO." },
        { q: 'Puis-je éditer la géométrie avec des poignées ?', a: "Oui. Sélectionnez une entité pour révéler les poignées aux points clés — extrémités, points médians, centres, extrémités d'arc. Faites glisser pour remodeler directement sur le canevas, ou tapez une valeur en faisant glisser pour un positionnement précis." },
        { q: 'La collaboration en temps réel est-elle prise en charge ?', a: "Pas actuellement. KulmanLab est un outil mono-utilisateur, mais vous pouvez partager un dessin par lien via Google Drive ; la personne qui l'ouvre reçoit sa propre copie." },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: "Les fichiers DXF de KulmanLab sont-ils compatibles avec d'autres logiciels CAO ?", a: "Oui. KulmanLab lit et écrit AC1032 DXF — une version largement prise en charge. Les fichiers s'ouvrent correctement dans LibreCAD, QCAD, BricsCAD, FreeCAD et tout autre outil compatible DXF." },
        { q: 'Quelle est la différence entre DXF et DWG ?', a: "DXF est un format d'échange ouvert basé sur du texte, conçu pour l'interopérabilité. DWG est un format binaire propriétaire. KulmanLab utilise DXF, qui est lisible par pratiquement tout outil CAO." },
        { q: 'KulmanLab peut-il remplacer mon logiciel CAO de bureau ?', a: "Pour la conception 2D — oui. KulmanLab possède un terminal de commandes complet, des calques, l'accrochage, des cotes, l'édition par poignées et la compatibilité DXF. Il ne prend pas en charge la 3D, les références externes ni les contraintes paramétriques." },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab collecte-t-il mes données de dessin ?', a: "Non. Rien n'est envoyé en ligne, sauf si vous choisissez de l'enregistrer ou de le partager via Google Drive. KulmanLab utilise Google Analytics pour des métriques d'utilisation anonymes (vues de pages, nombre de sessions) — aucun contenu de dessin n'est impliqué." },
        { q: 'Des cookies sont-ils utilisés ?', a: "Des cookies sont utilisés pour Google Analytics, qui collecte des statistiques d'utilisation anonymes (pages vues, nombre de sessions)." },
      ],
    },
  ],

  it: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab è davvero gratuito?', a: 'Sì — completamente gratuito. Nessun abbonamento, nessuna carta di credito, nessun piano nascosto. Il set completo di funzionalità è disponibile per tutti senza limiti.' },
        { q: 'Devo creare un account?', a: 'No. Non ci sono login, registrazione o email richiesti. Apri l\'app e inizia a disegnare immediatamente.' },
        { q: 'Quali browser sono supportati?', a: 'Qualsiasi browser desktop moderno — Chrome, Firefox, Safari ed Edge funzionano tutti. KulmanLab è solo per desktop; mobile e tablet non sono attualmente supportati.' },
        { q: 'Funziona offline?', a: "In parte. Una volta aperta, l'app continua a funzionare senza connessione internet. Serve una connessione per aprirla o ricaricarla e per usare Google Drive." },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Dove sono archiviati i miei disegni?', a: 'Nel IndexedDB del tuo browser — sul tuo dispositivo. Nulla viene caricato online, a meno che tu non scelga di salvarlo o condividerlo tramite Google Drive. Ogni browser su ogni dispositivo ha il proprio archivio indipendente.' },
        { q: 'Cosa succede se cancello i dati del browser?', a: 'I tuoi disegni salvati andranno persi. Esporta sempre una copia JSON di tutto ciò che è importante prima di cancellare l\'archivio del browser.' },
        { q: 'Posso aprire file .dwg?', a: 'KulmanLab supporta DXF (Drawing Exchange Format), non il formato proprietario DWG. La maggior parte delle applicazioni CAD desktop può esportare DXF, quindi esporta prima dall\'applicazione sorgente.' },
        { q: 'Quali formati di esportazione sono disponibili?', a: "DXF e JSON tramite Export — DXF per lo scambio con altri strumenti CAD, JSON per salvataggi a piena fedeltà (comprese quote e linee di richiamo) all'interno di KulmanLab. Separatamente, Print esporta immagini PNG, JPEG, WebP o PDF, con ritaglio dell'area opzionale e modalità monocromatica." },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'C\'è un terminale comandi?', a: 'Sì. Digita i comandi direttamente — LINE, CIRCLE, MOVE, TRIM e oltre 50 altri. Il terminale supporta la cronologia (tasti freccia), il completamento automatico (Tab) e l\'input numerico esatto.' },
        { q: 'C\'è supporto per i livelli?', a: 'Gestione completa dei livelli: crea, rinomina, congela, blocca e isola i livelli. Imposta colore, tipo di linea e spessore per livello. Tutti i dati dei livelli vengono preservati nell\'esportazione DXF.' },
        { q: 'Quali tipi di quota sono disponibili?', a: 'Lineari, allineate, raggio, diametro, angolari e continue. Tutte archiviate come entità DIMENSION DXF standard compatibili con altri strumenti CAD.' },
        { q: 'Posso modificare la geometria con i grip?', a: 'Sì. Seleziona qualsiasi entità per rivelare i grip nei punti chiave — endpoint, punti medi, centri, estremità degli archi. Trascina per ridisegnare direttamente sulla lavagna, o digita un valore mentre trascini per un posizionamento preciso.' },
        { q: 'La collaborazione in tempo reale è supportata?', a: 'Non attualmente. KulmanLab è uno strumento per utente singolo, ma puoi condividere un disegno con un link tramite Google Drive; chi lo apre riceve la propria copia.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'I file DXF di KulmanLab sono compatibili con altri software CAD?', a: 'Sì. KulmanLab legge e scrive AC1032 DXF — una versione ampiamente supportata. I file si aprono correttamente in LibreCAD, QCAD, BricsCAD, FreeCAD e qualsiasi altro strumento compatibile DXF.' },
        { q: 'Qual è la differenza tra DXF e DWG?', a: 'DXF è un formato di scambio aperto basato su testo progettato per l\'interoperabilità. DWG è un formato binario proprietario. KulmanLab usa DXF, leggibile da praticamente qualsiasi strumento CAD.' },
        { q: 'KulmanLab può sostituire il mio software CAD desktop?', a: 'Per il disegno 2D — sì. KulmanLab ha un terminale comandi completo, livelli, snap, quote, modifica tramite grip e compatibilità DXF. Non supporta il 3D, i riferimenti esterni o i vincoli parametrici.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab raccoglie i miei dati di disegno?', a: 'No. Nulla viene caricato online, a meno che tu non scelga di salvarlo o condividerlo tramite Google Drive. KulmanLab usa Google Analytics per metriche di utilizzo anonime (visualizzazioni di pagina, conteggi di sessioni) — nessun contenuto di disegno è coinvolto.' },
        { q: 'Vengono usati cookie?', a: "I cookie sono usati per Google Analytics, che raccoglie metriche d'uso anonime (visualizzazioni di pagina, numero di sessioni)." },
      ],
    },
  ],

  pt: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'O KulmanLab é realmente gratuito?', a: 'Sim — completamente gratuito. Sem assinatura, sem cartão de crédito, sem plano oculto. O conjunto completo de recursos está disponível para todos sem limites.' },
        { q: 'Preciso criar uma conta?', a: 'Não. Não há login, cadastro ou e-mail necessário. Abra o app e comece a desenhar imediatamente.' },
        { q: 'Quais navegadores são suportados?', a: 'Qualquer navegador de desktop moderno — Chrome, Firefox, Safari e Edge funcionam. O KulmanLab é apenas para desktop; mobile e tablet não são suportados atualmente.' },
        { q: 'Funciona offline?', a: 'Em parte. Depois de aberto, o app continua funcionando sem conexão com a internet. É preciso conexão para abri-lo ou recarregá-lo e para usar o Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Onde meus desenhos são armazenados?', a: 'No IndexedDB do seu navegador — no seu próprio dispositivo. Nada é enviado, a menos que você escolha salvar ou compartilhar pelo Google Drive. Cada navegador em cada dispositivo tem seu próprio armazenamento independente.' },
        { q: 'O que acontece se eu limpar os dados do navegador?', a: 'Seus desenhos salvos serão perdidos. Sempre exporte uma cópia JSON de tudo que for importante antes de limpar o armazenamento do navegador.' },
        { q: 'Posso abrir arquivos .dwg?', a: 'O KulmanLab suporta DXF (Drawing Exchange Format), não o formato proprietário DWG. A maioria dos aplicativos CAD desktop pode exportar DXF, então exporte do seu aplicativo de origem primeiro.' },
        { q: 'Quais formatos de exportação estão disponíveis?', a: 'DXF e JSON via Export — DXF para intercâmbio com outras ferramentas CAD, JSON para salvamento com fidelidade total (incluindo cotas e linhas de chamada) dentro do KulmanLab. Separadamente, o Print exporta imagens PNG, JPEG, WebP ou PDF, com recorte de área opcional e modo monocromático.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Tem terminal de comandos?', a: 'Sim. Digite comandos diretamente — LINE, CIRCLE, MOVE, TRIM e mais de 50 outros. O terminal suporta histórico (teclas de seta), preenchimento automático (Tab) e entrada numérica exata.' },
        { q: 'Há suporte a camadas?', a: 'Gerenciamento completo de camadas: criar, renomear, congelar, bloquear e isolar camadas. Defina cor, tipo de linha e espessura por camada. Todos os dados de camada são preservados na exportação DXF.' },
        { q: 'Quais tipos de cota estão disponíveis?', a: 'Linear, alinhada, raio, diâmetro, angular e em série. Todas armazenadas como entidades DIMENSION DXF padrão, compatíveis com outras ferramentas CAD.' },
        { q: 'Posso editar geometria com grips?', a: 'Sim. Selecione qualquer entidade para revelar os grips nos pontos-chave — extremidades, pontos médios, centros, extremidades de arco. Arraste para remodelar diretamente na tela, ou digite um valor enquanto arrasta para posicionamento exato.' },
        { q: 'Colaboração em tempo real é suportada?', a: 'Atualmente não. O KulmanLab é uma ferramenta para usuário único, mas você pode compartilhar um desenho por link pelo Google Drive; quem abre recebe sua própria cópia.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Os arquivos DXF do KulmanLab são compatíveis com outros softwares CAD?', a: 'Sim. O KulmanLab lê e escreve DXF AC1032 — uma versão amplamente suportada. Os arquivos abrem corretamente no LibreCAD, QCAD, BricsCAD, FreeCAD e qualquer outra ferramenta compatível com DXF.' },
        { q: 'Qual é a diferença entre DXF e DWG?', a: 'DXF é um formato de intercâmbio aberto e baseado em texto, projetado para interoperabilidade. DWG é um formato binário proprietário. O KulmanLab usa DXF, que é legível por praticamente qualquer ferramenta CAD.' },
        { q: 'O KulmanLab pode substituir meu software CAD desktop?', a: 'Para desenho 2D — sim. O KulmanLab tem um terminal de comandos completo, camadas, snap, cotas, edição por grips e compatibilidade DXF. Não suporta 3D, referências externas ou restrições paramétricas.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'O KulmanLab coleta meus dados de desenho?', a: 'Não. Nada é enviado, a menos que você escolha salvar ou compartilhar pelo Google Drive. O KulmanLab usa Google Analytics para métricas de uso anônimas (visualizações de página, contagens de sessão) — nenhum conteúdo de desenho é envolvido.' },
        { q: 'São usados cookies?', a: 'Cookies são usados para o Google Analytics, que coleta métricas de uso anônimas (visualizações de página, contagem de sessões).' },
      ],
    },
  ],

  zh: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab 真的免费吗？', a: '是的——完全免费。无订阅、无信用卡、无隐藏计划。完整功能集对所有人无限制开放。' },
        { q: '我需要创建账户吗？', a: '不需要。无需登录、注册或邮箱。打开应用即可立即开始绘图。' },
        { q: '支持哪些浏览器？', a: '任何现代桌面浏览器——Chrome、Firefox、Safari 和 Edge 均可使用。KulmanLab 仅支持桌面端，目前不支持移动端和平板。' },
        { q: '可以离线使用吗？', a: '部分可以。应用打开后，即使没有互联网连接也能继续工作。打开或重新加载应用以及使用 Google Drive 时需要联网。' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: '我的图纸存储在哪里？', a: '存储在您浏览器的 IndexedDB 中——在您自己的设备上。除非您选择通过 Google Drive 保存或分享，否则不会上传任何内容。每台设备上的每个浏览器都有独立的存储空间。' },
        { q: '如果我清除浏览器数据会怎样？', a: '您保存的图纸将会丢失。在清除浏览器存储之前，请务必导出重要图纸的 JSON 副本。' },
        { q: '可以打开 .dwg 文件吗？', a: 'KulmanLab 支持 DXF（图形交换格式），不支持专有的 DWG 格式。大多数桌面 CAD 应用可以导出 DXF，请先从源应用导出。' },
        { q: '支持哪些导出格式？', a: '通过 Export 支持 DXF 和 JSON——DXF 用于与其他 CAD 工具交换，JSON 用于在 KulmanLab 内部完整保真保存（包括标注和引线）。另外，Print 可导出 PNG、JPEG、WebP 或 PDF 图像，并可选择裁剪区域和黑白模式。' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: '有命令终端吗？', a: '有。直接输入命令——LINE、CIRCLE、MOVE、TRIM 等 50 多个。终端支持历史记录（方向键）、自动补全（Tab）和精确数字输入。' },
        { q: '支持图层吗？', a: '完整的图层管理：创建、重命名、冻结、锁定和隔离图层。为每个图层设置颜色、线型和线宽。所有图层数据在 DXF 导出时均会保留。' },
        { q: '支持哪些标注类型？', a: '线性、对齐、半径、直径、角度和连续标注。全部作为与其他 CAD 工具兼容的标准 DXF DIMENSION 实体存储。' },
        { q: '可以使用夹点编辑几何图形吗？', a: '可以。选择任意实体，即可在关键点——端点、中点、圆心、弧端点——显示夹点。拖动可直接在画布上重塑，或在拖动时输入数值进行精确定位。' },
        { q: '支持实时协作吗？', a: '目前不支持。KulmanLab 是单用户工具，但您可以通过 Google Drive 用链接分享图纸；打开链接的人会得到自己的副本。' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'KulmanLab 的 DXF 文件与其他 CAD 软件兼容吗？', a: '兼容。KulmanLab 读写 AC1032 DXF——一个广泛支持的版本。文件可在 LibreCAD、QCAD、BricsCAD、FreeCAD 及任何支持 DXF 的工具中正确打开。' },
        { q: 'DXF 和 DWG 有什么区别？', a: 'DXF 是专为互操作性设计的开放式文本交换格式。DWG 是专有二进制格式。KulmanLab 使用 DXF，几乎所有 CAD 工具都可读取。' },
        { q: 'KulmanLab 可以替代我的桌面 CAD 软件吗？', a: '用于 2D 绘图——可以。KulmanLab 拥有完整的命令终端、图层、捕捉、标注、夹点编辑和 DXF 兼容性。不支持 3D、外部参照或参数化约束。' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab 会收集我的图纸数据吗？', a: '不会。除非您选择通过 Google Drive 保存或分享，否则不会上传任何内容。KulmanLab 使用 Google Analytics 收集匿名使用数据（页面浏览量、会话数）——不涉及任何图纸内容。' },
        { q: '使用 Cookie 吗？', a: '网站使用 Cookie 用于 Google Analytics，以收集匿名使用指标（页面浏览量、会话数）。' },
      ],
    },
  ],

  tr: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab gerçekten ücretsiz mi?', a: 'Evet — tamamen ücretsiz. Abonelik yok, kredi kartı yok, gizli plan yok. Tam özellik seti herkese sınırsız olarak sunulmaktadır.' },
        { q: 'Hesap oluşturmam gerekiyor mu?', a: 'Hayır. Giriş, kayıt veya e-posta gerekmez. Uygulamayı açın ve hemen çizmeye başlayın.' },
        { q: 'Hangi tarayıcılar destekleniyor?', a: 'Herhangi bir modern masaüstü tarayıcı — Chrome, Firefox, Safari ve Edge çalışır. KulmanLab yalnızca masaüstü içindir; mobil ve tablet şu anda desteklenmemektedir.' },
        { q: 'Çevrimdışı çalışır mı?', a: "Kısmen. Uygulama bir kez açıldıktan sonra internet bağlantısı olmadan da çalışmaya devam eder. Açmak veya yeniden yüklemek ve Google Drive'ı kullanmak için bağlantı gerekir." },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Çizimlerim nerede saklanır?', a: "Tarayıcınızın IndexedDB'ında — kendi cihazınızda. Google Drive üzerinden kaydetmeyi veya paylaşmayı seçmediğiniz sürece hiçbir şey yüklenmez. Her cihazda her tarayıcının bağımsız depolama alanı vardır." },
        { q: 'Tarayıcı verilerimi temizlersem ne olur?', a: 'Kayıtlı çizimleriniz kaybolur. Tarayıcı depolamasını temizlemeden önce her zaman önemli çizimlerin JSON kopyasını dışa aktarın.' },
        { q: '.dwg dosyalarını açabilir miyim?', a: 'KulmanLab, DXF (Drawing Exchange Format) formatını destekler, tescilli DWG formatını değil. Çoğu masaüstü CAD uygulaması DXF dışa aktarabilir, bu yüzden önce kaynak uygulamanızdan dışa aktarın.' },
        { q: 'Hangi dışa aktarma formatları mevcut?', a: 'Export ile DXF ve JSON — DXF diğer CAD araçlarıyla değiş tokuş için, JSON ise KulmanLab içinde tam sadakatle kaydetmek için (ölçüler ve lider çizgileri dahil). Ayrıca Print, PNG, JPEG, WebP veya PDF görüntüleri dışa aktarır; isteğe bağlı alan kırpma ve monokrom seçeneğiyle.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Komut terminali var mı?', a: 'Evet. Komutları doğrudan yazın — LINE, CIRCLE, MOVE, TRIM ve 50\'den fazlası. Terminal geçmişi (ok tuşları), otomatik tamamlamayı (Tab) ve tam sayısal girişi destekler.' },
        { q: 'Katman desteği var mı?', a: 'Tam katman yönetimi: katman oluştur, yeniden adlandır, dondur, kilitle ve izole et. Katman başına renk, çizgi türü ve çizgi kalınlığı ayarla. Tüm katman verileri DXF dışa aktarımında korunur.' },
        { q: 'Hangi ölçü türleri mevcut?', a: 'Doğrusal, hizalı, yarıçap, çap, açısal ve zincir. Tümü diğer CAD araçlarıyla uyumlu standart DXF DIMENSION nesneleri olarak saklanır.' },
        { q: 'Tutamaçlarla geometri düzenleyebilir miyim?', a: 'Evet. Anahtar noktalarda — uç noktalar, orta noktalar, merkezler, yay uçları — tutamaçları ortaya çıkarmak için herhangi bir nesneyi seçin. Doğrudan tuvalde yeniden şekillendirmek için sürükleyin veya tam yerleşim için sürükleme sırasında bir değer yazın.' },
        { q: 'Gerçek zamanlı işbirliği destekleniyor mu?', a: 'Şu anda hayır. KulmanLab tek kullanıcılı bir araçtır, ancak bir çizimi Google Drive üzerinden bağlantıyla paylaşabilirsiniz; açan kişi kendi kopyasını alır.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'KulmanLab DXF dosyaları diğer CAD yazılımlarıyla uyumlu mu?', a: 'Evet. KulmanLab AC1032 DXF okur ve yazar — yaygın olarak desteklenen bir sürüm. Dosyalar LibreCAD, QCAD, BricsCAD, FreeCAD ve diğer DXF uyumlu araçlarda doğru açılır.' },
        { q: 'DXF ve DWG arasındaki fark nedir?', a: 'DXF, birlikte çalışabilirlik için tasarlanmış açık, metin tabanlı bir değişim formatıdır. DWG tescilli bir ikili formattır. KulmanLab, neredeyse her CAD aracı tarafından okunabilen DXF kullanır.' },
        { q: 'KulmanLab masaüstü CAD yazılımımın yerini alabilir mi?', a: '2D çizim için — evet. KulmanLab tam komut terminali, katmanlar, yakalama, ölçüler, tutamaç düzenleme ve DXF uyumluluğuna sahiptir. 3D, dış referanslar veya parametrik kısıtlamaları desteklemiyor.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab çizim verilerimi topluyor mu?', a: 'Hayır. Google Drive üzerinden kaydetmeyi veya paylaşmayı seçmediğiniz sürece hiçbir şey yüklenmez. KulmanLab anonim kullanım metrikleri (sayfa görüntülemeleri, oturum sayıları) için Google Analytics kullanır — hiçbir çizim içeriği dahil değildir.' },
        { q: 'Çerez kullanılıyor mu?', a: 'Çerezler, anonim kullanım metriklerini (sayfa görüntüleme, oturum sayısı) toplayan Google Analytics için kullanılır.' },
      ],
    },
  ],

  uk: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab справді безкоштовний?', a: 'Так — повністю безкоштовний. Без підписки, без кредитної картки, без прихованих планів. Повний набір функцій доступний усім без обмежень.' },
        { q: 'Чи потрібно створювати акаунт?', a: 'Ні. Немає жодного входу, реєстрації та електронної пошти. Відкрийте додаток і одразу починайте малювати.' },
        { q: 'Які браузери підтримуються?', a: 'Будь-який сучасний браузер для настільного комп\'ютера — Chrome, Firefox, Safari та Edge. KulmanLab призначений лише для настільних ПК; мобільні пристрої та планшети наразі не підтримуються.' },
        { q: 'Чи працює він офлайн?', a: "Частково. Відкритий застосунок продовжує працювати й без інтернету. З'єднання потрібне, щоб відкрити чи перезавантажити його та щоб користуватися Google Drive." },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Де зберігаються мої кресленики?', a: 'У IndexedDB вашого браузера — на вашому пристрої. Нічого не вивантажується, якщо ви самі не вирішите зберегти чи поширити це через Google Drive. Кожен браузер на кожному пристрої має власне незалежне сховище.' },
        { q: 'Що станеться, якщо я очищу дані браузера?', a: 'Ваші збережені кресленики буде втрачено. Завжди експортуйте копію JSON важливих кресленнь перед очищенням сховища браузера.' },
        { q: 'Чи можна відкривати файли .dwg?', a: 'KulmanLab підтримує DXF (Drawing Exchange Format), а не власний формат DWG. Більшість настільних CAD-програм можуть експортувати DXF, тому спочатку виконайте експорт з вихідної програми.' },
        { q: 'Які формати експорту доступні?', a: 'DXF і JSON через Export — DXF для обміну з іншими CAD-інструментами, JSON для збереження з повною точністю (включно з розмірами та виносками) у KulmanLab. Окремо Print експортує зображення PNG, JPEG, WebP або PDF, з опціональним обрізанням області та монохромним режимом.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Чи є командний термінал?', a: 'Так. Вводьте команди безпосередньо — LINE, CIRCLE, MOVE, TRIM та понад 50 інших. Термінал підтримує історію (клавіші зі стрілками), автодоповнення (Tab) та точне числове введення.' },
        { q: 'Чи є підтримка шарів?', a: 'Повне керування шарами: створення, перейменування, заморожування, блокування та ізоляція шарів. Встановлення кольору, типу лінії та товщини для кожного шару. Усі дані шарів зберігаються при експорті DXF.' },
        { q: 'Які типи розмірів доступні?', a: 'Лінійні, паралельні, радіус, діаметр, кутові та ланцюгові. Усі зберігаються як стандартні об\'єкти DXF DIMENSION, сумісні з іншими CAD-інструментами.' },
        { q: 'Чи можна редагувати геометрію за допомогою ручок?', a: 'Так. Виділіть будь-який об\'єкт, щоб побачити ручки в ключових точках — кінцеві точки, середні точки, центри, кінці дуг. Перетягуйте для зміни форми прямо на полотні або вводьте значення під час перетягування для точного розміщення.' },
        { q: 'Чи підтримується співпраця в реальному часі?', a: 'Наразі ні. KulmanLab — інструмент для одного користувача, але ви можете поділитися креслеником за посиланням через Google Drive; той, хто його відкриє, отримає власну копію.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Чи сумісні DXF файли KulmanLab з іншим CAD-програмним забезпеченням?', a: 'Так. KulmanLab читає та записує AC1032 DXF — широко підтримувана версія. Файли коректно відкриваються у LibreCAD, QCAD, BricsCAD, FreeCAD та будь-якому іншому DXF-сумісному інструменті.' },
        { q: 'Яка різниця між DXF та DWG?', a: 'DXF — це відкритий текстовий формат обміну, розроблений для сумісності. DWG — власний бінарний формат. KulmanLab використовує DXF, який підтримується практично будь-яким CAD-інструментом.' },
        { q: 'Чи може KulmanLab замінити моє настільне CAD-програмне забезпечення?', a: 'Для 2D-креслення — так. KulmanLab має повний командний термінал, шари, прив\'язку, розміри, редагування ручками та сумісність DXF. Він не підтримує 3D, зовнішні посилання або параметричні обмеження.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Чи збирає KulmanLab дані моїх кресленнь?', a: 'Ні. Нічого не вивантажується, якщо ви самі не вирішите зберегти чи поширити це через Google Drive. KulmanLab використовує Google Analytics для анонімних показників використання (перегляди сторінок, кількість сеансів) — жодний вміст кресленнь не залучається.' },
        { q: 'Чи використовуються cookie?', a: 'Cookie використовуються для Google Analytics, який збирає анонімні метрики використання (перегляди сторінок, кількість сесій).' },
      ],
    },
  ],

  hi: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'क्या KulmanLab वाकई मुफ़्त है?', a: 'हां — पूरी तरह मुफ़्त। कोई सदस्यता नहीं, कोई क्रेडिट कार्ड नहीं, कोई छिपी हुई योजना नहीं। पूरा फ़ीचर सेट बिना किसी सीमा के सभी के लिए उपलब्ध है।' },
        { q: 'क्या मुझे खाता बनाना होगा?', a: 'नहीं। कोई लॉगिन, साइन-अप या ईमेल की आवश्यकता नहीं है। ऐप खोलें और तुरंत ड्राइंग शुरू करें।' },
        { q: 'कौन से ब्राउज़र समर्थित हैं?', a: 'कोई भी आधुनिक डेस्कटॉप ब्राउज़र — Chrome, Firefox, Safari और Edge सभी काम करते हैं। KulmanLab केवल डेस्कटॉप के लिए है; मोबाइल और टैबलेट वर्तमान में समर्थित नहीं हैं।' },
        { q: 'क्या यह ऑफ़लाइन काम करता है?', a: 'आंशिक रूप से। एक बार खुलने के बाद ऐप इंटरनेट कनेक्शन के बिना भी चलता रहता है। इसे खोलने या रीलोड करने और Google Drive का उपयोग करने के लिए कनेक्शन चाहिए।' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'मेरी ड्राइंग कहां संग्रहीत होती हैं?', a: 'आपके ब्राउज़र के IndexedDB में — आपके अपने डिवाइस पर। जब तक आप Google Drive के ज़रिए सहेजना या साझा करना न चुनें, कुछ भी अपलोड नहीं होता। प्रत्येक डिवाइस पर प्रत्येक ब्राउज़र का अपना स्वतंत्र स्टोरेज होता है।' },
        { q: 'अगर मैं ब्राउज़र डेटा साफ़ करूं तो क्या होगा?', a: 'आपकी सहेजी गई ड्राइंग खो जाएंगी। ब्राउज़र स्टोरेज साफ़ करने से पहले हमेशा महत्वपूर्ण ड्राइंग की JSON कॉपी निर्यात करें।' },
        { q: 'क्या मैं .dwg फ़ाइलें खोल सकता हूं?', a: 'KulmanLab DXF (Drawing Exchange Format) का समर्थन करता है, न कि DWG प्रारूप का। अधिकांश डेस्कटॉप CAD एप्लिकेशन DXF निर्यात कर सकते हैं, इसलिए पहले अपने स्रोत ऐप से निर्यात करें।' },
        { q: 'कौन से निर्यात प्रारूप उपलब्ध हैं?', a: 'Export के ज़रिए DXF और JSON — DXF अन्य CAD टूल के साथ आदान-प्रदान के लिए, JSON KulmanLab के भीतर पूर्ण-निष्ठा वाली सेव (डायमेंशन और लीडर सहित) के लिए। इसके अलावा, Print PNG, JPEG, WebP या PDF इमेज एक्सपोर्ट करता है, जिसमें वैकल्पिक क्षेत्र क्रॉप और मोनोक्रोम विकल्प शामिल है।' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'क्या कमांड टर्मिनल है?', a: 'हां। सीधे कमांड टाइप करें — LINE, CIRCLE, MOVE, TRIM और 50+ अन्य। टर्मिनल इतिहास (एरो कीज़), ऑटोकम्पलीट (Tab) और सटीक संख्यात्मक इनपुट का समर्थन करता है।' },
        { q: 'क्या लेयर समर्थन है?', a: 'पूर्ण लेयर प्रबंधन: लेयर बनाएं, नाम बदलें, फ्रीज़ करें, लॉक करें और आइसोलेट करें। प्रत्येक लेयर के लिए रंग, लाइनटाइप और लाइनवेट सेट करें। DXF निर्यात में सभी लेयर डेटा संरक्षित रहता है।' },
        { q: 'कौन से माप प्रकार उपलब्ध हैं?', a: 'रैखिक, संरेखित, त्रिज्या, व्यास, कोणीय और जारी माप। सभी मानक DXF DIMENSION ऑब्जेक्ट के रूप में संग्रहीत जो अन्य CAD टूल के साथ संगत हैं।' },
        { q: 'क्या मैं ग्रिप से ज्यामिति संपादित कर सकता हूं?', a: 'हां। किसी भी ऑब्जेक्ट को चुनें तो मुख्य बिंदुओं पर ग्रिप हैंडल दिखाई देते हैं — एंडपॉइंट, मिडपॉइंट, केंद्र, आर्क एंड। सीधे कैनवास पर खींचकर आकार बदलें, या सटीक प्लेसमेंट के लिए खींचते समय मूल्य टाइप करें।' },
        { q: 'क्या रियल-टाइम सहयोग समर्थित है?', a: 'अभी नहीं। KulmanLab एकल-उपयोगकर्ता टूल है, लेकिन आप Google Drive के ज़रिए लिंक से ड्राइंग साझा कर सकते हैं; जो उसे खोलता है उसे अपनी अलग कॉपी मिलती है।' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'क्या KulmanLab DXF फ़ाइलें अन्य CAD सॉफ़्टवेयर के साथ संगत हैं?', a: 'हां। KulmanLab AC1032 DXF पढ़ता और लिखता है — एक व्यापक रूप से समर्थित संस्करण। फ़ाइलें LibreCAD, QCAD, BricsCAD, FreeCAD और किसी भी अन्य DXF-सक्षम टूल में सही से खुलती हैं।' },
        { q: 'DXF और DWG में क्या अंतर है?', a: 'DXF एक खुला, टेक्स्ट-आधारित विनिमय प्रारूप है जो इंटरऑपरेबिलिटी के लिए डिज़ाइन किया गया है। DWG एक मालिकाना बाइनरी प्रारूप है। KulmanLab DXF का उपयोग करता है, जो लगभग हर CAD टूल द्वारा पढ़ा जा सकता है।' },
        { q: 'क्या KulmanLab मेरे डेस्कटॉप CAD सॉफ़्टवेयर की जगह ले सकता है?', a: '2D ड्राफ्टिंग के लिए — हां। KulmanLab में पूर्ण कमांड टर्मिनल, लेयर, स्नैपिंग, माप, ग्रिप एडिटिंग और DXF संगतता है। यह 3D, xref या पैरामीट्रिक कंस्ट्रेंट का समर्थन नहीं करता।' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'क्या KulmanLab मेरी ड्राइंग डेटा एकत्र करता है?', a: 'नहीं। जब तक आप Google Drive के ज़रिए सहेजना या साझा करना न चुनें, कुछ भी अपलोड नहीं होता। KulmanLab अनाम उपयोग मेट्रिक्स (पेज व्यू, सत्र गणना) के लिए Google Analytics का उपयोग करता है — कोई ड्राइंग सामग्री शामिल नहीं।' },
        { q: 'क्या कुकी का उपयोग होता है?', a: 'कुकी Google Analytics के लिए उपयोग होती हैं, जो अनाम उपयोग मेट्रिक्स (पेज व्यू, सत्र संख्या) एकत्र करता है।' },
      ],
    },
  ],

  ar: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'هل KulmanLab مجاني حقاً؟', a: 'نعم — مجاني تماماً. بدون اشتراك، بدون بطاقة ائتمان، بدون خطط مخفية. مجموعة الميزات الكاملة متاحة للجميع بدون قيود.' },
        { q: 'هل أحتاج إلى إنشاء حساب؟', a: 'لا. لا يوجد تسجيل دخول أو تسجيل أو بريد إلكتروني مطلوب. افتح التطبيق وابدأ الرسم فوراً.' },
        { q: 'ما المتصفحات المدعومة؟', a: 'أي متصفح حديث لسطح المكتب — Chrome وFirefox وSafari وEdge تعمل جميعها. KulmanLab مخصص لسطح المكتب فقط؛ الهاتف والجهاز اللوحي غير مدعومَين حالياً.' },
        { q: 'هل يعمل دون اتصال؟', a: 'جزئياً. بعد فتح التطبيق يستمر في العمل دون اتصال بالإنترنت. تحتاج إلى اتصال لفتحه أو إعادة تحميله ولاستخدام Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'أين تُخزَّن رسوماتي؟', a: 'في IndexedDB المتصفح — على جهازك الخاص. لا يُرفع أي شيء ما لم تختر حفظه أو مشاركته عبر Google Drive. كل متصفح على كل جهاز له تخزينه المستقل.' },
        { q: 'ماذا يحدث إذا مسحت بيانات المتصفح؟', a: 'ستُفقد رسوماتك المحفوظة. صدّر دائماً نسخة JSON من أي رسم مهم قبل مسح تخزين المتصفح.' },
        { q: 'هل يمكنني فتح ملفات .dwg؟', a: 'يدعم KulmanLab تنسيق DXF (Drawing Exchange Format) وليس تنسيق DWG الخاص. معظم تطبيقات CAD لسطح المكتب تستطيع تصدير DXF، لذا صدّر من تطبيقك المصدر أولاً.' },
        { q: 'ما تنسيقات التصدير المتاحة؟', a: 'DXF وJSON عبر Export — DXF للتبادل مع أدوات CAD الأخرى، وJSON للحفظ الكامل الدقة (بما في ذلك الأبعاد وخطوط القيادة) داخل KulmanLab. بشكل منفصل، يقوم Print بتصدير صور PNG أو JPEG أو WebP أو PDF، مع خيار اقتصاص منطقة اختياري ووضع أحادي اللون.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'هل توجد محطة أوامر؟', a: 'نعم. اكتب الأوامر مباشرة — LINE وCIRCLE وMOVE وTRIM وأكثر من 50 أمراً آخر. تدعم المحطة السجل (مفاتيح الأسهم) والإكمال التلقائي (Tab) والإدخال الرقمي الدقيق.' },
        { q: 'هل هناك دعم للطبقات؟', a: 'إدارة كاملة للطبقات: إنشاء وإعادة تسمية وتجميد وقفل وعزل الطبقات. ضبط اللون ونوع الخط وعرضه لكل طبقة. تُحفظ جميع بيانات الطبقات عند تصدير DXF.' },
        { q: 'ما أنواع الأبعاد المتاحة؟', a: 'خطية ومحاذاة ونصف قطر وقطر وزاوية ومستمرة. كلها مخزنة كعناصر DXF DIMENSION قياسية متوافقة مع أدوات CAD الأخرى.' },
        { q: 'هل يمكنني تحرير الهندسة بنقاط التحكم؟', a: 'نعم. حدد أي عنصر لإظهار نقاط التحكم عند النقاط الرئيسية — النهايات والنقط الوسطى والمراكز ونهايات الأقواس. اسحب لإعادة التشكيل مباشرة على اللوحة أو اكتب قيمة أثناء السحب للتموضع الدقيق.' },
        { q: 'هل التعاون الفوري مدعوم؟', a: 'ليس حالياً. KulmanLab أداة لمستخدم واحد، لكن يمكنك مشاركة رسم برابط عبر Google Drive، ومن يفتحه يحصل على نسخته الخاصة.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'هل ملفات DXF الخاصة بـ KulmanLab متوافقة مع برامج CAD الأخرى؟', a: 'نعم. يقرأ KulmanLab ويكتب DXF بتنسيق AC1032 — إصدار مدعوم على نطاق واسع. تُفتح الملفات بشكل صحيح في LibreCAD وQCAD وBricsCAD وFreeCAD وأي أداة تدعم DXF.' },
        { q: 'ما الفرق بين DXF وDWG؟', a: 'DXF تنسيق تبادل مفتوح نصي مصمم للتشغيل البيني. DWG تنسيق ثنائي خاص. يستخدم KulmanLab DXF الذي يمكن قراءته بواسطة أي أداة CAD تقريباً.' },
        { q: 'هل يمكن لـ KulmanLab أن يحل محل برنامج CAD لسطح المكتب؟', a: 'للرسم الثنائي الأبعاد — نعم. يحتوي KulmanLab على محطة أوامر كاملة وطبقات والتقاط وأبعاد وتحرير نقاط التحكم وتوافق DXF. لا يدعم ثلاثي الأبعاد أو المراجع الخارجية أو القيود البارامترية.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'هل يجمع KulmanLab بيانات رسوماتي؟', a: 'لا. لا يُرفع أي شيء ما لم تختر حفظه أو مشاركته عبر Google Drive. يستخدم KulmanLab Google Analytics لمقاييس الاستخدام المجهولة (مشاهدات الصفحة وعدد الجلسات) — لا يشمل ذلك محتوى الرسومات.' },
        { q: 'هل تُستخدم ملفات تعريف الارتباط؟', a: 'تُستخدم ملفات تعريف الارتباط لـ Google Analytics الذي يجمع مقاييس استخدام مجهولة الهوية (مشاهدات الصفحات، عدد الجلسات).' },
      ],
    },
  ],

  id: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Apakah KulmanLab benar-benar gratis?', a: 'Ya — sepenuhnya gratis. Tanpa langganan, tanpa kartu kredit, tanpa paket tersembunyi. Kumpulan fitur lengkap tersedia untuk semua orang tanpa batasan.' },
        { q: 'Apakah saya perlu membuat akun?', a: 'Tidak. Tidak ada login, pendaftaran, atau email yang diperlukan. Buka aplikasi dan langsung mulai menggambar.' },
        { q: 'Browser apa yang didukung?', a: 'Browser desktop modern mana pun — Chrome, Firefox, Safari, dan Edge semuanya berfungsi. KulmanLab hanya untuk desktop; perangkat mobile dan tablet belum didukung saat ini.' },
        { q: 'Apakah berfungsi offline?', a: 'Sebagian. Setelah dibuka, aplikasi tetap berjalan tanpa koneksi internet. Koneksi diperlukan untuk membuka atau memuat ulang aplikasi dan untuk memakai Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Di mana gambar saya disimpan?', a: 'Di IndexedDB browser Anda — di perangkat Anda sendiri. Tidak ada yang diunggah kecuali Anda memilih menyimpan atau membagikannya melalui Google Drive. Setiap browser di setiap perangkat memiliki penyimpanan independennya sendiri.' },
        { q: 'Apa yang terjadi jika saya menghapus data browser?', a: 'Gambar tersimpan Anda akan hilang. Selalu ekspor salinan JSON dari hal penting sebelum menghapus penyimpanan browser.' },
        { q: 'Bisakah saya membuka file .dwg?', a: 'KulmanLab mendukung DXF (Drawing Exchange Format), bukan format DWG yang bersifat proprietary. Sebagian besar aplikasi CAD desktop dapat mengekspor DXF, jadi ekspor dari aplikasi sumber Anda terlebih dahulu.' },
        { q: 'Format ekspor apa yang tersedia?', a: 'DXF dan JSON melalui Export — DXF untuk pertukaran dengan alat CAD lain, JSON untuk penyimpanan dengan fidelitas penuh (termasuk dimensi dan leader) di dalam KulmanLab. Secara terpisah, Print mengekspor gambar PNG, JPEG, WebP, atau PDF, dengan opsi pemotongan area dan mode monokrom.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Apakah ada terminal perintah?', a: 'Ya. Ketik perintah langsung — LINE, CIRCLE, MOVE, TRIM, dan lebih dari 50 lainnya. Terminal mendukung riwayat (tombol panah), pelengkapan otomatis (Tab), dan input numerik yang tepat.' },
        { q: 'Apakah ada dukungan layer?', a: 'Manajemen layer penuh: buat, ganti nama, bekukan, kunci, dan isolasi layer. Atur warna, tipe garis, dan ketebalan garis per layer. Semua data layer dipertahankan dalam ekspor DXF.' },
        { q: 'Jenis dimensi apa yang tersedia?', a: 'Linier, sejajar, radius, diameter, sudut, dan lanjutan. Semua disimpan sebagai entitas DIMENSION DXF standar yang kompatibel dengan alat CAD lainnya.' },
        { q: 'Bisakah saya mengedit geometri dengan grip?', a: 'Ya. Pilih entitas mana pun untuk menampilkan pegangan grip di titik-titik kunci — titik akhir, titik tengah, pusat, ujung busur. Seret untuk membentuk ulang langsung di kanvas, atau ketik nilai saat menyeret untuk penempatan yang tepat.' },
        { q: 'Apakah kolaborasi real-time didukung?', a: 'Belum saat ini. KulmanLab adalah alat pengguna tunggal, tetapi Anda dapat membagikan gambar lewat tautan melalui Google Drive; orang yang membukanya mendapat salinannya sendiri.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Apakah file DXF KulmanLab kompatibel dengan perangkat lunak CAD lain?', a: 'Ya. KulmanLab membaca dan menulis DXF AC1032 — versi yang didukung secara luas. File terbuka dengan benar di LibreCAD, QCAD, BricsCAD, FreeCAD, dan alat apapun yang mendukung DXF.' },
        { q: 'Apa perbedaan antara DXF dan DWG?', a: 'DXF adalah format pertukaran terbuka berbasis teks yang dirancang untuk interoperabilitas. DWG adalah format biner proprietary. KulmanLab menggunakan DXF yang dapat dibaca oleh hampir semua alat CAD.' },
        { q: 'Bisakah KulmanLab menggantikan perangkat lunak CAD desktop saya?', a: 'Untuk drafting 2D — ya. KulmanLab memiliki terminal perintah lengkap, layer, snapping, dimensi, grip editing, dan kompatibilitas DXF. Tidak mendukung 3D, xref, atau batasan parametrik.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Apakah KulmanLab mengumpulkan data gambar saya?', a: 'Tidak. Tidak ada yang diunggah kecuali Anda memilih menyimpan atau membagikannya melalui Google Drive. KulmanLab menggunakan Google Analytics untuk metrik penggunaan anonim (tampilan halaman, jumlah sesi) — tidak ada konten gambar yang terlibat.' },
        { q: 'Apakah cookie digunakan?', a: 'Cookie digunakan untuk Google Analytics, yang mengumpulkan metrik penggunaan anonim (tayangan halaman, jumlah sesi).' },
      ],
    },
  ],
  ja: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLabは本当に無料ですか？', a: 'はい、完全無料です。サブスクリプション、クレジットカード、隠れた料金プランは一切ありません。すべての機能を制限なくご利用いただけます。' },
        { q: 'アカウントの作成は必要ですか？', a: '不要です。ログイン、サインアップ、メールアドレスはいずれも必要ありません。アプリを開くだけですぐに作図を始められます。' },
        { q: '対応ブラウザは何ですか？', a: 'モダンなデスクトップブラウザであれば動作します。Chrome、Firefox、Safari、Edgeに対応しています。KulmanLabはデスクトップ専用です。モバイルやタブレットは現在非対応です。' },
        { q: 'オフラインでも使えますか？', a: '一部対応しています。いったん開けば、アプリはインターネット接続がなくても動作し続けます。アプリを開くときや再読み込みするとき、Google ドライブを使うときは接続が必要です。' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: '図面はどこに保存されますか？', a: 'ブラウザのIndexedDB、つまりご自身のデバイス上に保存されます。Google ドライブでの保存や共有を選ばない限り、何もアップロードされません。デバイスごと、ブラウザごとに独立したストレージが使われます。' },
        { q: 'ブラウザのデータを消去するとどうなりますか？', a: '保存済みの図面が失われます。重要なファイルはブラウザデータを消去する前に必ずJSONとしてエクスポートしておいてください。' },
        { q: '.dwgファイルは開けますか？', a: 'KulmanLabはDXF（Drawing Exchange Format）に対応しています。DWGには対応していません。多くのCADアプリからDXF形式でエクスポートできますので、先にDXFへ変換してください。' },
        { q: '出力できるファイル形式は何ですか？', a: 'Export では DXF と JSON に対応 — DXF は他の CAD ツールとのやり取り用、JSON は寸法やリーダーを含めた完全な保存用（KulmanLab 内部形式）です。別途、Print では PNG、JPEG、WebP、PDF 画像を書き出せ、任意のエリア切り出しとモノクロ設定にも対応しています。' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'コマンドターミナルはありますか？', a: 'あります。LINE、CIRCLE、MOVE、TRIMなど50以上のコマンドを直接入力できます。ターミナルは履歴（矢印キー）、オートコンプリート（Tab）、数値入力に対応しています。' },
        { q: 'レイヤー機能はありますか？', a: 'フル装備のレイヤー管理機能があります。レイヤーの作成、名前変更、フリーズ、ロック、分離が可能で、色・線種・線幅をレイヤーごとに設定できます。すべてのレイヤー情報はDXFエクスポートに保持されます。' },
        { q: '使用できる寸法の種類は何ですか？', a: '水平・垂直、整列、半径、直径、角度、連続寸法に対応しています。すべて標準DXF DIMENSIONエンティティとして保存され、他のDXF対応ツールと互換性があります。' },
        { q: 'グリップで図形を編集できますか？', a: 'はい。図形を選択するとエンドポイント、中点、中心、円弧端点などにグリップハンドルが表示されます。ドラッグしてキャンバス上で直接形状を変更したり、ドラッグ中に数値を入力して正確な位置を指定できます。' },
        { q: 'リアルタイムのコラボレーションは対応していますか？', a: '現在は未対応です。KulmanLabはシングルユーザーのツールですが、Google ドライブを通じてリンクで図面を共有できます。開いた人には、その人自身のコピーが作られます。' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'KulmanLabのDXFファイルは他のCADソフトと互換性がありますか？', a: 'はい。KulmanLabはAC1032 DXFを読み書きします。LibreCAD、QCAD、BricsCAD、FreeCADなど、DXF対応ツールで正常に開けます。' },
        { q: 'DXFとDWGの違いは何ですか？', a: 'DXFは相互運用性のために設計されたオープンなテキストベースの交換フォーマットです。DWGはプロプライエタリなバイナリ形式です。KulmanLabはDXFを使用しており、事実上すべてのCADツールで読み取れます。' },
        { q: 'KulmanLabはデスクトップCADの代替として使えますか？', a: '2D製図においては十分代替できます。フルコマンドターミナル、レイヤー、スナップ、寸法、グリップ編集、DXF互換性を備えています。3D、外部参照、パラメトリック拘束には対応していません。' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLabは図面データを収集しますか？', a: '収集しません。Google ドライブでの保存や共有を選ばない限り、何もアップロードされません。KulmanLabは匿名の利用統計（ページビュー、セッション数）にGoogle Analyticsを使用していますが、図面の内容は一切関係しません。' },
        { q: 'Cookieは使用されていますか？', a: 'CookieはGoogle Analyticsに使用され、匿名の利用統計（ページビュー、セッション数）を収集します。' },
      ],
    },
  ],

  pl: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Czy KulmanLab jest naprawdę bezpłatny?', a: 'Tak — całkowicie bezpłatny. Bez subskrypcji, bez karty kredytowej, bez ukrytych planów. Pełny zestaw funkcji jest dostępny dla wszystkich bez żadnych ograniczeń.' },
        { q: 'Czy muszę tworzyć konto?', a: 'Nie. Nie ma logowania, rejestracji ani wymaganego adresu e-mail. Otwórz aplikację i zacznij rysować od razu.' },
        { q: 'Jakie przeglądarki są obsługiwane?', a: 'Każda nowoczesna przeglądarka desktopowa — Chrome, Firefox, Safari i Edge działają bez problemu. KulmanLab jest przeznaczony wyłącznie na komputery stacjonarne; urządzenia mobilne i tablety nie są obecnie obsługiwane.' },
        { q: 'Czy działa offline?', a: 'Częściowo. Po otwarciu aplikacja działa dalej bez połączenia z internetem. Połączenie jest potrzebne, aby ją otworzyć lub odświeżyć oraz aby korzystać z Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Gdzie są przechowywane moje rysunki?', a: 'W IndexedDB Twojej przeglądarki — na Twoim własnym urządzeniu. Nic nie jest przesyłane, chyba że zdecydujesz się zapisać lub udostępnić to przez Google Drive. Każda przeglądarka na każdym urządzeniu ma własną niezależną przestrzeń przechowywania.' },
        { q: 'Co się stanie, jeśli wyczyści dane przeglądarki?', a: 'Twoje zapisane rysunki zostaną utracone. Zawsze eksportuj kopię JSON wszystkich ważnych rysunków przed wyczyszczeniem danych przeglądarki.' },
        { q: 'Czy mogę otwierać pliki .dwg?', a: 'KulmanLab obsługuje format DXF (Drawing Exchange Format), a nie własnościowy format DWG. Większość desktopowych aplikacji CAD może eksportować DXF — najpierw wyeksportuj plik ze swojej aplikacji źródłowej.' },
        { q: 'Jakie formaty eksportu są dostępne?', a: 'DXF i JSON przez Export — DXF do wymiany z innymi narzędziami CAD, JSON do zapisu z pełną wiernością (łącznie z wymiarami i liniami odniesienia) w KulmanLab. Osobno, Print eksportuje obrazy PNG, JPEG, WebP lub PDF, z opcjonalnym przycinaniem obszaru i trybem monochromatycznym.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Czy jest terminal poleceń?', a: 'Tak. Wpisuj polecenia bezpośrednio — LINE, CIRCLE, MOVE, TRIM i ponad 50 innych. Terminal obsługuje historię (klawisze strzałek), autouzupełnianie (Tab) oraz dokładne wprowadzanie wartości numerycznych.' },
        { q: 'Czy jest obsługa warstw?', a: 'Pełne zarządzanie warstwami: tworzenie, zmiana nazwy, zamrażanie, blokowanie i izolowanie warstw. Ustawianie koloru, typu linii i grubości linii dla każdej warstwy. Wszystkie dane warstw są zachowywane podczas eksportu DXF.' },
        { q: 'Jakie typy wymiarów są dostępne?', a: 'Liniowe, wyrównane, promień, średnica, kątowe i ciągłe. Wszystkie zapisywane jako standardowe obiekty DXF DIMENSION, kompatybilne z innymi narzędziami CAD obsługującymi DXF.' },
        { q: 'Czy mogę edytować geometrię za pomocą uchwytów?', a: 'Tak. Wybierz dowolny obiekt, aby wyświetlić uchwyty w kluczowych punktach — punktach końcowych, środkowych, środkach okręgów, końcach łuków. Przeciągaj, aby zmieniać kształt bezpośrednio na płótnie, lub wpisz wartość podczas przeciągania dla dokładnego rozmieszczenia.' },
        { q: 'Czy obsługiwana jest współpraca w czasie rzeczywistym?', a: 'Obecnie nie. KulmanLab jest narzędziem dla jednego użytkownika, ale możesz udostępnić rysunek linkiem przez Google Drive; osoba, która go otworzy, dostaje własną kopię.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Czy pliki DXF z KulmanLab są kompatybilne z innym oprogramowaniem CAD?', a: 'Tak. KulmanLab odczytuje i zapisuje format AC1032 DXF — szeroko obsługiwana wersja. Pliki otwierają się poprawnie w LibreCAD, QCAD, BricsCAD, FreeCAD i każdym innym narzędziu obsługującym DXF.' },
        { q: 'Jaka jest różnica między DXF a DWG?', a: 'DXF to otwarty, tekstowy format wymiany zaprojektowany z myślą o współpracy między aplikacjami. DWG to własnościowy format binarny. KulmanLab używa DXF, który jest czytelny przez praktycznie każde narzędzie CAD.' },
        { q: 'Czy KulmanLab może zastąpić moje desktopowe oprogramowanie CAD?', a: 'Do rysowania 2D — tak. KulmanLab posiada pełny terminal poleceń, warstwy, przyciąganie, wymiary, edycję za pomocą uchwytów oraz kompatybilność z DXF. Nie obsługuje 3D, odwołań zewnętrznych ani wiązań parametrycznych.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Czy KulmanLab zbiera dane moich rysunków?', a: 'Nie. Nic nie jest przesyłane, chyba że zdecydujesz się zapisać lub udostępnić to przez Google Drive. KulmanLab używa Google Analytics do anonimowych statystyk użytkowania (odsłony stron, liczba sesji) — żadna zawartość rysunków nie jest zaangażowana.' },
        { q: 'Czy używane są pliki cookie?', a: 'Pliki cookie są używane przez Google Analytics, który zbiera anonimowe metryki użytkowania (odsłony stron, liczba sesji).' },
      ],
    },
  ],

  ko: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab은 정말 무료인가요?', a: '네, 완전히 무료입니다. 구독료, 신용카드, 숨겨진 요금제가 전혀 없습니다. 모든 기능을 제한 없이 누구나 이용할 수 있습니다.' },
        { q: '계정을 만들어야 하나요?', a: '아니요. 로그인, 회원가입, 이메일이 필요하지 않습니다. 앱을 열면 즉시 도면 작업을 시작할 수 있습니다.' },
        { q: '어떤 브라우저를 지원하나요?', a: '모든 최신 데스크톱 브라우저를 지원합니다. Chrome, Firefox, Safari, Edge 모두 사용 가능합니다. KulmanLab은 데스크톱 전용이며 현재 모바일과 태블릿은 지원하지 않습니다.' },
        { q: '오프라인에서도 사용할 수 있나요?', a: '부분적으로 가능합니다. 한 번 열어 두면 앱은 인터넷 연결 없이도 계속 작동합니다. 앱을 열거나 새로 고칠 때, 그리고 Google Drive를 사용할 때는 연결이 필요합니다.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: '도면은 어디에 저장되나요?', a: '브라우저의 IndexedDB에 저장됩니다. 즉, 사용자의 기기에만 보관됩니다. Google Drive로 저장하거나 공유하기로 선택하지 않는 한 아무것도 업로드되지 않습니다. 기기와 브라우저마다 독립적인 저장 공간을 사용합니다.' },
        { q: '브라우저 데이터를 삭제하면 어떻게 되나요?', a: '저장된 도면이 모두 삭제됩니다. 브라우저 저장 공간을 비우기 전에 중요한 도면의 JSON 파일을 반드시 내보내두세요.' },
        { q: '.dwg 파일을 열 수 있나요?', a: 'KulmanLab은 DXF(Drawing Exchange Format)를 지원하며 독점 형식인 DWG는 지원하지 않습니다. 대부분의 데스크톱 CAD 프로그램에서 DXF로 내보낼 수 있으므로, 원본 프로그램에서 먼저 내보내기를 하세요.' },
        { q: '어떤 내보내기 형식을 사용할 수 있나요?', a: 'Export를 통해 DXF와 JSON을 사용할 수 있습니다 — DXF는 다른 CAD 도구와의 교환용, JSON은 치수와 지시선을 포함한 완전한 형태로 KulmanLab 내에 저장하기 위한 것입니다. 별도로 Print는 PNG, JPEG, WebP, PDF 이미지를 내보내며, 선택적 영역 자르기와 흑백 모드를 제공합니다.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: '명령 터미널이 있나요?', a: '있습니다. LINE, CIRCLE, MOVE, TRIM 등 50개 이상의 명령을 직접 입력할 수 있습니다. 터미널은 이력(화살표 키), 자동 완성(Tab), 정확한 수치 입력을 지원합니다.' },
        { q: '레이어 기능이 있나요?', a: '완전한 레이어 관리 기능을 제공합니다. 레이어 생성, 이름 변경, 고정, 잠금, 분리가 가능하며 레이어별로 색상, 선 종류, 선 두께를 설정할 수 있습니다. 모든 레이어 데이터는 DXF 내보내기 시 그대로 유지됩니다.' },
        { q: '어떤 치수 유형을 사용할 수 있나요?', a: '선형, 정렬, 반지름, 지름, 각도, 연속 치수를 지원합니다. 모두 표준 DXF DIMENSION 엔티티로 저장되어 다른 DXF 호환 CAD 도구와 호환됩니다.' },
        { q: '그립으로 도형을 편집할 수 있나요?', a: '네. 엔티티를 선택하면 끝점, 중점, 중심, 호 끝점 등 주요 위치에 그립 핸들이 표시됩니다. 드래그하여 캔버스에서 직접 형태를 변경하거나, 드래그 중에 값을 입력해 정확한 위치를 지정할 수 있습니다.' },
        { q: '실시간 협업 기능이 지원되나요?', a: '현재는 지원하지 않습니다. KulmanLab은 단일 사용자 도구이지만 Google Drive를 통해 링크로 도면을 공유할 수 있으며, 여는 사람은 자신만의 사본을 받습니다.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'KulmanLab의 DXF 파일이 다른 CAD 소프트웨어와 호환되나요?', a: '네. KulmanLab은 널리 지원되는 버전인 AC1032 DXF를 읽고 씁니다. LibreCAD, QCAD, BricsCAD, FreeCAD 및 DXF를 지원하는 모든 도구에서 정상적으로 파일이 열립니다.' },
        { q: 'DXF와 DWG의 차이가 무엇인가요?', a: 'DXF는 상호 운용성을 위해 설계된 개방형 텍스트 기반 교환 형식입니다. DWG는 독점 바이너리 형식입니다. KulmanLab은 DXF를 사용하며, 거의 모든 CAD 도구에서 읽을 수 있습니다.' },
        { q: 'KulmanLab이 데스크톱 CAD 소프트웨어를 대체할 수 있나요?', a: '2D 도면 작업에서는 가능합니다. KulmanLab은 완전한 명령 터미널, 레이어, 스냅, 치수, 그립 편집, DXF 호환성을 갖추고 있습니다. 3D, 외부 참조, 파라메트릭 구속 조건은 지원하지 않습니다.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab이 도면 데이터를 수집하나요?', a: '아니요. Google Drive로 저장하거나 공유하기로 선택하지 않는 한 아무것도 업로드되지 않습니다. KulmanLab은 익명 이용 통계(페이지뷰, 세션 수)를 위해 Google Analytics를 사용하지만 도면 내용은 포함되지 않습니다.' },
        { q: '쿠키가 사용되나요?', a: '쿠키는 익명 사용 지표(페이지 조회수, 세션 수)를 수집하는 Google Analytics에 사용됩니다.' },
      ],
    },
  ],

  vi: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab có thực sự miễn phí không?', a: 'Có — hoàn toàn miễn phí. Không có đăng ký, không cần thẻ tín dụng, không có gói ẩn. Toàn bộ tính năng được cung cấp cho tất cả mọi người mà không có giới hạn.' },
        { q: 'Tôi có cần tạo tài khoản không?', a: 'Không. Không cần đăng nhập, đăng ký hay email. Mở ứng dụng và bắt đầu vẽ ngay lập tức.' },
        { q: 'Những trình duyệt nào được hỗ trợ?', a: 'Bất kỳ trình duyệt máy tính để bàn hiện đại nào — Chrome, Firefox, Safari và Edge đều hoạt động. KulmanLab chỉ dành cho máy tính để bàn; thiết bị di động và máy tính bảng hiện chưa được hỗ trợ.' },
        { q: 'Có hoạt động ngoại tuyến không?', a: 'Một phần. Khi đã mở, ứng dụng vẫn tiếp tục hoạt động mà không cần kết nối internet. Bạn cần kết nối để mở hoặc tải lại ứng dụng và để dùng Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Bản vẽ của tôi được lưu trữ ở đâu?', a: 'Trong IndexedDB của trình duyệt — trên thiết bị của chính bạn. Không có gì được tải lên trừ khi bạn chọn lưu hoặc chia sẻ qua Google Drive. Mỗi trình duyệt trên mỗi thiết bị có bộ nhớ lưu trữ độc lập riêng.' },
        { q: 'Điều gì xảy ra nếu tôi xóa dữ liệu trình duyệt?', a: 'Các bản vẽ đã lưu của bạn sẽ bị mất. Hãy luôn xuất bản sao JSON của những bản vẽ quan trọng trước khi xóa bộ nhớ trình duyệt.' },
        { q: 'Tôi có thể mở tệp .dwg không?', a: 'KulmanLab hỗ trợ DXF (Drawing Exchange Format), không hỗ trợ định dạng DWG độc quyền. Hầu hết các ứng dụng CAD máy tính để bàn đều có thể xuất DXF, vì vậy hãy xuất từ ứng dụng nguồn của bạn trước.' },
        { q: 'Những định dạng xuất nào có sẵn?', a: 'DXF và JSON qua Export — DXF để trao đổi với các công cụ CAD khác, JSON để lưu với độ trung thực đầy đủ (bao gồm kích thước và đường dẫn chú thích) trong KulmanLab. Riêng Print xuất ảnh PNG, JPEG, WebP hoặc PDF, với tùy chọn cắt vùng và chế độ đơn sắc.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Có terminal lệnh không?', a: 'Có. Nhập lệnh trực tiếp — LINE, CIRCLE, MOVE, TRIM và hơn 50 lệnh khác. Terminal hỗ trợ lịch sử (phím mũi tên), tự động hoàn thành (Tab) và nhập số chính xác.' },
        { q: 'Có hỗ trợ lớp không?', a: 'Quản lý lớp đầy đủ: tạo, đổi tên, đóng băng, khóa và cô lập các lớp. Đặt màu sắc, kiểu đường và độ dày đường theo từng lớp. Tất cả dữ liệu lớp được giữ nguyên khi xuất DXF.' },
        { q: 'Những loại kích thước nào có sẵn?', a: 'Kích thước tuyến tính, căn chỉnh, bán kính, đường kính, góc và liên tục. Tất cả được lưu dưới dạng thực thể DIMENSION DXF chuẩn, tương thích với các công cụ CAD khác.' },
        { q: 'Tôi có thể chỉnh sửa hình học bằng grip không?', a: 'Có. Chọn bất kỳ thực thể nào để hiển thị tay cầm grip tại các điểm chính — điểm cuối, điểm giữa, tâm, đầu cung. Kéo để định hình lại trực tiếp trên canvas, hoặc nhập giá trị khi kéo để định vị chính xác.' },
        { q: 'Có hỗ trợ cộng tác theo thời gian thực không?', a: 'Hiện chưa có. KulmanLab là công cụ đơn người dùng, nhưng bạn có thể chia sẻ bản vẽ bằng liên kết qua Google Drive; người mở sẽ nhận được bản sao riêng.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Các tệp DXF của KulmanLab có tương thích với phần mềm CAD khác không?', a: 'Có. KulmanLab đọc và ghi DXF AC1032 — một phiên bản được hỗ trợ rộng rãi. Các tệp mở đúng cách trong LibreCAD, QCAD, BricsCAD, FreeCAD và bất kỳ công cụ nào hỗ trợ DXF.' },
        { q: 'Sự khác biệt giữa DXF và DWG là gì?', a: 'DXF là định dạng trao đổi mở, dựa trên văn bản, được thiết kế cho khả năng tương tác. DWG là định dạng nhị phân độc quyền. KulmanLab sử dụng DXF, có thể đọc bởi hầu hết mọi công cụ CAD.' },
        { q: 'KulmanLab có thể thay thế phần mềm CAD máy tính để bàn của tôi không?', a: 'Cho bản vẽ 2D — có. KulmanLab có terminal lệnh đầy đủ, các lớp, bắt điểm, kích thước, chỉnh sửa grip và tương thích DXF. Không hỗ trợ 3D, xref hay ràng buộc tham số.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab có thu thập dữ liệu bản vẽ của tôi không?', a: 'Không. Không có gì được tải lên trừ khi bạn chọn lưu hoặc chia sẻ qua Google Drive. KulmanLab sử dụng Google Analytics để thu thập số liệu sử dụng ẩn danh (lượt xem trang, số phiên) — không có nội dung bản vẽ nào liên quan.' },
        { q: 'Cookie có được sử dụng không?', a: 'Cookie được sử dụng cho Google Analytics, thu thập số liệu sử dụng ẩn danh (lượt xem trang, số phiên).' },
      ],
    },
  ],
  th: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab ฟรีจริงๆ ไหม?', a: 'ใช่ — ฟรีอย่างสมบูรณ์ ไม่มีค่าสมัครสมาชิก ไม่ต้องใช้บัตรเครดิต ไม่มีแผนซ่อนเร้น ฟีเจอร์ทั้งหมดเปิดให้ทุกคนใช้โดยไม่มีข้อจำกัด' },
        { q: 'ฉันต้องสร้างบัญชีไหม?', a: 'ไม่ ไม่มีการเข้าสู่ระบบ ไม่มีการสมัคร และไม่ต้องใช้อีเมล เปิดแอปแล้วเริ่มวาดได้ทันที' },
        { q: 'รองรับเบราว์เซอร์ใดบ้าง?', a: 'เบราว์เซอร์คอมพิวเตอร์ทุกรุ่น — Chrome, Firefox, Safari และ Edge ใช้งานได้ KulmanLab เหมาะสำหรับเดสก์ท็อปเท่านั้น ยังไม่รองรับอุปกรณ์มือถือและแท็บเล็ต' },
        { q: 'ทำงานออฟไลน์ได้ไหม?', a: 'ได้บางส่วน เมื่อเปิดแอปแล้ว แอปจะทำงานต่อได้แม้ไม่มีการเชื่อมต่ออินเทอร์เน็ต คุณต้องเชื่อมต่อเพื่อเปิดหรือโหลดแอปใหม่ และเพื่อใช้ Google ไดรฟ์' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'ไฟล์ภาพของฉันเก็บอยู่ที่ไหน?', a: 'ใน IndexedDB ของเบราว์เซอร์ — บนอุปกรณ์ของคุณเอง จะไม่มีสิ่งใดถูกอัปโหลด เว้นแต่คุณเลือกบันทึกหรือแชร์ผ่าน Google ไดรฟ์ แต่ละเบราว์เซอร์บนแต่ละอุปกรณ์มีพื้นที่จัดเก็บอิสระของตัวเอง' },
        { q: 'เกิดอะไรขึ้นถ้าฉันล้างข้อมูลเบราว์เซอร์?', a: 'ไฟล์ภาพที่บันทึกไว้จะสูญหาย ควรส่งออกสำเนา JSON ของสิ่งสำคัญก่อนล้างหน่วยความจำเบราว์เซอร์เสมอ' },
        { q: 'ฉันสามารถเปิดไฟล์ .dwg ได้ไหม?', a: 'KulmanLab รองรับ DXF (Drawing Exchange Format) ไม่ใช่รูปแบบ DWG ที่เป็นกรรมสิทธิ์ แอปพลิเคชัน CAD บนเดสก์ท็อปส่วนใหญ่สามารถส่งออก DXF ได้ ดังนั้นให้ส่งออกจากแอปต้นทางก่อน' },
        { q: 'รูปแบบการส่งออกใดบ้างที่รองรับ?', a: 'DXF และ JSON ผ่าน Export — DXF สำหรับแลกเปลี่ยนกับเครื่องมือ CAD อื่น ส่วน JSON สำหรับบันทึกแบบคงความถูกต้องสมบูรณ์ (รวมเส้นบอกขนาดและเส้นชี้) ภายใน KulmanLab แยกต่างหาก Print จะส่งออกภาพ PNG, JPEG, WebP หรือ PDF พร้อมตัวเลือกครอบตัดพื้นที่และโหมดขาวดำ' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'มีเทอร์มินัลคำสั่งไหม?', a: 'มี พิมพ์คำสั่งโดยตรง — LINE, CIRCLE, MOVE, TRIM และอีกกว่า 50 คำสั่ง เทอร์มินัลรองรับประวัติ (แป้นลูกศร) การเติมข้อความอัตโนมัติ (Tab) และการป้อนตัวเลขที่แม่นยำ' },
        { q: 'รองรับเลเยอร์ไหม?', a: 'รองรับการจัดการเลเยอร์อย่างสมบูรณ์ สร้าง เปลี่ยนชื่อ แช่แข็ง ล็อก และแยกเลเยอร์ ตั้งค่าสี ประเภทเส้น และน้ำหนักเส้นต่อเลเยอร์ ข้อมูลเลเยอร์ทั้งหมดถูกเก็บรักษาไว้ในการส่งออก DXF' },
        { q: 'มีประเภทขนาดใดบ้าง?', a: 'ขนาดเชิงเส้น ขนาดแนวตั้งฉาก รัศมี เส้นผ่านศูนย์กลาง มุม และต่อเนื่อง ทั้งหมดถูกบันทึกเป็นเอนทิตี DIMENSION DXF มาตรฐาน เข้ากันได้กับเครื่องมือ CAD อื่น' },
        { q: 'ฉันสามารถแก้ไขรูปทรงด้วย grip ได้ไหม?', a: 'ได้ เลือกเอนทิตีใดก็ได้เพื่อแสดงจุดจับ grip ที่จุดสำคัญ — จุดสิ้นสุด จุดกึ่งกลาง ศูนย์กลาง ปลายโค้ง ลากเพื่อเปลี่ยนรูปโดยตรงบนแคนวาส หรือพิมพ์ค่าขณะลากเพื่อวางตำแหน่งที่แม่นยำ' },
        { q: 'รองรับการทำงานร่วมกันแบบเรียลไทม์ไหม?', a: 'ยังไม่มี KulmanLab เป็นเครื่องมือสำหรับผู้ใช้คนเดียว แต่คุณแชร์แบบวาดด้วยลิงก์ผ่าน Google ไดรฟ์ได้ ผู้ที่เปิดจะได้สำเนาของตัวเอง' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'ไฟล์ DXF ของ KulmanLab เข้ากันได้กับซอฟต์แวร์ CAD อื่นไหม?', a: 'ได้ KulmanLab อ่านและเขียน DXF AC1032 — เวอร์ชันที่รองรับอย่างกว้างขวาง ไฟล์เปิดได้ถูกต้องใน LibreCAD, QCAD, BricsCAD, FreeCAD และเครื่องมือใดก็ตามที่รองรับ DXF' },
        { q: 'ความแตกต่างระหว่าง DXF และ DWG คืออะไร?', a: 'DXF เป็นรูปแบบแลกเปลี่ยนแบบเปิดที่อ่านได้ออกแบบมาเพื่อความสามารถในการทำงานร่วมกัน DWG เป็นรูปแบบไบนารีที่เป็นกรรมสิทธิ์ KulmanLab ใช้ DXF ซึ่งอ่านได้โดยเครื่องมือ CAD เกือบทุกชนิด' },
        { q: 'KulmanLab สามารถทดแทนซอฟต์แวร์ CAD บนเดสก์ท็อปของฉันได้ไหม?', a: 'สำหรับการเขียนแบบ 2D — ได้ KulmanLab มีเทอร์มินัลคำสั่งเต็มรูปแบบ เลเยอร์ การจับจุด ขนาด การแก้ไข grip และความเข้ากันได้กับ DXF ไม่รองรับ 3D xref หรือข้อจำกัดพารามิเตอร์' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab รวบรวมข้อมูลภาพของฉันไหม?', a: 'ไม่ จะไม่มีสิ่งใดถูกอัปโหลด เว้นแต่คุณเลือกบันทึกหรือแชร์ผ่าน Google ไดรฟ์ KulmanLab ใช้ Google Analytics สำหรับตัวชี้วัดการใช้งานแบบไม่ระบุตัวตน (การดูหน้า จำนวนเซสชัน) — ไม่มีเนื้อหาภาพที่เกี่ยวข้อง' },
        { q: 'มีการใช้คุกกี้ไหม?', a: 'มีการใช้คุกกี้สำหรับ Google Analytics ซึ่งเก็บสถิติการใช้งานแบบไม่ระบุตัวตน (จำนวนการเข้าชมหน้า จำนวนเซสชัน)' },
      ],
    },
  ],
  ms: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Adakah KulmanLab benar-benar percuma?', a: 'Ya — percuma sepenuhnya. Tiada langganan, tiada kad kredit, tiada pelan tersembunyi. Set ciri penuh tersedia untuk semua orang tanpa had.' },
        { q: 'Perlukah saya mencipta akaun?', a: 'Tidak. Tiada log masuk, tiada pendaftaran, dan tiada e-mel diperlukan. Buka aplikasi dan mula melukis dengan segera.' },
        { q: 'Pelayar mana yang disokong?', a: 'Mana-mana pelayar desktop moden — Chrome, Firefox, Safari dan Edge semuanya berfungsi. KulmanLab adalah untuk desktop sahaja; mudah alih dan tablet tidak disokong buat masa ini.' },
        { q: 'Adakah ia berfungsi luar talian?', a: 'Sebahagiannya. Setelah dibuka, aplikasi terus berfungsi tanpa sambungan internet. Sambungan diperlukan untuk membuka atau memuat semula aplikasi dan untuk menggunakan Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Di mana lukisan saya disimpan?', a: 'Dalam IndexedDB pelayar anda — pada peranti anda sendiri. Tiada apa yang dimuat naik melainkan anda memilih untuk menyimpan atau berkongsinya melalui Google Drive. Setiap pelayar pada setiap peranti mempunyai storan bebas yang tersendiri.' },
        { q: 'Apa yang berlaku jika saya memadamkan data pelayar?', a: 'Lukisan yang disimpan akan hilang. Sentiasa eksport salinan JSON bagi sebarang perkara penting sebelum memadamkan storan pelayar.' },
        { q: 'Bolehkah saya membuka fail .dwg?', a: 'KulmanLab menyokong DXF (Drawing Exchange Format), bukan format DWG proprietari. Kebanyakan aplikasi CAD desktop boleh mengeksport DXF, jadi eksport dari aplikasi sumber anda dahulu.' },
        { q: 'Format eksport apa yang tersedia?', a: 'DXF dan JSON melalui Export — DXF untuk pertukaran dengan alat CAD lain, JSON untuk simpanan kesetiaan penuh (termasuk dimensi dan leader) dalam KulmanLab. Secara berasingan, Print mengeksport imej PNG, JPEG, WebP, atau PDF, dengan pilihan pangkasan kawasan dan mod monokrom.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Adakah ia mempunyai terminal arahan?', a: 'Ya. Taip arahan secara langsung — LINE, CIRCLE, MOVE, TRIM dan lebih 50 yang lain. Terminal menyokong sejarah (kekunci anak panah), pelengkap automatik (Tab) dan input angka tepat.' },
        { q: 'Adakah terdapat sokongan lapisan?', a: 'Pengurusan lapisan penuh: cipta, namakan semula, beku, kunci dan asingkan lapisan. Tetapkan warna, jenis garisan dan berat garisan bagi setiap lapisan. Semua data lapisan dipelihara dalam eksport DXF.' },
        { q: 'Jenis dimensi apa yang tersedia?', a: 'Dimensi linear, sejajar, jejari, diameter, sudut dan berterusan. Semuanya disimpan sebagai entiti DXF DIMENSION piawai yang serasi dengan alat CAD lain.' },
        { q: 'Bolehkah saya mengedit geometri dengan grip?', a: 'Ya. Pilih mana-mana entiti untuk mendedahkan pemegang grip di titik utama — titik akhir, titik tengah, pusat, hujung arka. Seret untuk membentuk semula terus di atas kanvas, atau taip nilai semasa menyeret untuk penempatan tepat.' },
        { q: 'Adakah kerjasama masa nyata disokong?', a: 'Tidak buat masa ini. KulmanLab adalah alat pengguna tunggal, tetapi anda boleh berkongsi lukisan dengan pautan melalui Google Drive; sesiapa yang membukanya mendapat salinan sendiri.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Adakah fail DXF KulmanLab serasi dengan perisian CAD lain?', a: 'Ya. KulmanLab membaca dan menulis DXF AC1032 — versi yang disokong secara meluas. Fail dibuka dengan betul dalam LibreCAD, QCAD, BricsCAD, FreeCAD dan mana-mana alat berkemampuan DXF.' },
        { q: 'Apakah perbezaan antara DXF dan DWG?', a: 'DXF adalah format pertukaran terbuka berasaskan teks yang direka untuk kebolehoperasian. DWG adalah format perduaan proprietari. KulmanLab menggunakan DXF, yang boleh dibaca oleh hampir semua alat CAD.' },
        { q: 'Bolehkah KulmanLab menggantikan perisian CAD desktop saya?', a: 'Untuk lakaran 2D — ya. KulmanLab mempunyai terminal arahan penuh, lapisan, snapping, dimensi, pengeditan grip dan keserasian DXF. Ia tidak menyokong 3D, xref atau kekangan parametrik.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Adakah KulmanLab mengumpul data lukisan saya?', a: 'Tidak. Tiada apa yang dimuat naik melainkan anda memilih untuk menyimpan atau berkongsinya melalui Google Drive. KulmanLab menggunakan Google Analytics untuk metrik penggunaan tanpa nama (paparan halaman, kiraan sesi) — tiada kandungan lukisan yang terlibat.' },
        { q: 'Adakah kuki digunakan?', a: 'Kuki digunakan untuk Google Analytics, yang mengumpul metrik penggunaan tanpa nama (paparan halaman, kiraan sesi).' },
      ],
    },
  ],

  bn: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'KulmanLab কি সত্যিই বিনামূল্যে?', a: 'হ্যাঁ — সম্পূর্ণ বিনামূল্যে। কোনো সাবস্ক্রিপশন নেই, কোনো ক্রেডিট কার্ড নেই, কোনো লুকানো পরিকল্পনা নেই। সম্পূর্ণ ফিচার সেট সবার জন্য কোনো সীমা ছাড়াই পাওয়া যায়।' },
        { q: 'আমার কি অ্যাকাউন্ট তৈরি করতে হবে?', a: 'না। কোনো লগইন, সাইন-আপ বা ইমেইলের প্রয়োজন নেই। অ্যাপটি খুলুন এবং সাথে সাথে ড্রয়িং শুরু করুন।' },
        { q: 'কোন ব্রাউজারগুলো সমর্থিত?', a: 'যেকোনো আধুনিক ডেস্কটপ ব্রাউজার — Chrome, Firefox, Safari এবং Edge সবই কাজ করে। KulmanLab শুধুমাত্র ডেস্কটপের জন্য; মোবাইল এবং ট্যাবলেট বর্তমানে সমর্থিত নয়।' },
        { q: 'এটি কি অফলাইনে কাজ করে?', a: 'আংশিকভাবে। একবার খোলার পর অ্যাপটি ইন্টারনেট সংযোগ ছাড়াই চলতে থাকে। এটি খুলতে বা রিলোড করতে এবং Google Drive ব্যবহার করতে সংযোগ দরকার।' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'আমার ড্রয়িংগুলো কোথায় সংরক্ষিত হয়?', a: 'আপনার ব্রাউজারের IndexedDB-এ — আপনার নিজের ডিভাইসে। আপনি Google Drive-এর মাধ্যমে সংরক্ষণ বা শেয়ার করতে না চাইলে কিছুই আপলোড হয় না। প্রতিটি ডিভাইসের প্রতিটি ব্রাউজারের নিজস্ব স্বাধীন স্টোরেজ আছে।' },
        { q: 'আমি যদি ব্রাউজার ডেটা মুছে ফেলি তাহলে কী হবে?', a: 'আপনার সংরক্ষিত ড্রয়িংগুলো হারিয়ে যাবে। ব্রাউজার স্টোরেজ পরিষ্কার করার আগে সবসময় গুরুত্বপূর্ণ জিনিসগুলোর JSON কপি এক্সপোর্ট করুন।' },
        { q: 'আমি কি .dwg ফাইল খুলতে পারব?', a: 'KulmanLab DXF (Drawing Exchange Format) সমর্থন করে, মালিকানাধীন DWG ফরম্যাট নয়। বেশিরভাগ ডেস্কটপ CAD অ্যাপ্লিকেশন DXF এক্সপোর্ট করতে পারে, তাই প্রথমে আপনার সোর্স অ্যাপ থেকে এক্সপোর্ট করুন।' },
        { q: 'কোন এক্সপোর্ট ফরম্যাটগুলো পাওয়া যায়?', a: 'Export-এর মাধ্যমে DXF এবং JSON — অন্যান্য CAD টুলের সাথে আদান-প্রদানের জন্য DXF, এবং KulmanLab-এর মধ্যে সম্পূর্ণ বিশ্বস্ততার সাথে সংরক্ষণের জন্য (ডাইমেনশন ও লিডার সহ) JSON। আলাদাভাবে, Print PNG, JPEG, WebP বা PDF ছবি এক্সপোর্ট করে, ঐচ্ছিক এরিয়া ক্রপ ও মনোক্রোম মোড সহ।' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'এটিতে কি কমান্ড টার্মিনাল আছে?', a: 'হ্যাঁ। সরাসরি কমান্ড টাইপ করুন — LINE, CIRCLE, MOVE, TRIM এবং ৫০টিরও বেশি। টার্মিনাল ইতিহাস (অ্যারো কি), অটোকমপ্লিট (Tab) এবং সঠিক সংখ্যাসূচক ইনপুট সমর্থন করে।' },
        { q: 'কি লেয়ার সাপোর্ট আছে?', a: 'সম্পূর্ণ লেয়ার ম্যানেজমেন্ট: লেয়ার তৈরি, নাম পরিবর্তন, ফ্রিজ, লক এবং আইসোলেট করুন। প্রতিটি লেয়ারের জন্য রঙ, লাইনটাইপ এবং লাইনওয়েট সেট করুন। DXF এক্সপোর্টে সমস্ত লেয়ার ডেটা সংরক্ষিত থাকে।' },
        { q: 'কী ধরনের মাত্রা পাওয়া যায়?', a: 'লিনিয়ার, অ্যালাইনড, রেডিয়াস, ডায়ামিটার, অ্যাঙ্গুলার এবং কন্টিনিউ মাত্রা। সবই স্ট্যান্ডার্ড DXF DIMENSION এন্টিটি হিসেবে সংরক্ষিত যা অন্যান্য DXF-সক্ষম CAD টুলের সাথে সামঞ্জস্যপূর্ণ।' },
        { q: 'আমি কি গ্রিপ দিয়ে জ্যামিতি সম্পাদনা করতে পারি?', a: 'হ্যাঁ। যেকোনো এন্টিটি সিলেক্ট করুন তো মূল পয়েন্টগুলোতে গ্রিপ হ্যান্ডেল দেখা যায় — এন্ডপয়েন্ট, মিডপয়েন্ট, কেন্দ্র, আর্ক এন্ড। সরাসরি ক্যানভাসে রিশেপ করতে টানুন, বা সঠিক প্লেসমেন্টের জন্য টানার সময় মান টাইপ করুন।' },
        { q: 'কি রিয়েল-টাইম সহযোগিতা সমর্থিত?', a: 'এখন নয়। KulmanLab একটি একক-ব্যবহারকারী টুল, তবে আপনি Google Drive-এর মাধ্যমে লিংক দিয়ে ড্রয়িং শেয়ার করতে পারেন; যিনি খোলেন তিনি নিজের কপি পান।' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'KulmanLab DXF ফাইলগুলো কি অন্যান্য CAD সফটওয়্যারের সাথে সামঞ্জস্যপূর্ণ?', a: 'হ্যাঁ। KulmanLab AC1032 DXF পড়ে এবং লেখে — একটি ব্যাপকভাবে সমর্থিত সংস্করণ। ফাইলগুলো LibreCAD, QCAD, BricsCAD, FreeCAD এবং অন্য যেকোনো DXF-সক্ষম টুলে সঠিকভাবে খোলে।' },
        { q: 'DXF এবং DWG-এর মধ্যে পার্থক্য কী?', a: 'DXF হল একটি উন্মুক্ত, টেক্সট-ভিত্তিক বিনিময় ফরম্যাট যা আন্তঃকার্যক্ষমতার জন্য ডিজাইন করা হয়েছে। DWG একটি মালিকানাধীন বাইনারি ফরম্যাট। KulmanLab DXF ব্যবহার করে, যা প্রায় প্রতিটি CAD টুল দ্বারা পঠনযোগ্য।' },
        { q: 'KulmanLab কি আমার ডেস্কটপ CAD সফটওয়্যার প্রতিস্থাপন করতে পারে?', a: '2D ড্রাফটিং-এর জন্য — হ্যাঁ। KulmanLab-এ সম্পূর্ণ কমান্ড টার্মিনাল, লেয়ার, স্ন্যাপিং, মাত্রা, গ্রিপ এডিটিং এবং DXF সামঞ্জস্যতা আছে। এটি 3D, xref বা প্যারামেট্রিক কনস্ট্রেইন্ট সমর্থন করে না।' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'KulmanLab কি আমার ড্রয়িং ডেটা সংগ্রহ করে?', a: 'না। আপনি Google Drive-এর মাধ্যমে সংরক্ষণ বা শেয়ার করতে না চাইলে কিছুই আপলোড হয় না। KulmanLab বেনামী ব্যবহারের মেট্রিক্সের জন্য (পেজ ভিউ, সেশন কাউন্ট) Google Analytics ব্যবহার করে — কোনো ড্রয়িং বিষয়বস্তু জড়িত নয়।' },
        { q: 'কি কুকি ব্যবহার করা হয়?', a: 'কুকি Google Analytics-এর জন্য ব্যবহৃত হয়, যা বেনামী ব্যবহারের মেট্রিক্স (পেজ ভিউ, সেশন সংখ্যা) সংগ্রহ করে।' },
      ],
    },
  ],

  sw: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Je, KulmanLab ni ya bure kweli kweli?', a: 'Ndiyo — bure kabisa. Hakuna usajili, hakuna kadi ya mkopo, hakuna mpango uliofichwa. Seti kamili ya vipengele inapatikana kwa kila mtu bila vikwazo.' },
        { q: 'Je, ninahitaji kuunda akaunti?', a: 'Hapana. Hakuna kuingia, hakuna kusajili, na hakuna barua pepe inayohitajika. Fungua programu na uanze kuchora mara moja.' },
        { q: 'Vivinjari vipi vinavyoungwa mkono?', a: 'Kivinjari chochote cha kisasa cha kompyuta — Chrome, Firefox, Safari na Edge vyote vinafanya kazi. KulmanLab ni kwa kompyuta tu; simu za mkononi na kompyuta ndogo hazingwa mkono kwa sasa.' },
        { q: 'Je, inafanya kazi nje ya mtandao?', a: 'Kwa sehemu. Ikishafunguliwa, programu inaendelea kufanya kazi bila muunganisho wa intaneti. Unahitaji muunganisho ili kuifungua au kuipakia upya, na kutumia Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Michoro yangu inahifadhiwa wapi?', a: 'Katika IndexedDB ya kivinjari chako — kwenye kifaa chako mwenyewe. Hakuna kinachopakiwa isipokuwa uchague kukihifadhi au kukishiriki kupitia Google Drive. Kila kivinjari kwenye kila kifaa kina hifadhi yake huru.' },
        { q: 'Nini kinatokea nikifuta data ya kivinjari?', a: 'Michoro yako iliyohifadhiwa itapotea. Daima hamisha nakala ya JSON ya kitu chochote muhimu kabla ya kufuta hifadhi ya kivinjari.' },
        { q: 'Je, naweza kufungua faili za .dwg?', a: 'KulmanLab inaauni DXF (Drawing Exchange Format), si muundo wa DWG wa umiliki. Programu nyingi za CAD za kompyuta zinaweza kuhamisha DXF, kwa hivyo hamisha kutoka programu yako ya asili kwanza.' },
        { q: 'Miundo ipi ya uhamishaji inapatikana?', a: 'DXF na JSON kupitia Export — DXF kwa kubadilishana na zana zingine za CAD, JSON kwa uhifadhi kamili (ikiwemo vipimo na mistari ya kiongozi) ndani ya KulmanLab. Kando, Print huhamisha picha za PNG, JPEG, WebP, au PDF, zikiwa na chaguo la kukata eneo na hali ya rangi moja (monochrome).' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Je, ina terminal ya amri?', a: 'Ndiyo. Andika amri moja kwa moja — LINE, CIRCLE, MOVE, TRIM na zaidi ya 50 zingine. Terminal inaauni historia (vitufe vya mshale), ukamilishaji otomatiki (Tab) na uingizaji sahihi wa nambari.' },
        { q: 'Je, kuna msaada wa tabaka?', a: 'Usimamizi kamili wa tabaka: unda, piga jina upya, ganda, funga na tenga tabaka. Weka rangi, aina ya mstari na uzito wa mstari kwa kila tabaka. Data yote ya tabaka inahifadhiwa katika uhamishaji wa DXF.' },
        { q: 'Aina gani za vipimo zinapatikana?', a: 'Vipimo vya mstari, vya kulingana, radi, kipenyo, pembe na vinavyoendelea. Vyote vimehifadhiwa kama vitu vya kawaida vya DXF DIMENSION vinavyolingana na zana zingine za CAD.' },
        { q: 'Je, naweza kuhariri jiometri kwa vipini?', a: 'Ndiyo. Chagua kitu chochote ili kufunua vipini vya grip katika pointi kuu — pointi za mwisho, pointi za katikati, vituo, mwisho wa arc. Buruta ili kubadilisha umbo moja kwa moja kwenye turubai, au andika thamani unapoburuta kwa uwekaji sahihi.' },
        { q: 'Je, ushirikiano wa wakati halisi unaauliwa?', a: 'Kwa sasa hapana. KulmanLab ni zana ya mtumiaji mmoja, lakini unaweza kushiriki mchoro kwa kiungo kupitia Google Drive; anayeufungua hupata nakala yake mwenyewe.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Je, faili za DXF za KulmanLab zinalingana na programu zingine za CAD?', a: 'Ndiyo. KulmanLab inasoma na kuandika DXF ya AC1032 — toleo linaloungwa mkono kwa upana. Faili zinafunguka vizuri katika LibreCAD, QCAD, BricsCAD, FreeCAD na zana nyingine yoyote inayoweza DXF.' },
        { q: 'Tofauti kati ya DXF na DWG ni nini?', a: 'DXF ni muundo wa wazi wa ubadilishanaji wa maandishi uliobuniwa kwa uintegrability. DWG ni muundo wa binary wa umiliki. KulmanLab inatumia DXF, inayoweza kusomwa na karibu kila zana ya CAD.' },
        { q: 'Je, KulmanLab inaweza kuchukua nafasi ya programu yangu ya CAD ya kompyuta?', a: 'Kwa uandishi wa 2D — ndiyo. KulmanLab ina terminal kamili ya amri, tabaka, kupiga, vipimo, uhariri wa grip na ulinganifu wa DXF. Haiauni 3D, xref au vikwazo vya parametriki.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Je, KulmanLab inakusanya data ya michoro yangu?', a: 'Hapana. Hakuna kinachopakiwa isipokuwa uchague kukihifadhi au kukishiriki kupitia Google Drive. KulmanLab inatumia Google Analytics kwa vipimo vya matumizi vya kubinafsi (mionekano ya ukurasa, idadi ya vikao) — hakuna maudhui ya mchoro yanayohusika.' },
        { q: 'Je, kuki zinatumika?', a: 'Kuki zinatumika kwa Google Analytics, inayokusanya vipimo vya matumizi visivyo na utambulisho (kurasa zilizotazamwa, idadi ya vikao).' },
      ],
    },
  ],

  ur: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'کیا KulmanLab واقعی مفت ہے؟', a: 'ہاں — مکمل طور پر مفت۔ کوئی سبسکرپشن نہیں، کوئی کریڈٹ کارڈ نہیں، کوئی پوشیدہ پلان نہیں۔ مکمل فیچر سیٹ بغیر کسی حد کے سب کے لیے دستیاب ہے۔' },
        { q: 'کیا مجھے اکاؤنٹ بنانا ہوگا؟', a: 'نہیں۔ کوئی لاگ ان نہیں، کوئی سائن اپ نہیں، کوئی ای میل درکار نہیں۔ ایپ کھولیں اور فوراً ڈرائنگ شروع کریں۔' },
        { q: 'کون سے براؤزرز سپورٹ کیے جاتے ہیں؟', a: 'کوئی بھی جدید ڈیسک ٹاپ براؤزر — Chrome، Firefox، Safari اور Edge سب کام کرتے ہیں۔ KulmanLab صرف ڈیسک ٹاپ کے لیے ہے؛ موبائل اور ٹیبلیٹ فی الحال سپورٹ نہیں ہیں۔' },
        { q: 'کیا یہ آف لائن کام کرتا ہے؟', a: 'جزوی طور پر۔ ایک بار کھلنے کے بعد ایپ انٹرنیٹ کنکشن کے بغیر بھی چلتی رہتی ہے۔ اسے کھولنے یا دوبارہ لوڈ کرنے اور Google Drive استعمال کرنے کے لیے کنکشن درکار ہے۔' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'میری ڈرائنگز کہاں محفوظ ہوتی ہیں؟', a: 'آپ کے براؤزر کے IndexedDB میں — آپ کے اپنے آلے پر۔ جب تک آپ Google Drive کے ذریعے محفوظ یا شیئر کرنا نہ چاہیں، کچھ بھی اپ لوڈ نہیں ہوتا۔ ہر آلے پر ہر براؤزر کا اپنا آزاد اسٹوریج ہوتا ہے۔' },
        { q: 'اگر میں براؤزر ڈیٹا صاف کروں تو کیا ہوگا؟', a: 'آپ کی محفوظ ڈرائنگز ضائع ہو جائیں گی۔ براؤزر اسٹوریج صاف کرنے سے پہلے ہمیشہ کسی بھی اہم چیز کی JSON کاپی برآمد کریں۔' },
        { q: 'کیا میں .dwg فائلیں کھول سکتا ہوں؟', a: 'KulmanLab DXF (Drawing Exchange Format) سپورٹ کرتا ہے، نہ کہ ملکیتی DWG فارمیٹ۔ زیادہ تر ڈیسک ٹاپ CAD ایپلیکیشنز DXF برآمد کر سکتی ہیں، اس لیے پہلے اپنی سورس ایپ سے برآمد کریں۔' },
        { q: 'کون سے برآمد فارمیٹس دستیاب ہیں؟', a: 'Export کے ذریعے DXF اور JSON — دوسرے CAD ٹولز کے ساتھ تبادلے کے لیے DXF، اور KulmanLab کے اندر مکمل وفاداری کے ساتھ محفوظ کرنے کے لیے (طول و عرض اور لیڈرز سمیت) JSON۔ الگ سے، Print PNG، JPEG، WebP، یا PDF تصاویر برآمد کرتا ہے، جس میں اختیاری ایریا کراپ اور مونوکروم موڈ شامل ہے۔' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'کیا اس میں کمانڈ ٹرمینل ہے؟', a: 'ہاں۔ کمانڈز براہ راست ٹائپ کریں — LINE، CIRCLE، MOVE، TRIM اور 50 سے زائد دیگر۔ ٹرمینل تاریخ (تیر والے کیز)، آٹو کمپلیٹ (Tab) اور صحیح عددی ان پٹ سپورٹ کرتا ہے۔' },
        { q: 'کیا پرت کی سپورٹ ہے؟', a: 'مکمل پرت انتظام: بنائیں، نام بدلیں، منجمد کریں، مقفل کریں اور پرتوں کو الگ کریں۔ فی پرت رنگ، لائن کی قسم اور لائن کا وزن ترتیب دیں۔ تمام پرت ڈیٹا DXF برآمد میں محفوظ رہتا ہے۔' },
        { q: 'کون سی پیمائش کی اقسام دستیاب ہیں؟', a: 'خطی، ہم آہنگ، رداس، قطر، زاویہ اور مسلسل پیمائشیں۔ سبھی معیاری DXF DIMENSION اکائیوں کے طور پر محفوظ ہیں جو دوسرے DXF قابل CAD ٹولز کے ساتھ مطابقت رکھتی ہیں۔' },
        { q: 'کیا میں گرپس سے جیومیٹری ترمیم کر سکتا ہوں؟', a: 'ہاں۔ کسی بھی اکائی کو منتخب کریں تاکہ اہم نکات پر گرپ ہینڈلز ظاہر ہوں — اختتامی نکات، درمیانی نکات، مراکز، آرک کے سرے۔ براہ راست کینوس پر دوبارہ شکل دینے کے لیے کھینچیں۔' },
        { q: 'کیا ریئل ٹائم تعاون سپورٹ ہے؟', a: 'فی الحال نہیں۔ KulmanLab ایک واحد صارف ٹول ہے، لیکن آپ Google Drive کے ذریعے لنک سے ڈرائنگ شیئر کر سکتے ہیں؛ جو اسے کھولتا ہے اسے اپنی الگ نقل ملتی ہے۔' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'کیا KulmanLab DXF فائلیں دوسرے CAD سافٹ ویئر کے ساتھ مطابقت رکھتی ہیں؟', a: 'ہاں۔ KulmanLab AC1032 DXF پڑھتا اور لکھتا ہے — ایک وسیع پیمانے پر سپورٹ شدہ ورژن۔ فائلیں LibreCAD، QCAD، BricsCAD، FreeCAD اور کسی بھی DXF قابل ٹول میں صحیح کھلتی ہیں۔' },
        { q: 'DXF اور DWG میں کیا فرق ہے؟', a: 'DXF ایک کھلا، متن پر مبنی تبادلہ فارمیٹ ہے جو باہمی عمل کے لیے بنایا گیا ہے۔ DWG ایک ملکیتی بائنری فارمیٹ ہے۔ KulmanLab DXF استعمال کرتا ہے جسے تقریباً ہر CAD ٹول پڑھ سکتا ہے۔' },
        { q: 'کیا KulmanLab میرے ڈیسک ٹاپ CAD سافٹ ویئر کی جگہ لے سکتا ہے؟', a: '2D ڈرافٹنگ کے لیے — ہاں۔ KulmanLab میں مکمل کمانڈ ٹرمینل، پرتیں، اسنیپنگ، پیمائشیں، گرپ ایڈیٹنگ اور DXF مطابقت ہے۔ یہ 3D، xrefs یا پیرامیٹرک قیود سپورٹ نہیں کرتا۔' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'کیا KulmanLab میرا ڈرائنگ ڈیٹا جمع کرتا ہے؟', a: 'نہیں۔ جب تک آپ Google Drive کے ذریعے محفوظ یا شیئر کرنا نہ چاہیں، کچھ بھی اپ لوڈ نہیں ہوتا۔ KulmanLab گمنام استعمال میٹرکس (صفحہ دیکھنے، سیشن گنتی) کے لیے Google Analytics استعمال کرتا ہے — کوئی ڈرائنگ مواد شامل نہیں۔' },
        { q: 'کیا کوکیز استعمال ہوتی ہیں؟', a: 'کوکیز Google Analytics کے لیے استعمال ہوتی ہیں، جو گمنام استعمال کے اعدادوشمار (صفحہ ویوز، سیشن کی تعداد) جمع کرتا ہے۔' },
      ],
    },
  ],

  el: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Είναι το KulmanLab πραγματικά δωρεάν;', a: 'Ναι — εντελώς δωρεάν. Χωρίς συνδρομή, χωρίς πιστωτική κάρτα, χωρίς κρυφό πλάνο. Το πλήρες σύνολο λειτουργιών είναι διαθέσιμο σε όλους χωρίς περιορισμούς.' },
        { q: 'Χρειάζεται να δημιουργήσω λογαριασμό;', a: 'Όχι. Δεν υπάρχει σύνδεση, εγγραφή ή email. Ανοίξτε την εφαρμογή και ξεκινήστε αμέσως να σχεδιάζετε.' },
        { q: 'Ποιοι browsers υποστηρίζονται;', a: 'Οποιοσδήποτε σύγχρονος browser επιφάνειας εργασίας — Chrome, Firefox, Safari και Edge λειτουργούν όλα. Το KulmanLab είναι μόνο για επιφάνεια εργασίας· mobile και tablet δεν υποστηρίζονται προς το παρόν.' },
        { q: 'Λειτουργεί offline;', a: 'Εν μέρει. Μόλις ανοίξει, η εφαρμογή συνεχίζει να λειτουργεί χωρίς σύνδεση στο διαδίκτυο. Χρειάζεστε σύνδεση για να την ανοίξετε ή να τη φορτώσετε ξανά και για να χρησιμοποιήσετε το Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Πού αποθηκεύονται τα σχέδιά μου;', a: 'Στο IndexedDB του browser σας — στη δική σας συσκευή. Τίποτα δεν ανεβαίνει, εκτός αν επιλέξετε να το αποθηκεύσετε ή να το μοιραστείτε μέσω Google Drive. Κάθε browser σε κάθε συσκευή έχει τη δική του ανεξάρτητη αποθήκευση.' },
        { q: 'Τι συμβαίνει αν καθαρίσω τα δεδομένα του browser;', a: 'Τα αποθηκευμένα σχέδιά σας θα χαθούν. Πάντα εξάγετε αντίγραφο JSON οτιδήποτε σημαντικού πριν καθαρίσετε την αποθήκευση του browser.' },
        { q: 'Μπορώ να ανοίξω αρχεία .dwg;', a: 'Το KulmanLab υποστηρίζει DXF (Drawing Exchange Format), όχι τη μορφή DWG. Τα περισσότερα desktop CAD μπορούν να εξάγουν DXF, οπότε εξάγετε πρώτα από την εφαρμογή πηγής σας.' },
        { q: 'Ποιες μορφές εξαγωγής είναι διαθέσιμες;', a: 'DXF και JSON μέσω Export — DXF για ανταλλαγή με άλλα εργαλεία CAD, JSON για αποθήκευση πλήρους πιστότητας (συμπεριλαμβανομένων διαστάσεων και οδηγών) εντός του KulmanLab. Ξεχωριστά, το Print εξάγει εικόνες PNG, JPEG, WebP ή PDF, με προαιρετική περικοπή περιοχής και λειτουργία μονόχρωμου.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Υπάρχει terminal εντολών;', a: 'Ναι. Πληκτρολογήστε εντολές απευθείας — LINE, CIRCLE, MOVE, TRIM και 50+ άλλες. Το terminal υποστηρίζει ιστορικό (βελάκια), αυτόματη συμπλήρωση (Tab) και ακριβή αριθμητική εισαγωγή.' },
        { q: 'Υπάρχει υποστήριξη επιπέδων;', a: 'Πλήρης διαχείριση επιπέδων: δημιουργία, μετονομασία, πάγωμα, κλείδωμα και απομόνωση. Ορίστε χρώμα, τύπο γραμμής και πάχος ανά επίπεδο. Όλα τα δεδομένα επιπέδου διατηρούνται στην εξαγωγή DXF.' },
        { q: 'Ποιοι τύποι διαστάσεων είναι διαθέσιμοι;', a: 'Γραμμικές, ευθυγραμμισμένες, ακτίνας, διαμέτρου, γωνιακές και συνεχόμενες διαστάσεις. Όλες αποθηκεύονται ως τυπικές οντότητες DXF DIMENSION.' },
        { q: 'Μπορώ να επεξεργαστώ γεωμετρία με λαβές;', a: 'Ναι. Επιλέξτε οποιαδήποτε οντότητα για να εμφανιστούν λαβές σε βασικά σημεία — τελικά σημεία, μέσα, κέντρα, άκρα τόξων. Σύρετε για αναμόρφωση ή πληκτρολογήστε τιμή ενώ σύρετε.' },
        { q: 'Υποστηρίζεται πραγματική συνεργασία;', a: 'Όχι προς το παρόν. Το KulmanLab είναι εργαλείο ενός χρήστη, αλλά μπορείτε να μοιραστείτε ένα σχέδιο με σύνδεσμο μέσω Google Drive· όποιος το ανοίξει παίρνει το δικό του αντίγραφο.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Είναι τα αρχεία DXF του KulmanLab συμβατά με άλλο λογισμικό CAD;', a: 'Ναι. Το KulmanLab διαβάζει και γράφει AC1032 DXF — μια ευρέως υποστηριζόμενη έκδοση. Τα αρχεία ανοίγουν σωστά στο LibreCAD, QCAD, BricsCAD, FreeCAD και οποιοδήποτε άλλο εργαλείο DXF.' },
        { q: 'Ποια είναι η διαφορά μεταξύ DXF και DWG;', a: 'Το DXF είναι μια ανοιχτή, βασισμένη σε κείμενο μορφή ανταλλαγής σχεδιασμένη για διαλειτουργικότητα. Το DWG είναι μια ιδιόκτητη δυαδική μορφή. Το KulmanLab χρησιμοποιεί DXF, το οποίο είναι αναγνώσιμο από σχεδόν κάθε εργαλείο CAD.' },
        { q: 'Μπορεί το KulmanLab να αντικαταστήσει το desktop CAD μου;', a: 'Για 2D σχεδίαση — ναι. Το KulmanLab έχει πλήρες terminal εντολών, επίπεδα, snapping, διαστάσεις, επεξεργασία με λαβές και συμβατότητα DXF. Δεν υποστηρίζει 3D, xrefs ή παραμετρικούς περιορισμούς.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Συλλέγει το KulmanLab τα δεδομένα των σχεδίων μου;', a: 'Όχι. Τίποτα δεν ανεβαίνει, εκτός αν επιλέξετε να το αποθηκεύσετε ή να το μοιραστείτε μέσω Google Drive. Το KulmanLab χρησιμοποιεί το Google Analytics για ανώνυμα μετρικά χρήσης — δεν εμπλέκεται περιεχόμενο σχεδίων.' },
        { q: 'Χρησιμοποιούνται cookies;', a: 'Τα cookies χρησιμοποιούνται για το Google Analytics, το οποίο συλλέγει ανώνυμες μετρήσεις χρήσης (προβολές σελίδων, αριθμός συνεδριών).' },
      ],
    },
  ],
  pa: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'ਕੀ KulmanLab ਸੱਚਮੁੱਚ ਮੁਫ਼ਤ ਹੈ?', a: 'ਹਾਂ — ਪੂਰੀ ਤਰ੍ਹਾਂ ਮੁਫ਼ਤ। ਕੋਈ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਨਹੀਂ, ਕੋਈ ਕ੍ਰੈਡਿਟ ਕਾਰਡ ਨਹੀਂ, ਕੋਈ ਲੁਕਿਆ ਪਲਾਨ ਨਹੀਂ। ਪੂਰਾ ਫੀਚਰ ਸੈੱਟ ਹਰ ਕਿਸੇ ਲਈ ਬਿਨਾਂ ਕਿਸੇ ਸੀਮਾ ਦੇ ਉਪਲਬਧ ਹੈ।' },
        { q: 'ਕੀ ਮੈਨੂੰ ਖਾਤਾ ਬਣਾਉਣ ਦੀ ਲੋੜ ਹੈ?', a: 'ਨਹੀਂ। ਕੋਈ ਲੌਗਇਨ, ਸਾਈਨ-ਅੱਪ ਜਾਂ ਈਮੇਲ ਲੋੜੀਂਦਾ ਨਹੀਂ। ਐਪ ਖੋਲ੍ਹੋ ਅਤੇ ਤੁਰੰਤ ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰੋ।' },
        { q: 'ਕਿਹੜੇ ਬ੍ਰਾਊਜ਼ਰ ਸਪੋਰਟ ਕੀਤੇ ਜਾਂਦੇ ਹਨ?', a: 'ਕੋਈ ਵੀ ਆਧੁਨਿਕ ਡੈਸਕਟੌਪ ਬ੍ਰਾਊਜ਼ਰ — Chrome, Firefox, Safari ਅਤੇ Edge ਸਭ ਕੰਮ ਕਰਦੇ ਹਨ। KulmanLab ਸਿਰਫ਼ ਡੈਸਕਟੌਪ ਲਈ ਹੈ; ਮੋਬਾਈਲ ਅਤੇ ਟੈਬਲੈੱਟ ਫਿਲਹਾਲ ਸਪੋਰਟ ਨਹੀਂ ਕੀਤੇ ਜਾਂਦੇ।' },
        { q: 'ਕੀ ਇਹ ਆਫਲਾਈਨ ਕੰਮ ਕਰਦਾ ਹੈ?', a: 'ਅੰਸ਼ਕ ਤੌਰ ਤੇ। ਇੱਕ ਵਾਰ ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਐਪ ਇੰਟਰਨੈਟ ਕਨੈਕਸ਼ਨ ਤੋਂ ਬਿਨਾਂ ਵੀ ਚੱਲਦੀ ਰਹਿੰਦੀ ਹੈ। ਇਸਨੂੰ ਖੋਲ੍ਹਣ ਜਾਂ ਰੀਲੋਡ ਕਰਨ ਅਤੇ Google Drive ਵਰਤਣ ਲਈ ਕਨੈਕਸ਼ਨ ਚਾਹੀਦਾ ਹੈ।' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'ਮੇਰੀਆਂ ਡਰਾਇੰਗਾਂ ਕਿੱਥੇ ਸੰਭਾਲੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?', a: 'ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਦੇ IndexedDB ਵਿੱਚ — ਤੁਹਾਡੀ ਆਪਣੀ ਡਿਵਾਈਸ ਉੱਤੇ। ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ Google Drive ਰਾਹੀਂ ਸੰਭਾਲਣਾ ਜਾਂ ਸਾਂਝਾ ਕਰਨਾ ਨਾ ਚੁਣੋ, ਕੁਝ ਵੀ ਅੱਪਲੋਡ ਨਹੀਂ ਹੁੰਦਾ। ਹਰੇਕ ਡਿਵਾਈਸ ਦੇ ਹਰੇਕ ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਆਪਣੀ ਸੁਤੰਤਰ ਸਟੋਰੇਜ ਹੁੰਦੀ ਹੈ।' },
        { q: 'ਜੇ ਮੈਂ ਬ੍ਰਾਊਜ਼ਰ ਡਾਟਾ ਮਿਟਾ ਦੇਵਾਂ ਤਾਂ ਕੀ ਹੋਵੇਗਾ?', a: 'ਤੁਹਾਡੀਆਂ ਸੰਭਾਲੀਆਂ ਡਰਾਇੰਗਾਂ ਗੁੰਮ ਹੋ ਜਾਣਗੀਆਂ। ਬ੍ਰਾਊਜ਼ਰ ਸਟੋਰੇਜ ਸਾਫ਼ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਹਮੇਸ਼ਾ ਜ਼ਰੂਰੀ ਚੀਜ਼ਾਂ ਦੀ JSON ਕਾਪੀ ਐਕਸਪੋਰਟ ਕਰੋ।' },
        { q: 'ਕੀ ਮੈਂ .dwg ਫਾਈਲਾਂ ਖੋਲ੍ਹ ਸਕਦਾ ਹਾਂ?', a: 'KulmanLab DXF (Drawing Exchange Format) ਸਪੋਰਟ ਕਰਦਾ ਹੈ, ਮਲਕੀਅਤੀ DWG ਫਾਰਮੈਟ ਨਹੀਂ। ਜ਼ਿਆਦਾਤਰ ਡੈਸਕਟੌਪ CAD ਐਪਲੀਕੇਸ਼ਨ DXF ਐਕਸਪੋਰਟ ਕਰ ਸਕਦੀਆਂ ਹਨ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਆਪਣੀ ਸੋਰਸ ਐਪ ਤੋਂ ਐਕਸਪੋਰਟ ਕਰੋ।' },
        { q: 'ਕਿਹੜੇ ਐਕਸਪੋਰਟ ਫਾਰਮੈਟ ਉਪਲਬਧ ਹਨ?', a: "Export ਰਾਹੀਂ DXF ਅਤੇ JSON — ਹੋਰ CAD ਟੂਲਾਂ ਨਾਲ ਵਟਾਂਦਰੇ ਲਈ DXF, ਅਤੇ KulmanLab ਦੇ ਅੰਦਰ ਪੂਰੀ ਵਫ਼ਾਦਾਰੀ ਨਾਲ ਸੰਭਾਲਣ ਲਈ (ਡਾਇਮੈਂਸ਼ਨ ਅਤੇ ਲੀਡਰ ਸਮੇਤ) JSON। ਵੱਖਰੇ ਤੌਰ 'ਤੇ, Print PNG, JPEG, WebP, ਜਾਂ PDF ਚਿੱਤਰ ਐਕਸਪੋਰਟ ਕਰਦਾ ਹੈ, ਵਿਕਲਪਿਕ ਏਰੀਆ ਕ੍ਰੌਪ ਅਤੇ ਮੋਨੋਕ੍ਰੋਮ ਮੋਡ ਨਾਲ।" },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'ਕੀ ਇਸ ਵਿੱਚ ਕਮਾਂਡ ਟਰਮੀਨਲ ਹੈ?', a: 'ਹਾਂ। ਸਿੱਧੀਆਂ ਕਮਾਂਡਾਂ ਟਾਈਪ ਕਰੋ — LINE, CIRCLE, MOVE, TRIM ਅਤੇ 50+ ਹੋਰ। ਟਰਮੀਨਲ ਇਤਿਹਾਸ (ਐਰੋ ਕੀਜ਼), ਆਟੋਕੰਪਲੀਟ (Tab) ਅਤੇ ਸਟੀਕ ਨੰਬਰੀ ਇਨਪੁੱਟ ਸਪੋਰਟ ਕਰਦਾ ਹੈ।' },
        { q: 'ਕੀ ਲੇਅਰ ਸਪੋਰਟ ਹੈ?', a: 'ਪੂਰਾ ਲੇਅਰ ਪ੍ਰਬੰਧਨ: ਲੇਅਰ ਬਣਾਓ, ਨਾਮ ਬਦਲੋ, ਫ੍ਰੀਜ਼, ਲਾਕ ਅਤੇ ਆਈਸੋਲੇਟ ਕਰੋ। ਹਰੇਕ ਲੇਅਰ ਲਈ ਰੰਗ, ਲਾਈਨਟਾਈਪ ਅਤੇ ਲਾਈਨਵੇਟ ਸੈੱਟ ਕਰੋ। DXF ਐਕਸਪੋਰਟ ਵਿੱਚ ਸਾਰਾ ਲੇਅਰ ਡਾਟਾ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦਾ ਹੈ।' },
        { q: 'ਕਿਸ ਤਰ੍ਹਾਂ ਦੇ ਮਾਪ ਉਪਲਬਧ ਹਨ?', a: 'ਲੀਨੀਅਰ, ਅਲਾਈਨਡ, ਰੇਡੀਅਸ, ਡਾਇਆਮੀਟਰ, ਐਂਗੁਲਰ ਅਤੇ ਕੰਟੀਨਿਊ ਮਾਪ। ਸਾਰੇ ਸਟੈਂਡਰਡ DXF DIMENSION ਐਂਟਿਟੀ ਵਜੋਂ ਸੰਭਾਲੇ ਜਾਂਦੇ ਹਨ ਜੋ ਹੋਰ DXF-ਸਮਰੱਥ CAD ਟੂਲਾਂ ਨਾਲ ਅਨੁਕੂਲ ਹਨ।' },
        { q: 'ਕੀ ਮੈਂ ਗ੍ਰਿਪਸ ਨਾਲ ਜਿਓਮੈਟਰੀ ਸੰਪਾਦਿਤ ਕਰ ਸਕਦਾ ਹਾਂ?', a: 'ਹਾਂ। ਕੋਈ ਵੀ ਐਂਟਿਟੀ ਚੁਣੋ ਅਤੇ ਮੁੱਖ ਪੁਆਇੰਟਾਂ ਉੱਤੇ ਗ੍ਰਿਪ ਹੈਂਡਲ ਦਿਖਾਈ ਦਿੰਦੇ ਹਨ — ਐਂਡਪੁਆਇੰਟ, ਮਿਡਪੁਆਇੰਟ, ਸੈਂਟਰ, ਆਰਕ ਐਂਡ। ਸਿੱਧਾ ਕੈਨਵਸ ਉੱਤੇ ਮੁੜ-ਆਕਾਰ ਦੇਣ ਲਈ ਖਿੱਚੋ, ਜਾਂ ਸਟੀਕ ਪਲੇਸਮੈਂਟ ਲਈ ਖਿੱਚਦੇ ਸਮੇਂ ਮੁੱਲ ਟਾਈਪ ਕਰੋ।' },
        { q: 'ਕੀ ਰੀਅਲ-ਟਾਈਮ ਸਹਿਯੋਗ ਸਪੋਰਟ ਹੈ?', a: 'ਅਜੇ ਨਹੀਂ। KulmanLab ਇੱਕ ਸਿੰਗਲ-ਯੂਜ਼ਰ ਟੂਲ ਹੈ, ਪਰ ਤੁਸੀਂ Google Drive ਰਾਹੀਂ ਲਿੰਕ ਨਾਲ ਡਰਾਇੰਗ ਸਾਂਝੀ ਕਰ ਸਕਦੇ ਹੋ; ਜੋ ਇਸਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ ਉਸਨੂੰ ਆਪਣੀ ਵੱਖਰੀ ਕਾਪੀ ਮਿਲਦੀ ਹੈ।' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'ਕੀ KulmanLab DXF ਫਾਈਲਾਂ ਹੋਰ CAD ਸਾਫਟਵੇਅਰ ਨਾਲ ਅਨੁਕੂਲ ਹਨ?', a: 'ਹਾਂ। KulmanLab AC1032 DXF ਪੜ੍ਹਦਾ ਅਤੇ ਲਿਖਦਾ ਹੈ — ਇੱਕ ਵਿਆਪਕ ਤੌਰ ਤੇ ਸਮਰਥਿਤ ਵਰਜ਼ਨ। ਫਾਈਲਾਂ LibreCAD, QCAD, BricsCAD, FreeCAD ਅਤੇ ਕਿਸੇ ਵੀ ਹੋਰ DXF-ਸਮਰੱਥ ਟੂਲ ਵਿੱਚ ਸਹੀ ਢੰਗ ਨਾਲ ਖੁੱਲ੍ਹਦੀਆਂ ਹਨ।' },
        { q: 'DXF ਅਤੇ DWG ਵਿੱਚ ਕੀ ਫਰਕ ਹੈ?', a: 'DXF ਇੱਕ ਖੁੱਲ੍ਹਾ, ਟੈਕਸਟ-ਅਧਾਰਤ ਵਟਾਂਦਰਾ ਫਾਰਮੈਟ ਹੈ ਜੋ ਇੰਟਰਓਪਰੇਬਿਲਟੀ ਲਈ ਡਿਜ਼ਾਈਨ ਕੀਤਾ ਗਿਆ ਹੈ। DWG ਇੱਕ ਮਲਕੀਅਤੀ ਬਾਈਨਰੀ ਫਾਰਮੈਟ ਹੈ। KulmanLab DXF ਵਰਤਦਾ ਹੈ, ਜੋ ਲਗਭਗ ਹਰ CAD ਟੂਲ ਦੁਆਰਾ ਪੜ੍ਹਨਯੋਗ ਹੈ।' },
        { q: 'ਕੀ KulmanLab ਮੇਰੇ ਡੈਸਕਟੌਪ CAD ਸਾਫਟਵੇਅਰ ਦੀ ਥਾਂ ਲੈ ਸਕਦਾ ਹੈ?', a: '2D ਡਰਾਫਟਿੰਗ ਲਈ — ਹਾਂ। KulmanLab ਵਿੱਚ ਪੂਰਾ ਕਮਾਂਡ ਟਰਮੀਨਲ, ਲੇਅਰ, ਸਨੈਪਿੰਗ, ਮਾਪ, ਗ੍ਰਿਪ ਐਡੀਟਿੰਗ ਅਤੇ DXF ਅਨੁਕੂਲਤਾ ਹੈ। ਇਹ 3D, xref ਜਾਂ ਪੈਰਾਮੈਟ੍ਰਿਕ ਕੰਸਟ੍ਰੇਂਟ ਸਪੋਰਟ ਨਹੀਂ ਕਰਦਾ।' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'ਕੀ KulmanLab ਮੇਰੀ ਡਰਾਇੰਗ ਡਾਟਾ ਇਕੱਠਾ ਕਰਦਾ ਹੈ?', a: 'ਨਹੀਂ। ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ Google Drive ਰਾਹੀਂ ਸੰਭਾਲਣਾ ਜਾਂ ਸਾਂਝਾ ਕਰਨਾ ਨਾ ਚੁਣੋ, ਕੁਝ ਵੀ ਅੱਪਲੋਡ ਨਹੀਂ ਹੁੰਦਾ। KulmanLab ਬੇਨਾਮ ਵਰਤੋਂ ਮੈਟ੍ਰਿਕਸ (ਪੇਜ ਵਿਊ, ਸੈਸ਼ਨ ਗਿਣਤੀ) ਲਈ Google Analytics ਵਰਤਦਾ ਹੈ — ਕੋਈ ਡਰਾਇੰਗ ਸਮੱਗਰੀ ਸ਼ਾਮਲ ਨਹੀਂ।' },
        { q: 'ਕੀ ਕੂਕੀਜ਼ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?', a: 'ਕੂਕੀਜ਼ Google Analytics ਲਈ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਜੋ ਗੁਮਨਾਮ ਵਰਤੋਂ ਮੈਟ੍ਰਿਕਸ (ਪੇਜ ਵਿਊ, ਸੈਸ਼ਨ ਗਿਣਤੀ) ਇਕੱਠਾ ਕਰਦਾ ਹੈ।' },
      ],
    },
  ],
  sv: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Är KulmanLab verkligen gratis?', a: 'Ja — helt gratis. Ingen prenumeration, inget kreditkort, inga dolda planer. Hela funktionsuppsättningen är tillgänglig för alla utan begränsningar.' },
        { q: 'Måste jag skapa ett konto?', a: 'Nej. Ingen inloggning, registrering eller e-post krävs. Öppna appen och börja rita direkt.' },
        { q: 'Vilka webbläsare stöds?', a: 'Vilken modern skrivbordswebbläsare som helst — Chrome, Firefox, Safari och Edge fungerar alla. KulmanLab är bara för skrivbordet; mobil och surfplatta stöds för närvarande inte.' },
        { q: 'Fungerar det offline?', a: 'Delvis. När appen väl är öppen fortsätter den fungera utan internetanslutning. Du behöver en anslutning för att öppna eller ladda om den och för att använda Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Var sparas mina ritningar?', a: 'I webbläsarens IndexedDB — på din egen enhet. Ingenting laddas upp om du inte själv väljer att spara eller dela det via Google Drive. Varje webbläsare på varje enhet har sin egen oberoende lagring.' },
        { q: 'Vad händer om jag rensar webbläsardata?', a: 'Dina sparade ritningar går förlorade. Exportera alltid en JSON-kopia av viktiga saker innan du rensar webbläsarlagringen.' },
        { q: 'Kan jag öppna .dwg-filer?', a: 'KulmanLab stödjer DXF (Drawing Exchange Format), inte det proprietära DWG-formatet. De flesta skrivbords-CAD-program kan exportera DXF, så exportera från din källapp först.' },
        { q: 'Vilka exportformat är tillgängliga?', a: 'DXF och JSON via Export — DXF för utbyte med andra CAD-verktyg, JSON för sparande med full trohet (inklusive måttsättning och ledare) inom KulmanLab. Separat exporterar Print PNG-, JPEG-, WebP- eller PDF-bilder, med valfri områdesbeskärning och monokromt läge.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Har den en kommandoterminal?', a: 'Ja. Skriv kommandon direkt — LINE, CIRCLE, MOVE, TRIM och 50+ till. Terminalen stödjer historik (piltangenter), autokomplettering (Tab) och exakt numerisk inmatning.' },
        { q: 'Finns lagerstöd?', a: 'Full lagerhantering: skapa, byt namn på, frys, lås och isolera lager. Ställ in färg, linjetyp och linjevikt för varje lager. All lagerdata bevaras vid DXF-export.' },
        { q: 'Vilka typer av måttsättning finns?', a: 'Linjär, justerad, radie, diameter, vinkel och fortsatt måttsättning. Alla sparas som standard DXF DIMENSION-objekt som är kompatibla med andra DXF-kapabla CAD-verktyg.' },
        { q: 'Kan jag redigera geometri med handtag?', a: 'Ja. Välj valfritt objekt och handtag visas vid viktiga punkter — ändpunkt, mittpunkt, centrum, bågände. Dra för att omforma direkt på ritytan, eller skriv in ett värde medan du drar för exakt placering.' },
        { q: 'Stöds realtidssamarbete?', a: 'Inte ännu. KulmanLab är ett verktyg för en användare, men du kan dela en ritning med en länk via Google Drive; den som öppnar den får en egen kopia.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Är KulmanLabs DXF-filer kompatibla med annan CAD-programvara?', a: 'Ja. KulmanLab läser och skriver AC1032 DXF — en allmänt stödd version. Filer öppnas korrekt i LibreCAD, QCAD, BricsCAD, FreeCAD och alla andra DXF-kapabla verktyg.' },
        { q: 'Vad är skillnaden mellan DXF och DWG?', a: 'DXF är ett öppet, textbaserat utbytesformat designat för interoperabilitet. DWG är ett proprietärt binärformat. KulmanLab använder DXF, som kan läsas av nästan alla CAD-verktyg.' },
        { q: 'Kan KulmanLab ersätta min skrivbords-CAD-programvara?', a: 'För 2D-ritning — ja. KulmanLab har en fullständig kommandoterminal, lager, fångst, måttsättning, handtagsredigering och DXF-kompatibilitet. Den stödjer inte 3D, xref eller parametriska begränsningar.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Samlar KulmanLab in min ritningsdata?', a: 'Nej. Ingenting laddas upp om du inte själv väljer att spara eller dela det via Google Drive. KulmanLab använder Google Analytics för anonym användningsstatistik (sidvisningar, sessionsantal) — inget ritningsinnehåll berörs.' },
        { q: 'Används cookies?', a: 'Cookies används för Google Analytics, som samlar in anonym användningsstatistik (sidvisningar, antal sessioner).' },
      ],
    },
  ],
  tl: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Talaga bang libre ang KulmanLab?', a: 'Oo — ganap na libre. Walang subscription, walang credit card, walang nakatagong plano. Available ang buong feature set sa lahat nang walang limitasyon.' },
        { q: 'Kailangan ko bang gumawa ng account?', a: 'Hindi. Walang login, pagpaparehistro, o email na kinakailangan. Buksan ang app at magsimulang gumuhit agad.' },
        { q: 'Anong mga browser ang suportado?', a: 'Anumang modernong desktop browser — gumagana ang Chrome, Firefox, Safari, at Edge. Para lamang sa desktop ang KulmanLab; hindi pa suportado ang mobile at tablet sa ngayon.' },
        { q: 'Gumagana ba ito offline?', a: 'Bahagya. Kapag nakabukas na, patuloy na gumagana ang app kahit walang internet connection. Kailangan mo ng koneksyon para buksan o i-reload ito, at para gamitin ang Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Saan naka-save ang aking mga drawing?', a: 'Sa IndexedDB ng browser — sa mismong device mo. Walang ina-upload maliban kung pipiliin mong i-save o ibahagi ito sa pamamagitan ng Google Drive. May sarili at hiwalay na storage ang bawat browser sa bawat device.' },
        { q: 'Ano ang mangyayari kung i-clear ko ang browser data?', a: 'Mawawala ang mga naka-save mong drawing. I-export mo lagi ang JSON copy ng mahahalagang bagay bago i-clear ang browser storage.' },
        { q: 'Puwede ko bang buksan ang mga .dwg file?', a: 'Sinusuportahan ng KulmanLab ang DXF (Drawing Exchange Format), hindi ang proprietary na DWG format. Karamihan sa mga desktop CAD program ay puwedeng mag-export ng DXF, kaya i-export mo muna mula sa iyong source app.' },
        { q: 'Anong mga export format ang available?', a: 'DXF at JSON sa pamamagitan ng Export — DXF para sa palitan sa ibang CAD tool, JSON para sa buong-katapatang pag-save (kabilang ang mga dimension at leader) sa loob ng KulmanLab. Hiwalay dito, ini-export ng Print ang mga larawang PNG, JPEG, WebP, o PDF, may opsyonal na pag-crop ng area at monochrome mode.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'May command terminal ba ito?', a: 'Oo. Mag-type ng mga command nang direkta — LINE, CIRCLE, MOVE, TRIM, at 50+ pa. Sinusuportahan ng terminal ang history (arrow keys), autocomplete (Tab), at eksaktong numeric input.' },
        { q: 'May layer support ba?', a: 'Ganap na pamamahala ng layer: gumawa, palitan ang pangalan, i-freeze, i-lock, at i-isolate ang mga layer. Itakda ang kulay, linetype, at lineweight para sa bawat layer. Napapanatili ang lahat ng layer data kapag nag-export ng DXF.' },
        { q: 'Anong mga uri ng dimension ang available?', a: 'Linear, aligned, radius, diameter, angular, at continue dimensions. Lahat ay naka-save bilang standard na DXF DIMENSION entities na compatible sa ibang DXF-capable na CAD tool.' },
        { q: 'Puwede ko bang i-edit ang geometry gamit ang mga grip?', a: 'Oo. Piliin ang anumang entity at lalabas ang mga grip sa mahahalagang punto — endpoint, midpoint, center, arc end. I-drag para i-reshape nang direkta sa canvas, o mag-type ng value habang nagda-drag para sa eksaktong placement.' },
        { q: 'May suporta ba para sa real-time collaboration?', a: 'Wala pa sa ngayon. Ang KulmanLab ay isang single-user na tool, pero maaari kang magbahagi ng drawing gamit ang link sa pamamagitan ng Google Drive; ang magbubukas nito ay makakakuha ng sarili niyang kopya.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Compatible ba ang mga DXF file ng KulmanLab sa ibang CAD software?', a: 'Oo. Nagbabasa at nagsusulat ang KulmanLab ng AC1032 DXF — isang malawak na suportadong bersyon. Bumubukas nang tama ang mga file sa LibreCAD, QCAD, BricsCAD, FreeCAD, at anumang ibang DXF-capable na tool.' },
        { q: 'Ano ang pagkakaiba ng DXF at DWG?', a: 'Ang DXF ay isang open, text-based na exchange format na dinisenyo para sa interoperability. Ang DWG ay isang proprietary binary format. Gumagamit ang KulmanLab ng DXF, na puwedeng basahin ng halos lahat ng CAD tool.' },
        { q: 'Puwede bang palitan ng KulmanLab ang aking desktop CAD software?', a: 'Para sa 2D drawing — oo. May kumpletong command terminal, layer, snapping, dimensions, grip editing, at DXF compatibility ang KulmanLab. Hindi nito sinusuportahan ang 3D, xrefs, o parametric constraints.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Kinokolekta ba ng KulmanLab ang aking drawing data?', a: 'Hindi. Walang ina-upload maliban kung pipiliin mong i-save o ibahagi ito sa pamamagitan ng Google Drive. Gumagamit ang KulmanLab ng Google Analytics para sa anonymous na usage statistics (page views, session count) — walang nagagalaw na drawing content.' },
        { q: 'May ginagamit bang cookies?', a: 'Ginagamit ang cookies para sa Google Analytics, na nangongolekta ng anonymous na usage metrics (page views, bilang ng session).' },
      ],
    },
  ],

  nl: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Is KulmanLab echt gratis?', a: 'Ja — volledig gratis. Geen abonnement, geen creditcard, geen verborgen plan. De volledige functieset is voor iedereen beschikbaar, zonder beperkingen.' },
        { q: 'Moet ik een account aanmaken?', a: 'Nee. Er is geen login, geen registratie en geen e-mailadres nodig. Open de app en begin direct met tekenen.' },
        { q: 'Welke browsers worden ondersteund?', a: 'Elke moderne desktopbrowser — Chrome, Firefox, Safari en Edge werken allemaal. KulmanLab is alleen voor desktop; mobiel en tablet worden momenteel niet ondersteund.' },
        { q: 'Werkt het offline?', a: 'Gedeeltelijk. Eenmaal geopend blijft de app werken zonder internetverbinding. Er is een verbinding nodig om de app te openen of te herladen en om Google Drive te gebruiken.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Waar worden mijn tekeningen opgeslagen?', a: 'In de IndexedDB van uw browser — op uw eigen apparaat. Er wordt niets geüpload, tenzij u ervoor kiest het via Google Drive op te slaan of te delen. Elke browser op elk apparaat heeft zijn eigen onafhankelijke opslag.' },
        { q: 'Wat gebeurt er als ik mijn browsergegevens wis?', a: 'Uw opgeslagen tekeningen gaan verloren. Exporteer altijd een JSON-kopie van belangrijke bestanden voordat u de browseropslag wist.' },
        { q: 'Kan ik .dwg-bestanden openen?', a: 'KulmanLab ondersteunt DXF (Drawing Exchange Format), niet het propriëtaire DWG-formaat. De meeste desktop-CAD-toepassingen kunnen DXF exporteren, dus exporteer eerst vanuit uw bronapplicatie.' },
        { q: 'Welke exportformaten zijn beschikbaar?', a: 'DXF en JSON via Export — DXF voor uitwisseling met andere CAD-tools, JSON voor volledig getrouwe opslag (inclusief maatvoering en leaders) binnen KulmanLab. Print exporteert apart PNG-, JPEG-, WebP- of PDF-afbeeldingen, met optionele gebiedsbijsnijding en monochrome weergave.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Is er een opdrachtterminal?', a: 'Ja. Typ commando\'s rechtstreeks in — LINE, CIRCLE, MOVE, TRIM en 50+ andere. De terminal ondersteunt geschiedenis (pijltjestoetsen), automatisch aanvullen (Tab) en exacte numerieke invoer.' },
        { q: 'Is er ondersteuning voor lagen?', a: 'Volledig laagbeheer: lagen aanmaken, hernoemen, bevriezen, vergrendelen en isoleren. Stel kleur, lijntype en lijndikte per laag in. Alle laaggegevens blijven behouden bij DXF-export.' },
        { q: 'Welke maatvoeringstypen zijn beschikbaar?', a: 'Lineaire, uitgelijnde, radius-, diameter-, hoek- en doorlopende maatvoering. Allemaal opgeslagen als standaard DXF DIMENSION-entiteiten, compatibel met andere DXF-geschikte CAD-tools.' },
        { q: 'Kan ik geometrie bewerken met grips?', a: 'Ja. Selecteer een entiteit om grips te tonen op belangrijke punten — eindpunten, middelpunten, centra, boogeinden. Sleep om direct op het canvas te wijzigen, of typ een waarde tijdens het slepen voor exacte plaatsing.' },
        { q: 'Wordt realtime samenwerking ondersteund?', a: 'Momenteel niet. KulmanLab is een tool voor één gebruiker, maar u kunt een tekening met een link delen via Google Drive; wie hem opent, krijgt een eigen kopie.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Zijn KulmanLab DXF-bestanden compatibel met andere CAD-software?', a: 'Ja. KulmanLab leest en schrijft AC1032 DXF — een breed ondersteunde versie. Bestanden openen correct in LibreCAD, QCAD, BricsCAD, FreeCAD en elke andere DXF-geschikte tool.' },
        { q: 'Wat is het verschil tussen DXF en DWG?', a: 'DXF is een open, tekstgebaseerd uitwisselingsformaat ontworpen voor interoperabiliteit. DWG is een propriëtair binair formaat. KulmanLab gebruikt DXF, dat door vrijwel elke CAD-tool leesbaar is.' },
        { q: 'Kan KulmanLab mijn desktop-CAD-software vervangen?', a: 'Voor 2D-tekenwerk — ja. KulmanLab heeft een volledige opdrachtterminal, lagen, snapping, maatvoering, grip-bewerking en DXF-compatibiliteit. Het ondersteunt geen 3D, xrefs of parametrische beperkingen.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Verzamelt KulmanLab mijn tekengegevens?', a: 'Nee. Er wordt niets geüpload, tenzij u ervoor kiest het via Google Drive op te slaan of te delen. KulmanLab gebruikt Google Analytics voor anonieme gebruiksstatistieken (paginaweergaven, sessieaantallen) — er is geen tekeninhoud bij betrokken.' },
        { q: 'Worden er cookies gebruikt?', a: 'Cookies worden gebruikt voor Google Analytics, dat anonieme gebruiksstatistieken verzamelt (paginaweergaven, sessieaantallen).' },
      ],
    },
  ],

  he: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'האם KulmanLab באמת חינמי?', a: 'כן — חינמי לחלוטין. ללא מנוי, ללא כרטיס אשראי, ללא תוכנית נסתרת. מלוא היכולות זמינות לכולם ללא הגבלה.' },
        { q: 'האם עליי ליצור חשבון?', a: 'לא. אין התחברות, אין הרשמה ואין צורך באימייל. פתחו את האפליקציה והתחילו לשרטט מיד.' },
        { q: 'אילו דפדפנים נתמכים?', a: 'כל דפדפן שולחני מודרני — Chrome, Firefox, Safari ו-Edge פועלים כולם. KulmanLab מיועד לשולחן העבודה בלבד; מובייל וטאבלט אינם נתמכים כרגע.' },
        { q: 'האם זה עובד אופליין?', a: 'חלקית. לאחר שנפתחה, האפליקציה ממשיכה לפעול גם ללא חיבור לאינטרנט. נדרש חיבור כדי לפתוח או לטעון אותה מחדש וכדי להשתמש ב-Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'היכן נשמרים השרטוטים שלי?', a: 'ב-IndexedDB של הדפדפן שלכם — על המכשיר שלכם. שום דבר לא מועלה אלא אם תבחרו לשמור או לשתף אותו דרך Google Drive. לכל דפדפן בכל מכשיר יש אחסון עצמאי משלו.' },
        { q: 'מה קורה אם אני מנקה את נתוני הדפדפן שלי?', a: 'השרטוטים השמורים שלכם יאבדו. תמיד ייצאו עותק JSON של כל דבר חשוב לפני ניקוי אחסון הדפדפן.' },
        { q: 'האם אני יכול לפתוח קבצי ‎.dwg?', a: 'KulmanLab תומך ב-DXF ‏(Drawing Exchange Format), לא בפורמט הקנייני DWG. רוב יישומי ה-CAD השולחניים יכולים לייצא DXF, כך שייצאו מהיישום המקורי שלכם תחילה.' },
        { q: 'אילו פורמטים לייצוא זמינים?', a: 'DXF ו-JSON דרך Export — DXF להעברה הדדית עם כלי CAD אחרים, JSON לשמירה מלאה (כולל מידות וחיצי הפניה) בתוך KulmanLab. Print מייצא בנפרד תמונות PNG, JPEG, WebP או PDF, עם אפשרות לחיתוך אזור ומצב שחור-לבן.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'האם יש מסוף פקודות?', a: 'כן. הקלידו פקודות ישירות — LINE, CIRCLE, MOVE, TRIM ועוד למעלה מ-50. המסוף תומך בהיסטוריה (מקשי חיצים), השלמה אוטומטית (Tab) והזנה מספרית מדויקת.' },
        { q: 'האם יש תמיכה בשכבות?', a: 'ניהול שכבות מלא: יצירה, שינוי שם, הקפאה, נעילה ובידוד שכבות. הגדרת צבע, סוג קו ועובי קו לכל שכבה. כל נתוני השכבות נשמרים בייצוא DXF.' },
        { q: 'אילו סוגי מידות זמינים?', a: 'מידות ליניאריות, מיושרות, רדיוס, קוטר, זוויתיות ורציפות. הכל נשמר כישויות DIMENSION תקניות של DXF, תואמות לכלי CAD אחרים התומכים ב-DXF.' },
        { q: 'האם ניתן לערוך גיאומטריה באמצעות נקודות אחיזה?', a: 'כן. בחרו כל ישות כדי לחשוף נקודות אחיזה בנקודות מפתח — קצוות, אמצעים, מרכזים, קצוות קשת. גררו לעיצוב מחדש ישירות על הקנבס, או הקלידו ערך תוך כדי גרירה למיקום מדויק.' },
        { q: 'האם נתמכת שיתופיות בזמן אמת?', a: 'לא כרגע. KulmanLab הוא כלי למשתמש יחיד, אבל אפשר לשתף שרטוט באמצעות קישור דרך Google Drive; מי שפותח אותו מקבל עותק משלו.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'האם קבצי DXF של KulmanLab תואמים לתוכנות CAD אחרות?', a: 'כן. KulmanLab קורא וכותב DXF בגרסת AC1032 — גרסה נתמכת באופן נרחב. הקבצים נפתחים כראוי ב-LibreCAD, QCAD, BricsCAD, FreeCAD וכל כלי אחר התומך ב-DXF.' },
        { q: 'מה ההבדל בין DXF ל-DWG?', a: 'DXF הוא פורמט חילופין פתוח ומבוסס טקסט, שנועד לאינטראופרביליות. DWG הוא פורמט בינארי קנייני. KulmanLab משתמש ב-DXF, שניתן לקריאה כמעט בכל כלי CAD.' },
        { q: 'האם KulmanLab יכול להחליף את תוכנת ה-CAD השולחנית שלי?', a: 'לשרטוט דו-ממדי — כן. ל-KulmanLab יש מסוף פקודות מלא, שכבות, הצמדה, מידות, עריכת נקודות אחיזה ותאימות DXF. הוא אינו תומך בתלת-ממד, הפניות חיצוניות (xrefs) או אילוצים פרמטריים.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'האם KulmanLab אוסף את נתוני השרטוט שלי?', a: 'לא. שום דבר לא מועלה אלא אם תבחרו לשמור או לשתף אותו דרך Google Drive. KulmanLab משתמש ב-Google Analytics למדדי שימוש אנונימיים (צפיות בדפים, ספירת הפעלות) — אין מעורבות של תוכן שרטוט.' },
        { q: 'האם נעשה שימוש בעוגיות?', a: 'עוגיות משמשות עבור Google Analytics, שאוסף מדדי שימוש אנונימיים (צפיות בדפים, ספירת הפעלות).' },
      ],
    },
  ],

  ha: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Shin KulmanLab kyauta ne da gaske?', a: 'Eh — kyauta ɗungurungum. Babu biyan kuɗi na wata-wata, babu katin banki, babu wani shiri boye. Duk fasalolin suna nan a shirye ga kowa ba tare da wata iyaka ba.' },
        { q: 'Shin ina bukatar ƙirƙirar asusu?', a: 'Aʼa. Babu shiga, babu rijista, kuma ba a bukatar imel. Buɗe manhaja ka fara zane nan take.' },
        { q: 'Waɗanne burauza ake goyon baya?', a: 'Kowace burauza ta zamani ta tebur — Chrome, Firefox, Safari, da Edge duk suna aiki. KulmanLab don tebur ne kawai; wayar hannu da tablet ba a goyon bayansu a yanzu.' },
        { q: 'Shin yana aiki ba tare da intanet ba?', a: 'A wani ɓangare. Da zarar an buɗe ta, manhajar tana ci gaba da aiki ba tare da haɗin intanet ba. Kana buƙatar haɗi don buɗe ta ko sake loda ta, da kuma amfani da Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Ina ake ajiye zanen-zanena?', a: 'A cikin IndexedDB na burauzarka — a naʼurarka. Ba a loda komai sai dai idan ka zaɓi ajiye shi ko raba shi ta Google Drive. Kowace burauza a kowace naʼura tana da ajiyar kanta mai zaman kanta.' },
        { q: 'Me zai faru idan na share bayanan burauzata?', a: 'Zanen-zanenka da aka ajiye za su ɓace. Ka koyaushe fitar da kwafin JSON na duk abin da yake da muhimmanci kafin ka share ajiyar burauza.' },
        { q: 'Shin zan iya buɗe fayilolin .dwg?', a: 'KulmanLab yana goyon bayan DXF (Drawing Exchange Format), ba tsarin DWG na mallaka ba. Yawancin manhajojin CAD na tebur na iya fitar da DXF, don haka ka fitar daga manhajarka ta farko tukuna.' },
        { q: 'Waɗanne tsarin fitarwa ake da su?', a: 'DXF da JSON ta hanyar Export — DXF don yin musaya tare da wasu kayan aikin CAD, JSON don ajiya cikakke (haɗe da girma-girma da leaders) a cikin KulmanLab. Print daban yana fitar da hotunan PNG, JPEG, WebP, ko PDF, tare da zaɓi na yankan yanki da yanayin baki-da-fari.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Shin yana da tashar umarni?', a: 'Eh. Rubuta umarni kai tsaye — LINE, CIRCLE, MOVE, TRIM, da wasu sama da 50. Tashar tana goyon bayan tarihi (madannan kibiya), cika-kai-tsaye (Tab), da shigar da lambobi daidai.' },
        { q: 'Shin akwai goyon bayan layer?', a: 'Cikakken sarrafa layer: ƙirƙira, sake suna, daskarewa, kullewa, da keɓance layers. Saita launi, nauʼin layi, da nauyin layi ga kowace layer. Duk bayanan layer ana kiyaye su a fitarwar DXF.' },
        { q: 'Waɗanne nauʼukan girma-girma ake da su?', a: 'Layi, daidaitacce, radius, diameter, angular, da girma-girma masu ci gaba. Duk ana ajiye su a matsayin abubuwan DIMENSION na DXF na yau da kullum, masu dacewa da wasu kayan aikin CAD da ke goyon bayan DXF.' },
        { q: 'Shin zan iya gyara sifa da grips?', a: 'Eh. Zaɓi kowace abu don ganin hannayen grip a mahimman wurare — ƙarshen layi, tsakiya, tsakiyar daʼira, ƙarshen baka. Ja don sake fasalta kai tsaye a kan canvas, ko rubuta ƙima yayin ja don matsawa daidai.' },
        { q: 'Shin ana goyon bayan haɗin gwiwa a lokaci-guda?', a: 'Aʼa a yanzu. KulmanLab kayan aiki ne na mai amfani ɗaya, amma za ka iya raba zane da hanyar haɗi ta Google Drive; duk wanda ya buɗe shi yana samun kwafinsa.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Shin fayilolin DXF na KulmanLab suna dacewa da wasu manhajojin CAD?', a: 'Eh. KulmanLab yana karantawa da rubuta DXF na AC1032 — sigar da ake goyon bayanta sosai. Fayiloli suna buɗewa daidai a LibreCAD, QCAD, BricsCAD, FreeCAD, da kowane kayan aiki da ke goyon bayan DXF.' },
        { q: 'Menene bambanci tsakanin DXF da DWG?', a: 'DXF tsari ne buɗaɗɗe, mai dogara da rubutu, wanda aka tsara don musayar bayanai. DWG tsari ne na binary na mallaka. KulmanLab yana amfani da DXF, wanda kusan kowane kayan aikin CAD zai iya karantawa.' },
        { q: 'Shin KulmanLab zai iya maye gurbin manhajar CAD na tebur na?', a: 'Don zane na 2D — eh. KulmanLab yana da cikakkiyar tashar umarni, layers, snapping, girma-girma, gyaran grip, da dacewa da DXF. Ba ya goyon bayan 3D, xrefs, ko iyakoki na parametric.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Shin KulmanLab yana tattara bayanan zanena?', a: 'Aʼa. Ba a loda komai sai dai idan ka zaɓi ajiye shi ko raba shi ta Google Drive. KulmanLab yana amfani da Google Analytics don ƙididdigar amfani ba tare da bayyana suna ba (kallon shafuka, adadin zamansu) — babu wani abu na zanenka da ke shiga cikin hakan.' },
        { q: 'Shin ana amfani da cookies?', a: 'Ana amfani da cookies don Google Analytics, wanda ke tattara ƙididdigar amfani ba tare da bayyana suna ba (kallon shafuka, adadin zamansu).' },
      ],
    },
  ],

  no: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Er KulmanLab virkelig gratis?', a: 'Ja — helt gratis. Ingen abonnement, ikke noe kredittkort, ingen skjult plan. Hele funksjonssettet er tilgjengelig for alle uten begrensninger.' },
        { q: 'Må jeg opprette en konto?', a: 'Nei. Det er ingen innlogging, ingen registrering, og ingen e-post kreves. Åpne appen og begynn å tegne umiddelbart.' },
        { q: 'Hvilke nettlesere støttes?', a: 'Enhver moderne stasjonær nettleser — Chrome, Firefox, Safari og Edge fungerer alle. KulmanLab er kun for stasjonære enheter; mobil og nettbrett støttes ikke for øyeblikket.' },
        { q: 'Fungerer det uten internett?', a: 'Delvis. Når appen først er åpen, fortsetter den å fungere uten internettforbindelse. Du trenger en forbindelse for å åpne eller laste den på nytt, og for å bruke Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Hvor lagres tegningene mine?', a: 'I nettleserens IndexedDB — på din egen enhet. Ingenting lastes opp med mindre du velger å lagre eller dele det via Google Drive. Hver nettleser på hver enhet har sin egen uavhengige lagring.' },
        { q: 'Hva skjer hvis jeg sletter nettleserdataene mine?', a: 'De lagrede tegningene dine vil gå tapt. Eksporter alltid en JSON-kopi av alt som er viktig før du sletter nettleserlagringen.' },
        { q: 'Kan jeg åpne .dwg-filer?', a: 'KulmanLab støtter DXF (Drawing Exchange Format), ikke det proprietære DWG-formatet. De fleste desktop CAD-programmer kan eksportere DXF, så eksporter fra kildeapplikasjonen din først.' },
        { q: 'Hvilke eksportformater er tilgjengelige?', a: 'DXF og JSON via Export — DXF for rundtur med andre CAD-verktøy, JSON for lagring med full nøyaktighet (inkludert mål og ledere) i KulmanLab. Print eksporterer separat PNG-, JPEG-, WebP- eller PDF-bilder, med valgfri områdebeskjæring og monokrom-bryter.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Har den en kommandoterminal?', a: 'Ja. Skriv kommandoer direkte — LINE, CIRCLE, MOVE, TRIM og over 50 andre. Terminalen støtter historikk (piltaster), autofullføring (Tab) og eksakt numerisk inntasting.' },
        { q: 'Er det støtte for lag?', a: 'Full lagadministrasjon: opprett, gi nytt navn til, frys, lås og isoler lag. Sett farge, linetype og lineweight per lag. Alle lagdata bevares i DXF-eksport.' },
        { q: 'Hvilke måltyper er tilgjengelige?', a: 'Lineær, justert, radius, diameter, vinkel og fortsatte mål. Alle lagres som standard DXF DIMENSION-entiteter kompatible med andre DXF-kompatible CAD-verktøy.' },
        { q: 'Kan jeg redigere geometri med grep?', a: 'Ja. Marker en hvilken som helst entitet for å vise gripehåndtak ved viktige punkter — endepunkter, midtpunkter, sentre, bueender. Dra for å omforme direkte på lerretet, eller skriv inn en verdi mens du drar for eksakt plassering.' },
        { q: 'Støttes sanntidssamarbeid?', a: 'Ikke for øyeblikket. KulmanLab er et enkeltbrukerverktøy, men du kan dele en tegning med en lenke via Google Drive; den som åpner den, får sin egen kopi.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Er KulmanLab DXF-filer kompatible med annen CAD-programvare?', a: 'Ja. KulmanLab leser og skriver AC1032 DXF — en bredt støttet versjon. Filer åpnes korrekt i LibreCAD, QCAD, BricsCAD, FreeCAD og ethvert annet DXF-kompatibelt verktøy.' },
        { q: 'Hva er forskjellen mellom DXF og DWG?', a: 'DXF er et åpent, tekstbasert utvekslingsformat designet for interoperabilitet. DWG er et proprietært binærformat. KulmanLab bruker DXF, som kan leses av så godt som ethvert CAD-verktøy.' },
        { q: 'Kan KulmanLab erstatte min desktop CAD-programvare?', a: 'For 2D-tegning — ja. KulmanLab har en full kommandoterminal, lag, snapping, mål, grep-redigering og DXF-kompatibilitet. Den støtter ikke 3D, xrefs eller parametriske begrensninger.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Samler KulmanLab inn tegnedataene mine?', a: 'Nei. Ingenting lastes opp med mindre du velger å lagre eller dele det via Google Drive. KulmanLab bruker Google Analytics for anonyme bruksmålinger (sidevisninger, øktantall) — ingen tegneinnhold er involvert.' },
        { q: 'Brukes informasjonskapsler?', a: 'Informasjonskapsler brukes for Google Analytics, som samler inn anonyme bruksmålinger (sidevisninger, øktantall).' },
      ],
    },
  ],

  da: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Er KulmanLab virkelig gratis?', a: 'Ja — helt gratis. Intet abonnement, intet kreditkort, ingen skjult plan. Hele funktionssættet er tilgængeligt for alle uden begrænsninger.' },
        { q: 'Skal jeg oprette en konto?', a: 'Nej. Der er ingen login, ingen tilmelding, og ingen e-mail kræves. Åbn appen og begynd at tegne med det samme.' },
        { q: 'Hvilke browsere understøttes?', a: 'Enhver moderne desktop-browser — Chrome, Firefox, Safari og Edge fungerer alle. KulmanLab er kun til desktop; mobil og tablet understøttes ikke i øjeblikket.' },
        { q: 'Fungerer det offline?', a: 'Delvist. Når appen først er åben, fortsætter den med at fungere uden internetforbindelse. Du skal bruge en forbindelse for at åbne eller genindlæse den og for at bruge Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Hvor gemmes mine tegninger?', a: 'I din browsers IndexedDB — på din egen enhed. Intet uploades, medmindre du vælger at gemme eller dele det via Google Drive. Hver browser på hver enhed har sin egen uafhængige lagring.' },
        { q: 'Hvad sker der, hvis jeg rydder mine browserdata?', a: 'Dine gemte tegninger vil gå tabt. Eksportér altid en JSON-kopi af alt vigtigt, før du rydder browserlagring.' },
        { q: 'Kan jeg åbne .dwg-filer?', a: 'KulmanLab understøtter DXF (Drawing Exchange Format), ikke det proprietære DWG-format. De fleste desktop CAD-applikationer kan eksportere DXF, så eksportér fra din kildeapp først.' },
        { q: 'Hvilke eksportformater er tilgængelige?', a: 'DXF og JSON via Export — DXF til rundtur med andre CAD-værktøjer, JSON til gemning med fuld nøjagtighed (inklusive mål og ledere) inden for KulmanLab. Print eksporterer separat PNG-, JPEG-, WebP- eller PDF-billeder, med valgfri områdebeskæring og monokrom-knap.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Har den en kommandoterminal?', a: 'Ja. Skriv kommandoer direkte — LINE, CIRCLE, MOVE, TRIM og 50+ andre. Terminalen understøtter historik (piletaster), autofuldførelse (Tab) og eksakt numerisk input.' },
        { q: 'Er der lagunderstøttelse?', a: 'Fuld lagadministration: opret, omdøb, frys, lås og isolér lag. Sæt farve, linetype og lineweight pr. lag. Alle lagdata bevares i DXF-eksport.' },
        { q: 'Hvilke måltyper er tilgængelige?', a: 'Lineære, justerede, radius-, diameter-, vinkel- og fortsættelsesmål. Alle gemt som standard DXF DIMENSION-entiteter kompatible med andre DXF-kompatible CAD-værktøjer.' },
        { q: 'Kan jeg redigere geometri med greb?', a: 'Ja. Markér en hvilken som helst entitet for at afsløre grebhåndtag ved nøglepunkter — endepunkter, midtpunkter, centre, bueender. Træk for at omforme direkte på lærredet, eller indtast en værdi mens du trækker for eksakt placering.' },
        { q: 'Understøttes samarbejde i realtid?', a: 'Ikke i øjeblikket. KulmanLab er et enkeltbrugerværktøj, men du kan dele en tegning med et link via Google Drive; den, der åbner den, får sin egen kopi.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Er KulmanLab DXF-filer kompatible med anden CAD-software?', a: 'Ja. KulmanLab læser og skriver AC1032 DXF — en bredt understøttet version. Filer åbnes korrekt i LibreCAD, QCAD, BricsCAD, FreeCAD og ethvert andet DXF-kompatibelt værktøj.' },
        { q: 'Hvad er forskellen mellem DXF og DWG?', a: 'DXF er et åbent, tekstbaseret udvekslingsformat designet til interoperabilitet. DWG er et proprietært binærformat. KulmanLab bruger DXF, som kan læses af stort set ethvert CAD-værktøj.' },
        { q: 'Kan KulmanLab erstatte min desktop CAD-software?', a: 'Til 2D-tegning — ja. KulmanLab har en fuld kommandoterminal, lag, snapping, mål, grebredigering og DXF-kompatibilitet. Den understøtter ikke 3D, xrefs eller parametriske begrænsninger.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Indsamler KulmanLab mine tegnedata?', a: 'Nej. Intet uploades, medmindre du vælger at gemme eller dele det via Google Drive. KulmanLab bruger Google Analytics til anonyme brugsmålinger (sidevisninger, sessionsantal) — intet tegneindhold er involveret.' },
        { q: 'Bruges cookies?', a: 'Cookies bruges til Google Analytics, som indsamler anonyme brugsmålinger (sidevisninger, sessionsantal).' },
      ],
    },
  ],

  fi: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Onko KulmanLab todella ilmainen?', a: 'Kyllä — täysin ilmainen. Ei tilausta, ei luottokorttia, ei piilotettua suunnitelmaa. Koko ominaisuusvalikoima on kaikkien käytettävissä ilman rajoituksia.' },
        { q: 'Tarvitseeko minun luoda tili?', a: 'Ei. Kirjautumista, rekisteröitymistä tai sähköpostia ei tarvita. Avaa sovellus ja ala piirtää heti.' },
        { q: 'Mitä selaimia tuetaan?', a: 'Mikä tahansa nykyaikainen työpöytäselain — Chrome, Firefox, Safari ja Edge toimivat kaikki. KulmanLab on vain työpöytäkäyttöön; mobiili ja tabletti eivät ole tällä hetkellä tuettuja.' },
        { q: 'Toimiiko se offline-tilassa?', a: 'Osittain. Kun sovellus on kerran avattu, se toimii edelleen ilman internetyhteyttä. Yhteys tarvitaan sovelluksen avaamiseen tai uudelleenlataamiseen ja Google Driven käyttöön.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Mihin piirustukseni tallennetaan?', a: 'Selaimesi IndexedDB:hen — omalle laitteellesi. Mitään ei ladata verkkoon, ellet itse päätä tallentaa tai jakaa sitä Google Driven kautta. Jokaisella selaimella jokaisella laitteella on oma itsenäinen tallennustila.' },
        { q: 'Mitä tapahtuu, jos tyhjennän selaimeni tiedot?', a: 'Tallennetut piirustuksesi menetetään. Vie aina JSON-kopio kaikesta tärkeästä ennen selaimen tallennustilan tyhjentämistä.' },
        { q: 'Voinko avata .dwg-tiedostoja?', a: 'KulmanLab tukee DXF-muotoa (Drawing Exchange Format), ei omistettua DWG-muotoa. Useimmat työpöytä-CAD-sovellukset voivat viedä DXF-tiedostoja, joten vie ensin lähdesovelluksestasi.' },
        { q: 'Mitä vientimuotoja on käytettävissä?', a: 'DXF ja JSON Export-toiminnon kautta — DXF yhteensopivuutta varten muiden CAD-työkalujen kanssa, JSON täydellisen tarkkuuden tallennuksiin (mukaan lukien mitat ja johtimet) KulmanLabissa. Print vie erikseen PNG-, JPEG-, WebP- tai PDF-kuvia, valinnaisella alueen rajauksella ja mustavalkoiskytkimellä.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Onko siinä komentoterminaali?', a: 'Kyllä. Kirjoita komentoja suoraan — LINE, CIRCLE, MOVE, TRIM ja 50+ muuta. Terminaali tukee historiaa (nuolinäppäimet), automaattitäydennystä (Tab) ja tarkkaa numeerista syöttöä.' },
        { q: 'Onko tasotukea?', a: 'Täysi tasojen hallinta: luo, nimeä uudelleen, jäädytä, lukitse ja eristä tasoja. Aseta väri, linetyyppi ja viivanpaksuus tasokohtaisesti. Kaikki tasotiedot säilyvät DXF-viennissä.' },
        { q: 'Mitä mittatyyppejä on käytettävissä?', a: 'Lineaariset, kohdistetut, säde-, halkaisija-, kulma- ja jatkomitat. Kaikki tallennettuna standardeina DXF DIMENSION -entiteetteinä, jotka ovat yhteensopivia muiden DXF-yhteensopivien CAD-työkalujen kanssa.' },
        { q: 'Voinko muokata geometriaa kahvoilla?', a: 'Kyllä. Valitse mikä tahansa entiteetti nähdäksesi kahvat avainpisteissä — päätepisteet, keskipisteet, keskukset, kaaren päät. Vedä muotoillaksesi suoraan piirtoalueella, tai kirjoita arvo vetäessäsi tarkkaa sijoittelua varten.' },
        { q: 'Tuetaanko reaaliaikaista yhteistyötä?', a: 'Ei tällä hetkellä. KulmanLab on yhden käyttäjän työkalu, mutta voit jakaa piirustuksen linkillä Google Driven kautta; avaaja saa oman kopionsa.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Ovatko KulmanLabin DXF-tiedostot yhteensopivia muiden CAD-ohjelmistojen kanssa?', a: 'Kyllä. KulmanLab lukee ja kirjoittaa AC1032 DXF -muotoa — laajasti tuettu versio. Tiedostot avautuvat oikein LibreCADissa, QCADissa, BricsCADissa, FreeCADissa ja muissa DXF-yhteensopivissa työkaluissa.' },
        { q: 'Mikä on ero DXF:n ja DWG:n välillä?', a: 'DXF on avoin, tekstipohjainen vaihtomuoto suunniteltu yhteentoimivuuteen. DWG on omistettu binäärimuoto. KulmanLab käyttää DXF:ää, jota lähes jokainen CAD-työkalu voi lukea.' },
        { q: 'Voiko KulmanLab korvata työpöytä-CAD-ohjelmistoni?', a: '2D-suunnittelussa — kyllä. KulmanLabissa on täysi komentoterminaali, tasot, tarttuminen, mitat, kahvamuokkaus ja DXF-yhteensopivuus. Se ei tue 3D:tä, xrefejä tai parametrisia rajoitteita.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Kerääkö KulmanLab piirustustietojani?', a: 'Ei. Mitään ei ladata verkkoon, ellet itse päätä tallentaa tai jakaa sitä Google Driven kautta. KulmanLab käyttää Google Analyticsia anonyymeihin käyttötilastoihin (sivunäyttöjä, istuntomääriä) — mitään piirustussisältöä ei ole mukana.' },
        { q: 'Käytetäänkö evästeitä?', a: 'Evästeitä käytetään Google Analyticsia varten, joka kerää anonyymejä käyttötilastoja (sivunäyttöjä, istuntomääriä).' },
      ],
    },
  ],

  cs: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Je KulmanLab opravdu zdarma?', a: 'Ano — úplně zdarma. Žádné předplatné, žádná kreditní karta, žádný skrytý tarif. Plná sada funkcí je dostupná všem bez omezení.' },
        { q: 'Musím si vytvořit účet?', a: 'Ne. Žádné přihlášení, žádná registrace a žádný e-mail. Otevřete aplikaci a začněte hned kreslit.' },
        { q: 'Jaké prohlížeče jsou podporovány?', a: 'Jakýkoli moderní desktopový prohlížeč — funguje Chrome, Firefox, Safari i Edge. KulmanLab je určený pouze pro počítače; mobily a tablety zatím podporovány nejsou.' },
        { q: 'Funguje to offline?', a: 'Částečně. Jakmile je aplikace otevřená, funguje dál i bez připojení k internetu. Připojení je potřeba k jejímu otevření nebo opětovnému načtení a k používání Google Drive.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Kde jsou uloženy moje výkresy?', a: "V databázi IndexedDB ve vašem prohlížeči — tedy ve vašem vlastním zařízení. Nic se nenahrává, pokud se sami nerozhodnete to uložit nebo sdílet přes Google Drive. Každý prohlížeč na každém zařízení má své vlastní nezávislé úložiště." },
        { q: 'Co se stane, když vymažu data prohlížeče?', a: 'Uložené výkresy se ztratí. Před vymazáním úložiště prohlížeče si vždy exportujte kopii JSON všeho důležitého.' },
        { q: 'Mohu otevírat soubory .dwg?', a: 'KulmanLab podporuje DXF (Drawing Exchange Format), nikoli proprietární formát DWG. Většina desktopových CAD aplikací umí exportovat DXF, takže nejprve exportujte ze zdrojové aplikace.' },
        { q: 'Které formáty exportu jsou k dispozici?', a: 'DXF a JSON přes Export — DXF pro výměnu dat s jinými CAD nástroji, JSON pro uložení beze ztrát (včetně kót a odkazových čar) uvnitř KulmanLab. Print samostatně exportuje obrázky PNG, JPEG, WebP nebo PDF, s volitelným oříznutím oblasti a přepínačem monochromatického režimu.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Má příkazový terminál?', a: 'Ano. Příkazy zadáváte přímo — LINE, CIRCLE, MOVE, TRIM a dalších 50+. Terminál podporuje historii (šipky), automatické doplňování (Tab) a přesné číselné zadání.' },
        { q: 'Podporuje hladiny?', a: 'Plná správa hladin: vytváření, přejmenování, zmrazení, zamykání a izolace hladin. Barvu, typ čáry a tloušťku čáry nastavíte pro každou hladinu zvlášť. Všechna data hladin se zachovají při exportu do DXF.' },
        { q: 'Jaké typy kót jsou k dispozici?', a: 'Lineární, zarovnané, poloměrové, průměrové, úhlové a navazující kóty. Všechny se ukládají jako standardní objekty DXF DIMENSION kompatibilní s dalšími CAD nástroji podporujícími DXF.' },
        { q: 'Mohu upravovat geometrii pomocí úchytů?', a: 'Ano. Vyberte libovolný objekt a v klíčových bodech — koncích, středech, středech oblouků, koncích oblouků — se zobrazí úchyty. Přetažením geometrii upravíte přímo na plátně, nebo během tažení zadejte hodnotu pro přesné umístění.' },
        { q: 'Je podporována spolupráce v reálném čase?', a: 'Zatím ne. KulmanLab je nástroj pro jednoho uživatele, ale výkres můžete sdílet odkazem přes Google Drive; kdo ho otevře, získá vlastní kopii.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Jsou soubory DXF z KulmanLab kompatibilní s jiným CAD softwarem?', a: 'Ano. KulmanLab čte a zapisuje DXF ve verzi AC1032 — široce podporované. Soubory se správně otevřou v LibreCAD, QCAD, BricsCAD, FreeCAD i v jakémkoli jiném nástroji podporujícím DXF.' },
        { q: 'Jaký je rozdíl mezi DXF a DWG?', a: 'DXF je otevřený textový výměnný formát navržený pro interoperabilitu. DWG je proprietární binární formát. KulmanLab používá DXF, který čte prakticky každý CAD nástroj.' },
        { q: 'Může KulmanLab nahradit můj desktopový CAD software?', a: 'Pro 2D rýsování — ano. KulmanLab má plnohodnotný příkazový terminál, hladiny, uchopení, kóty, úpravy úchyty a kompatibilitu s DXF. Nepodporuje 3D, xrefy ani parametrické vazby.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Shromažďuje KulmanLab data mých výkresů?', a: 'Ne. Nic se nenahrává, pokud se sami nerozhodnete to uložit nebo sdílet přes Google Drive. KulmanLab používá Google Analytics pro anonymní statistiky použití (zobrazení stránek, počty relací) — žádný obsah výkresů se tím nijak nedotýká.' },
        { q: 'Používají se cookies?', a: 'Cookies se používají pro Google Analytics, který shromažďuje anonymní statistiky použití (zobrazení stránek, počty relací).' },
      ],
    },
  ],
  lt: [
    {
      headingKey: 'faq.section.start',
      items: [
        { q: 'Ar KulmanLab tikrai nemokamas?', a: 'Taip — visiškai nemokamas. Jokios prenumeratos, jokios kredito kortelės, jokio paslėpto plano. Visos funkcijos prieinamos visiems be apribojimų.' },
        { q: 'Ar reikia susikurti paskyrą?', a: 'Ne. Nėra nei prisijungimo, nei registracijos, nei el. pašto. Atverkite programą ir iškart pradėkite braižyti.' },
        { q: 'Kokios naršyklės palaikomos?', a: 'Bet kuri šiuolaikinė darbalaukio naršyklė — veikia Chrome, Firefox, Safari ir Edge. KulmanLab skirtas tik darbalaukiui; mobilieji įrenginiai ir planšetės šiuo metu nepalaikomi.' },
        { q: 'Ar veikia neprisijungus?', a: 'Iš dalies. Atidaryta programa toliau veikia ir be interneto ryšio. Ryšio reikia programai atidaryti ar įkelti iš naujo ir naudotis „Google Drive“.' },
      ],
    },
    {
      headingKey: 'faq.section.files',
      items: [
        { q: 'Kur saugomi mano brėžiniai?', a: 'Jūsų naršyklės IndexedDB — jūsų pačių įrenginyje. Niekas neįkeliama, nebent patys nuspręsite tai išsaugoti ar bendrinti per „Google Drive“. Kiekviena naršyklė kiekviename įrenginyje turi savo nepriklausomą saugyklą.' },
        { q: 'Kas nutinka, jei išvalau naršyklės duomenis?', a: 'Jūsų išsaugoti brėžiniai bus prarasti. Prieš valydami naršyklės saugyklą visada eksportuokite JSON kopiją visko, kas svarbu.' },
        { q: 'Ar galiu atverti .dwg failus?', a: 'KulmanLab palaiko DXF (Drawing Exchange Format), o ne uždarąjį DWG formatą. Dauguma darbalaukio CAD programų gali eksportuoti DXF, todėl pirmiausia eksportuokite iš savo šaltinio programos.' },
        { q: 'Kokie eksporto formatai prieinami?', a: 'DXF ir JSON per Eksportą — DXF keitimuisi su kitais CAD įrankiais, JSON išsaugojimui be praradimų (įskaitant matmenis ir išnašas) KulmanLab viduje. Spausdinimas atskirai eksportuoja PNG, JPEG, WebP ar PDF vaizdus, su pasirenkamu srities apkirpimu ir vienspalvio režimo jungikliu.' },
      ],
    },
    {
      headingKey: 'faq.section.features',
      items: [
        { q: 'Ar yra komandų terminalas?', a: 'Taip. Įveskite komandas tiesiogiai — LINE, CIRCLE, MOVE, TRIM ir dar daugiau nei 50. Terminalas palaiko istoriją (rodyklių klavišai), automatinį užbaigimą (Tab) ir tikslų skaitinį įvedimą.' },
        { q: 'Ar yra sluoksnių palaikymas?', a: 'Pilnas sluoksnių valdymas: kurkite, pervadinkite, užšaldykite, užrakinkite ir izoliuokite sluoksnius. Nustatykite kiekvieno sluoksnio spalvą, linijos tipą ir storį. Visi sluoksnių duomenys išsaugomi DXF eksporte.' },
        { q: 'Kokie matmenų tipai prieinami?', a: 'Linijiniai, lygiagretūs, spindulio, skersmens, kampiniai ir grandininiai matmenys. Visi saugomi kaip standartiniai DXF DIMENSION objektai, suderinami su kitais DXF palaikančiais CAD įrankiais.' },
        { q: 'Ar galiu redaguoti geometriją rankenėlėmis?', a: 'Taip. Pasirinkite bet kurį objektą, kad pamatytumėte rankenėles pagrindiniuose taškuose — galuose, vidurio taškuose, centruose, lankų galuose. Tempkite, kad pakeistumėte formą tiesiai ant drobės, arba temdami įveskite reikšmę tiksliam išdėstymui.' },
        { q: 'Ar palaikomas bendradarbiavimas realiuoju laiku?', a: 'Šiuo metu ne. KulmanLab yra vieno naudotojo įrankis, tačiau brėžinį galite bendrinti nuoroda per „Google Drive“; jį atidaręs žmogus gauna savo kopiją.' },
      ],
    },
    {
      headingKey: 'faq.section.compat',
      items: [
        { q: 'Ar KulmanLab DXF failai suderinami su kita CAD programine įranga?', a: 'Taip. KulmanLab skaito ir rašo AC1032 DXF — plačiai palaikomą versiją. Failai teisingai atsidaro LibreCAD, QCAD, BricsCAD, FreeCAD ir bet kuriame kitame DXF palaikančiame įrankyje.' },
        { q: 'Kuo skiriasi DXF ir DWG?', a: 'DXF yra atviras, tekstinis keitimosi formatas, sukurtas sąveikai. DWG yra uždaras dvejetainis formatas. KulmanLab naudoja DXF, kurį gali skaityti praktiškai bet kuris CAD įrankis.' },
        { q: 'Ar KulmanLab gali pakeisti mano darbalaukio CAD programą?', a: 'Vykdant 2D braižybą — taip. KulmanLab turi pilną komandų terminalą, sluoksnius, prisitraukimą, matmenis, redagavimą rankenėlėmis ir DXF suderinamumą. Nepalaiko 3D, xref ar parametrinių apribojimų.' },
      ],
    },
    {
      headingKey: 'faq.section.privacy',
      items: [
        { q: 'Ar KulmanLab renka mano brėžinių duomenis?', a: 'Ne. Niekas neįkeliama, nebent patys nuspręsite tai išsaugoti ar bendrinti per „Google Drive“. KulmanLab naudoja Google Analytics anoniminei naudojimo statistikai (puslapių peržiūros, sesijų skaičius) — brėžinių turinys nedalyvauja.' },
        { q: 'Ar naudojami slapukai?', a: 'Slapukai naudojami Google Analytics, kuri renka anoniminę naudojimo statistiką (puslapių peržiūros, sesijų skaičius).' },
      ],
    },
  ],
};
