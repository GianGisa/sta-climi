/* ============================================================
   DOMANDE
   Contenuti presi dalle slide "I climi e gli ambienti del Pianeta" 4 e 5.
   Nelle domande a scelta multipla la PRIMA opzione è quella corretta:
   l'ordine viene mescolato a ogni partita.
   ============================================================ */

// --- Risposta multipla ---
const DOMANDE_MQ = [
  ["Quale di queste è una pianta mesoterma?", "Melograno", "Larice", "Cactacee", "Betulla"],
  ["Quale di queste è una pianta macroterma?", "Carrubo", "Melo", "Melograno", "Segale"],
  ["Quale di queste è una pianta microterma?", "Pioppo tremulo", "Olivo", "Sughera", "Sorgo"],
  ["Quale di questi animali è eterotermo (\"a sangue freddo\")?", "Lombrico", "Uccello", "Mammifero", "Essere umano"],
  ["La dormienza dei semi serve a:", "Impedire la germinazione in epoche non adatte", "Far cadere le foglie in estate", "Far maturare i frutti", "Formare i tuberi"],
  ["Nei semi delle Fabaceae la dormienza è dovuta:", "Al tegumento duro e impermeabile", "Principalmente agli ormoni", "Alla mancanza di ore di freddo", "Al fotoperiodo"],
  ["La vernalizzazione è:", "L'induzione a fiorire esercitata dalle basse temperature", "La caduta delle foglie indotta dall'estate", "La formazione di ghiaccio nei vacuoli", "La risposta all'alternanza tra giorno e notte"],
  ["Quale di questi è un cereale autunno-vernino?", "Segale", "Mais", "Riso", "Sorgo"],
  ["Quale di queste piante ha uno sviluppo ideale con circa 26 °C di giorno e 17 °C di notte?", "Pomodoro", "Carota", "Segale", "Larice"],
  ["Le \"ustioni\" su foglie e frutti sono causate soprattutto:", "Dall'effetto lente delle goccioline d'acqua", "Dagli aghi di ghiaccio", "Dal vento freddo", "Dalla mancanza di ore di freddo"],
  ["La brina è la condensazione dell'umidità su superfici:", "Fredde, con temperatura sotto 0 °C", "Fredde, con temperatura sopra 0 °C", "Calde", "Bagnate dalla pioggia"],
  ["La rugiada è un'idrometeora:", "Liquida e integralmente utile", "Solida e integralmente dannosa", "Solida e integralmente utile", "Liquida e integralmente dannosa"],
  ["Le nuvole appaiono bianche per:", "L'alta riflessione della luce sulle goccioline", "L'assorbimento della luce", "La presenza di inquinanti", "Il grande spessore della nube"],
  ["Quale nube porta pioggia o neve continua e moderata?", "Nembostrato", "Cumulonembo", "Strato", "Cirro"],
  /*["Il tuono nasce:", "Dal riscaldamento istantaneo dell'aria causato dal fulmine", "Dalla riflessione della luce nelle nubi", "Dalla condensazione del vapore", "Dalla caduta della grandine"],*/
  ["Il chicco di grandine cade quando:", "Diventa troppo pesante per le correnti ascendenti", "Tocca la base della nuvola", "La temperatura sale sopra 0 °C", "Scocca un fulmine"],
  ["Il numero di giorni piovosi in un anno si chiama:", "Frequenza", "Quantità", "Intensità", "Distribuzione"],
  ["Un clima con meno di 250 mm di pioggia all'anno è:", "Arido", "Semi-arido", "Sub-umido", "Umido"],
  ["Per la vegetazione permanente è insufficiente una piovosità annua inferiore a:", "500 mm", "250 mm", "750 mm", "1000 mm"],
  ["Nelle cellule vegetali l'acqua si trova principalmente:", "Nei vacuoli", "Nei cloroplasti", "Nel nucleo", "Nella parete cellulare"]
].map(([domanda, ...opzioni]) => ({ domanda, opzioni, corretta: 0 }));

