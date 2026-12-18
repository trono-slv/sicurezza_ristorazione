/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Banca dati: Sicurezza nella ristorazione. La risposta GIUSTA è sempre la prima; il programma mescola l'ordine. */
var DOMANDE_RIST = [];
function Q(d, g, e, s, rif) { DOMANDE_RIST.push({ d: d, r: [g].concat(e), s: s, rif: rif }); }

/* Regole */
Q("Quale legge protegge la salute e la sicurezza di chi lavora in un ristorante?", "Il D.Lgs. 81/2008", ["Il Regolamento CE 852/2004", "Il Codice della strada", "Il Regolamento UE 1169/2011"], "Il Testo Unico vale per tutti i luoghi di lavoro; il Reg. 852/2004 riguarda invece l'igiene degli alimenti.", "D.Lgs. 81/2008");
Q("Che cosa disciplina il Regolamento CE 852/2004?", "L'igiene dei prodotti alimentari e l'autocontrollo HACCP", ["La sicurezza delle scale portatili", "I contratti di lavoro dei camerieri", "Le uscite di emergenza"], "Protegge chi mangia; il D.Lgs. 81/2008 protegge chi lavora.", "Reg. CE 852/2004");
Q("Chi deve valutare i rischi del ristorante e scrivere il DVR?", "Il datore di lavoro, con l'RSPP e il medico competente quando previsto", ["Il cameriere più anziano", "Il fornitore delle attrezzature", "L'ASL"], "La valutazione dei rischi non si può delegare.", "Artt. 17 e 28 D.Lgs. 81/2008");
Q("Un cameriere stagionale assunto per l'estate deve essere formato sulla sicurezza?", "Sì, prima di iniziare a lavorare", ["No, perché lavora solo pochi mesi", "Solo se lo chiede lui", "Solo dopo il primo infortunio"], "La formazione vale per ogni lavoratore, qualunque sia il contratto.", "Art. 37 D.Lgs. 81/2008 · ASR 17/04/2025");
Q("Il capo cuoco che organizza il lavoro della brigata e dà ordini ai cuochi è di solito:", "Un preposto, con obbligo di vigilare e intervenire", ["Un semplice lavoratore senza obblighi", "L'RLS", "Il medico competente"], "Il preposto sovrintende e può interrompere un'attività pericolosa.", "Art. 19 D.Lgs. 81/2008");
Q("Ogni quanto si aggiorna la formazione sulla sicurezza dei lavoratori?", "6 ore ogni 5 anni", ["Ogni anno, 1 ora", "Mai, basta il primo corso", "Ogni 10 anni"], "Così prevede l'Accordo Stato-Regioni del 2025.", "Accordo Stato-Regioni 17/04/2025");
Q("Secondo quale decreto si formano gli addetti antincendio?", "Il DM 2 settembre 2021", ["Il DM 388/2003", "Il Reg. UE 1169/2011", "Il D.Lgs. 66/2003"], "Il primo soccorso segue il DM 388/2003.", "DM 2 settembre 2021");
Q("Quanti sono gli allergeni da dichiarare ai clienti?", "14", ["5", "8", "25"], "Sono elencati nell'allegato II del Regolamento UE 1169/2011.", "Reg. UE 1169/2011");

/* Ustioni */
Q("Perché le presine e i guanti termici devono essere asciutti?", "Perché un guanto bagnato trasmette subito il calore e provoca ustioni", ["Perché si sporcano meno", "Per una questione estetica", "Non è importante"], "L'acqua conduce il calore molto meglio del tessuto asciutto.", "Prevenzione ustioni");
Q("Come vanno posizionati i manici delle pentole sul fuoco?", "Rivolti verso l'interno, mai verso il passaggio", ["Verso il passaggio, per prenderli prima", "Verso il muro con la fiamma alta", "Non ha importanza"], "Un manico sporgente si urta facilmente e rovescia liquidi bollenti.", "Prevenzione ustioni");
Q("Che cosa succede mettendo un alimento surgelato coperto di ghiaccio nell'olio bollente?", "L'acqua evapora di colpo e l'olio schizza violentemente", ["Si cuoce più in fretta senza conseguenze", "L'olio si raffredda e non succede nulla", "L'olio diventa più leggero"], "Bisogna togliere il ghiaccio in eccesso e immergere lentamente.", "Prevenzione ustioni");
Q("Come si apre il forno combinato o il coperchio di una pentola che bolle?", "Lentamente, tenendo viso e braccia lontani dal vapore", ["Di scatto, per far uscire il vapore in fretta", "Avvicinando il viso per controllare la cottura", "Con un panno bagnato sulla faccia"], "Il vapore provoca ustioni anche gravi.", "Prevenzione ustioni");
Q("Qual è il primo soccorso corretto per un'ustione lieve?", "Acqua corrente fresca per alcuni minuti", ["Ghiaccio direttamente sulla pelle", "Olio o burro", "Bucare le bolle"], "Ghiaccio, olio e bolle bucate peggiorano la lesione o la infettano.", "Primo soccorso");
Q("Che cosa si dice passando dietro un collega con una teglia bollente?", "Lo si avvisa a voce, ad esempio «caldo, dietro!»", ["Nulla, per non disturbare", "Si passa correndo", "Si chiede al collega di spostarsi dopo"], "Avvisare evita urti e movimenti improvvisi.", "Organizzazione del lavoro");

