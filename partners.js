// Word partners: which verb goes with which noun. noun | verb | English | example with [verb form] | verbs that do not fit
const PARTNERS = [
{id:"besprechung", name:"Besprechungen", tip:"Auf Deutsch hält man einen Vortrag und stellt eine Frage. Lerne Nomen und Verb immer zusammen.", words:`
eine Besprechung | leiten | to chair a meeting | Wer [leitet] heute die Besprechung? | tragen, treffen, erheben
das Wort | ergreifen | to begin to speak | Dann [ergriff] die Geschäftsführerin das Wort. | treffen, stellen, leisten
eine Frage | stellen | to ask a question | Darf ich dazu kurz eine Frage [stellen]? | machen, fragen, bitten
Protokoll | führen | to take the minutes | Wer kann heute Protokoll [führen]? | nehmen, stellen, treffen
einen Termin | vereinbaren | to arrange an appointment | Lassen Sie uns gleich einen Termin [vereinbaren]. | treffen, stellen, leisten
einen Vorschlag | machen | to make a suggestion | Darf ich einen Vorschlag [machen]? | tun, stellen, treffen
ein Thema | ansprechen | to raise a topic | Ich möchte noch ein anderes Thema [ansprechen]. | sprechen, reden, erheben
einen Punkt | klären | to clear up a point | Diesen Punkt müssen wir heute noch [klären]. | leisten, ergreifen, treffen
eine Pause | einlegen | to take a break | Wir sollten jetzt eine kurze Pause [einlegen]. | nehmen, stellen, treffen
einen Vortrag | halten | to give a talk | Am Montag [hält] sie einen Vortrag in Wien. | geben, sagen, tun`},
{id:"entscheidung", name:"Entscheidungen und Ziele", tip:"Das englische to make heißt oft nicht machen: Entscheidungen, Vorbereitungen und eine Wahl trifft man.", words:`
eine Entscheidung | treffen | to make a decision | Wir müssen bis Freitag eine Entscheidung [treffen]. | machen, nehmen, stellen
ein Ziel | erreichen | to reach a goal | Wir haben unser Ziel für dieses Jahr [erreicht]. | ankommen, leisten, ergreifen
Prioritäten | setzen | to set priorities | Bei so vielen Aufgaben muss man Prioritäten [setzen]. | legen, nehmen, treffen
Maßnahmen | ergreifen | to take measures | Die Firma [ergreift] Maßnahmen gegen den Personalmangel. | nehmen, machen, stellen
Verantwortung | übernehmen | to take responsibility | Sie [übernimmt] die Verantwortung für das neue Team. | nehmen, machen, ziehen
einen Plan | umsetzen | to put a plan into action | Diesen Plan können wir bis Mai [umsetzen]. | setzen, leisten, treffen
eine Wahl | treffen | to make a choice | Mit diesem Anbieter haben wir eine gute Wahl [getroffen]. | machen, nehmen, tun
Vorbereitungen | treffen | to make preparations | Für die Messe müssen wir noch viele Vorbereitungen [treffen]. | nehmen, stellen, ziehen
ein Ziel | verfolgen | to pursue a goal | Mit der neuen Strategie [verfolgen] wir zwei Ziele. | folgen, laufen, leisten
einen Entschluss | fassen | to make up one's mind | Nach langem Überlegen hat sie einen Entschluss [gefasst]. | nehmen, stellen, machen`},
{id:"projekt", name:"Projekte", tip:"Eine Frist setzt man, und wer sie nicht einhält, gerät in Verzug.", words:`
eine Frist | setzen | to set a deadline | Der Kunde hat uns eine Frist von zwei Wochen [gesetzt]. | treffen, leisten, ergreifen
eine Aufgabe | erledigen | to get a task done | Hast du die Aufgabe schon [erledigt]? | enden, treffen, ziehen
einen Auftrag | erteilen | to place an order, to commission | Der Kunde hat uns den Auftrag endlich [erteilt]. | stellen, treffen, sagen
Fortschritte | machen | to make progress | Das Projekt [macht] große Fortschritte. | gehen, nehmen, stellen
einen Beitrag | leisten | to make a contribution | Jeder kann einen Beitrag zum Erfolg [leisten]. | treffen, stellen, nehmen
in Verzug | geraten | to fall behind schedule | Wegen der Lieferprobleme sind wir in Verzug [geraten]. | fallen, gehen, laufen
etwas in Gang | setzen | to set something in motion | Ihr Vorschlag hat viele Veränderungen in Gang [gesetzt]. | stellen, ziehen, machen
ein Risiko | eingehen | to take a risk | Dieses Risiko wollen wir nicht [eingehen]. | nehmen, machen, gehen
einen Test | durchführen | to carry out a test | Vorher müssen wir noch einen Test [durchführen]. | führen, leisten, treffen
etwas zum Abschluss | bringen | to bring something to a conclusion | Wir wollen das Projekt im März zum Abschluss [bringen]. | nehmen, stellen, treffen`},
{id:"kunde", name:"Kunden und Verträge", tip:"Einen Antrag stellt man, eine Bestellung gibt man auf, und einen Vertrag schließt man ab.", words:`
einen Vertrag | abschließen | to conclude a contract | Wir haben den Vertrag gestern [abgeschlossen]. | treffen, leisten, erheben
ein Angebot | einholen | to get a quote | Wir sollten noch ein zweites Angebot [einholen]. | treffen, leisten, ergreifen
Kontakt | aufnehmen | to get in touch | Ich werde morgen mit der Kundin Kontakt [aufnehmen]. | nehmen, stellen, treffen
einen Antrag | stellen | to submit an application | Den Antrag können Sie online [stellen]. | treffen, geben, legen
einen Vertrag | kündigen | to terminate a contract | Wir mussten den Vertrag leider [kündigen]. | ankündigen, absagen, treffen
Rücksicht | nehmen | to show consideration | Bitte [nehmen] Sie Rücksicht auf die Kollegen. | geben, machen, stellen
eine Beschwerde | einreichen | to file a complaint | Der Kunde hat eine Beschwerde [eingereicht]. | treffen, leisten, ziehen
eine Bestellung | aufgeben | to place an order for goods | Ich möchte eine Bestellung [aufgeben]. | stellen, legen, treffen
Interesse | wecken | to spark interest | Die Anzeige hat das Interesse vieler Kunden [geweckt]. | aufstehen, stellen, leisten
zur Verfügung | stehen | to be available | Bei Fragen [stehe] ich Ihnen gern zur Verfügung. | sein, bleiben, gehen`},
{id:"geld", name:"Zahlen und Geld", tip:"Kosten sinken von allein, aber man senkt sie aktiv. Geld spart man, retten kann man nur Menschen, Tiere oder Dinge in Gefahr.", words:`
Kosten | senken | to cut costs | Wir müssen die Kosten um zehn Prozent [senken]. | schneiden, fallen, sinken
eine Rechnung | begleichen | to settle an invoice | Bitte [begleichen] Sie die Rechnung innerhalb von zwei Wochen. | leisten, treffen, gleichen
eine Zahlung | leisten | to make a payment | Der Kunde muss die erste Zahlung im Mai [leisten]. | treffen, stellen, geben
Gewinn | erzielen | to make a profit | Im letzten Quartal haben wir wieder Gewinn [erzielt]. | treffen, stellen, leisten
Verluste | machen | to make losses | Das Werk [macht] seit Jahren Verluste. | verlieren, nehmen, leisten
einen Kredit | aufnehmen | to take out a loan | Für die neue Halle mussten wir einen Kredit [aufnehmen]. | leihen, mitnehmen, stellen
das Budget | überschreiten | to exceed the budget | Wir dürfen das Budget nicht [überschreiten]. | überholen, überfahren, treten
Geld | sparen | to save money | Mit dem neuen System [sparen] wir viel Geld. | retten, schonen, bewahren
die Nachfrage | decken | to meet the demand | Wir können die Nachfrage kaum noch [decken]. | treffen, begegnen, leisten
einen Rabatt | gewähren | to grant a discount | Ab hundert Stück [gewähren] wir einen Rabatt. | leisten, treffen, stellen`},
{id:"problem", name:"Probleme und Lösungen", tip:"Einen Fehler macht man, aber Kritik übt man, und Konsequenzen zieht man.", words:`
ein Problem | lösen | to solve a problem | Das Problem haben wir in einer Stunde [gelöst]. | leisten, ergreifen, treffen
einen Fehler | machen | to make a mistake | Jeder [macht] mal einen Fehler. | tun, treffen, stellen
eine Lösung | finden | to find a solution | Gemeinsam werden wir eine Lösung [finden]. | treffen, stellen, ergreifen
Kritik | üben | to criticise | Viele Mitarbeiter [üben] Kritik an dem Plan. | machen, tun, stellen
eine Ausnahme | machen | to make an exception | Für Sie [machen] wir gern eine Ausnahme. | tun, treffen, stellen
Druck | ausüben | to put pressure on someone | Wir wollen keinen Druck auf Sie [ausüben]. | stellen, geben, treffen
eine Störung | beheben | to fix a fault | Die Techniker haben die Störung schnell [behoben]. | erheben, heben, leisten
eine Krise | überwinden | to overcome a crisis | Die Firma hat die Krise endlich [überwunden]. | übersetzen, überkommen, übertreffen
Konsequenzen | ziehen | to act on what happened | Aus diesem Fehler müssen wir Konsequenzen [ziehen]. | nehmen, machen, treffen
Schaden | anrichten | to cause damage | Der Virus hat großen Schaden [angerichtet]. | leisten, treffen, stellen`},
{id:"team", name:"Team und Karriere", tip:"Überstunden macht man, man arbeitet sie nicht. Ein Gespräch führt man.", words:`
eine Stelle | ausschreiben | to advertise a position | Wir haben die Stelle letzte Woche [ausgeschrieben]. | aufschreiben, verschreiben, leisten
Erfahrungen | sammeln | to gain experience | Im Ausland konnte sie viele Erfahrungen [sammeln]. | treffen, leisten, nehmen
Feedback | geben | to give feedback | Kannst du mir kurz Feedback [geben]? | machen, stellen, leisten
Überstunden | machen | to work overtime | Im Dezember mussten alle Überstunden [machen]. | arbeiten, tun, stellen
Karriere | machen | to have a successful career | Sie hat in der Firma schnell Karriere [gemacht]. | tun, gehen, nehmen
eine Ausbildung | abschließen | to complete a training programme | Er hat seine Ausbildung im Sommer [abgeschlossen]. | schließen, treffen, leisten
Hilfe | leisten | to provide help | Unser Team [leistet] bei Störungen schnelle Hilfe. | treffen, stellen, machen
Urlaub | nehmen | to take time off | Im August möchte ich zwei Wochen Urlaub [nehmen]. | holen, treffen, stellen
ein Team | leiten | to lead a team | Seit März [leitet] sie ein Team von acht Personen. | leisten, treffen, ergreifen
ein Gespräch | führen | to have a conversation | Wir haben ein sehr offenes Gespräch [geführt]. | machen, sprechen, treffen`},
{id:"meinung", name:"Meinung und Diskussion", tip:"Zu einem Thema nimmt man Stellung, und auf Qualität legt man Wert.", words:`
eine Meinung | vertreten | to hold a view | Sie [vertritt] eine ganz andere Meinung. | treten, stellen, treffen
Stellung | nehmen | to state one's position | Dazu möchte ich kurz Stellung [nehmen]. | machen, geben, halten
eine Rolle | spielen | to matter, to play a role | Der Preis [spielt] dabei eine große Rolle. | machen, leisten, treffen
ein Beispiel | nennen | to give an example | Können Sie ein konkretes Beispiel [nennen]? | heißen, stellen, treffen
einen Kompromiss | schließen | to reach a compromise | Am Ende haben wir einen Kompromiss [geschlossen]. | stellen, leisten, nehmen
Bedenken | äußern | to voice concerns | Einige Kollegen haben Bedenken [geäußert]. | sprechen, treffen, leisten
Eindruck | machen | to impress people | Ihre Präsentation hat großen Eindruck [gemacht]. | geben, stellen, nehmen
Vertrauen | aufbauen | to build trust | Vertrauen muss man langsam [aufbauen]. | bauen, stellen, treffen
Wert auf etwas | legen | to attach importance to something | Unsere Kunden [legen] viel Wert auf Qualität. | setzen, stellen, geben
ein Argument | vorbringen | to put forward an argument | Er hat ein gutes Argument [vorgebracht]. | treffen, leisten, ergreifen`}
];
PARTNERS.forEach((g, i) => {
  g.ids = g.words.trim().split("\n").map((line, n) => {
    const [noun, verb, en, ex, not] = line.split(" | "), id = "n-" + g.id + "-" + String(n + 1).padStart(2, "0"), w = noun + " " + verb;
    WORDS[id] = {id, partner: i, noun, verb, not: not.split(", "), w, en, de: "", ex, pair: [w, en]};
    return id;
  });
});
const PARTNER_IDS = PARTNERS.flatMap(g => g.ids);

