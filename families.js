// Verb families: one base verb, many prefixes. One verb per line: verb | meaning | meaning …
// A meaning is: English = when to use it = example with [answer] ^prefixes that would also fit and must not be offered as wrong answers.
// The mark after the prefix says how the verb splits: - separable, _ inseparable, ~ both.
// Saved cards use the id f-<family>-<position>: only ever append lines. A verb that prefixes.js already has keeps its id from there.
const FAMILIES = [
{v:"tragen", en:"to carry; to wear", tip:"Stell dir ein Bild vor: Beim Eintragen kommt etwas in eine Liste, beim Auftragen auf eine Fläche und beim Vortragen vor ein Publikum.", verbs:`
ein-tragen | to enter, write down (in a list or form) = Etwas in eine Liste, ein Formular oder einen Kalender schreiben. = Alle Termine bitte in den Kalender [eintragen]. ^nach | to sign up (sich eintragen) = Sich selbst auf eine Liste setzen. = Für den Kurs kann man sich online [eintragen].
auf-tragen | to apply (cream, paint) = Creme, Farbe oder Lack auf eine Fläche geben. = Die Creme bitte dünn auf die Haut [auftragen]. | to instruct (someone to do something) = Jemandem eine Aufgabe geben. Eher formell. = Die Chefin hat mir [aufgetragen], alle Kunden anzurufen.
bei-tragen | to contribute = Einen Teil zu einem Ergebnis tun, immer mit „zu“. = Jeder kann etwas zum Erfolg des Projekts [beitragen].
vor-tragen | to present, put forward = Etwas vor Publikum sprechen oder ein Anliegen erklären. = Sie durfte ihre Idee vor der ganzen Geschäftsführung [vortragen].
nach-tragen | to add later = Fehlende Angaben später ergänzen. = Eine Zahl fehlte noch, die habe ich gestern [nachgetragen]. ^ein | to hold against (someone) = Jemandem lange böse sein. = Sie hat ihm den alten Streit noch jahrelang [nachgetragen].
ver_tragen | to tolerate (food, medicine) = Etwas essen oder nehmen können, ohne krank zu werden. = Viele Erwachsene [vertragen] keine Milch. | to get along, make up (sich vertragen) = Nicht streiten oder nach einem Streit wieder gut miteinander sein. = Nach dem Streit haben sich die beiden schnell wieder [vertragen].
über_tragen | to broadcast = Etwas live im Fernsehen oder im Internet zeigen. = Das Spiel wird live im Fernsehen [übertragen]. | to transfer, hand over (a task, rights) = Aufgaben, Rechte oder Daten an andere geben. = Man hat ihr die Leitung des Projekts [übertragen]. ^auf | to transmit (a disease) = Eine Krankheit weitergeben. = Zecken können gefährliche Krankheiten [übertragen].
er_tragen | to bear, endure = Etwas Unangenehmes aushalten. = Diese Schmerzen kann ich nicht länger [ertragen]. ^ver
be_tragen | to amount to = Eine Summe oder Menge ist genau so hoch. = Die Kosten [betragen] insgesamt 500 Euro.
aus-tragen | to deliver (newspapers) = Zeitungen oder Post zu den Häusern bringen. = Als Schüler hat er jeden Morgen Zeitungen [ausgetragen]. | to hold (a competition) = Ein Spiel oder Turnier durchführen. = Das Finale wird dieses Jahr in Köln [ausgetragen]. ^über`},
{v:"hören", en:"to hear; to listen to", tip:"zuhören tust du einer Person, anhören tust du dir eine Sache. Und aufhören hat mit den Ohren nichts mehr zu tun.", verbs:`
auf-hören | to stop = Etwas nicht weiter tun, mit „mit“ oder „zu“. = Kannst du bitte [aufhören], so laut zu telefonieren?
zu-hören | to listen (to someone) = Einer Person aufmerksam folgen, mit Dativ. = Du hast mir schon wieder nicht [zugehört]!
an-hören | to listen to (something) = Etwas bewusst und ganz hören, oft mit „sich“. = Ich habe mir Ihren Vorschlag in Ruhe [angehört]. | to sound (sich anhören) = Einen bestimmten Eindruck machen, wie „klingen“. = Der Plan hat sich zuerst sehr gut [angehört].
ab-hören | to wiretap, bug = Heimlich fremde Gespräche hören. = Der Geheimdienst hat jahrelang sein Telefon [abgehört]. | to check (voicemail) = Gespeicherte Nachrichten hören. = Ich muss noch meine Mailbox [abhören]. ^an
mit-hören | to listen in, overhear = Ein Gespräch hören, an dem man nicht teilnimmt. = Sprich leiser, hier können alle [mithören]! ^zu
über_hören | to miss, not hear = Etwas nicht hören, aus Versehen oder mit Absicht. = Das Klingeln muss ich bei dem Lärm [überhört] haben.
ver_hören | to interrogate = Die Polizei stellt offiziell Fragen. = Die Polizei hat den Verdächtigen zwei Stunden lang [verhört]. ^ab | to mishear (sich verhören) = Etwas falsch hören. = Fünfzig, nicht fünfzehn? Dann habe ich mich [verhört].
ge_hören | to belong to = Jemand besitzt etwas, mit Dativ. = Wem [gehört] dieser Koffer? | to be part of (gehören zu) = Ein Teil von etwas sein, mit „zu“. = Auch der Kundendienst [gehört] zu meinen Aufgaben.
sich um-hören | to ask around = Mehrere Leute nach Informationen fragen. = Ich kann mich im Team mal [umhören], ob jemand Zeit hat.
hin-hören | to listen closely = Genau auf ein Geräusch oder auf Worte achten. = Man muss genau [hinhören], um den Unterschied zu merken. ^zu`},
{v:"ziehen", en:"to pull; to move", tip:"Bei der Wohnung: einziehen geht hinein, ausziehen geht hinaus, umziehen geht von A nach B. Bei Kleidung: anziehen, ausziehen, sich umziehen.", verbs:`
um-ziehen | to move (to a new home or office) = Die Wohnung oder das Büro wechseln, mit „sein“. = Wir sind letztes Jahr nach Leipzig [umgezogen]. | to get changed (sich umziehen) = Andere Kleidung anziehen, mit „haben“. = Nach dem Sport muss ich mich noch schnell [umziehen]. ^an,aus
ein-ziehen | to move in = In eine neue Wohnung oder ein neues Büro kommen. = Das Haus ist fertig, im März können wir [einziehen]. ^um | to collect, debit (money) = Geld direkt vom Konto holen. = Der Beitrag wird jeden Monat automatisch von Ihrem Konto [eingezogen]. ^ab
aus-ziehen | to move out = Eine Wohnung für immer verlassen. = Mit 19 ist sie bei ihren Eltern [ausgezogen]. ^ein | to take off (clothes) = Kleidung vom Körper nehmen. = Die nassen Schuhe bitte vor der Tür [ausziehen]. ^an
an-ziehen | to put on (clothes) = Kleidung an den Körper nehmen. = Es ist kalt, du solltest eine Jacke [anziehen]. ^aus,über | to attract = Menschen oder Dinge zu sich holen. = Das Festival soll viele Touristen [anziehen]. | to rise (prices) = Preise oder Kurse steigen. = Die Ölpreise haben zuletzt deutlich [angezogen].
ab-ziehen | to deduct = Einen Betrag wegnehmen. = Vom Gehalt werden noch Steuern [abgezogen]. ^ein | to peel off = Etwas von einer Fläche ziehen. = Vor dem Einbau müssen Sie die Folie [abziehen].
vor-ziehen | to prefer = Etwas lieber mögen oder wählen. = Einer E-Mail würde ich ein persönliches Gespräch [vorziehen]. | to bring forward = Etwas früher machen als geplant. = Können wir den Termin von Freitag auf Montag [vorziehen]?
er_ziehen | to bring up, raise = Kinder auf das Leben vorbereiten. = Sie hat ihre drei Kinder allein [erzogen].
über_ziehen | to overdraw (an account) = Mehr Geld ausgeben, als auf dem Konto ist. = Ich habe mein Konto um 200 Euro [überzogen]. | to run over (time) = Länger brauchen als geplant. = Der Redner hat seine Zeit um zehn Minuten [überzogen].
be_ziehen | to refer to (sich beziehen auf) = Auf etwas hinweisen, wichtig in E-Mails. = Ich möchte mich auf Ihre E-Mail vom Montag [beziehen]. | to get, source (goods, benefits) = Etwas regelmäßig bekommen oder kaufen. = Wir [beziehen] unseren Strom von einem lokalen Anbieter.
ent_ziehen | to take away, revoke = Jemandem ein Recht nehmen. = Nach dem Unfall wurde ihm die Fahrerlaubnis [entzogen].
zurück-ziehen | to withdraw = Einen Antrag oder ein Angebot nicht weiter verfolgen. = Der Bewerber hat seine Bewerbung leider [zurückgezogen]. | to retreat, be alone (sich zurückziehen) = Ruhe suchen und allein sein wollen. = Nach der Arbeit will sie sich erst einmal in ihr Zimmer [zurückziehen].
durch-ziehen | to go through with = Etwas trotz Schwierigkeiten zu Ende bringen. Umgangssprachlich. = Wir haben angefangen, jetzt müssen wir das auch [durchziehen].`},
{v:"nehmen", en:"to take", tip:"abnehmen und zunehmen sind Gegenteile, bei Zahlen und beim Gewicht. annehmen hat zwei Seiten: ein Angebot annehmen oder etwas nur vermuten.", verbs:`
an-nehmen | to accept = Ja sagen zu einem Angebot oder Geschenk. = Danke, Ihr Angebot möchte ich gern [annehmen]. | to assume = Etwas glauben, ohne es sicher zu wissen. = Ich habe [angenommen], dass du schon Bescheid weißt.
ab-nehmen | to decrease = Weniger werden. = Seit wir besser prüfen, hat die Zahl der Fehler [abgenommen]. ^zu | to lose weight = Leichter werden. = Er isst kaum noch Zucker und hat fünf Kilo [abgenommen]. ^zu | to take off someone's hands = Eine Arbeit für jemanden machen, mit Dativ. = Du hast so viel zu tun. Kann ich dir etwas [abnehmen]?
zu-nehmen | to increase = Mehr werden. = Der Verkehr hat stark [zugenommen], die Straßen sind jeden Tag voll. ^ab | to put on weight = Schwerer werden. = Die Hose ist zu eng, ich habe wohl [zugenommen]. ^ab
auf-nehmen | to record = Ton oder Bild speichern. = Das Gespräch wird zur Kontrolle auf Video [aufgenommen]. | to take out (a loan) = Geld von der Bank leihen. = Für das Haus mussten wir einen Kredit [aufnehmen]. | to get in (touch) = Eine Verbindung beginnen: Kontakt aufnehmen. = Ich werde mit dem Kunden Kontakt [aufnehmen].
ein-nehmen | to take (medicine) = Ein Medikament schlucken. = Die Tabletten bitte nach dem Essen [einnehmen]. | to take in, earn (money) = Geld bekommen, das Gegenteil von ausgeben. = Beim Sommerfest hat der Verein 2.000 Euro [eingenommen].
über_nehmen | to take over = Eine Aufgabe, ein Amt oder eine Firma bekommen und weiterführen. = Ab Mai soll sie die Leitung der Abteilung [übernehmen]. | to cover (costs) = Etwas für andere bezahlen. = Die Reisekosten werden von der Firma [übernommen].
unter_nehmen | to do (an activity) = Etwas Schönes machen, meist mit anderen. = Am Wochenende wollen wir etwas mit Freunden [unternehmen]. | to do something about = Handeln, um ein Problem zu lösen. = Gegen den Lärm müssen wir endlich etwas [unternehmen].
sich vor-nehmen | to resolve, plan to do = Einen festen Plan für sich selbst machen. = Für das neue Jahr habe ich mir viel [vorgenommen].
teil-nehmen | to take part = Bei etwas dabei sein, mit „an“. = An der Schulung haben 20 Personen [teilgenommen].
sich be_nehmen | to behave = Sich gegenüber anderen gut oder schlecht zeigen. = Die Kinder haben sich im Restaurant gut [benommen].
ent_nehmen | to take from, gather from = Eine Information in einem Text finden, mit Dativ. Formell. = Die genauen Zeiten können Sie dem Anhang [entnehmen].`},
{v:"stellen", en:"to put (upright), place", tip:"einstellen hat drei Leben: Leute einstellen, ein Gerät einstellen und eine Produktion einstellen. Schau immer auf das Objekt.", verbs:`
vor-stellen | to introduce, present = Jemanden oder etwas bekannt machen. = Darf ich Ihnen unsere neue Kollegin [vorstellen]? | to imagine (sich etwas vorstellen) = Ein Bild im Kopf haben, mit „sich“ im Dativ. = Ein Leben ohne Internet kann ich mir kaum [vorstellen].
ein-stellen | to hire = Jemandem eine Stelle geben. = Wir möchten im Herbst zwei neue Mitarbeiter [einstellen]. ^an | to adjust, set = Ein Gerät richtig regeln. = Den Stuhl kann man auf die richtige Höhe [einstellen]. | to discontinue = Mit etwas ganz aufhören. = Weil niemand mehr kauft, wurde die Produktion [eingestellt]. ^um
an-stellen | to employ (on a contract) = Jemanden als Mitarbeiter haben, meist „angestellt sein“. = Sie ist seit fünf Jahren fest bei uns [angestellt]. ^ein | to switch on = Ein Gerät in Betrieb setzen. = Mir ist kalt, kannst du die Heizung [anstellen]? ^ein,ab | to queue (sich anstellen) = In einer Reihe warten. = An der Kasse muss man sich hinten [anstellen].
ab-stellen | to switch off = Ein Gerät stoppen. = Im Tunnel sollten Sie bei Stau den Motor [abstellen]. ^an | to park, put down = Etwas an einen Platz stellen und dort lassen. = Fahrräder bitte nur im Hof [abstellen]. ^auf
aus-stellen | to issue (a document) = Ein offizielles Papier schreiben. = Können Sie mir bitte eine Quittung [ausstellen]? ^er | to exhibit = Etwas öffentlich zeigen. = Das Museum will ihre Bilder ab Mai [ausstellen].
be_stellen | to order = Sagen, dass man etwas kaufen oder essen möchte. = Haben Sie schon etwas zu trinken [bestellt]?
er_stellen | to create, draw up = Ein Dokument oder einen Plan machen. = Können Sie mir bis Freitag einen kurzen Bericht [erstellen]?
fest-stellen | to notice, find = Etwas durch Prüfen oder Beobachten erkennen. = Bei der Kontrolle haben wir einen Fehler [festgestellt].
her-stellen | to manufacture = Waren produzieren. = Die Firma will künftig nur noch Elektroautos [herstellen]. ^be,vor,aus | to establish (a connection) = Eine Verbindung möglich machen. = Der Computer kann keine Verbindung zum Server [herstellen].
um-stellen | to switch over = Zu einem neuen System wechseln, mit „auf“. = Im Januar haben wir auf eine neue Software [umgestellt]. | to rearrange (furniture) = Etwas an einen anderen Platz stellen. = Das Sofa stand im Weg, deshalb haben wir die Möbel [umgestellt].
auf-stellen | to draw up (a plan, rules) = Einen Plan, eine Liste oder Regeln machen. = Für das Projekt müssen wir klare Regeln [aufstellen]. ^er | to set up = Etwas hinstellen, damit man es benutzen kann. = Vor dem Vortrag müssen wir noch 50 Stühle [aufstellen]. ^um,ab,be
zu-stellen | to deliver (post) = Post oder Pakete nach Hause bringen. Offiziell. = Der Postbote konnte das Paket nicht [zustellen]. ^ab`},
{v:"geben", en:"to give", tip:"Bei Geld: ausgeben heißt bezahlen. Bei Daten: eingeben am Computer, angeben im Formular. Bei Streit: nachgeben oder aufgeben.", verbs:`
auf-geben | to give up = Mit etwas aufhören, weil es zu schwer ist. = Der Weg ist steil, aber wir wollen nicht [aufgeben]. ^nach | to post, place (a parcel, an order) = Ein Paket, eine Bestellung oder eine Anzeige offiziell abschicken. = Sie können Ihre Bestellung auch telefonisch [aufgeben]. ^ab,weiter
ab-geben | to hand in = Etwas zu der Stelle bringen, die es bekommen soll. = Den Schlüssel müssen Sie am Empfang [abgeben]. | to submit, make (an offer, a statement) = Etwas offiziell sagen oder einreichen. = Drei Firmen haben ein Angebot [abgegeben].
aus-geben | to spend = Geld bezahlen, mit „für“. = Für Bücher habe ich dieses Jahr viel Geld [ausgegeben]. | to treat (someone to a drink) = Für andere bezahlen, zum Beispiel im Café. = Zum Geburtstag hat sie uns allen ein Eis [ausgegeben].
ein-geben | to enter (data) = Daten in ein Gerät schreiben. = Zum Anmelden müssen Sie Ihr Passwort in den Computer [eingeben].
an-geben | to state, provide = Eine Information nennen. = Im Formular müssen Sie auch Ihre Telefonnummer [angeben]. ^ein | to show off = Zeigen, wie toll man ist, mit „mit“. = Mit seinem teuren Auto will er doch nur [angeben].
zu-geben | to admit = Sagen, dass etwas Unangenehmes stimmt. = Ich muss [zugeben], dass ich den Termin vergessen habe.
nach-geben | to give in = Nicht weiter Nein sagen. = Die Kinder bettelten so lange, bis die Eltern [nachgaben]. ^auf
über_geben | to hand over = Etwas persönlich oder offiziell weiterreichen. = Vor dem Urlaub habe ich das Projekt an meine Kollegin [übergeben]. ^ab,weiter | to be sick, vomit (sich übergeben) = Essen kommt wieder heraus. = Auf dem Schiff war ihm so schlecht, dass er sich [übergeben] musste.
ver_geben | to award, give away = Etwas an jemanden geben: einen Auftrag, einen Platz. = Leider sind alle Plätze schon [vergeben]. | to forgive = Jemandem nicht mehr böse sein, wie „verzeihen“. = Er hat sich entschuldigt, und sie hat ihm [vergeben].
er_geben | to show, produce (a result) = Etwas kommt als Ergebnis heraus. = Die Umfrage hat [ergeben], dass die meisten Kunden zufrieden sind.
weiter-geben | to pass on = Eine Nachricht oder Sache an die nächste Person geben. = Ich werde Ihre Nachricht gleich an den Chef [weitergeben]. ^über,ab`},
{v:"kommen", en:"to come", tip:"auskommen und zurechtkommen sind fast gleich: auskommen mit Menschen oder mit Geld, zurechtkommen mit Aufgaben und Situationen.", verbs:`
an-kommen | to arrive = Das Ziel einer Reise erreichen. = Der Zug soll um acht Uhr in Wien [ankommen]. | to go down well = Anderen gefallen, mit „bei“. = Die Präsentation ist beim Kunden sehr gut [angekommen]. | to depend on (ankommen auf) = Etwas ist entscheidend: Es kommt auf das Wetter an. = Bei der Feier wird es auf das Wetter [ankommen].
mit-kommen | to come along = Mit anderen zusammen gehen. = Wir gehen jetzt essen, möchtest du [mitkommen]? ^nach,vorbei | to keep up = So schnell sein oder verstehen wie die anderen. = Er spricht so schnell, dass niemand [mitkommt].
vor-kommen | to happen = Es passiert, manchmal oder oft. = So ein Fehler darf nicht noch einmal [vorkommen]. ^dazwischen | to seem (to someone) = Einen Eindruck machen, mit Dativ. = Die Stimme ist mir sofort bekannt [vorgekommen].
aus-kommen | to get along (with someone) = Keinen Streit haben, mit „mit“. = Mit meinen Nachbarn bin ich immer gut [ausgekommen]. ^zurecht | to get by (on an amount) = Genug haben, mit „mit“. = Mit 50 Euro in der Woche kann man kaum [auskommen]. ^zurecht
ent_kommen | to escape = Einer Gefahr oder Person entfliehen, mit Dativ. = Der Dieb konnte der Polizei [entkommen].
zurecht-kommen | to cope, manage = Eine Aufgabe oder Situation ohne Hilfe schaffen. = Keine Sorge, mit der neuen Software werde ich gut [zurechtkommen]. ^aus,voran
um-kommen | to be killed (in an accident) = Durch ein Unglück sterben. = Bei dem Unglück sind drei Menschen [umgekommen].
dazwischen-kommen | to come up (unexpectedly) = Etwas Unerwartetes stört den Plan. = Ich muss leider absagen, mir ist etwas [dazwischengekommen].
voran-kommen | to make progress = Dem Ziel näher kommen. = Mit dem Umbau sind wir diese Woche gut [vorangekommen]. ^zurecht
vorbei-kommen | to drop by = Jemanden kurz besuchen. = Du kannst morgen gern kurz in meinem Büro [vorbeikommen].
nach-kommen | to come later, follow = Später kommen als die anderen. = Geht ruhig schon los, ich werde in zehn Minuten [nachkommen]. ^mit,an,vorbei | to comply with, fulfil = Tun, was man tun muss, mit Dativ. Formell. = Die Firma muss ihren Pflichten [nachkommen].`},
{v:"gehen", en:"to go, walk", tip:"Die Präposition verrät die Bedeutung: ausgehen von = vermuten, eingehen auf = antworten, umgehen mit = behandeln.", verbs:`
aus-gehen | to go out = Abends etwas mit anderen unternehmen. = Am Samstag wollen wir mit Freunden [ausgehen]. | to run out = Etwas ist verbraucht, mit Dativ der Person. = Mir ist leider das Geld [ausgegangen]. | to assume (ausgehen von) = Etwas für wahr oder wahrscheinlich halten. = Wir können davon [ausgehen], dass alle kommen.
ein-gehen | to go into, respond to (eingehen auf) = Sich mit einer Frage oder einem Thema beschäftigen. = Auf diese Frage möchte ich später genauer [eingehen]. | to come in, be received = Post, Geld oder Bestellungen kommen an. = Ihre Bestellung ist heute bei uns [eingegangen]. | to shrink = Kleidung wird beim Waschen kleiner. = Mein Pullover ist in der Waschmaschine [eingegangen].
vor-gehen | to proceed = Planvoll handeln, Schritt für Schritt. = Bei so einem Problem muss man systematisch [vorgehen]. ^um
um~gehen | to deal with (umgehen mit) = Jemanden oder etwas auf eine bestimmte Art behandeln. Trennbar: Sie geht gut damit um. = Sie kann sehr gut mit schwierigen Kunden [umgehen]. | to bypass, avoid = Einem Problem oder einer Regel ausweichen. Nicht trennbar: Er umgeht die Regel. = Mit diesem Trick kann man das Problem [umgehen].
über_gehen | to pass over, ignore = Jemanden oder etwas mit Absicht nicht beachten. = Bei der Beförderung wurde sie leider wieder [übergangen].
unter-gehen | to sink; to set (sun) = Unter dem Wasser oder am Horizont verschwinden. = Das Schiff ist im Sturm [untergegangen]. | to get lost (in the noise) = Nicht beachtet werden, weil anderes lauter ist. = Dein Vorschlag ist in der Diskussion leider [untergegangen].
ver_gehen | to pass (time) = Zeit läuft vorbei. = Im Urlaub ist die Zeit viel zu schnell [vergangen].
be_gehen | to commit (a crime, a mistake) = Eine Straftat oder einen schweren Fehler machen. = Er hat einen schweren Fehler [begangen].
nach-gehen | to look into = Etwas genauer untersuchen, mit Dativ. = Diesem Hinweis müssen wir unbedingt [nachgehen]. | to be slow (clock) = Eine Uhr zeigt zu wenig an. = Es ist schon zwölf? Dann muss meine Uhr [nachgehen]. ^vor
schief-gehen | to go wrong = Etwas klappt gar nicht. = Bei der ersten Präsentation ist alles [schiefgegangen].
ent_gehen | to escape one's notice = Man bemerkt etwas nicht, mit Dativ. = Dieser Tippfehler ist mir leider völlig [entgangen].
los-gehen | to start = Etwas beginnt. Umgangssprachlich. = Sind alle da? Dann kann es ja [losgehen].`},
{v:"halten", en:"to hold; to stop", tip:"behalten heißt: etwas bleibt bei dir. erhalten heißt: du bekommst etwas. enthalten heißt: etwas ist darin.", verbs:`
an-halten | to stop (moving) = Nicht weiterfahren oder jemanden stoppen. = An der roten Ampel müssen alle Autos [anhalten]. | to last, continue = Etwas dauert noch weiter an. = Das schöne Wetter soll noch bis Sonntag [anhalten]. ^durch
auf-halten | to hold up, delay = Jemandem die Zeit nehmen. = Sie haben es eilig, ich will Sie nicht länger [aufhalten]. ^ab | to stay, be (sich aufhalten) = Eine Zeit lang an einem Ort sein. = Im Lager dürfen sich nur Mitarbeiter [aufhalten].
aus-halten | to stand, bear = Etwas Schwieriges ertragen. = Diese Hitze kann doch niemand [aushalten]! ^ab,auf
be_halten | to keep = Etwas nicht zurückgeben. = Danke, das Wechselgeld können Sie [behalten].
ein-halten | to meet, keep to (a deadline, rules) = Tun, was vereinbart oder vorgeschrieben ist. = Wenn alle mitarbeiten, können wir die Frist [einhalten].
er_halten | to receive = Bekommen, aber formeller. = Vielen Dank, wir haben Ihre Rechnung [erhalten]. ^be | to preserve = Dafür sorgen, dass etwas bleibt. = Das alte Rathaus steht unter Schutz und soll [erhalten] bleiben. ^be
ent_halten | to contain = Etwas ist darin. = Dieses Getränk soll keinen Zucker [enthalten]. | to abstain (sich enthalten) = Bei einer Wahl weder Ja noch Nein sagen. = Drei waren dafür, zwei haben sich [enthalten].
fest-halten | to hold on = Etwas mit der Hand nicht loslassen, auch mit „sich“. = Im Bus sollte man sich gut [festhalten]. | to put on record = Etwas aufschreiben, damit es klar ist. = Diese Punkte sollten wir im Protokoll [festhalten].
durch-halten | to hold out, keep going = Trotz Schwierigkeiten nicht aufhören. = Nur noch zwei Kilometer, wir müssen [durchhalten]! ^an,aus
unter_halten | to chat (sich unterhalten) = Mit jemandem locker reden. = Auf der Feier haben wir uns lange über Musik [unterhalten]. | to entertain = Dafür sorgen, dass andere Spaß haben. = Der Clown hat die Kinder eine Stunde lang [unterhalten].
ab-halten | to keep from = Machen, dass jemand etwas nicht tut, mit „von“. = Der Regen soll uns nicht vom Wandern [abhalten]. | to hold (a meeting) = Eine Veranstaltung durchführen. Formell. = Die Versammlung wird einmal im Jahr [abgehalten].
sich ver_halten | to behave, act = Auf eine bestimmte Art handeln. = Bei einem Alarm sollten Sie sich ruhig [verhalten].
sich zurück-halten | to hold back = Wenig sagen oder tun. = In der Diskussion hat sie sich zuerst [zurückgehalten]. ^ent`},
{v:"machen", en:"to make, do", tip:"ausmachen kann ein Gerät, ein Termin oder ein Gefühl sein: das Licht ausmachen, einen Termin ausmachen, das macht mir nichts aus.", verbs:`
aus-machen | to switch off = Ein Gerät oder Licht ausschalten. = Wer als Letzter geht, muss das Licht [ausmachen]. | to arrange (a time) = Etwas gemeinsam festlegen. = Mit dem Zahnarzt habe ich einen Termin für Montag [ausgemacht]. ^ab | to bother, mind = Jemanden stören, mit Dativ: Das macht mir nichts aus. = Das lange Warten hat mir nichts [ausgemacht].
an-machen | to switch on = Ein Gerät oder Licht einschalten. = Hier ist es dunkel, soll ich das Licht [anmachen]? ^aus
auf-machen | to open = Eine Tür, ein Fenster oder ein Geschäft öffnen. = Es ist so heiß, kannst du das Fenster [aufmachen]? ^zu
zu-machen | to close = Eine Tür, ein Fenster oder ein Geschäft schließen. = Mir ist kalt, kannst du das Fenster [zumachen]? ^auf
ab-machen | to agree (on something) = Gemeinsam etwas entscheiden. = Wir hatten doch [abgemacht], dass du mich anrufst. ^aus | to take off, remove = Etwas entfernen, das fest war. = Bei Geschenken sollte man das Preisschild [abmachen].
mit-machen | to join in = Bei etwas dabei sein. = Wir gründen eine Laufgruppe, willst du [mitmachen]?
nach-machen | to copy, imitate = Das Gleiche tun wie jemand anders. = Kleine Kinder wollen alles [nachmachen], was sie sehen. ^mit,kaputt
durch-machen | to go through (hard times) = Eine schwere Zeit erleben. = Nach der Scheidung hat er viel [durchgemacht].
weiter-machen | to carry on = Nicht aufhören oder nach einer Pause wieder anfangen. = Nach der Pause können wir mit Punkt drei [weitermachen].
vor-machen | to show (how to do something) = Etwas zeigen, damit andere es lernen. = Ich kann es dir einmal [vormachen], dann versuchst du es selbst. ^nach | to fool, kid = Jemanden täuschen, mit Dativ. = Mir kannst du nichts [vormachen], ich kenne die Wahrheit.
kaputt-machen | to break = Etwas so behandeln, dass es nicht mehr funktioniert. = Er hat aus Versehen den Drucker [kaputtgemacht]. ^aus,an,auf,zu
ver_machen | to leave (in a will) = Etwas nach dem Tod jemandem geben. = Seine Tante hat ihm ihr ganzes Geld [vermacht].`},
{v:"sprechen", en:"to speak", tip:"Ein Thema ansprechen heißt: damit anfangen. Es besprechen heißt: länger darüber reden. Es absprechen heißt: sich einigen.", verbs:`
an-sprechen | to bring up (a topic) = Mit einem Thema anfangen. = Niemand traut sich, das Problem beim Chef [anzusprechen]. | to speak to, approach = Mit einer fremden Person zu reden beginnen. = Auf der Messe hat mich ein Kunde einfach [angesprochen]. | to appeal to = Jemandem gefallen, jemanden interessieren. = Die neue Werbung soll vor allem junge Leute [ansprechen].
ab-sprechen | to agree, coordinate (with someone) = Sich über einen Plan einigen, mit „mit“. = Den Urlaub müssen Sie mit Ihren Kollegen [absprechen]. ^be
aus-sprechen | to pronounce = Ein Wort laut richtig sagen. = Wie wird dieser Name richtig [ausgesprochen]? | to finish speaking = Bis zum Ende reden: jemanden aussprechen lassen. = Bitte lassen Sie mich erst [aussprechen].
be_sprechen | to discuss = Über ein Thema reden, um es zu klären. = In der Sitzung haben wir drei Punkte ausführlich [besprochen]. ^an,ab
ent_sprechen | to match, meet (expectations) = Genau passen, mit Dativ. = Das Hotel hat nicht unseren Erwartungen [entsprochen]. ^wider
ver_sprechen | to promise = Fest zusagen, dass man etwas tut. = Du hast mir doch [versprochen], pünktlich zu sein!
sich ver_sprechen | to misspeak = Aus Versehen etwas Falsches sagen. = Ich meinte Dienstag, da habe ich mich [versprochen].
wider_sprechen | to contradict = Sagen, dass etwas nicht stimmt, mit Dativ. = In diesem Punkt muss ich Ihnen leider [widersprechen].
frei-sprechen | to acquit = Ein Gericht sagt: nicht schuldig. = Das Gericht hat den Angeklagten [freigesprochen].
nach-sprechen | to repeat (after someone) = Wiederholen, was jemand sagt. = Im Kurs hören wir einen Satz und müssen ihn dann [nachsprechen]. ^aus,be`},
{v:"setzen", en:"to set, put; (sich) to sit down", tip:"umsetzen heißt: aus einem Plan wird Wirklichkeit. durchsetzen heißt: Du schaffst es gegen Widerstand.", verbs:`
um-setzen | to implement = Einen Plan oder eine Idee in die Praxis bringen. = Gute Ideen haben wir genug, jetzt müssen wir sie [umsetzen]. ^durch,fort,ein
durch-setzen | to push through = Etwas gegen Widerstand erreichen. = Gegen den Willen aller Kollegen konnte er seinen Plan [durchsetzen]. ^um,fort
ein-setzen | to use, deploy = Etwas für eine Aufgabe benutzen. = In der Fabrik wollen wir mehr Roboter [einsetzen]. | to stand up for (sich einsetzen für) = Für jemanden oder etwas kämpfen. = Sie hat sich immer für den Umweltschutz [eingesetzt].
ab-setzen | to drop off = Jemanden mit dem Auto zu einem Ort bringen. = Kannst du mich auf dem Weg am Bahnhof [absetzen]? | to deduct (from tax) = Kosten bei der Steuer abziehen. = Das Arbeitszimmer kann man von der Steuer [absetzen]. | to take off (a hat, glasses) = Etwas vom Kopf nehmen. = Beim Betreten der Kirche hat er den Hut [abgesetzt]. ^auf
auf-setzen | to put on (a hat, glasses) = Etwas auf den Kopf oder die Nase setzen. = Zum Lesen muss ich meine Brille [aufsetzen]. ^ab | to draft (a contract, letter) = Einen offiziellen Text schreiben. = Der Anwalt hat schon einen Vertrag [aufgesetzt].
be_setzen | to fill (a post) = Jemanden für eine Stelle finden. = Die freie Stelle konnten wir schnell [besetzen]. | to occupy = Einen Platz belegen, meist „besetzt sein“. = Alle Tische am Fenster sind leider [besetzt].
er_setzen | to replace = Etwas Neues an die Stelle des Alten setzen. = Den kaputten Bildschirm müssen wir [ersetzen]. | to reimburse, pay for (damage) = Kosten oder einen Schaden bezahlen. = Die Versicherung wird Ihnen den Schaden [ersetzen].
fort-setzen | to continue = Nach einer Pause weitermachen. Eher formell. = Nach dem Mittagessen wurde die Sitzung [fortgesetzt].
voraus-setzen | to require, take for granted = Etwas muss schon da sein. = Für diese Stelle werden gute Englischkenntnisse [vorausgesetzt].
über_setzen | to translate = Einen Text in eine andere Sprache bringen. = Können Sie den Vertrag ins Englische [übersetzen]?
ver_setzen | to transfer (staff) = Jemandem einen anderen Arbeitsort geben. = Zum 1. Mai wird sie in die Filiale nach Bonn [versetzt]. ^ein | to stand up (a date) = Nicht zu einer Verabredung kommen. = Er kam einfach nicht, er hat mich [versetzt]!
sich zusammen-setzen | to sit down together = Sich treffen, um etwas zu besprechen. = Wir sollten uns morgen kurz [zusammensetzen].
sich wider_setzen | to oppose, resist = Etwas nicht akzeptieren, mit Dativ. Formell. = Einem Befehl darf sich hier niemand [widersetzen].`},
{v:"legen", en:"to lay, put (flat)", tip:"anlegen und ablegen sind keine Gegenteile: Geld oder eine Akte legst du an, Papiere oder eine Prüfung legst du ab.", verbs:`
an-legen | to invest = Geld so benutzen, dass es mehr wird. = Sie möchte ihr Geld lieber sicher [anlegen]. | to create (a file, a list) = Etwas neu beginnen: eine Akte, eine Datei, ein Konto. = Für jeden neuen Kunden müssen wir eine Akte [anlegen].
ab-legen | to file = Papiere oder Dateien an ihren Platz bringen. = Die bezahlten Rechnungen bitte im blauen Ordner [ablegen]. | to take (an exam) = Eine Prüfung machen. Formell. = Im Mai möchte sie die Prüfung [ablegen].
auf-legen | to hang up (the phone) = Ein Telefongespräch beenden. = Sie war so wütend, dass sie einfach [aufgelegt] hat.
be_legen | to prove, document = Mit Papieren oder Daten zeigen, dass etwas stimmt. = Können Sie die Ausgaben mit Quittungen [belegen]? | to attend, enrol in (a course) = Sich für einen Kurs anmelden und hingehen. = Im Herbst möchte ich einen Spanischkurs [belegen].
fest-legen | to set, define = Etwas verbindlich entscheiden. = Den genauen Preis müssen wir noch gemeinsam [festlegen].
sich hin-legen | to lie down = Sich kurz ins Bett oder aufs Sofa legen. = Mir ist schwindlig, ich muss mich kurz [hinlegen].
über_legen | to think about, consider = Nachdenken, bevor man entscheidet, oft mit „sich“. = Das muss ich mir noch in Ruhe [überlegen].
ver_legen | to misplace = Etwas nicht mehr finden, weil man es irgendwohin gelegt hat. = Hast du meine Brille gesehen? Ich habe sie [verlegt]. | to move (to another date) = Einen Termin auf einen anderen Tag setzen. = Das Treffen wurde von Dienstag auf Donnerstag [verlegt].
vor-legen | to submit, present (a document) = Jemandem ein Dokument zur Prüfung zeigen. = An der Grenze mussten alle ihren Pass [vorlegen].
sich zu-legen | to get oneself, buy = Etwas für sich kaufen. Umgangssprachlich. = Er hat sich letzte Woche einen Hund [zugelegt].
zer_legen | to take apart = Etwas in seine Teile trennen. = Für den Umzug müssen wir den Schrank [zerlegen].
wider_legen | to disprove = Zeigen, dass etwas falsch ist. = Die neue Studie hat die alte Theorie [widerlegt]. ^be`},
{v:"schreiben", en:"to write", tip:"Das kleine Wort „sich“ macht den Unterschied: Der Arzt verschreibt Tabletten, aber wer sich verschreibt, macht einen Fehler.", verbs:`
auf-schreiben | to write down, note = Etwas notieren, damit man es nicht vergisst. = Das vergesse ich sonst, das muss ich mir [aufschreiben].
ab-schreiben | to copy (from someone) = Einen fremden Text übernehmen, mit „von“. = In der Prüfung hat er von seinem Nachbarn [abgeschrieben]. | to write off = Den Wert einer Sache über Jahre verteilen. = Die neuen Computer kann die Firma über drei Jahre [abschreiben].
an-schreiben | to write to, contact = Jemandem eine Nachricht schicken, mit Akkusativ. = Wegen der Umfrage haben wir alle Kunden per E-Mail [angeschrieben].
aus-schreiben | to advertise (a job), invite bids = Eine Stelle oder einen Auftrag öffentlich anbieten. = Die Stelle wurde gestern im Internet [ausgeschrieben]. | to write out in full = Ein Wort nicht abkürzen. = Abkürzungen sollten Sie im Brief immer [ausschreiben].
be_schreiben | to describe = Sagen, wie etwas aussieht oder ist. = Können Sie den Mann etwas genauer [beschreiben]?
unter_schreiben | to sign = Den eigenen Namen unter einen Text setzen. = Beide Seiten haben den Vertrag [unterschrieben].
vor-schreiben | to require, stipulate = Als Regel sagen, was man tun muss. = Auf der Baustelle ist ein Helm [vorgeschrieben].
ver_schreiben | to prescribe = Ein Arzt gibt ein Rezept. = Die Ärztin hat mir ein starkes Medikament [verschrieben]. ^auf | to make a typo (sich verschreiben) = Aus Versehen etwas falsch schreiben. = Meyer mit y, nicht mit i. Da habe ich mich [verschrieben].
sich ein-schreiben | to enrol (at university) = Sich offiziell anmelden, vor allem an der Universität. = Sie hat sich an der Universität für Chemie [eingeschrieben].
mit-schreiben | to take notes = Notizen machen, während jemand spricht. = Sie redet so schnell, dass niemand [mitschreiben] kann.
um-schreiben | to rewrite = Einen Text verändern. = Der Text ist noch zu kompliziert, den müssen wir [umschreiben].`},
{v:"fallen", en:"to fall", tip:"Bei Ideen gilt: Mir fällt etwas ein, es kommt aus meinem Kopf. Mir fällt etwas auf, ich sehe es bei anderen.", verbs:`
auf-fallen | to strike, be noticeable = Man bemerkt etwas, mit Dativ. = Beim Lesen ist mir ein Fehler [aufgefallen].
ein-fallen | to come to mind = Man hat plötzlich eine Idee oder erinnert sich, mit Dativ. = Ich kenne sie, aber ihr Name will mir nicht [einfallen].
aus-fallen | to be cancelled = Etwas findet nicht statt. = Weil die Lehrerin krank ist, muss der Kurs heute [ausfallen]. ^weg | to turn out = Ein Ergebnis ist gut oder schlecht. = Der Test ist besser [ausgefallen] als erwartet.
an-fallen | to arise (costs, work) = Kosten oder Arbeit entstehen. = Bei Lieferungen ins Ausland können hohe Kosten [anfallen]. ^weg
ge_fallen | to please, be to one's liking = Jemand findet etwas schön, mit Dativ. = Na, wie hat dir der Film [gefallen]?
durch-fallen | to fail (an exam) = Eine Prüfung nicht bestehen. = Er hatte nicht gelernt und ist in Mathe [durchgefallen].
schwer-fallen | to be hard (for someone) = Etwas macht Mühe, mit Dativ. = Nach so vielen Jahren ist ihr der Abschied [schwergefallen]. ^leicht
leicht-fallen | to come easily (to someone) = Etwas macht keine Mühe, mit Dativ. = Sie spricht fünf Sprachen, das Lernen ist ihr immer [leichtgefallen]. ^schwer
weg-fallen | to be dropped, no longer apply = Etwas gibt es dann nicht mehr. = Gute Nachricht: Ab Januar soll diese Gebühr [wegfallen]. ^an
ver_fallen | to expire = Etwas ist nicht mehr gültig. = Der Gutschein war nur bis Juni gültig, jetzt ist er [verfallen]. ^weg
über_fallen | to rob, attack = Mit Gewalt angreifen, um etwas zu stehlen. = Zwei Männer haben gestern die Bank [überfallen].
um-fallen | to fall over = Etwas steht nicht mehr, sondern liegt. = Der Wind war so stark, dass Bäume [umgefallen] sind.`},
{v:"stehen", en:"to stand", tip:"bestehen wechselt die Bedeutung mit der Präposition: eine Prüfung bestehen, bestehen aus Teilen, bestehen auf einer Forderung.", verbs:`
be_stehen | to pass (an exam) = Eine Prüfung schaffen. = Super, du hast die Prüfung [bestanden]! ^über | to consist of (bestehen aus) = Aus Teilen gemacht sein. = Das neue Team soll aus fünf Personen [bestehen]. ^ent | to insist on (bestehen auf) = Etwas unbedingt wollen. = Der Kunde hat auf einer schriftlichen Antwort [bestanden].
ver_stehen | to understand = Den Sinn erkennen oder etwas deutlich hören. = Bei dem Lärm kann ich dich kaum [verstehen]. | to get on (sich verstehen) = Eine gute Beziehung haben, mit „mit“. = Mit ihrem Bruder hat sie sich immer gut [verstanden].
auf-stehen | to get up = Das Bett oder den Stuhl verlassen. = Morgen muss ich schon um fünf Uhr [aufstehen].
ent_stehen | to arise, come into being = Etwas Neues beginnt zu existieren. = Hier soll bis 2030 ein neues Stadtviertel [entstehen].
fest-stehen | to be fixed, certain = Etwas ist sicher entschieden. = Bis Freitag muss der Termin [feststehen].
ge_stehen | to confess = Sagen, dass man etwas Verbotenes getan hat. = Nach zwei Stunden hat der Dieb alles [gestanden]. ^ver
an-stehen | to queue, stand in line = In einer Reihe warten. = Vor dem Museum mussten wir eine Stunde [anstehen]. | to be coming up, due = Etwas muss bald gemacht werden. = Diese Woche scheint viel Arbeit [anzustehen]. ^bevor
aus-stehen | to be outstanding, still missing = Etwas ist noch nicht gekommen, meist „steht noch aus“. = Ich warte noch, weil zwei Antworten [ausstehen]. ^an | to stand (someone), in negatives = Nur mit „nicht können“: jemanden gar nicht mögen. = Diesen arroganten Typen kann ich nicht [ausstehen]. ^ver
bevor-stehen | to be imminent = Etwas kommt sehr bald. = Alle sind nervös, weil große Änderungen [bevorstehen]. ^an
über_stehen | to get through, survive = Eine schwere Zeit hinter sich haben. = Zum Glück hat sie die schwere Krankheit gut [überstanden].
zu-stehen | to be due, be entitled to = Man hat ein Recht darauf, mit Dativ. = Nehmen Sie den Urlaub, der Ihnen [zusteht]! ^bevor`},
{v:"lassen", en:"to let; to leave", tip:"Vergiss nicht die Person im Dativ: Ich überlasse dir die Wahl. Ich hinterlasse Ihnen eine Nachricht.", verbs:`
sich ver_lassen | to rely on = Jemandem ganz vertrauen, mit „auf“. = Sie ist immer pünktlich, auf sie kann man sich [verlassen].
zu-lassen | to allow, permit = Etwas geschehen lassen oder offiziell erlauben. = So ein Verhalten dürfen wir nicht [zulassen]. | to register (a car) = Ein Fahrzeug offiziell anmelden. = Bevor du fährst, musst du das Auto [zulassen].
nach-lassen | to ease off, decrease = Schwächer werden. = Nach der Tablette haben die Schmerzen schnell [nachgelassen].
aus-lassen | to leave out, skip = Etwas nicht machen oder nicht nennen. = Du hast Frage drei vergessen. Oder hast du sie mit Absicht [ausgelassen]?
ent_lassen | to dismiss, lay off = Jemandem die Stelle kündigen. = Die Firma musste 50 Mitarbeiter [entlassen]. | to discharge (from hospital) = Jemand darf nach Hause gehen. = Morgen wird er aus dem Krankenhaus [entlassen].
sich ein-lassen | to get involved in = Bei etwas Neuem oder Riskantem mitmachen, mit „auf“. = Auf dieses Risiko möchte ich mich nicht [einlassen]. ^ver
hinter_lassen | to leave (a message, an impression) = Etwas bleibt da, wenn man geht. = Sie ist nicht da. Möchten Sie eine Nachricht [hinterlassen]?
über_lassen | to leave (a decision) to someone = Jemand anders soll entscheiden oder etwas haben, mit Dativ. = Mir ist beides recht, die Wahl möchte ich dir [überlassen].
unter_lassen | to refrain from = Etwas nicht tun. Formell. = Bitte [unterlassen] Sie das Rauchen im Gebäude.
los-lassen | to let go = Etwas nicht mehr festhalten. = Halt dich gut fest, du darfst das Seil nicht [loslassen]!
an-lassen | to leave on = Etwas nicht ausziehen oder nicht ausschalten. = Sie können die Schuhe ruhig [anlassen], der Boden ist kalt. ^aus`},
{v:"bringen", en:"to bring, take", tip:"beibringen hat mit Bringen wenig zu tun: Ich bringe dir Schwimmen bei heißt, dass du es von mir lernst.", verbs:`
bei-bringen | to teach = Jemandem etwas zeigen, bis er es kann, mit Dativ. = Meine Oma hat mir das Kochen [beigebracht]. | to break (bad news) to = Etwas Unangenehmes vorsichtig sagen, mit Dativ. = Wie sollen wir ihm nur die schlechte Nachricht [beibringen]?
unter-bringen | to put up, accommodate = Einen Platz zum Schlafen oder Lagern finden. = Die Gäste haben wir in einem kleinen Hotel [untergebracht].
ver_bringen | to spend (time) = Zeit an einem Ort oder mit jemandem haben. = Den ganzen Sommer haben wir am Meer [verbracht].
mit-bringen | to bring along = Etwas dabeihaben, wenn man kommt. = Zur Party hat jeder etwas zu essen [mitgebracht].
an-bringen | to fix, attach = Etwas fest an eine Stelle machen. = Das Schild wollen wir über der Tür [anbringen].
ein-bringen | to contribute (ideas) = Eigene Ideen oder Erfahrung geben. = Im Workshop dürfen alle ihre eigenen Ideen [einbringen]. ^mit
er_bringen | to provide, deliver (proof, a service) = Einen Beweis oder eine Leistung liefern. Formell. = Bis morgen müssen Sie den Nachweis [erbringen]. ^mit,vorbei,bei
heraus-bringen | to launch, bring out = Ein neues Produkt oder Buch auf den Markt bringen. = Im Herbst will der Verlag ihr neues Buch [herausbringen].
vorbei-bringen | to drop off (at someone's place) = Jemandem etwas kurz nach Hause bringen. = Ich fahre heute an deinem Haus vorbei, da kann ich dir das Buch [vorbeibringen]. ^mit,zurück
zurück-bringen | to return, take back = Etwas dahin bringen, wo es vorher war. = Das geliehene Buch muss ich morgen in die Bibliothek [zurückbringen].`}
];