/* Tagli */
Q("Perché un coltello ben affilato è più sicuro di uno che non taglia?", "Perché serve meno forza e la lama scivola meno", ["Non è vero: è più pericoloso", "Perché pesa di meno", "Perché si rompe più difficilmente"], "Una lama che non taglia costringe a forzare e sfugge.", "Prevenzione tagli");
Q("Un coltello ti sta cadendo dal piano di lavoro. Che cosa fai?", "Lo lasci cadere e ti sposti", ["Lo afferri al volo", "Lo fermi con il piede", "Lo blocchi con il ginocchio"], "Afferrarlo al volo è una causa tipica di tagli gravi.", "Prevenzione tagli");
Q("Dove si lasciano i coltelli da lavare?", "Mai nel lavello pieno d'acqua: si lavano uno alla volta", ["Nel lavello pieno con le altre stoviglie", "Nel cassetto sporco", "Sotto il tagliere"], "Nell'acqua torbida non si vedono e si rischia un taglio.", "Prevenzione tagli");
Q("Come si pulisce l'affettatrice?", "A macchina spenta e scollegata, con guanto antitaglio dove previsto", ["Con la lama in movimento, per fare prima", "A macchina accesa ma ferma", "A mani nude per sentire meglio"], "Le protezioni e il pressamerce restano montati durante l'uso.", "Titolo III D.Lgs. 81/2008");
Q("Il tagliere scivola sul piano di lavoro. Qual è la soluzione semplice?", "Mettere sotto un panno umido o un tappetino antiscivolo", ["Tenerlo fermo con il gomito", "Tagliare più velocemente", "Usare un tagliere di vetro"], "Un tagliere stabile riduce gli scivolamenti della lama.", "Prevenzione tagli");
Q("Dove si ripongono i coltelli?", "In ceppi o barre magnetiche", ["Sciolti nei cassetti", "Nel lavello", "Nelle tasche della giacca"], "Riposti sciolti si prendono dalla parte della lama.", "Prevenzione tagli");

/* Incendio */
Q("L'olio della friggitrice prende fuoco. Che cosa NON devi fare?", "Gettare acqua", ["Spegnere la fonte di calore", "Soffocare con coperchio o coperta antifiamma", "Usare l'estintore di classe F"], "L'acqua sull'olio bollente provoca una fiammata violenta.", "Prevenzione incendi");
Q("Quale classe di estintore è adatta agli oli e ai grassi da cucina?", "La classe F", ["La classe A", "La classe D", "La classe B solo ad acqua"], "La classe F riguarda gli oli da cucina; la D i metalli.", "Prevenzione incendi");
Q("Una causa frequente di incendio in cucina è:", "Il grasso accumulato in cappe e filtri", ["Le tovaglie pulite in sala", "I bicchieri sul bancone", "Il frigorifero chiuso"], "Cappe e filtri vanno puliti secondo il programma di manutenzione.", "Prevenzione incendi");
Q("Senti odore di gas in cucina. Che cosa fai?", "Non accendi luci o interruttori, chiudi il gas se puoi, aeri ed esci avvisando", ["Accendi la luce per cercare la perdita", "Accendi un fiammifero per controllare", "Continui a lavorare"], "Una scintilla può innescare un'esplosione.", "Gestione emergenze");
Q("Le uscite di emergenza del ristorante:", "Devono restare sempre libere e apribili", ["Si possono usare come deposito di casse", "Si chiudono a chiave durante il servizio", "Servono solo ai clienti"], "Nell'emergenza ogni secondo conta.", "DM 2 settembre 2021");
Q("Si può lasciare l'olio sul fuoco e allontanarsi per servire un tavolo?", "No, l'olio sul fuoco va sempre sorvegliato", ["Sì, se la fiamma è bassa", "Sì, per pochi minuti", "Sì, se c'è la cappa accesa"], "Un olio surriscaldato può incendiarsi da solo.", "Prevenzione incendi");