// --- Vero o falso ---
const DOMANDE_VF = [
  ["Nell'inversione termica l'aria vicino al terreno è più fredda di quella sopra.", true, "È proprio questa la definizione."],
  ["Le piante mantengono costante la propria temperatura interna.", false, "Possono però mantenere un equilibrio termico con l'atmosfera grazie alle foglie."],
  ["La traspirazione aiuta le piante a disperdere il calore in eccesso.", true, "Avviene soprattutto attraverso la superficie fogliare."],
  ["Gli insetti sono omeotermi.", false, "Sono eterotermi: la loro temperatura corporea è variabile."],
  ["L'olivo può perdere le foglie in estate per superare il caldo e la siccità.", true, "Si chiama estivazione."],
  ["I cereali hanno bisogno di freddo per rompere la dormienza dei semi.", false, "Serve un periodo di stoccaggio a secco: la dormienza è regolata soprattutto da ormoni."],
  ["La vite ha bisogno di almeno 200 ore sotto i 7 °C.", true, "Il ciliegio ne richiede molte di più: 700-1000."],
  ["La patata forma bene i tuberi anche se le notti restano sempre calde.", false, "Ha bisogno di notti fresche per accumulare gli amidi."],
  ["Il mais ha bisogno di freddo per fiorire.", false, "È un cereale estivo: il freddo arresta la crescita o lo uccide."],
  ["Le gelate fanno più danni quando la pianta è in piena attività vegetativa.", true, "Per questo sono pericolose le gelate tardive primaverili."],
  ["La neve è un'idrometeora integralmente dannosa.", false, "È integralmente utile."],
  ["La grandine è integralmente dannosa.", true, "È formata da chicchi di ghiaccio."],
  ["La pioggia è sempre dannosa per le piante.", false, "È prevalentemente utile; è dannosa se abbondante e molto intensa."],
  ["1 mm di pioggia corrisponde a 1 litro d'acqua su 1 metro quadrato.", true, "La pioggia si misura con il pluviometro."],
  ["Polvere, sale marino e polline possono fare da nuclei di condensazione.", true, "Anche la fuliggine."],
  ["Le nuvole molto spesse appaiono grigie perché alla base arriva poca luce.", true, "La luce viene diffusa e assorbita negli strati superiori."],
  ["In un cumulonembo la parte alta si carica negativamente.", false, "La parte alta è positiva, la base negativa."],
  ["L'intensità della pioggia si esprime in mm/h.", true, "È la quantità di pioggia in un'ora."],
  ["Nei climi semi-aridi la vegetazione è permanente.", false, "È stagionale."],
  ["L'acqua costituisce più dell'80% del corpo dei vegetali.", true, "Nei semi solo il 10-15%, in foglie e frutti 95% e oltre."]
].map(([affermazione, risposta, spiegazione]) => ({ affermazione, risposta, spiegazione }));