// Speaking: someone says q, the learner answers out loud. goal: what the answer should do. m: a model answer.
const SPEAK = [
{id:"kollegen", name:"Mit Kollegen", level:"du", color:"#ff9a70", items:[
  ["Sabine", "Na, wie war dein Wochenende?", "Erzähl kurz etwas und frag zurück.", "Sehr schön, danke. Wir waren am See. Und wie war deins?"],
  ["Jonas", "Kannst du mir heute Nachmittag kurz mit der Präsentation helfen?", "Sag zu, aber nenne eine Uhrzeit.", "Ja, gern. Ab drei habe ich Zeit. Passt dir das?"],
  ["Mia", "Ich verstehe diese neue Software einfach nicht.", "Zeig Verständnis und biete Hilfe an.", "Das ging mir am Anfang genauso. Soll ich dir kurz zeigen, wie es geht?"],
  ["Jonas", "Warum warst du gestern nicht in der Besprechung?", "Entschuldige dich und nenne einen Grund.", "Tut mir leid, ich hatte einen Kundentermin. Was habe ich verpasst?"],
  ["Sabine", "Kommst du heute mit in die Kantine?", "Lehne freundlich ab und schlage morgen vor.", "Heute schaffe ich es leider nicht. Wollen wir morgen zusammen essen?"],
  ["Mia", "Der Drucker spinnt schon wieder. Hast du eine Idee?", "Mach einen Vorschlag.", "Schalte ihn mal aus und wieder ein. Sonst rufen wir die IT an."],
  ["Jonas", "Du wirkst heute ganz schön gestresst. Ist alles in Ordnung?", "Antworte ehrlich, aber locker.", "Ja, ich habe nur gerade viel um die Ohren. Danke, dass du fragst."],
  ["Sabine", "Was machst du eigentlich genau in deinem Team?", "Erkläre deine Arbeit in zwei Sätzen.", "Ich betreue unsere Kunden in Süddeutschland. Außerdem plane ich neue Projekte."]]},
{id:"kunden", name:"Mit Kunden", level:"Sie", color:"#7fe0d2", items:[
  ["Frau Okafor", "Wann können wir mit der Lieferung rechnen?", "Nenne einen Termin und biete ein Update an.", "Die Lieferung kommt voraussichtlich am Donnerstag. Ich gebe Ihnen sofort Bescheid, wenn sich etwas ändert."],
  ["Herr Brandt", "Ihr Angebot ist uns ehrlich gesagt zu teuer.", "Zeig Verständnis und frag nach dem Budget.", "Das kann ich verstehen. Darf ich fragen, welches Budget Sie eingeplant haben?"],
  ["Frau Okafor", "Die Ware ist beschädigt bei uns angekommen.", "Entschuldige dich und biete eine Lösung an.", "Das tut mir sehr leid. Wir schicken Ihnen heute noch Ersatz."],
  ["Herr Brandt", "Können Sie mir kurz erklären, was Ihr Produkt besser macht?", "Nenne einen Vorteil und ein Beispiel.", "Unser System spart Ihnen Zeit. Ein Kunde braucht für die Planung nur noch halb so lange."],
  ["Frau Okafor", "Ich warte seit drei Tagen auf eine Antwort von Ihnen.", "Entschuldige dich und sag, was du jetzt tust.", "Entschuldigen Sie bitte die Verzögerung. Ich kümmere mich jetzt sofort darum."],
  ["Herr Brandt", "Passt Ihnen der Termin am Montag noch?", "Verschiebe den Termin höflich.", "Leider ist mir etwas dazwischengekommen. Könnten wir den Termin auf Dienstag verschieben?"],
  ["Frau Okafor", "Wir überlegen noch, ob wir den Vertrag verlängern.", "Frag nach, was fehlt.", "Danke für Ihre Offenheit. Was müsste sich ändern, damit Sie bei uns bleiben?"],
  ["Herr Brandt", "Haben Sie gut zu uns gefunden?", "Bedank dich und mach etwas Small Talk.", "Ja, vielen Dank, Ihre Beschreibung war sehr gut. Sie haben hier ein wirklich schönes Büro."]]},
{id:"besprechung", name:"In der Besprechung", level:"Sie", color:"#cdb0f5", items:[
  ["Die Chefin", "Wie ist der aktuelle Stand in Ihrem Projekt?", "Berichte kurz: Was läuft, was fehlt?", "Wir liegen gut in der Zeit. Uns fehlt nur noch die Freigabe vom Einkauf."],
  ["Herr Lorenz", "Ich finde, wir sollten das Projekt stoppen.", "Widersprich höflich und nenne einen Grund.", "Das sehe ich etwas anders. Wir haben schon viel erreicht und sind fast fertig."],
  ["Die Chefin", "Schaffen Sie das bis Freitag?", "Sag ehrlich, dass es knapp wird, und mach einen Vorschlag.", "Bis Freitag wird es knapp. Bis Montag kann ich es Ihnen fest zusagen."],
  ["Frau Weber", "Was meinen Sie dazu?", "Sag deine Meinung und begründe sie.", "Ich halte den Vorschlag für sinnvoll, weil er uns viel Zeit spart."],
  ["Herr Lorenz", "Das haben wir doch schon immer so gemacht.", "Schlage freundlich einen Test vor.", "Das stimmt. Vielleicht probieren wir den neuen Weg erst einmal in einem kleinen Test aus."],
  ["Die Chefin", "Warum sind die Kosten so stark gestiegen?", "Nenne einen Grund und eine Maßnahme.", "Vor allem das Material ist teurer geworden. Wir holen gerade neue Angebote ein."],
  ["Frau Weber", "Entschuldigung, das habe ich nicht ganz verstanden.", "Erkläre deinen Punkt noch einmal einfacher.", "Kein Problem. Kurz gesagt: Wir brauchen eine Person mehr, sonst dauert es länger."],
  ["Die Chefin", "Gibt es sonst noch etwas?", "Sprich ein neues Thema an.", "Ja, ich möchte noch kurz den Urlaubsplan ansprechen. Da gibt es zwei Lücken im August."]]}
];