/* Cadute */
Q("In cucina cade dell'olio sul pavimento. Che cosa fai?", "Lo pulisci subito e segnali la zona fino a quando è asciutta", ["Lo lasci per la pulizia di fine turno", "Ci metti sopra un cartone", "Avvisi solo il capo cuoco"], "Ogni minuto con il pavimento unto è un rischio per tutti.", "Prevenzione cadute");
Q("Quali calzature sono adatte in cucina?", "Scarpe chiuse con suola antiscivolo, di sicurezza se previsto dal DVR", ["Sandali aperti per il caldo", "Scarpe da ginnastica con suola liscia", "Zoccoli senza tallone"], "Proteggono da scivolamenti, liquidi caldi e oggetti che cadono.", "Art. 77 D.Lgs. 81/2008");
Q("Nei momenti di punta del servizio si può correre in cucina?", "No, mai", ["Sì, per servire prima", "Sì, se il pavimento sembra asciutto", "Sì, solo con le mani vuote"], "La fretta è una delle prime cause di cadute e urti.", "Prevenzione cadute");
Q("Davanti a lavelli e friggitrici, quale accorgimento riduce le cadute?", "Tappetini antiscivolo ben fermi", ["Cartoni a terra", "Stracci bagnati", "Segatura sparsa"], "Il cartone bagnato diventa scivoloso e si sposta.", "Prevenzione cadute");
Q("Perché un vassoio troppo carico è pericoloso in sala?", "Perché pesa troppo e copre la visuale di ostacoli e gradini", ["Perché il cliente aspetta di più", "Non è pericoloso", "Perché si raffreddano i piatti"], "Si inciampa più facilmente e si fatica di più.", "Prevenzione cadute");
Q("Un cavo della macchina POS attraversa il passaggio in sala. Che cosa si fa?", "Lo si fissa o protegge, oppure si sposta l'apparecchio", ["Lo si scavalca con attenzione", "Ci si mette sopra un tappeto arrotolato", "Niente, è comodo così"], "I cavi nei passaggi fanno inciampare personale e clienti.", "Prevenzione cadute");

/* Igiene */
Q("Che cos'è la contaminazione crociata?", "Il passaggio di microbi o allergeni da un alimento o una superficie a un altro alimento", ["La cottura di due alimenti insieme", "Il congelamento rapido", "L'uso di due forni"], "Il caso tipico è dal crudo al cotto.", "Reg. CE 852/2004 · HACCP");
Q("Come si evita la contaminazione tra carne cruda e verdure pronte?", "Con taglieri, utensili e contenitori separati e mani lavate", ["Usando lo stesso tagliere ma più in fretta", "Sciacquando il coltello sotto l'acqua fredda", "Tagliando prima la carne"], "Molte cucine usano colori diversi per separare gli utensili.", "HACCP");
Q("A quale temperatura si conservano di norma i surgelati?", "A -18 °C o meno", ["A 0 °C", "A +4 °C", "A -5 °C"], "I refrigerati stanno invece di norma fino a +4 °C, secondo il piano HACCP.", "HACCP");
Q("Si può ricongelare un alimento scongelato crudo?", "No", ["Sì, sempre", "Sì, se è ancora freddo", "Sì, se si è scongelato in frigo da pochi minuti"], "Il ricongelamento favorisce la crescita dei microbi.", "HACCP");
Q("Con quale strumento si verifica la temperatura al cuore di un alimento cotto?", "Il termometro a sonda", ["Il tatto", "L'occhio", "Il timer del forno"], "Solo la misura dice se la cottura è sicura.", "HACCP");
Q("Un cuoco ha vomito e diarrea. Che cosa deve fare?", "Segnalarlo e non manipolare alimenti", ["Lavorare con i guanti", "Lavorare solo in pasticceria", "Non dire nulla"], "Può trasmettere infezioni come il norovirus ai clienti.", "Reg. CE 852/2004");
Q("Quando bisogna lavarsi le mani in cucina?", "Spesso, e sempre dopo alimenti crudi, rifiuti, denaro, telefono e bagno", ["Solo a inizio turno", "Solo a fine turno", "Solo se sono visibilmente sporche"], "È la misura più semplice ed efficace contro le contaminazioni.", "HACCP");
Q("Un cliente chiede se un piatto contiene frutta a guscio e non sei sicuro. Che cosa fai?", "Chiedi a chi ha preparato il piatto prima di rispondere", ["Rispondi di no per non far aspettare", "Gli dici di togliere quello che non vuole", "Rispondi «penso di no»"], "Una risposta sbagliata può causare una reazione grave.", "Reg. UE 1169/2011");
Q("Un cliente, dopo il pasto, ha difficoltà a respirare e gonfiore al viso. Che cosa fai?", "Chiami subito il 112", ["Gli offri un bicchiere d'acqua e aspetti", "Lo fai sdraiare e torni al lavoro", "Gli dai un digestivo"], "Può essere uno shock anafilattico: ogni minuto conta.", "Primo soccorso");
Q("Quale di questi è uno dei 14 allergeni?", "Il sedano", ["Il pomodoro", "La patata", "Il riso"], "Gli altri sono cereali con glutine, crostacei, uova, pesce, arachidi, soia, latte, frutta a guscio, senape, sesamo, solfiti, lupini, molluschi.", "Reg. UE 1169/2011");