// --- Domande aperte ---
const DOMANDE_APERTE = [
  ["Che cos'è l'inversione termica?", "È il caso in cui l'aria vicino al terreno risulta più fredda di quella sovrastante."],
  ["Come avviene l'inversione termica per radiazione?", "Nelle notti invernali cittadine molto fredde e senza vento, l'aria fredda, più pesante, non si mescola con quella calda a causa della cappa di inquinanti sopra le abitazioni."],
  ["Come avviene l'inversione termica per convezione?", "Nei fondovalle: l'aria più fredda delle zone alte scivola verso il basso, spinta anche dal vento. Sopra lo strato di inversione la temperatura sale bruscamente."],
  ["Come fanno le piante a mantenere un equilibrio termico con l'atmosfera?", "Con la superficie fogliare, che disperde il calore in eccesso soprattutto con la traspirazione."],
  ["Che cosa sono le piante microterme? Fai esempi.", "Specie adattate ai climi freddi, con inverni lunghi e rigidi. Esempi: melo, nocciolo, susino europeo, larice, betulla, frumento, segale."],
  ["Che cosa sono le piante mesoterme? Fai esempi.", "La maggior parte delle specie dei climi temperati. Tollerano escursioni termiche, ma non oltre livelli critici. Esempi: olivo, agrumi, melograno."],
  ["Che cosa sono le piante macroterme? Fai esempi.", "Specie adattate ai climi caldi, spesso con deficit idrico. Esempi: cactacee, palme, carrubo, sughera, mais, riso, sorgo, miglio."],
  ["Fai un esempio di adattamento al caldo.", "Le succulente trasformano le foglie in spine e hanno tessuti di riserva d'acqua."],
  ["Che cosa significa eterotermo? Fai esempi.", "Animale a temperatura corporea variabile (\"sangue freddo\"): rettili, anfibi, pesci, insetti, molluschi, crostacei, lombrichi."],
  ["Che cosa significa omeotermo? Fai esempi.", "Animale che mantiene costante la temperatura corporea: uccelli, mammiferi, esseri umani."],
  ["Che cosa induce il riposo vegetativo invernale nelle caducifoglie?", "Il fotoperiodo e le basse temperature."],
  ["Che cos'è l'estivazione?", "La caduta delle foglie indotta dall'estate in piante di ambienti caldi e secchi, per evitare danni. Esempio: olivo."],
  ["Che cos'è la dormienza dei semi?", "I semi non germinano se prima non hanno passato un certo periodo a basse temperature: così non germogliano in epoche non adatte."],
  ["Che cos'è il termoperiodismo?", "La risposta della pianta alla variazione ritmica della temperatura tra giorno e notte."],
  ["Com'è la dormienza nei cereali (Poaceae)?", "È regolata soprattutto da ormoni. Serve stoccaggio a secco, non freddo."],
  ["Com'è la dormienza nelle Fabaceae?", "È fisica: il tegumento è duro e impermeabile, e va scarificato."],
  ["Di quanto freddo hanno bisogno i semi di alcune Rosaceae?", "Melo: 60-90 giorni a 2-5 °C. Pesco, ciliegio e rosa: 90-120 giorni."],
  ["Di quanto freddo hanno bisogno i semi di alcune piante forestali?", "Acero, noce e castagno: 60-90 giorni. Frassino e nocciolo: 90-120 giorni."],
  ["Che cosa succede nella dormienza delle gemme delle piante da frutto?", "In autunno e inverno le gemme vanno in riposo metabolico e non germogliano finché non hanno accumulato abbastanza ore di freddo."],
  ["Quante ore di freddo servono a vite e ciliegio?", "Vite: almeno 200 ore sotto i 7 °C. Ciliegio: 700-1000 ore sotto i 7 °C."],
  ["Di quanto freddo hanno bisogno le gemme degli alberi forestali? Fai esempi.", "Faggio: 100-130 giorni a 0-7 °C. Tiglio: 110-140. Abete rosso: 60-80. Rovere: 40-70."],
  ["Perché il pomodoro ha bisogno di uno sbalzo termico?", "Per crescere e fruttificare: l'ideale è circa 26 °C di giorno e 17 °C di notte. Con temperature costanti lo sviluppo rallenta molto."],
  ["Che cosa dipende dalle escursioni termiche negli agrumi?", "La maturazione e il cambio di colore della buccia. Senza notti più fresche in autunno le arance possono restare verdi."],
  ["Perché la patata ha bisogno di notti fresche?", "Per formare i tuberi e accumulare gli amidi."],
  ["Che cos'è la vernalizzazione?", "L'induzione a fiorire esercitata dalle basse temperature. Esempio: il grano tenero richiede 2-10 settimane a 3-10 °C."],
  ["Quali sono i cereali autunno-vernini?", "Frumento, orzo, avena, segale e farro, seminati tra ottobre e novembre."],
  ["Quali sono i cereali estivi?", "Mais, riso, sorgo, miglio e panico: non hanno bisogno di freddo per fiorire."],
  ["Che cosa sono le varietà alternative?", "Varietà di frumento e affini che non subiscono la vernalizzazione e si seminano in autunno o in primavera. Esempio: frumento duro moderno coltivato al Sud."],
  ["Che cosa succede ai cavoli se il freddo arriva troppo presto?", "Vanno a seme precocemente e il raccolto si rovina."],
  ["A che cosa serve la vernalizzazione nella carota?", "A completare il ciclo riproduttivo e produrre i semi."],
  ["A che cosa serve il freddo in aglio e cipolla?", "A differenziare successivamente i bulbi o i fiori."],
  ["Come si \"resetta\" la memoria termica dei bulbilli di cipolla?", "Con aria calda (circa 25-30 °C) per diverse settimane: si riduce la probabilità che la pianta fiorisca."],
  ["Che cosa sono le ustioni da alte temperature?", "Aree scottate e scure su foglie e frutti carnosi, dovute soprattutto alle goccioline d'acqua che fanno da lente."],
  ["Quali parti della pianta resistono di più alle gelate?", "Parti lignificate e gemme dormienti. Fiori e frutti sono delicati."],
  ["Quali gelate sono più dannose?", "Le brinate precoci autunnali e le gelate tardive primaverili."],
  ["Che differenza c'è tra un abbassamento graduale e una gelata improvvisa?", "Se è graduale la pianta si adegua e rallenta le attività senza danni; se è improvvisa è impreparata."],
  ["Che cosa succede se l'acqua nella cellula congela?", "Si formano aghi di ghiaccio nei vacuoli, che rompono la membrana e causano la morte della cellula."],
  ["Che cosa sono le idrometeore?", "Tutte le forme di trasferimento dell'acqua dall'atmosfera al suolo."],
  ["Quali idrometeore sono solide e quali liquide?", "Solide: neve, brina, grandine. Liquide: pioggia, rugiada."],
  ["Che cos'è la piovosità e come si misura?", "La quantità totale di precipitazioni in un certo tempo e territorio, in mm, misurata con il pluviometro. 1 mm = 1 litro su 1 m²."],
  ["Quali idrometeore sono utili e quali dannose?", "Utili: neve e rugiada (integralmente), pioggia (prevalentemente). Dannose: grandine e brina."],
  ["Come si formano le nuvole?", "Il vapore acqueo si deposita sui nuclei di condensazione e forma goccioline o cristalli di ghiaccio sospesi."],
  ["Quali precipitazioni portano strati e stratocumuli?", "Strati: pioviggine molto fine e leggera. Stratocumuli: pioggia debole e intermittente."],
  ["Quali precipitazioni portano nembostrati e cumulonembi?", "Nembostrati: pioggia o neve continua e moderata. Cumulonembi: acquazzoni violenti, grandine, fulmini e forti raffiche."],
  ["Perché alcune nuvole sono grigie?", "Sono molto spesse e dense: la luce viene diffusa e assorbita in alto e alla base ne arriva poca."],
  ["Che cosa genera l'elettricità statica nel cumulonembo?", "Gli urti continui tra cristalli di ghiaccio (spinti in alto) e chicchi più pesanti (che scendono)."],
  ["Come si distribuiscono le cariche e come nasce il fulmine?", "Alto positivo, base negativa. Quando la differenza di potenziale è troppo grande scocca il fulmine, nella nube o verso il suolo."],
  ["Come si forma la grandine?", "Le gocce salgono e congelano; il chicco fa più cicli su e giù aggiungendo strati di ghiaccio, finché è troppo pesante e cade."],
  ["Quali sono i quattro parametri delle precipitazioni?", "Quantità (mm/anno), frequenza (giorni piovosi/anno), distribuzione (mm per stagione o mese), intensità (mm/h)."],
  ["Come si classificano i climi in base alla piovosità?", "Aridi: meno di 250 mm/anno. Semi-aridi: 250-500. Sub-umidi: 500-750. Umidi: più di 750."],
  ["Che vegetazione c'è nei quattro tipi di clima?", "Aridi: sporadica o assente. Semi-aridi: stagionale. Sub-umidi e umidi: permanente."],
  ["Perché la piovosità annua da sola non basta?", "Oltre i 500 mm/anno conta la distribuzione: le piogge dovrebbero coincidere con il massimo consumo della coltura, in genere primavera-estate."],
  ["Quanta acqua c'è nei vegetali e dove si trova?", "Più dell'80% del corpo (10-15% nei semi, 95% e oltre in foglie e frutti). Nelle cellule sta soprattutto nei vacuoli."]
].map(([domanda, risposta]) => ({ domanda, risposta }));

