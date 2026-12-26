// Verb prefixes. verbs, one per line: verb | English | index of the meaning in core | example with [answer]
// The answer is always one word that contains the prefix. A verb's id is v-<prefix>-<position>: only ever append.
const PREFIXES = [
{p:"ver", type:"untrennbar", when:"Nimm ver-, wenn sich etwas verändert, wenn etwas schiefgeht oder wenn etwas danach weg ist.",
 core:[["Veränderung","Etwas wird anders: besser, länger, kleiner."],["Fehler","Eine Handlung geht schief, oft mit „sich“."],["weg, verbraucht","Etwas ist danach nicht mehr da."],["fest zugesagt","Etwas wird verbindlich."]],
 verbs:`verbessern | to improve | 0 | Wir möchten unseren Service [verbessern].
verlängern | to extend | 0 | Der Vertrag wurde um ein Jahr [verlängert].
sich verrechnen | to miscalculate | 1 | Die Summe stimmt nicht, ich habe mich [verrechnet].
sich versprechen | to misspeak | 1 | Entschuldigung, ich habe mich [versprochen]: Es sind 15, nicht 50 Prozent.
verlegen | to misplace; to move to another date | 1 | Ich finde den Schlüssel nicht, ich muss ihn [verlegt] haben.
verkaufen | to sell | 2 | Die alte Maschine haben wir [verkauft].
vergeben | to award, give away | 2 | Der Auftrag ist leider schon [vergeben].
versprechen | to promise | 3 | Wir haben dem Kunden eine Lieferung bis Freitag [versprochen].`},
{p:"be", type:"untrennbar", when:"Nimm be-, wenn die Handlung direkt auf eine Person oder Sache zielt. Aus einer Präposition wird meist ein Akkusativobjekt: auf eine Frage antworten, eine Frage beantworten.",
 core:[["direktes Objekt","Das Verb bekommt ein Akkusativobjekt."],["ausstatten","Jemand oder etwas bekommt etwas."],["bewirken","Etwas in einen Zustand bringen."]],
 verbs:`beantworten | to answer | 0 | Gern [beantworten] wir Ihre Fragen.
besprechen | to discuss | 0 | Das sollten wir morgen in Ruhe [besprechen].
bearbeiten | to process, work on | 0 | Ihr Antrag wird gerade [bearbeitet].
besetzen | to fill, occupy | 0 | Die Stelle ist inzwischen [besetzt].
beliefern | to supply | 1 | Wir [beliefern] Kunden in ganz Europa.
beauftragen | to commission | 1 | Wir haben eine Agentur mit der Werbung [beauftragt].
beschleunigen | to speed up | 2 | Die neue Software soll den Ablauf [beschleunigen].`},
{p:"ent", type:"untrennbar", when:"Nimm ent-, wenn etwas entfernt wird oder wenn etwas beginnt und sich herausbildet.",
 core:[["wegnehmen, befreien","Etwas wird weggenommen oder rückgängig gemacht."],["Beginn, Entstehung","Etwas Neues bildet sich."],["sich entfernen","Jemand kommt weg."]],
 verbs:`entlasten | to relieve | 0 | Die neue Kollegin soll das Team [entlasten].
entlassen | to dismiss, lay off | 0 | Die Firma musste 20 Mitarbeiter [entlassen].
entnehmen | to take from, gather from | 0 | Die Preise können Sie der Liste [entnehmen].
entsorgen | to dispose of | 0 | Alte Geräte müssen richtig [entsorgt] werden.
entwickeln | to develop | 1 | Wir haben eine neue Lösung [entwickelt].
entstehen | to arise | 1 | Durch den Umbau können Kosten [entstehen].
entgehen | to escape one's notice | 2 | Dieser Fehler ist mir leider [entgangen].`},
{p:"er", type:"untrennbar", when:"Nimm er-, wenn am Ende ein Ergebnis steht. arbeiten ist die Tätigkeit, erarbeiten bringt ein Resultat.",
 core:[["Ziel oder Ergebnis erreichen","Durch eine Handlung bekommt man etwas."],["neuer Zustand","Etwas wird so, wie das Adjektiv sagt."],["Beginn","Etwas fängt plötzlich an."]],
 verbs:`erreichen | to reach, achieve | 0 | Wir haben alle Ziele [erreicht].
erarbeiten | to work out, develop | 0 | Das Team hat ein neues Konzept [erarbeitet].
erhalten | to receive | 0 | Haben Sie meine E-Mail [erhalten]?
ermitteln | to determine, find out | 0 | Zuerst müssen wir den Bedarf [ermitteln].
erleichtern | to make easier | 1 | Die App soll die Arbeit [erleichtern].
erhöhen | to increase | 1 | Zum Januar müssen wir die Preise [erhöhen].
erschrecken | to be startled | 2 | Über die hohe Rechnung bin ich richtig [erschrocken].`},
{p:"zer", type:"untrennbar", when:"Nimm zer-, wenn etwas kaputtgeht oder in Teile zerfällt.",
 core:[["kaputt, in Teile","Das Ganze gibt es danach nicht mehr."]],
 verbs:`zerstören | to destroy | 0 | Ein Brand hat das Lager [zerstört].
zerbrechen | to break, shatter | 0 | Beim Transport ist das Glas [zerbrochen].
zerreißen | to tear up | 0 | Aus Ärger hat er den Brief [zerrissen].
zerlegen | to take apart | 0 | Die Maschine wird für den Versand [zerlegt].
zerreden | to talk to death | 0 | Wir sollten die gute Idee nicht [zerreden].`},
{p:"miss", type:"untrennbar", when:"Nimm miss-, wenn etwas falsch läuft oder das Gegenteil gemeint ist. Neue Verben bildet man damit kaum, die wenigen lernst du am besten einzeln.",
 core:[["falsch, schlecht","Etwas gelingt nicht."],["Gegenteil","Das Gegenteil des einfachen Verbs."]],
 verbs:`missverstehen | to misunderstand | 0 | Bitte [missverstehen] Sie mich nicht.
misslingen | to fail | 0 | Der erste Versuch ist leider [misslungen].
missbrauchen | to misuse, abuse | 0 | Persönliche Daten dürfen nicht [missbraucht] werden.
missachten | to disregard | 1 | Wer die Regeln [missachtet], bekommt eine Warnung.
misstrauen | to distrust | 1 | Viele Kunden [misstrauen] solchen Angeboten.`},
{p:"ab", type:"trennbar", when:"Nimm ab-, wenn etwas wegkommt, weniger wird oder zu Ende gebracht wird.",
 core:[["weg, getrennt","Etwas wird entfernt."],["weniger, nach unten","Etwas nimmt ab."],["zu Ende, erledigt","Etwas ist fertig oder fällt aus."]],
 verbs:`abgeben | to hand in | 0 | Den Bericht muss ich bis Freitag [abgeben].
ablehnen | to reject, decline | 0 | Der Kunde hat unser Angebot [abgelehnt].
abziehen | to deduct | 0 | Vom Preis können Sie zwei Prozent [abziehen].
abnehmen | to decrease | 1 | Die Zahl der Bestellungen hat [abgenommen].
abbauen | to reduce, cut | 1 | Wir müssen dringend Überstunden [abbauen].
abschließen | to complete, conclude | 2 | Das Projekt ist erfolgreich [abgeschlossen].
absagen | to cancel | 2 | Leider muss ich den Termin [absagen].`},
{p:"an", type:"trennbar", when:"Nimm an-, wenn du Kontakt aufnimmst, etwas befestigst oder etwas beginnt.",
 core:[["Kontakt, Richtung","Die Handlung geht zu jemandem hin."],["Beginn","Etwas startet."],["fest, dazu","Etwas kommt an etwas anderes."],["mehr werden","Etwas steigt."]],
 verbs:`ansprechen | to address, bring up | 0 | Dieses Thema sollten wir offen [ansprechen].
anbieten | to offer | 0 | Darf ich Ihnen einen Kaffee [anbieten]?
annehmen | to accept; to assume | 0 | Wir haben den Auftrag gern [angenommen].
anfangen | to begin | 1 | Wann können Sie bei uns [anfangen]?
anstellen | to employ; to switch on | 1 | Sie ist seit Mai fest [angestellt].
anhängen | to attach | 2 | Ich habe Ihnen die Rechnung [angehängt].
ansteigen | to rise | 3 | Die Kosten sind stark [angestiegen].`},
{p:"auf", type:"trennbar", when:"Nimm auf-, wenn etwas nach oben geht, sich öffnet, neu entsteht oder plötzlich sichtbar wird. Bei aufhören und aufgeben geht es dagegen um das Ende.",
 core:[["nach oben","Bewegung oder Entwicklung nach oben."],["öffnen","Etwas ist nicht mehr zu."],["neu, plötzlich bemerkt","Etwas entsteht oder wird sichtbar."],["Ende","Etwas wird nicht weitergeführt."]],
 verbs:`aufbauen | to build up | 0 | Wir möchten in Polen ein Team [aufbauen].
aufstehen | to get up | 0 | Montags muss ich um fünf [aufstehen].
aufmachen | to open | 1 | Könnten Sie bitte das Fenster [aufmachen]?
auffallen | to be noticeable, strike | 2 | Ist Ihnen an den Zahlen etwas [aufgefallen]?
auftreten | to occur | 2 | Beim Test sind zwei Fehler [aufgetreten].
aufstellen | to draw up; to set up | 2 | Für das nächste Jahr haben wir einen Plan [aufgestellt].
aufgeben | to give up | 3 | So schnell wollen wir nicht [aufgeben].
aufhören | to stop | 3 | Können wir für heute [aufhören]?`},
{p:"aus", type:"trennbar", when:"Nimm aus-, wenn etwas nach außen geht, vollständig gemacht wird oder nicht mehr funktioniert.",
 core:[["nach außen, heraus","Von innen nach außen."],["vollständig, bis zum Ende","Ganz und gründlich."],["nicht mehr aktiv","Etwas endet oder findet nicht statt."]],
 verbs:`ausgeben | to spend; to issue | 0 | Dafür haben wir zu viel Geld [ausgegeben].
auswählen | to select | 0 | Bitte helfen Sie uns, einen Anbieter [auszuwählen].
ausstellen | to issue; to exhibit | 0 | Können Sie mir eine Rechnung [ausstellen]?
ausfüllen | to fill in | 1 | Bitte das Formular vollständig [ausfüllen].
ausarbeiten | to work out in detail | 1 | Bis März wollen wir das Konzept [ausarbeiten].
ausfallen | to be cancelled, fail | 2 | Die Besprechung ist heute [ausgefallen].
ausschalten | to switch off | 2 | Vergiss nicht, das Licht [auszuschalten].`},
{p:"ein", type:"trennbar", when:"Nimm ein-, wenn etwas hineinkommt, jemand Teil von etwas wird oder etwas Neues beginnt.",
 core:[["hinein","Von außen nach innen."],["neu beginnen, sich gewöhnen","Etwas wird Teil des Alltags."],["weniger, begrenzt","Etwas wird kleiner oder gestoppt."]],
 verbs:`einladen | to invite | 0 | Wir haben alle Partner [eingeladen].
eingeben | to enter (data) | 0 | Bitte hier das Passwort [eingeben].
einstellen | to hire; to adjust; to discontinue | 0 | Wir möchten zwei Entwickler [einstellen].
einführen | to introduce | 1 | Im Juni wird das neue System [eingeführt].
sich einarbeiten | to get up to speed | 1 | Ich muss mich in das Thema erst [einarbeiten].
einschränken | to restrict, cut down | 2 | Wir müssen unsere Reisen [einschränken].
einsparen | to save, cut costs | 2 | So lassen sich 10.000 Euro [einsparen].`},
{p:"vor", type:"trennbar", when:"Nimm vor-, wenn etwas früher geschieht oder vor anderen Menschen.",
 core:[["früher, im Voraus","Zeitlich vorher."],["vor anderen","Man zeigt oder sagt jemandem etwas."]],
 verbs:`vorbereiten | to prepare | 0 | Ich muss noch die Sitzung [vorbereiten].
vorziehen | to bring forward; to prefer | 0 | Können wir den Termin auf Montag [vorziehen]?
vorbeugen | to prevent | 0 | Mit guter Planung kann man Problemen [vorbeugen].
vorstellen | to introduce, present | 1 | Darf ich Ihnen unser Team [vorstellen]?
vorlegen | to submit, present | 1 | Bis Montag müssen wir den Bericht [vorlegen].
vorschlagen | to suggest | 1 | Darf ich einen anderen Termin [vorschlagen]?`},
{p:"nach", type:"trennbar", when:"Nimm nach-, wenn etwas später geschieht, wiederholt oder überprüft wird.",
 core:[["später, zusätzlich","Etwas kommt noch hinterher."],["prüfen, suchen","Man will etwas genau wissen."],["weniger, schwächer","Etwas verliert an Kraft."]],
 verbs:`nachreichen | to submit later | 0 | Die Kopie können Sie gern [nachreichen].
nacharbeiten | to rework; to catch up on | 0 | Den Entwurf müssen wir noch einmal [nacharbeiten].
nachfragen | to enquire, follow up | 1 | Ich wollte kurz [nachfragen], ob alles angekommen ist.
nachsehen | to check, look up | 1 | Einen Moment, ich muss im System [nachsehen].
nachweisen | to prove | 1 | Den Schaden müssen Sie uns [nachweisen].
nachlassen | to decrease, ease off | 2 | Im Sommer hat die Nachfrage [nachgelassen].
nachgeben | to give in | 2 | Beim Preis wollte keine Seite [nachgeben].`},
{p:"zu", type:"trennbar", when:"Nimm zu-, wenn etwas auf jemanden gerichtet ist, geschlossen wird oder mehr wird.",
 core:[["Richtung, Zustimmung","Man wendet sich jemandem zu."],["schließen","Etwas ist nicht mehr offen."],["mehr","Etwas wächst."]],
 verbs:`zusagen | to accept, confirm | 0 | Der Kunde hat für Dienstag [zugesagt].
zustimmen | to agree | 0 | Dem Vorschlag kann ich nur [zustimmen].
zuhören | to listen | 0 | Vielen Dank, dass Sie so geduldig [zugehört] haben.
zugeben | to admit | 0 | Ich muss [zugeben], dass ich das vergessen habe.
zumachen | to close | 1 | Könntest du bitte die Tür [zumachen]?
zunehmen | to increase | 2 | Die Zahl der Anfragen hat stark [zugenommen].`},
{p:"über", type:"beides", when:"Untrennbar steht über- meist für zu viel, für Kontrolle oder für das Weitergeben. Trennbar ist es fast nur bei echter Bewegung: Der Topf kocht über.",
 core:[["zu viel, mehr als","Eine Grenze wird überschritten."],["prüfen, nachdenken","Man geht etwas gründlich durch."],["weitergeben, übernehmen","Etwas wechselt zu jemandem."],["nicht bemerken","Man lässt etwas aus."]],
 verbs:`überschreiten | to exceed | 0 | Wir dürfen das Budget nicht [überschreiten].
überfordern | to overwhelm | 0 | Zu viele Aufgaben [überfordern] neue Mitarbeiter.
überprüfen | to check, verify | 1 | Bitte [überprüfen] Sie Ihre Angaben.
überarbeiten | to revise | 1 | Den Text müssen wir noch einmal [überarbeiten].
übernehmen | to take over | 2 | Ab Mai soll Frau Nowak die Leitung [übernehmen].
übersetzen | to translate | 2 | Der Vertrag wurde ins Englische [übersetzt].
übergeben | to hand over | 2 | Zum Monatsende muss ich das Projekt [übergeben].
übersehen | to overlook | 3 | Diese E-Mail habe ich leider [übersehen].`},
{p:"unter", type:"beides", when:"Untrennbar steht unter- oft für zu wenig, für Hilfe oder für eine Pause. Trennbar meint es wörtlich „nach unten“: Die Sonne geht unter.",
 core:[["zu wenig","Etwas wird zu niedrig eingeschätzt."],["helfen, offiziell machen","Feste Bedeutungen, die du mitlernst."],["stoppen","Eine Handlung hört kurz auf."],["nach unten (trennbar)","Wörtliche Bewegung nach unten."]],
 verbs:`unterschätzen | to underestimate | 0 | Den Aufwand haben wir völlig [unterschätzt].
unterstützen | to support | 1 | Gern [unterstützen] wir Sie bei der Planung.
unterschreiben | to sign | 1 | Bitte hier unten [unterschreiben].
unternehmen | to undertake, do something about | 1 | Gegen die Verspätungen müssen wir etwas [unternehmen].
unterbrechen | to interrupt | 2 | Darf ich Sie kurz [unterbrechen]?
untergehen | to sink; to get lost in the noise | 3 | In der langen E-Mail ist meine Frage [untergegangen].`},
{p:"um", type:"beides", when:"Trennbar bedeutet um-, dass sich etwas ändert oder den Ort wechselt. Untrennbar heißt es „rundherum“ oder „außen herum“.",
 core:[["ändern, wechseln (trennbar)","Danach ist es anders oder woanders."],["rundherum (untrennbar)","Etwas liegt außen herum oder wird vermieden."]],
 verbs:`umstellen | to switch over, rearrange | 0 | Im Herbst wird die Software [umgestellt].
umziehen | to move (premises) | 0 | Unser Büro ist letzte Woche [umgezogen].
umsetzen | to implement | 0 | Den Plan wollen wir schnell [umsetzen].
umbuchen | to rebook | 0 | Kann ich meinen Flug noch [umbuchen]?
umgehen | to bypass, avoid | 1 | Dieses Problem lässt sich leicht [umgehen].
umfassen | to comprise | 1 | Das Angebot soll auch die Wartung [umfassen].`},
{p:"durch", type:"beides", when:"Trennbar betont durch- den Weg bis zum Ende. Untrennbar ist es selten und klingt oft bildlich: eine Idee durchdenken.",
 core:[["bis zum Ende (trennbar)","Eine Handlung wird ganz ausgeführt."],["gegen Widerstand (trennbar)","Man schafft es trotz Hindernissen."],["ganz und gründlich (untrennbar)","Alles wird erfasst."]],
 verbs:`durchführen | to carry out | 0 | Im Mai wollen wir eine Umfrage [durchführen].
durchlesen | to read through | 0 | Haben Sie den Vertrag schon [durchgelesen]?
durchsetzen | to push through, enforce | 1 | Sie konnte ihre Idee im Team [durchsetzen].
durchhalten | to hold out | 1 | Noch zwei Wochen, das müssen wir [durchhalten].
durchdenken | to think through | 2 | Der Plan ist gut [durchdacht].
durchsuchen | to search through | 2 | Ich habe alle Ordner [durchsucht].`},
{p:"wider", type:"untrennbar", when:"wider- heißt „gegen“ und ist meist untrennbar. Nicht verwechseln: wieder- mit ie heißt „noch einmal“ oder „zurück“, zum Beispiel wiederkommen und wiederholen.",
 core:[["gegen","Man ist dagegen oder beweist das Gegenteil."]],
 verbs:`widersprechen | to contradict | 0 | In diesem Punkt muss ich Ihnen [widersprechen].
widerlegen | to disprove | 0 | Die Zahlen [widerlegen] diese Behauptung.
widerrufen | to revoke | 0 | Sie können den Vertrag innerhalb von 14 Tagen [widerrufen].
sich widersetzen | to oppose, resist | 0 | Niemand wollte sich der Entscheidung [widersetzen].`}
];

PREFIXES.forEach((x, i) => {
  x.ids = [];
  x.verbs.trim().split("\n").forEach((line, n) => {
    const [w, en, sense, ex] = line.split(" | "), id = "v-" + x.p.replace("ü", "ue") + "-" + (n + 1);
    WORDS[id] = {id, prefix: i, w, en, de: x.core[+sense][0] + ": " + x.core[+sense][1], sense: +sense, ex, base: w.replace("sich ", "").slice(x.p.length)};
    x.ids.push(id);
  });
});
const VERBS = PREFIXES.flatMap(x => x.ids);
// Base verbs that take at least three prefixes here, for the prefix builder.
const BASES = Object.entries(VERBS.reduce((m, id) => ((m[WORDS[id].base] ||= []).push(id), m), {})).filter(([, ids]) => ids.length > 2).sort((a, b) => b[1].length - a[1].length);