/* Sala, carichi, vetri, stress */
Q("Come si solleva correttamente una cassa d'acqua da terra?", "Piegando le gambe, schiena dritta e cassa vicina al corpo", ["A gambe tese piegando la schiena", "Con un braccio solo", "Ruotando il busto mentre si solleva"], "Così si riduce il carico sulla schiena.", "Titolo VI D.Lgs. 81/2008");
Q("Per spostare fusti di birra e molte casse di bevande, la scelta migliore è:", "Usare un carrello", ["Portarli a braccia uno alla volta, di corsa", "Trascinarli con un piede", "Farli rotolare giù per le scale"], "Gli ausili riducono sforzo e rischio di lesioni.", "Titolo VI D.Lgs. 81/2008");
Q("Durante il trasporto di un carico pesante devi cambiare direzione. Come fai?", "Ti giri muovendo i piedi, senza ruotare il busto", ["Ruoti solo il busto", "Lanci il carico", "Ti pieghi di lato"], "La torsione con il carico in mano danneggia la schiena.", "Titolo VI D.Lgs. 81/2008");
Q("Si rompe un bicchiere sul pavimento della sala. Come raccogli i cocci?", "Con scopa e paletta, mai a mani nude", ["A mani nude, per fare prima", "Con il tovagliolo del cliente", "Con un piede, spingendoli sotto il tavolo"], "Il vetro va poi in un contenitore rigido.", "Prevenzione tagli");
Q("Hai rotto un bicchiere nel lavello pieno d'acqua. Che cosa fai?", "Svuoti il lavello prima di cercare i cocci", ["Cerchi i cocci a mani nude nell'acqua", "Continui a lavare le altre stoviglie", "Aggiungi altro detersivo"], "Nell'acqua le schegge non si vedono.", "Prevenzione tagli");
Q("Un bicchiere si rompe vicino a un vassoio di dolci pronti. Che cosa si fa con i dolci?", "Si eliminano", ["Si servono controllando a occhio", "Si spolverano e si servono", "Si servono solo ai clienti abituali"], "Le schegge possono essere invisibili e molto pericolose.", "HACCP");
Q("Che cosa si fa con un bicchiere scheggiato?", "Si scarta", ["Lo si serve girandolo dal lato buono", "Lo si usa solo per l'acqua", "Lo si lascia in fondo alla pila"], "Può tagliare il cliente o rilasciare frammenti.", "Buona prassi");
Q("Lo stress lavoro-correlato nella ristorazione:", "Va valutato nel DVR come tutti gli altri rischi", ["Non riguarda la sicurezza", "Si valuta solo negli uffici", "È un problema personale del lavoratore"], "Ritmi, turni e clienti difficili sono fattori di stress.", "Art. 28 D.Lgs. 81/2008");
Q("Un cliente diventa aggressivo e minaccia un cameriere. Qual è la reazione corretta?", "Mantenere la calma, non reagire, chiamare il responsabile e, se serve, il 112", ["Rispondere a tono", "Allontanarlo con la forza", "Ignorare e continuare a servire il tavolo"], "Serve una procedura nota a tutto il personale.", "Prevenzione aggressioni");
Q("Che cosa aiuta a ridurre confusione ed errori durante il servizio?", "Un breve briefing prima del servizio con compiti chiari", ["Decidere tutto all'ultimo momento", "Lavorare senza parlarsi", "Aumentare il ritmo"], "Una buona organizzazione riduce stress e infortuni.", "Organizzazione del lavoro");