// --- Concetti chiave (riepilogo) ---
const CONCETTI_CHIAVE = [
    { termine: "Inversione termica", definizione: "L'aria vicino al terreno è più fredda di quella sovrastante." },
    { termine: "Mesoterme", definizione: "Piante di climi temperati (es. agrumi, olivo)." },
    { termine: "Macroterme", definizione: "Piante di climi caldi/tropicali (es. palme, mais, riso)." },
    { termine: "Microterme", definizione: "Piante di climi freddi (es. larice, abete rosso, betulla)." },
    { termine: "Eterotermia", definizione: "Animali \"a sangue freddo\" (pesci, rettili, insetti)." },
    { termine: "Omeotermia", definizione: "Animali \"a sangue caldo\" (uccelli, mammiferi, umani)." },
    { termine: "Dormienza", definizione: "Semi (o gemme) a riposo finché non hanno avuto le condizioni necessarie." },
    { termine: "Termoperiodismo", definizione: "Risposta della pianta alla variazione ritmica di temperatura giorno/notte." },
    { termine: "Vernalizzazione", definizione: "Induzione fiorale esercitata dalle basse temperature." },
    { termine: "Estivazione", definizione: "Caduta delle foglie indotta dall'estate (es. olivo)." },
    { termine: "Allessatura", definizione: "Danno da basse temperature alla pianta." },
    { termine: "Nembostrato", definizione: "Cielo grigio e piatto, pioggia costante." },
    { termine: "Cumulonembo", definizione: "Nube \"a montagne\" con base scura, tuoni e acquazzoni." },
    { termine: "Strato", definizione: "Aria umida con foschia bassa, pioviggine fine." },
    { termine: "Brina", definizione: "Condensazione su superfici fredde (T < 0 °C), dannosa." },
    { termine: "Rugiada", definizione: "Condensazione su superfici fredde (T > 0 °C), utile." },
    { termine: "Aridi", definizione: "Climi con piovosità < 250 mm/anno." },
    { termine: "Semi-aridi", definizione: "Climi con piovosità 250-500 mm/anno." },
    { termine: "Sub-umidi", definizione: "Climi con piovosità 500-750 mm/anno." },
    { termine: "Umidi", definizione: "Climi con piovosità > 750 mm/anno." }
];

/* ============================================================
   STATO DELL'APPLICAZIONE
   ============================================================ */
