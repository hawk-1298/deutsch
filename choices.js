// Words that are easy to mix up, B1 and B2. The level is an estimate for the group.
// words, one per line: word | English | when to use it | example with [answer] | second example with [answer]
// A word's id is c-<group id>-<position>: only ever append.
const CHOICES = [
{id:"kennen", level:"B1", tip:"Folgt ein Nebensatz mit dass, ob, wo oder wann? Dann ist es wissen.", words:`
kennen | to know (a person, place or thing) | Für Personen, Orte und Dinge, mit denen du Erfahrung hast. Immer mit Akkusativobjekt. | [Kennen] Sie schon unsere neue Kollegin? | Ich [kenne] dieses Programm sehr gut.
wissen | to know (a fact) | Für Fakten und Informationen, oft mit einem Nebensatz. | [Wissen] Sie, wann die Sitzung beginnt? | Er [weiß] nicht, ob der Kunde kommt.`},
{id:"aendern", level:"B2", tip:"Ein Detail änderst du, das Ganze verändert sich, und beim Wechseln kommt etwas anderes an die Stelle.", words:`
ändern | to change, adjust | Etwas gezielt anpassen, meist ein Detail: Text, Plan, Adresse. | Bitte [ändern] Sie die Adresse auf der Rechnung. | Können wir im Vertrag noch einen Satz [ändern]?
verändern | to transform, change (fundamentally) | Etwas wird im Ganzen anders, oft langsam und mit großer Wirkung. | Das Internet hat unsere Arbeit völlig [verändert]. | Die Jahre im Ausland haben sie stark [verändert].
wechseln | to switch, change (to another one) | Eines durch ein anderes derselben Art ersetzen: Firma, Thema, Reifen. | Nach zehn Jahren möchte er die Firma [wechseln]. | Reden wir über etwas anderes, lass uns das Thema [wechseln].
tauschen | to swap | Beide geben und beide bekommen etwas. | Wollen wir die Schichten [tauschen]? Du nimmst Montag, ich Dienstag. | Ich gebe dir mein Brötchen für deinen Apfel. Wollen wir [tauschen]?`},
{id:"lernen", level:"B1", tip:"Für eine Prüfung lernst du, auch an der Universität. Studieren ist das ganze Studium.", words:`
lernen | to learn, study (for a test) | Wissen oder eine Fähigkeit bekommen. | Ich [lerne] jeden Tag zehn Minuten Deutsch. | Am Wochenende muss ich für die Prüfung [lernen].
studieren | to study (at university) | Ein Fach an einer Hochschule belegen. | Sie hat in München Informatik [studiert]. | Nach der Schule möchte er Medizin [studieren].
erfahren | to find out, hear (news) | Eine neue Information bekommen, oft von anderen. | Ich habe erst gestern [erfahren], dass du umziehst. | Woher hast du [erfahren], dass die Firma verkauft wird?`},
{id:"trotzdem", level:"B2", tip:"Schau, was folgt: trotz + Nomen, obwohl + Nebensatz, trotzdem + Hauptsatz.", words:`
trotzdem | nevertheless, still | Beginnt einen Hauptsatz. Das Verb folgt direkt danach. | Es regnete stark, [trotzdem] fuhren wir mit dem Rad. | Das Hotel war teuer. [Trotzdem] hat es mir nicht gefallen.
obwohl | although | Beginnt einen Nebensatz. Das Verb steht am Ende. | [Obwohl] es stark regnete, fuhren wir mit dem Rad. | Er kam zur Arbeit, [obwohl] er krank war.
trotz | despite (+ Genitiv) | Steht vor einem Nomen. | [Trotz] des Regens fuhren wir mit dem Rad. | [Trotz] aller Probleme wurden wir pünktlich fertig.`},
{id:"sagen", level:"B1", tip:"Sagen braucht einen Inhalt, sprechen eine Sprache oder einen Partner, erzählen eine Geschichte.", words:`
sagen | to say, tell | Bestimmte Worte oder eine kurze Information. | Was hat der Chef dazu [gesagt]? | Können Sie mir [sagen], wo Raum 12 ist?
sprechen | to speak, talk | Eine Sprache oder ein Gespräch mit jemandem. | In unserem Büro [sprechen] wir meistens Englisch. | Könnte ich bitte mit Frau Lindner [sprechen]?
erzählen | to tell (a story, what happened) | Ausführlich von einem Erlebnis oder einer Geschichte berichten. | Beim Essen hat sie uns eine lustige Geschichte [erzählt]. | Dann [erzähl] mal, wie dein Urlaub war!`},
{id:"anscheinend", level:"B2", tip:"Scheinbar heißt streng genommen: Es sieht nur so aus. Im Alltag hört man es oft auch für anscheinend.", words:`
anscheinend | apparently (probably true) | Es sieht so aus, und du hältst es für wahr. | Das Licht ist aus, [anscheinend] ist niemand mehr da. | Sie geht nicht ans Telefon. [Anscheinend] ist sie noch in der Besprechung.
scheinbar | seemingly (but not really) | Es sieht so aus, stimmt aber nicht. | Die Sonne dreht sich nur [scheinbar] um die Erde. | Er blieb nach außen [scheinbar] ruhig, war in Wahrheit aber sehr nervös.
angeblich | allegedly, supposedly | Jemand behauptet es, du bist nicht sicher. | Er kennt [angeblich] den Minister persönlich, aber das sagt nur er selbst. | Laut Werbung ist das Gerät [angeblich] unzerstörbar. Das glaube ich nicht.`},
{id:"bringen", level:"B1", tip:"Frag nach der Bewegung: hin zu jemandem, hin und zurück oder mit dir mit?", words:`
bringen | to bring, take (to someone or somewhere) | Etwas an ein Ziel oder zu einer Person transportieren. | Ich [bringe] Ihnen gleich einen Kaffee an den Tisch. | Können Sie dieses Paket zur Post [bringen]?
holen | to fetch, go and get | Hingehen, nehmen und zurückkommen. | Warte hier, ich [hole] uns schnell Wasser aus der Küche. | Kannst du bitte noch einen Stuhl aus dem Nebenraum [holen]?
mitnehmen | to take along | Etwas bei sich haben, wenn man weggeht. | Es soll regnen, du solltest einen Schirm [mitnehmen]. | Möchten Sie hier essen oder die Pizza [mitnehmen]?`},
{id:"eventuell", level:"B2", tip:"Falscher Freund: eventuell heißt nicht eventually, sondern vielleicht. Eventually ist schließlich.", words:`
eventuell | possibly, maybe | Etwas ist möglich, aber nicht sicher. | Wir kommen [eventuell] etwas später, das hängt vom Verkehr ab. | [Eventuell] brauchen wir einen zweiten Raum, das ist noch offen.
endlich | at last | Etwas, worauf du lange gewartet hast, ist da. | Nach drei Wochen Regen scheint [endlich] wieder die Sonne! | Da bist du ja [endlich], ich warte schon seit einer Stunde!
schließlich | finally, eventually, in the end | Der letzte Schritt nach mehreren anderen. | Er rief an, schrieb zwei E-Mails und fuhr [schließlich] selbst hin. | Zuerst sprach die Chefin, dann der Kunde und [schließlich] der Betriebsrat.`},
{id:"treffen", level:"B1", tip:"Beim ersten Mal lernst du jemanden kennen. Danach triffst du die Person, oder du begegnest ihr zufällig.", words:`
kennenlernen | to meet (for the first time), get to know | Der erste Kontakt mit einer Person. | Meine Frau habe ich im Studium [kennengelernt]. | Wir hatten bisher nur telefoniert. Schön, Sie heute persönlich [kennenzulernen]!
sich treffen | to meet (planned) | Ein geplantes Treffen, meist mit Ort und Zeit. | Wollen wir uns um acht am Bahnhof [treffen]? | Wir [treffen] uns jeden Montag um neun im großen Saal.
begegnen | to run into, encounter (+ Dativ) | Ein zufälliges Treffen. Perfekt mit sein. | Auf dem Flur bin ich zufällig dem Chef [begegnet]. | Einem so freundlichen Menschen bin ich selten [begegnet].`},
{id:"aktuell", level:"B2", tip:"Falscher Freund: aktuell heißt nicht actual, sondern current. Actually ist eigentlich oder tatsächlich.", words:`
aktuell | current, up to date | Das, was jetzt gilt oder neu ist. | Sind das die [aktuellen] Zahlen oder die vom letzten Jahr? | Bitte laden Sie die [aktuelle] Version herunter, die alte hat einen Fehler.
tatsächlich | actual, really | Es ist wirklich so, auch wenn man es nicht erwartet. | Ich hielt es für einen Witz, aber er hat [tatsächlich] gekündigt. | Geschätzt waren 5.000 Euro, die [tatsächlichen] Kosten lagen bei 8.000.
eigentlich | actually, in theory | So war es geplant oder gedacht, meist folgt ein Aber. Macht Fragen freundlicher. | [Eigentlich] wollte ich früh gehen, aber dann kam ein Anruf. | Sag mal, wie heißt [eigentlich] dein Hund?`},
{id:"bekommen", level:"B1", tip:"Falscher Freund: bekommen heißt nicht become. Become ist werden.", words:`
bekommen | to get, receive | Jemand gibt oder schickt dir etwas. | Haben Sie meine Nachricht [bekommen]? | Zum Geburtstag habe ich ein Fahrrad [bekommen].
werden | to become, get (+ adjective) | Ein neuer Zustand oder Beruf. | Meine Tochter möchte Ärztin [werden]. | Im Winter [wird] es hier schon um vier dunkel.`},
{id:"verhindern", level:"B2", tip:"Vermeiden kannst du nur dein eigenes Tun oder Erleben. Verhindern stoppt etwas, das sonst passiert.", words:`
vermeiden | to avoid | Etwas nicht tun oder ihm aus dem Weg gehen. | In Vorträgen sollten Sie zu lange Sätze [vermeiden]. | Mit ihm rede ich ungern, ich [vermeide] solche Gespräche.
verhindern | to prevent, stop | Dafür sorgen, dass etwas nicht geschieht. | Ein Zeuge rief die Polizei und konnte so den Einbruch [verhindern]. | Niemand konnte [verhindern], dass die Firma schließen musste.`},
{id:"seit", level:"B1", tip:"Dauert es noch an? Dann seit, und das Verb steht im Präsens.", words:`
seit | since, for (still going on) | Der Anfang liegt früher, und es dauert noch an. | Ich arbeite [seit] drei Jahren in dieser Firma und bin gern hier. | Sie wartet schon [seit] einer Stunde.
vor | ago | Ein Punkt in der Vergangenheit, der vorbei ist. | Der Zug ist [vor] fünf Minuten abgefahren. | Wir haben uns [vor] einem Jahr zum ersten Mal gesehen.
ab | from … on | Der Anfang liegt jetzt oder in der Zukunft. | [Ab] nächster Woche gelten neue Regeln. | [Ab] morgen bin ich im Urlaub.`},
{id:"zustaendig", level:"B2", tip:"Zuständig ist, wessen Aufgabe es ist. Verantwortlich ist, wer die Folgen trägt.", words:`
zuständig | in charge, the right person for | Eine Aufgabe gehört offiziell zu deinem Bereich. | Welches Finanzamt ist für mich [zuständig]? | Das [zuständige] Amt finden Sie im Rathaus.
verantwortlich | responsible, accountable | Man trägt die Folgen oder hat die Schuld. | Für diesen Unfall ist allein der Fahrer [verantwortlich]. | Der starke Wind war für die Schäden [verantwortlich].`},
{id:"als", level:"B1", tip:"Einmal in der Vergangenheit: als. Immer wieder oder als Bedingung: wenn. Frage nach der Zeit: wann.", words:`
als | when (once, in the past) | Ein einmaliges Ereignis oder eine Phase in der Vergangenheit. | [Als] ich gestern in Berlin ankam, schneite es. | [Als] ich klein war, wohnten wir auf dem Land.
wenn | when, whenever, if | Wiederholung, Zukunft oder Bedingung. | Immer [wenn] ich ihn anrufe, ist besetzt. | [Wenn] Sie noch Fragen haben, rufen Sie mich bitte an.
wann | when (question) | Direkte oder indirekte Frage nach dem Zeitpunkt. | [Wann] beginnt die Schulung? | Wissen Sie, [wann] der nächste Zug fährt?`},
{id:"moeglichkeit", level:"B2", tip:"Eine Möglichkeit steht zur Wahl, eine Gelegenheit ist der passende Moment, eine Chance ist die Aussicht auf Erfolg.", words:`
die Möglichkeit | possibility, option | Etwas, das man tun oder wählen kann. | Wir haben zwei [Möglichkeiten]: Wir warten, oder wir handeln sofort. | Eine weitere [Möglichkeit] wäre, online zu bezahlen.
die Gelegenheit | opportunity, occasion | Ein günstiger Moment. | Bei dieser [Gelegenheit] möchte ich mich bei allen bedanken. | Bei der nächsten [Gelegenheit] spreche ich sie darauf an.
die Chance | chance (of success) | Die Aussicht, dass etwas Gutes klappt. | Unsere [Chancen], den Auftrag zu gewinnen, stehen gut. | Ohne Training hat die Mannschaft keine [Chance].`},
{id:"weil", level:"B1", tip:"Achte auf das Verb: nach weil am Ende, nach denn an normaler Stelle, nach deshalb sofort.", words:`
weil | because (verb at the end) | Beginnt einen Nebensatz mit dem Grund. | Ich bleibe heute zu Hause, [weil] ich krank bin. | [Weil] der Zug ausfiel, kam sie zu spät.
denn | because (normal word order) | Verbindet zwei Hauptsätze. Steht nie am Anfang des ersten Satzes. | Ich bleibe heute zu Hause, [denn] ich bin krank. | Wir müssen sparen, [denn] die Kosten steigen.
deshalb | that's why, therefore | Nennt die Folge, nicht den Grund. | Ich bin krank, [deshalb] bleibe ich heute zu Hause. | Die Kosten steigen. [Deshalb] müssen wir sparen.
wegen | because of (+ Genitiv) | Steht vor einem Nomen. | [Wegen] des Streiks fallen viele Züge aus. | Sie ist [wegen] einer Erkältung zu Hause.`},
{id:"ziel", level:"B2", tip:"Das Ziel willst du erreichen, der Zweck erklärt, wozu etwas dient, die Absicht ist dein Wille.", words:`
das Ziel | goal, target | Etwas, das man erreichen will. | Wir haben unser [Ziel] erreicht und 100 neue Kunden gewonnen. | Setzen Sie sich für jede Woche ein kleines [Ziel].
der Zweck | purpose | Wozu etwas dient. | Zu welchem [Zweck] werden meine Daten gespeichert? | Das alte Gerät ist nicht schön, aber es erfüllt seinen [Zweck].
die Absicht | intention | Was jemand bewusst tun will. | Entschuldigung, das war keine [Absicht]! | Er hat die [Absicht], sich selbstständig zu machen.`},
{id:"fragen", level:"B1", tip:"Willst du eine Antwort, dann frag. Soll jemand etwas tun oder geben, dann bitte.", words:`
fragen | to ask (a question) | Du möchtest eine Information. | Darf ich Sie etwas Persönliches [fragen]? | Sie hat [gefragt], wann wir liefern können.
bitten | to ask for, request | Du möchtest, dass jemand etwas tut: bitten um + Akkusativ. | Ich möchte Sie um einen Gefallen [bitten]. | Er hat mich höflich [gebeten], das Fenster zu schließen.
verlangen | to demand; to charge | Etwas mit Nachdruck fordern, auch einen Preis. | Der wütende Kunde [verlangt] sein Geld zurück. | Für die Reparatur [verlangt] die Werkstatt 200 Euro.`},
{id:"ursache", level:"B2", tip:"Der Grund erklärt eine Entscheidung, die Ursache einen Vorgang, der Anlass ist das Ereignis dahinter.", words:`
der Grund | reason | Warum jemand etwas tut oder denkt. | Aus welchem [Grund] haben Sie sich bei uns beworben? | Er hat ohne [Grund] einfach aufgelegt.
die Ursache | cause | Was einen Schaden oder Vorgang ausgelöst hat. | Die Techniker suchen noch nach der [Ursache] des Stromausfalls. | Die [Ursache] des Brandes war ein defektes Kabel.
der Anlass | occasion | Ein Ereignis, zu dem man etwas tut. | Diese Karte passt zu jedem [Anlass], vom Geburtstag bis zur Hochzeit. | Ich trage Anzüge nur zu festlichen [Anlässen].`},
{id:"erinnern", level:"B1", tip:"Die Vergangenheit: sich erinnern an. Für die Zukunft im Kopf behalten: sich merken. Mit den Sinnen: bemerken.", words:`
sich erinnern | to remember (the past) | An etwas Vergangenes denken: sich erinnern an + Akkusativ. | [Erinnern] Sie sich noch an unser erstes Treffen? | An seinen Namen kann ich mich leider nicht [erinnern].
sich merken | to memorise, keep in mind | Etwas bewusst im Gedächtnis speichern. | [Merken] Sie sich bitte diese Nummer, Sie brauchen sie morgen. | Neue Namen kann ich mir einfach nicht [merken].
bemerken | to notice | Etwas sehen, hören oder fühlen. | Den kleinen Fehler hat zum Glück niemand [bemerkt]. | Hast du [bemerkt], dass er eine neue Brille trägt?`},
{id:"schaffen", level:"B2", tip:"Achte auf die Bauform: ich schaffe etwas, etwas gelingt mir, ich leiste mir etwas.", words:`
schaffen | to manage, get done | Mit Mühe oder rechtzeitig fertig werden. | Ich [schaffe] es heute nicht mehr, dich anzurufen. | Super, wir haben alles rechtzeitig [geschafft]!
gelingen | to succeed, turn out well (+ Dativ) | Das Subjekt ist die Sache, die Person steht im Dativ. | Es ist ihr [gelungen], den Kunden zu überzeugen. | Der Kuchen ist dir wirklich gut [gelungen].
sich leisten | to afford | Genug Geld oder Freiheit für etwas haben. | So ein teures Auto kann ich mir nicht [leisten]. | Noch so einen Fehler dürfen wir uns nicht [leisten].`},
{id:"erst", level:"B1", tip:"Nur begrenzt die Menge. Erst sagt: später oder weniger weit als erwartet.", words:`
erst | only, not until | Später oder früher am Anfang, als man denkt. Meist mit Zeitangaben. | Es ist [erst] zehn Uhr, wir haben noch viel Zeit. | Der Chef kommt leider [erst] am Donnerstag zurück, nicht schon morgen.
nur | only, just | Nicht mehr als das. | Das Hemd kostet [nur] zehn Euro. | Das ist [nur] eine Kopie, das Original liegt im Safe.`},
{id:"damit", level:"B2", tip:"Damit nennt ein Ziel, das jemand will. Sodass nennt eine Folge, die einfach eintritt.", words:`
damit | so that (goal) | Jemand will das erreichen. | Ich schreibe es auf, [damit] ich es nicht vergesse. | Sprechen Sie bitte lauter, [damit] alle Sie verstehen.
sodass | so that, with the result that | Das ist die Folge, ob gewollt oder nicht. | Der Zug hatte Verspätung, [sodass] ich den Anschluss verpasste. | Es war plötzlich dunkel, [sodass] wir nichts mehr sahen.`},
{id:"beruf", level:"B1", tip:"Den Beruf hast du gelernt, die Stelle hast du bei einer Firma, die Arbeit machst du jeden Tag.", words:`
der Beruf | profession, occupation | Was man gelernt hat und ist. | Sie ist Ingenieurin von [Beruf]. | Bäcker ist ein [Beruf], bei dem man früh aufstehen muss.
die Stelle | position, job (at a company) | Ein konkreter Arbeitsplatz in einer Firma. | Auf die [Stelle] haben sich 40 Personen beworben. | In unserem Vertrieb ist eine [Stelle] frei.
die Arbeit | work | Die Tätigkeit oder der Ort, an dem man arbeitet. | Ich fahre jeden Morgen mit dem Rad zur [Arbeit]. | So ein großer Garten macht viel [Arbeit].`},
{id:"derselbe", level:"B2", tip:"Ein einziges Ding: dasselbe. Zwei Dinge, die sich gleichen: das gleiche. Im Alltag wird oft gemischt.", words:`
derselbe | the same (one and only) | Es gibt die Sache oder Person nur einmal. | Meine Schwester und ich sind in [demselben] Haus aufgewachsen. | Er trägt seit drei Tagen [dasselbe] Hemd, ohne es zu waschen.
der gleiche | the same (kind), identical | Zwei verschiedene Dinge sehen gleich aus oder haben denselben Wert. | Meine Kollegin hat sich das [gleiche] Handy gekauft wie ich. | Für die [gleiche] Arbeit sollten alle gleich viel verdienen.`},
{id:"leise", level:"B1", tip:"Leise ist das Gegenteil von laut. Ruhig ist das Gegenteil von hektisch oder nervös.", words:`
leise | quiet, soft (low volume) | Es geht um die Lautstärke. | Er spricht so [leise], dass ich ihn kaum hören kann. | Können Sie die Musik bitte etwas [leiser] stellen?
ruhig | calm, peaceful | Es geht um Stimmung, Bewegung oder Umgebung. | Atmen Sie tief durch und bleiben Sie [ruhig]. | Wir machen Urlaub in einem kleinen, [ruhigen] Dorf.`},
{id:"guenstig", level:"B2", tip:"Billig klingt schnell nach schlechter Qualität. Über gute Angebote sagst du besser günstig.", words:`
günstig | good value; favourable | Ein guter Preis für die Qualität oder ein passender Moment. | Der Zeitpunkt für das Gespräch war nicht [günstig], alle waren müde. | Bei dieser guten Qualität ist der Preis wirklich [günstig].
billig | cheap (often poor quality) | Niedriger Preis, oft mit dem Beiklang von schlecht. | Das Plastik fühlt sich [billig] an und bricht sofort. | Er sei im Stau gewesen? Das ist doch eine [billige] Ausrede.`},
{id:"muessen", level:"B1", tip:"Falscher Freund: must not heißt nicht dürfen. Nicht müssen heißt: Es ist nicht nötig.", words:`
müssen | to have to, must | Es ist notwendig. Mit nicht: Es ist nicht nötig. | Der Tank ist leer, wir [müssen] unbedingt tanken. | Morgen ist Feiertag, da [müssen] wir zum Glück nicht arbeiten.
sollen | to be supposed to | Eine andere Person will es oder hat es empfohlen. | Herr Kaya hat angerufen, Sie [sollen] ihn bitte zurückrufen. | Meine Ärztin hat gesagt, ich [soll] mehr schlafen.
dürfen | to be allowed to, may | Es ist erlaubt. Mit nicht: Es ist verboten. | Hier [dürfen] Sie nicht rauchen, das ist verboten. | Wer 18 ist, [darf] in Deutschland wählen.`},
{id:"preis", level:"B1", tip:"Den Preis bezahlt der Käufer, Kosten entstehen, eine Gebühr verlangt meist ein Amt oder eine Bank.", words:`
der Preis | price | Was eine Ware kostet. | Der [Preis] steht unten auf der Packung. | Beim Autokauf kann man oft über den [Preis] verhandeln.
die Kosten (Pl.) | costs, expenses | Das Geld, das man insgesamt ausgeben muss. Nur im Plural. | Wer übernimmt die [Kosten] für meine Dienstreise? | Die laufenden [Kosten] für Miete und Strom sind gestiegen.
die Gebühr | fee | Geld für einen Dienst von Amt, Bank oder Institution. | Für jede Überweisung verlangt die Bank eine kleine [Gebühr]. | Für den neuen Pass zahlt man beim Amt eine [Gebühr].`},
{id:"verlassen", level:"B1", tip:"Verlassen braucht immer ein Objekt: das Haus verlassen. Ohne Objekt sagst du gehen.", words:`
gehen | to go, leave | Weggehen, ohne ein Objekt zu nennen. | Es ist spät, ich muss jetzt leider [gehen]. | Frau Berger ist schon nach Hause [gegangen].
verlassen | to leave (a place or person) | Mit Akkusativobjekt: einen Ort, eine Person, eine Firma. | Bei Feuer müssen alle sofort das Gebäude [verlassen]. | Nach 20 Jahren hat er die Firma [verlassen].
lassen | to leave (something somewhere), let | Etwas bleibt an einem Ort oder in einem Zustand. | Mist, ich habe mein Handy zu Hause [gelassen]! | Du kannst deine Tasche ruhig hier [lassen].`},
{id:"schwer", level:"B1", tip:"Schwer kann auch schwierig bedeuten: eine schwere Frage. Umgekehrt geht es nicht: Ein Koffer ist nie schwierig.", words:`
schwer | heavy; hard | Es geht um das Gewicht, oft auch um etwas Kompliziertes. | Der Koffer ist zu [schwer], er wiegt 30 Kilo. | Kannst du mir helfen? Die Kiste ist mir zu [schwer], ich kann sie nicht heben.
schwierig | difficult, tricky | Kompliziert, mit Problemen verbunden. Auch für Personen. | Er ist ein [schwieriger] Mensch und streitet mit allen. | Zurzeit ist die Lage in der Branche [schwierig].
anstrengend | exhausting, tiring | Es kostet viel Kraft und macht müde. | Der Tag war lang und [anstrengend], ich bin todmüde. | Zehn Stunden am Steuer sind ganz schön [anstrengend].`},
{id:"versuchen", level:"B1", tip:"Eine Handlung versuchst du, Essen probierst du, Kleidung probierst du an.", words:`
versuchen | to try, attempt | Sich um etwas bemühen, oft mit zu + Infinitiv. | Ich habe dreimal [versucht], Sie zu erreichen. | Wir [versuchen], das Problem bis morgen zu lösen.
probieren | to try, taste | Testen, wie etwas schmeckt oder ist. | Möchten Sie ein Stück Käse [probieren]? | Hast du die Suppe schon [probiert]? Sie ist köstlich.
anprobieren | to try on | Kleidung testen, bevor man sie kauft. | Wo kann ich diese Hose [anprobieren]? | Schuhe sollte man vor dem Kauf immer [anprobieren].`},
{id:"sehr", level:"B1", tip:"Sehr verstärkt eine Eigenschaft oder ein Gefühl. Viel nennt eine Menge oder steht vor einem Komparativ.", words:`
sehr | very, very much | Vor Adjektiven und bei Verben des Gefühls. | Der Vortrag war [sehr] interessant. | Ich freue mich [sehr] auf unser Treffen.
viel | much, a lot | Eine Menge, oder vor einem Komparativ. | Diese Woche habe ich [viel] Arbeit. | Das neue Büro ist [viel] größer als das alte.`},
{id:"termin", level:"B1", tip:"Beim Arzt oder im Büro hast du einen Termin. Mit Freunden bist du verabredet.", words:`
der Termin | appointment, (scheduled) meeting | Offiziell und zu einer festen Zeit. | Ich habe morgen um neun einen [Termin] beim Zahnarzt. | Der Anwalt hat erst im Mai wieder einen [Termin] frei.
die Verabredung | date, arrangement (with friends) | Ein privates Treffen. | Heute Abend habe ich eine [Verabredung] mit alten Schulfreunden. | Er hat sich für seine [Verabredung] mit Lena extra ein neues Hemd gekauft.`}
];

CHOICES.forEach((c, i) => {
  c.ids = [];
  c.words.trim().split("\n").forEach((line, n) => {
    const [w, en, de, ex, ex2] = line.split(" | "), id = "c-" + c.id + "-" + (n + 1);
    WORDS[id] = {id, choice: i, w, en, de, ex, ex2};
    c.ids.push(id);
  });
  c.names = c.ids.map(id => WORDS[id].w.replace(/ \(.*/, "").replace(/^(der (?!gleiche)|die |das |sich )/, ""));
  c.title = c.names.slice(0, -1).join(", ") + " oder " + c.names.at(-1) + "?";
});
const CHOICE_IDS = CHOICES.flatMap(c => c.ids);