/* Magazzino e celle */
Q("Una cella frigorifera a norma deve poter essere aperta:", "Sempre anche dall'interno", ["Solo dall'esterno con la chiave", "Solo dal responsabile", "Solo di giorno"], "Serve anche un allarme di emergenza funzionante.", "Sicurezza celle frigorifere");
Q("Prima di entrare in una cella di congelamento, cosa è bene fare?", "Avvisare un collega e indossare gli indumenti per il freddo", ["Entrare in maglietta per fare prima", "Chiudere la porta a chiave dall'esterno", "Spegnere l'allarme"], "Il freddo riduce la presa delle mani e la lucidità.", "Sicurezza celle frigorifere");
Q("Gli indumenti protettivi per lavorare nelle celle frigorifere:", "Li fornisce gratis il datore di lavoro", ["Li compra il lavoratore", "Non servono", "Servono solo d'inverno"], "Sono DPI e vanno forniti dall'azienda.", "Art. 77 D.Lgs. 81/2008");
Q("Come si dispone la merce sugli scaffali?", "Pesante in basso, leggero in alto", ["Pesante in alto, leggero in basso", "A caso", "Tutto sul ripiano più alto"], "Riduce cadute di oggetti e sforzi in alto.", "Buona prassi");
Q("Per prendere una scatola su un ripiano alto si può salire su una cassa di bevande?", "No, si usa una scala portatile a norma", ["Sì, se è piena", "Sì, se qualcuno la tiene", "Sì, per pochi secondi"], "Casse, sedie e scaffali non sono fatti per salirci.", "Art. 113 D.Lgs. 81/2008");
Q("Perché l'anidride carbonica delle bombole per spillare è insidiosa?", "Non ha odore né colore e si accumula in basso", ["Perché ha un odore fortissimo", "Perché è più leggera dell'aria", "Perché è infiammabile"], "In cantine e locali interrati può ridurre l'ossigeno.", "Rischio gas");
Q("Come si maneggia il ghiaccio secco?", "Con guanti adatti e mai in contenitori chiusi ermeticamente", ["A mani nude", "In bottiglie chiuse", "Mettendolo in bocca"], "È freddissimo e, sublimando, produce gas che può far esplodere un contenitore chiuso.", "Rischio gas");
Q("Suona l'allarme gas del locale tecnico. Che cosa fai?", "Esci, non rientri e avvisi", ["Entri a controllare", "Spegni l'allarme e continui", "Aspetti dentro che smetta"], "Un ambiente povero di ossigeno può far svenire in pochi secondi.", "Gestione emergenze");