FAMILIES.forEach((f, i) => {
  f.words = f.verbs.trim().split("\n").map((line, n) => {
    const [head, ...meanings] = line.split(" | "), [, sich, p, mark, base] = head.match(/^(sich )?(.+?)([-_~])(.+)$/), w = (sich || "") + p + base;
    const senses = meanings.map(m => { const [en, de, ex] = m.split(" = "), [text, not] = ex.split(" ^"); return {en, de, ex: text, not: (not || "").split(",")}; });
    const known = VERBS.find(id => WORDS[id].w === w), id = known || "f-" + f.v.replace("ö", "oe") + "-" + (n + 1), en = senses.map(s => s.short = s.en.replace(new RegExp(` \\([^)]*${p + base}[^)]*\\)`), "")).join("; ");
    if (known) Object.assign(WORDS[id], {en, senses}); else WORDS[id] = {id, w, en, de: senses.map(s => s.de).join(" "), ex: senses[0].ex, senses};
    Object.assign(WORDS[id], {family: i, p, pair: [w, senses[0].short], split: mark === "-" ? "trennbar" : mark === "_" ? "nicht trennbar" : "beides möglich"});
    return id;
  });
  f.id = f.v.replace("ö", "oe");
});
const FAMILY_IDS = FAMILIES.flatMap(f => f.words), FAMILY_NEW = FAMILY_IDS.filter(id => id.startsWith("f-"));