const stato = {
    modalita: null,          // 'mq' | 'vf' | 'aperta'
    domande: [],             // array di domande della sessione corrente
    indiceCorrente: 0,
    punteggio: 0,
    risposte: [],            // memorizza le risposte dell'utente
    bloccato: false          // true quando la risposta è già stata confermata
};

const ETICHETTE_MODALITA = {
    mq: "Risposta multipla",
    vf: "Vero o falso",
    aperta: "Domande aperte"
};

let opzioneSelezionata = null;
let valoreVF = null;

/* ============================================================
   RIFERIMENTI AL DOM
   ============================================================ */
const schermate = {
    home: document.getElementById("screen-home"),
    quiz: document.getElementById("screen-quiz"),
    risultati: document.getElementById("screen-risultati")
};

const elementi = {
    grigliaConcetti: document.getElementById("griglia-concetti"),
    modalita: document.getElementById("quiz-modalita"),
    contatore: document.getElementById("quiz-contatore"),
    punti: document.getElementById("quiz-punti"),
    barraProgresso: document.getElementById("barra-progresso"),
    etichetta: document.getElementById("domanda-etichetta"),
    testo: document.getElementById("domanda-testo"),
    areaRisposta: document.getElementById("risposta-area"),
    feedback: document.getElementById("feedback"),
    btnAzione: document.getElementById("btn-azione"),
    btnTornaHome: document.getElementById("btn-torna-home"),
    risultatiIllustrazione: document.getElementById("risultati-illustrazione"),
    risultatiTitolo: document.getElementById("risultati-titolo"),
    risultatiSottotitolo: document.getElementById("risultati-sottotitolo"),
    punteggioPercentuale: document.getElementById("punteggio-percentuale"),
    punteggioFrazione: document.getElementById("punteggio-frazione"),
    cerchioRiempimento: document.getElementById("cerchio-riempimento"),
    risultatiStatistiche: document.getElementById("risultati-statistiche"),
    btnRigioca: document.getElementById("btn-rigioca"),
    btnTornaModalita: document.getElementById("btn-torna-modalita")
};

/* ============================================================
   FUNZIONI DI UTILITÀ
   ============================================================ */