/* Pulizia e macchine */
Q("Che cosa succede mescolando candeggina e un disincrostante acido?", "Si sviluppa un gas tossico", ["Si ottiene un detergente più forte e sicuro", "Non succede nulla", "Il prodotto diventa profumato"], "Mai mescolare prodotti diversi.", "Rischio chimico");
Q("Dove trovi le informazioni su pericoli, DPI e primo soccorso di un detergente?", "Nell'etichetta e nella scheda di sicurezza (SDS)", ["Sul volantino pubblicitario", "Chiedendo a un cliente", "Non esistono"], "La scheda di sicurezza ha 16 sezioni.", "Reg. CE 1907/2006 (REACH)");
Q("Si può travasare un detergente in una bottiglia d'acqua vuota?", "No, mai", ["Sì, se si scrive il nome", "Sì, per prodotti diluiti", "Sì, se la bottiglia è pulita"], "Qualcuno potrebbe berlo per errore.", "Rischio chimico");
Q("Dove si conservano i prodotti per la pulizia?", "Chiusi e separati dagli alimenti", ["Sullo stesso scaffale delle farine", "In frigo con le bevande", "Sul piano di lavoro"], "Si evitano contaminazioni e scambi pericolosi.", "HACCP · rischio chimico");
Q("Un detergente ti schizza negli occhi. Che cosa fai?", "Lavi a lungo con acqua corrente e chiedi aiuto", ["Strofini forte con le mani", "Aspetti che passi", "Metti un collirio qualsiasi"], "Poi si segue la scheda di sicurezza e, se serve, il 112.", "Primo soccorso");
Q("Quale dispositivo protegge dalla folgorazione nell'impianto elettrico della cucina?", "L'interruttore differenziale (salvavita)", ["La cappa aspirante", "La presa multipla", "Il termostato del forno"], "L'impianto va verificato periodicamente.", "Titolo III Capo III D.Lgs. 81/2008");
Q("Noti che il cavo dell'impastatrice è spellato. Che cosa fai?", "Non la usi e la segnali subito", ["La usi con attenzione", "Ripari il cavo con il nastro adesivo", "La usi solo con le mani asciutte"], "Un cavo danneggiato può causare folgorazione o incendio.", "Art. 20 D.Lgs. 81/2008");
Q("Come si sblocca un tritacarne inceppato?", "A macchina spenta e scollegata, con gli attrezzi previsti", ["Con le dita a macchina accesa", "Spingendo con un cucchiaio a macchina in moto", "Togliendo le protezioni"], "Le parti in movimento possono causare amputazioni.", "Titolo III D.Lgs. 81/2008");
Q("Quando si apre la lavastoviglie?", "A fine ciclo, attendendo che il vapore esca", ["Durante il lavaggio per controllare", "Subito, mettendo il viso davanti", "Mai, si aspetta il giorno dopo"], "Il vapore e l'acqua calda provocano ustioni.", "Prevenzione ustioni");
Q("Si possono togliere le protezioni di un'affettatrice per pulirla meglio durante l'uso?", "No, mai durante l'uso", ["Sì, se si fa attenzione", "Sì, nei momenti di punta", "Sì, se lo fa il capo cuoco"], "Rimuovere protezioni è vietato e sanzionato.", "Art. 20 D.Lgs. 81/2008");

/* Merci e ufficio */
Q("Chi può guidare un carrello elevatore nel magazzino dell'albergo?", "Solo chi ha l'abilitazione specifica", ["Chiunque abbia la patente B", "Il cameriere più giovane", "Il fornitore di passaggio"], "Il corso è previsto dall'Accordo Stato-Regioni sulle attrezzature.", "Art. 73 D.Lgs. 81/2008");
Q("Durante lo scarico, un furgone fa retromarcia. Dove NON devi stare?", "Dietro al furgone", ["Sul marciapiede a distanza", "Di lato, ben visibile", "All'interno del locale"], "Chi guida spesso non vede chi sta dietro.", "Prevenzione investimenti");
Q("Chi è considerato videoterminalista?", "Chi usa lo schermo in modo sistematico per almeno 20 ore a settimana", ["Chi usa il telefono in pausa", "Chi guarda la TV del bar", "Chi usa il POS due volte al giorno"], "Ha diritto a pause e sorveglianza sanitaria.", "Art. 173 D.Lgs. 81/2008");
Q("Quale pausa spetta al videoterminalista?", "15 minuti ogni 2 ore di lavoro continuato al videoterminale", ["5 minuti al giorno", "Nessuna", "Un'ora ogni ora"], "Può essere anche un cambio di attività.", "Art. 175 D.Lgs. 81/2008");
Q("Come va posizionato lo schermo del computer della cassa o dell'ufficio?", "A circa un braccio di distanza, con il bordo superiore all'altezza degli occhi", ["Attaccato al viso", "Sopra la testa", "Di fronte a una finestra senza tende"], "Così si riducono affaticamento visivo e dolori al collo.", "Allegato XXXIV D.Lgs. 81/2008");

window.QUIZ = {
  titolo: "Sicurezza nella ristorazione — Test",
  sottotitolo: "Rischi di bar, ristoranti, pizzerie, mense e alberghi · D.Lgs. 81/2008 e HACCP",
  area: "sicurezza",
  etichettaArea: "Sicurezza",
  qualifica: "Formatore · Sicurezza sul lavoro",
  numeroDomande: 15,
  minuti: 20,
  soglia: 60,
  teoria: "index.html",
  nota: "Test didattico di autovalutazione: non sostituisce la formazione obbligatoria né la verifica finale del corso.",
  domande: DOMANDE_RIST
};