function mescola(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function mostraSchermata(nome) {
    Object.values(schermate).forEach(s => s.classList.remove("attiva"));
    schermate[nome].classList.add("attiva");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================================
   INIZIALIZZAZIONE DELLA HOME
   ============================================================ */
function inizializzaHome() {
    elementi.grigliaConcetti.innerHTML = CONCETTI_CHIAVE.map(c => `
        <div class="concetto-card">
            <h4>${c.termine}</h4>
            <p>${c.definizione}</p>
        </div>
    `).join("");

    const totali = { mq: DOMANDE_MQ.length, vf: DOMANDE_VF.length, aperta: DOMANDE_APERTE.length };
    document.querySelectorAll(".mode-card").forEach(card => {
        card.querySelector(".mode-meta").textContent = `${totali[card.dataset.mode]} domande`;
        card.addEventListener("click", () => avviaQuiz(card.dataset.mode));
    });
}

/* ============================================================
   AVVIO DEL QUIZ
   ============================================================ */
function avviaQuiz(modalita) {
    stato.modalita = modalita;
    stato.indiceCorrente = 0;
    stato.punteggio = 0;
    stato.risposte = [];
    stato.bloccato = false;
    opzioneSelezionata = null;
    valoreVF = null;

    let domande;
    if (modalita === "mq") {
        domande = mescola(DOMANDE_MQ).map(d => {
            const opzioni = mescola(d.opzioni);
            return { ...d, opzioni, corretta: opzioni.indexOf(d.opzioni[d.corretta]), tipo: "mq" };
        });
    } else if (modalita === "vf") {
        domande = mescola(DOMANDE_VF).map(d => ({ ...d, tipo: "vf" }));
    } else {
        domande = mescola(DOMANDE_APERTE).map(d => ({ ...d, tipo: "aperta" }));
    }

    stato.domande = domande;
    elementi.modalita.textContent = ETICHETTE_MODALITA[modalita];
    elementi.punti.textContent = "0";

    mostraSchermata("quiz");
    mostraDomanda();
}

/* ============================================================
   MOSTRA UNA DOMANDA
   ============================================================ */
function mostraDomanda() {
    const domanda = stato.domande[stato.indiceCorrente];
    const totale = stato.domande.length;
    const numero = stato.indiceCorrente + 1;

    stato.bloccato = false;
    opzioneSelezionata = null;
    valoreVF = null;
    elementi.btnAzione.hidden = false;

    const percentuale = (stato.indiceCorrente / totale) * 100;
    elementi.barraProgresso.style.width = `${percentuale}%`;
    elementi.contatore.textContent = `${numero} / ${totale}`;
    elementi.etichetta.textContent = `Domanda ${numero}`;
    elementi.testo.textContent = domanda.domanda || domanda.affermazione;

    elementi.feedback.className = "feedback";
    elementi.feedback.innerHTML = "";

    generaAreaRisposta(domanda);
    aggiornaPulsanteAzione();
}

/* ============================================================
   GENERA L'AREA DI RISPOSTA IN BASE AL TIPO
   ============================================================ */
function generaAreaRisposta(domanda) {
    const area = elementi.areaRisposta;
    area.innerHTML = "";

    if (domanda.tipo === "mq") {
        generaRispostaMultipla(domanda, area);
    } else if (domanda.tipo === "vf") {
        generaRispostaVeroFalso(domanda, area);
    } else {
        generaRispostaAperta(domanda, area);
    }
}

function generaRispostaMultipla(domanda, area) {
    const contenitore = document.createElement("div");
    contenitore.className = "opzioni-lista";

    const lettere = ["A", "B", "C", "D"];

    domanda.opzioni.forEach((testo, indice) => {
        const pulsante = document.createElement("button");
        pulsante.type = "button";
        pulsante.className = "opzione";
        pulsante.dataset.indice = indice;
        pulsante.innerHTML = `
            <span class="opzione-simbolo">${lettere[indice]}</span>
            <span class="opzione-testo">${testo}</span>
        `;
        pulsante.addEventListener("click", () => selezionaOpzione(indice));
        contenitore.appendChild(pulsante);
    });

    area.appendChild(contenitore);
}

function generaRispostaVeroFalso(domanda, area) {
    const contenitore = document.createElement("div");
    contenitore.className = "vf-area";

    const btnVero = document.createElement("button");
    btnVero.type = "button";
    btnVero.className = "vf-pulsante vera";
    btnVero.innerHTML = `<span class="vf-icona">✓</span><span>Vero</span>`;
    btnVero.addEventListener("click", () => selezionaVeroFalso(true));

    const btnFalso = document.createElement("button");
    btnFalso.type = "button";
    btnFalso.className = "vf-pulsante falsa";
    btnFalso.innerHTML = `<span class="vf-icona">✗</span><span>Falso</span>`;
    btnFalso.addEventListener("click", () => selezionaVeroFalso(false));

    contenitore.appendChild(btnVero);
    contenitore.appendChild(btnFalso);
    area.appendChild(contenitore);
}

function generaRispostaAperta(domanda, area) {
    const contenitore = document.createElement("div");
    contenitore.className = "aperta-area";

    const contenutoRisposta = document.createElement("div");
    contenutoRisposta.className = "aperta-risposta-nascosta";
    contenutoRisposta.style.display = "none";
    contenutoRisposta.innerHTML = `
        <span class="etichetta-risposta">Risposta corretta</span>
        <p>${domanda.risposta}</p>
    `;

    contenitore.appendChild(contenutoRisposta);
    area.appendChild(contenitore);
}

/* ============================================================
   GESTIONE DELLA SELEZIONE DELLA RISPOSTA
   ============================================================ */
function selezionaOpzione(indice) {
    if (stato.bloccato) return;
    opzioneSelezionata = indice;

    const opzioni = elementi.areaRisposta.querySelectorAll(".opzione");
    opzioni.forEach(o => o.classList.remove("selezionata"));
    const selezionata = elementi.areaRisposta.querySelector(`.opzione[data-indice="${indice}"]`);
    if (selezionata) selezionata.classList.add("selezionata");

    aggiornaPulsanteAzione();
}

function selezionaVeroFalso(valore) {
    if (stato.bloccato) return;
    valoreVF = valore;

    const btnVero = elementi.areaRisposta.querySelector(".vf-pulsante.vera");
    const btnFalso = elementi.areaRisposta.querySelector(".vf-pulsante.falsa");

    btnVero.classList.remove("selezionata");
    btnFalso.classList.remove("selezionata");

    if (valore === true) btnVero.classList.add("selezionata");
    else btnFalso.classList.add("selezionata");

    aggiornaPulsanteAzione();
}

/* ============================================================
   AGGIORNA IL PULSANTE DI AZIONE
   ============================================================ */
function aggiornaPulsanteAzione() {
    const btn = elementi.btnAzione;
    const domanda = stato.domande[stato.indiceCorrente];
    const ultima = stato.indiceCorrente === stato.domande.length - 1;

    if (stato.bloccato) {
        btn.disabled = false;
        btn.textContent = ultima ? "Vedi risultato" : "Prossima domanda";
    } else {
        let abilitato;
        if (domanda.tipo === "mq") {
            abilitato = opzioneSelezionata !== null;
        } else if (domanda.tipo === "vf") {
            abilitato = valoreVF !== null;
        } else {
            abilitato = true;
        }
        btn.disabled = !abilitato;
        btn.textContent = domanda.tipo === "aperta" ? "Mostra la risposta" : "Rispondi";
    }
}

/* ============================================================
   GESTIONE DEL PULSANTE DI AZIONE (pulsante principale)
   ============================================================ */
function gestisciPulsanteAzione() {
    const domanda = stato.domande[stato.indiceCorrente];

    if (!stato.bloccato) {
        // La domanda non è ancora stata confermata: verifica o rivela
        if (domanda.tipo === "aperta") {
            rivelaRispostaAperta();
        } else {
            verificaRisposta();
        }
    } else {
        // La risposta è già stata confermata: passa alla successiva
        if (stato.indiceCorrente === stato.domande.length - 1) {
            mostraRisultati();
        } else {
            passaAllaSuccessiva();
        }
    }
}

/* ============================================================
   VERIFICA LA RISPOSTA E MOSTRA IL FEEDBACK
   ============================================================ */
function verificaRisposta() {
    if (stato.bloccato) return;

    const domanda = stato.domande[stato.indiceCorrente];
    stato.bloccato = true;

    let corretto = false;

    if (domanda.tipo === "mq") {
        corretto = opzioneSelezionata === domanda.corretta;
    } else if (domanda.tipo === "vf") {
        corretto = valoreVF === domanda.risposta;
    }

    if (corretto) {
        stato.punteggio++;
        elementi.punti.textContent = stato.punteggio;
    }

    stato.risposte[stato.indiceCorrente] = {
        domanda: domanda.domanda || domanda.affermazione,
        corretta: corretto,
        tipo: domanda.tipo
    };

    mostraFeedback(corretto, domanda);
    evidenziaRispostaCorretta(domanda);
    aggiornaPulsanteAzione();
}

/* ============================================================
   MOSTRA IL FEEDBACK
   ============================================================ */
function mostraFeedback(corretto, domanda) {
    const feedback = elementi.feedback;
    const icona = corretto ? "✓" : "✗";
    const titolo = corretto ? "Risposta corretta!" : "Risposta errata";
    const colore = corretto ? "feedback-corretto" : "feedback-sbagliato";

    let testoSpiegazione = "";

    if (domanda.tipo === "mq") {
        const letteraCorretta = ["A", "B", "C", "D"][domanda.corretta];
        testoSpiegazione = `La risposta corretta è <strong>${letteraCorretta}) ${domanda.opzioni[domanda.corretta]}</strong>.`;
    } else if (domanda.tipo === "vf") {
        const risposta = domanda.risposta ? "Vero" : "Falso";
        testoSpiegazione = `La risposta corretta è <strong>${risposta}</strong>. ${domanda.spiegazione}`;
    }

    feedback.className = `feedback visibile ${colore}`;
    feedback.innerHTML = `
        <div class="feedback-titolo">
            <span>${icona}</span>
            <span>${titolo}</span>
        </div>
        <div class="feedback-testo">${testoSpiegazione}</div>
    `;
}

function evidenziaRispostaCorretta(domanda) {
    if (domanda.tipo === "mq") {
        const opzioni = elementi.areaRisposta.querySelectorAll(".opzione");
        opzioni.forEach(o => {
            o.disabled = true;
            const indice = parseInt(o.dataset.indice);
            if (indice === domanda.corretta) {
                o.classList.add("corretta");
            }
            if (indice === opzioneSelezionata && indice !== domanda.corretta) {
                o.classList.add("sbagliata");
            }
        });
    } else if (domanda.tipo === "vf") {
        const btnVero = elementi.areaRisposta.querySelector(".vf-pulsante.vera");
        const btnFalso = elementi.areaRisposta.querySelector(".vf-pulsante.falsa");
        btnVero.disabled = true;
        btnFalso.disabled = true;

        if (domanda.risposta === true) {
            btnVero.classList.add("corretta");
        } else {
            btnFalso.classList.add("corretta");
        }

        if (valoreVF === true && domanda.risposta === false) {
            btnVero.classList.add("sbagliata");
        } else if (valoreVF === false && domanda.risposta === true) {
            btnFalso.classList.add("sbagliata");
        }
    }
}

/* ============================================================
   RIVELA LA RISPOSTA DI UNA DOMANDA APERTA
   ============================================================ */
function rivelaRispostaAperta() {
    const contenuto = elementi.areaRisposta.querySelector(".aperta-risposta-nascosta");
    if (contenuto) contenuto.style.display = "block";

    // Lo studente dice se la sapeva: così il punteggio ha senso
    elementi.btnAzione.hidden = true;
    const scelta = document.createElement("div");
    scelta.className = "autovalutazione";
    [["La sapevo", true, "btn-primario"], ["Da ripassare", false, "btn-secondario"]].forEach(([testo, saputa, stile]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `btn ${stile}`;
        btn.textContent = testo;
        btn.addEventListener("click", () => valutaRispostaAperta(saputa));
        scelta.appendChild(btn);
    });
    elementi.areaRisposta.querySelector(".aperta-area").appendChild(scelta);
}

function valutaRispostaAperta(saputa) {
    if (saputa) {
        stato.punteggio++;
        elementi.punti.textContent = stato.punteggio;
    }
    if (stato.indiceCorrente === stato.domande.length - 1) {
        mostraRisultati();
    } else {
        passaAllaSuccessiva();
    }
}

/* ============================================================
   PASSA ALLA DOMANDA SUCCESSIVA
   ============================================================ */
function passaAllaSuccessiva() {
    stato.indiceCorrente++;
    mostraDomanda();
}

/* ============================================================
   MOSTRA I RISULTATI FINALI
   ============================================================ */
function mostraRisultati() {
    const totale = stato.domande.length;
    const percentuale = Math.round((stato.punteggio / totale) * 100);

    let emoji, titolo, sottotitolo;

    if (stato.modalita === "aperta") {
        emoji = percentuale >= 80 ? "🎉" : "📚";
        titolo = "Ripasso completato";
        sottotitolo = "Questo è quello che hai segnato come già saputo.";
    } else if (percentuale === 100) {
        emoji = "🏆";
        titolo = "Perfetto!";
        sottotitolo = "Hai risposto correttamente a tutte le domande!";
    } else if (percentuale >= 80) {
        emoji = "🎉";
        titolo = "Ottimo lavoro!";
        sottotitolo = "Hai dimostrato una solida padronanza dell'argomento.";
    } else if (percentuale >= 60) {
        emoji = "👍";
        titolo = "Bene!";
        sottotitolo = "Hai ottenuto un buon risultato. Continua a studiare.";
    } else if (percentuale >= 40) {
        emoji = "📚";
        titolo = "Puoi fare meglio";
        sottotitolo = "Ripassa l'argomento e riprova.";
    } else {
        emoji = "💪";
        titolo = "Non mollare!";
        sottotitolo = "Ripassa con calma e riprova.";
    }

    elementi.risultatiIllustrazione.textContent = emoji;
    elementi.risultatiTitolo.textContent = titolo;
    elementi.risultatiSottotitolo.textContent = sottotitolo;
    elementi.punteggioPercentuale.textContent = `${percentuale}%`;
    elementi.punteggioFrazione.textContent = `${stato.punteggio}/${totale}`;

    generaStatistiche();

    // Anima il cerchio del punteggio
    const circonferenza = 2 * Math.PI * 52;
    elementi.cerchioRiempimento.style.strokeDasharray = circonferenza;
    elementi.cerchioRiempimento.style.strokeDashoffset = circonferenza;
    setTimeout(() => {
        const offset = circonferenza - (percentuale / 100) * circonferenza;
        elementi.cerchioRiempimento.style.strokeDashoffset = offset;
    }, 100);

    mostraSchermata("risultati");
}

function generaStatistiche() {
    const totale = stato.domande.length;
    const corrette = stato.punteggio;
    const errate = totale - corrette;

    elementi.risultatiStatistiche.innerHTML = `
        <div class="statistica">
            <div class="statistica-numero">${corrette}</div>
            <div class="statistica-label">${stato.modalita === "aperta" ? "Sapute" : "Corrette"}</div>
        </div>
        <div class="statistica">
            <div class="statistica-numero">${errate}</div>
            <div class="statistica-label">${stato.modalita === "aperta" ? "Da ripassare" : "Errate"}</div>
        </div>
        <div class="statistica">
            <div class="statistica-numero">${Math.round((corrette / totale) * 100)}%</div>
            <div class="statistica-label">Percentuale</div>
        </div>
    `;
}

/* ============================================================
   INIZIALIZZAZIONE E COLLEGAMENTI
   ============================================================ */
function inizializzaEventi() {
    elementi.btnAzione.addEventListener("click", gestisciPulsanteAzione);
    elementi.btnTornaHome.addEventListener("click", tornaHome);
    elementi.btnRigioca.addEventListener("click", () => avviaQuiz(stato.modalita));
    elementi.btnTornaModalita.addEventListener("click", tornaHome);
}

function tornaHome() {
    stato.modalita = null;
    stato.domande = [];
    stato.indiceCorrente = 0;
    stato.punteggio = 0;
    stato.risposte = [];
    stato.bloccato = false;
    opzioneSelezionata = null;
    valoreVF = null;
    mostraSchermata("home");
}

/* ============================================================
   AVVIO DELL'APPLICAZIONE
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    inizializzaHome();
    inizializzaEventi();
});
