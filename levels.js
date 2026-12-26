// Words by level, from A1 to C2. A station holds 20 words, one per line: phrase | English | example with [answer]
// A word's id is l-<level>-<station>-<position>, and saved progress hangs on it: only ever append stations or lines.
const LEVELS = {
A1: {color: "#1f8a3d", text: `
# Zu Hause
das Fenster | window | Bitte mach das [Fenster] zu.
die Tür | door | Die [Tür] ist offen.
der Schlüssel | key | Wo ist mein [Schlüssel]?
der Tisch | table | Das Buch liegt auf dem [Tisch].
der Stuhl | chair | Dieser [Stuhl] ist sehr bequem.
das Bett | bed | Das Kind liegt schon im [Bett].
die Küche | kitchen | Wir essen heute in der [Küche].
das Zimmer | room | Mein [Zimmer] ist klein und hell.
die Lampe | lamp | Die [Lampe] über dem Tisch ist neu.
wohnen | to live (in a place) | Ich [wohne] in München.
schlafen | to sleep | Das Baby [schläft] noch.
kochen | to cook | Heute Abend [kochen] wir zusammen.
putzen | to clean | Am Samstag [putze] ich die Wohnung.
suchen | to look for | Ich [suche] meine Brille.
finden | to find | Ich kann mein Handy nicht [finden].
der Nachbar | neighbour | Unser [Nachbar] hat einen Hund.
die Familie | family | Meine [Familie] wohnt in Italien.
gemütlich | cosy | Das Sofa ist alt, aber [gemütlich].
müde | tired | Ich bin heute sehr [müde].
sauber | clean | Die Teller sind schon [sauber].
# Essen und Trinken
das Brot | bread | Ich kaufe frisches [Brot] beim Bäcker.
der Käse | cheese | Möchtest du [Käse] auf dein Brot?
das Gemüse | vegetables | Ich esse jeden Tag [Gemüse].
das Obst | fruit | Äpfel und Bananen sind [Obst].
die Milch | milk | Trinkst du den Kaffee mit [Milch]?
das Ei | egg | Zum Frühstück esse ich ein [Ei].
das Fleisch | meat | Sie isst kein [Fleisch].
das Frühstück | breakfast | Das [Frühstück] ist um acht Uhr fertig.
der Durst | thirst | Hast du Wasser? Ich habe [Durst].
der Hunger | hunger | Wann essen wir? Ich habe [Hunger].
die Flasche | bottle | Eine [Flasche] Wasser, bitte.
das Glas | glass | Möchten Sie ein [Glas] Wein?
der Löffel | spoon | Für die Suppe brauche ich einen [Löffel].
das Messer | knife | Vorsicht, das [Messer] ist scharf!
die Rechnung | bill | Wir möchten zahlen. Die [Rechnung], bitte!
trinken | to drink | Morgens [trinke] ich immer Tee.
schmecken | to taste (good) | Die Suppe [schmeckt] sehr gut.
süß | sweet | Der Kuchen ist mir zu [süß].
lecker | tasty | Das Essen war wirklich [lecker]!
kalt | cold | Iss schnell, die Suppe wird [kalt].
# Unterwegs
der Bahnhof | railway station | Der Zug steht schon im [Bahnhof].
der Zug | train | Der [Zug] nach Hamburg fährt um neun.
das Fahrrad | bicycle | Ich fahre mit dem [Fahrrad] zur Arbeit.
die Straße | street | Das Haus ist in einer ruhigen [Straße].
die Stadt | town, city | Am Samstag fahre ich in die [Stadt].
der Flughafen | airport | Wie komme ich zum [Flughafen]?
die Fahrkarte | ticket (for travel) | Ich habe meine [Fahrkarte] verloren.
der Koffer | suitcase | Mein [Koffer] ist zu schwer.
links | left, on the left | Gehen Sie an der Ampel nach [links].
rechts | right, on the right | Die Bank ist gleich hier [rechts].
geradeaus | straight ahead | Gehen Sie immer [geradeaus].
weit | far | Ist es noch [weit] bis zum Hotel?
langsam | slow, slowly | Können Sie bitte [langsam] sprechen?
schnell | fast, quickly | Mit der U-Bahn geht es [schnell].
fahren | to drive, go (by vehicle) | Wir [fahren] morgen nach Berlin.
laufen | to walk, run | Das ist nicht weit, wir können [laufen].
warten | to wait | Ich [warte] vor dem Kino auf dich.
kaufen | to buy | Ich muss noch Brot [kaufen].
die Haltestelle | stop (bus, tram) | Die [Haltestelle] ist gleich um die Ecke.
der Eingang | entrance | Wir treffen uns am [Eingang].`},
A2: {color: "#0b7f8c", text: `
# Einkaufen
das Angebot | offer, special deal | Der Käse ist diese Woche im [Angebot].
der Kunde | customer | Der [Kunde] fragt nach dem Preis.
die Kasse | checkout, till | Bitte zahlen Sie an der [Kasse].
die Größe | size | Haben Sie die Hose in [Größe] 40?
umtauschen | to exchange (goods) | Kann ich das Hemd [umtauschen]?
bar | in cash | Zahlen Sie [bar] oder mit Karte?
das Kleingeld | change, coins | Hast du [Kleingeld] für den Parkplatz?
die Tüte | bag (paper or plastic) | Brauchen Sie eine [Tüte]?
das Geschäft | shop; business | Das [Geschäft] macht um zehn auf.
passen | to fit | Die Schuhe [passen] mir gut.
die Qualität | quality | Die [Qualität] ist besser als der Preis.
kostenlos | free of charge | Die Lieferung ist heute [kostenlos].
teuer | expensive | Diese Uhr ist mir zu [teuer].
verschenken | to give away (as a present) | Sie [verschenkt] ihre alten Bücher.
die Marke | brand | Diese [Marke] kenne ich noch nicht.
der Bäcker | baker | Beim [Bäcker] riecht es immer gut.
das Schaufenster | shop window | Der Mantel hängt im [Schaufenster].
das Schnäppchen | bargain | Für zehn Euro ist das ein echtes [Schnäppchen].
geöffnet | open (shop, office) | Der Supermarkt ist bis 22 Uhr [geöffnet].
das Geschenk | present, gift | Ich brauche noch ein [Geschenk] für Anna.
# Gesundheit
der Schmerz | pain | Der [Schmerz] kam ganz plötzlich.
das Fieber | fever | Das Kind hat hohes [Fieber].
der Husten | cough | Gegen [Husten] hilft warmer Tee.
die Erkältung | cold (illness) | Mit einer [Erkältung] bleibt man besser zu Hause.
die Apotheke | pharmacy | Die [Apotheke] ist neben der Arztpraxis.
das Rezept | prescription; recipe | Die Ärztin hat mir ein [Rezept] gegeben.
die Praxis | doctor's surgery | Die [Praxis] ist am Mittwoch geschlossen.
untersuchen | to examine | Der Arzt [untersucht] das Knie.
wehtun | to hurt | Mir hat gestern der Rücken [wehgetan].
gesund | healthy | Viel Gemüse ist [gesund].
krank | ill, sick | Sie ist seit Montag [krank].
Gute Besserung! | Get well soon! | Bleib im Bett und gute [Besserung]!
der Zahn | tooth | Mir tut ein [Zahn] weh.
der Bauch | belly, stomach | Nach dem Essen tat mir der [Bauch] weh.
das Bein | leg | Er hat sich das [Bein] gebrochen.
sich ausruhen | to rest | Nach der Arbeit muss ich mich [ausruhen].
rauchen | to smoke | Im Restaurant darf man nicht [rauchen].
der Unfall | accident | Auf der Autobahn gab es einen [Unfall].
das Krankenhaus | hospital | Nach dem Unfall kam er ins [Krankenhaus].
schwanger | pregnant | Meine Schwester ist [schwanger].
# Wohnung
die Miete | rent | Die [Miete] ist schon wieder gestiegen.
der Vermieter | landlord | Unser [Vermieter] wohnt im selben Haus.
die Heizung | heating | Die [Heizung] geht nicht, mir ist kalt.
der Aufzug | lift, elevator | Der [Aufzug] ist leider kaputt.
der Müll | rubbish, waste | Bringst du bitte den [Müll] runter?
die Möbel (Pl.) | furniture | Die [Möbel] kommen erst nächste Woche.
der Schrank | cupboard, wardrobe | Die Teller stehen im [Schrank].
der Teppich | carpet, rug | Auf dem [Teppich] ist ein Fleck.
das Stockwerk | floor, storey | Wir wohnen im dritten [Stockwerk].
der Keller | cellar, basement | Die Fahrräder stehen im [Keller].
der Lärm | noise | Der [Lärm] von der Straße stört mich.
hell | bright, light | Die Küche ist groß und [hell].
aufräumen | to tidy up | Kinder, ihr müsst euer Zimmer [aufräumen]!
waschen | to wash | Ich muss heute noch Wäsche [waschen].
bügeln | to iron | Diese Hemden muss man nicht [bügeln].
reparieren | to repair | Kannst du den Stuhl [reparieren]?
der Haushalt | household, housework | Im [Haushalt] gibt es immer etwas zu tun.
die Nebenkosten (Pl.) | utilities, extra costs | Die Miete ist 900 Euro plus [Nebenkosten].
mieten | to rent (as a tenant) | Wir möchten ein Haus mit Garten [mieten].
der Balkon | balcony | Im Sommer frühstücken wir auf dem [Balkon].
# Reisen
der Urlaub | holiday, time off | Im August habe ich drei Wochen [Urlaub].
die Unterkunft | accommodation | Wir suchen noch eine günstige [Unterkunft].
buchen | to book | Ich habe den Flug schon [gebucht].
das Gepäck | luggage | Das [Gepäck] kommt auf Band vier.
der Ausflug | trip, outing | Am Sonntag machen wir einen [Ausflug] ans Meer.
die Verspätung | delay | Der Zug hat zehn Minuten [Verspätung].
umsteigen | to change (trains) | In Köln müssen Sie [umsteigen].
der Anschluss | connection (train, flight) | Hoffentlich erreichen wir den [Anschluss].
verpassen | to miss (a train, a chance) | Beeil dich, sonst [verpassen] wir den Bus!
die Sehenswürdigkeit | sight, attraction | Welche [Sehenswürdigkeit] möchtest du zuerst sehen?
der Strand | beach | Wir lagen den ganzen Tag am [Strand].
die Grenze | border | An der [Grenze] mussten wir lange warten.
der Ausweis | ID card | Bitte zeigen Sie Ihren [Ausweis].
das Ausland | foreign countries, abroad | Er arbeitet zurzeit im [Ausland].
die Aussicht | view | Vom Turm hat man eine tolle [Aussicht].
der Stadtplan | city map | Auf dem [Stadtplan] sehe ich die Straße nicht.
übernachten | to stay overnight | Wir [übernachten] bei Freunden.
sich verlaufen | to get lost (on foot) | Im Wald haben wir uns [verlaufen].
abholen | to pick up, collect | Kannst du mich am Flughafen [abholen]?
der Reiseführer | travel guide | Im [Reiseführer] steht ein guter Tipp.`},
B1: {color: "#2438d6", text: `
# Gefühle
enttäuscht | disappointed | Sie war [enttäuscht], weil niemand kam.
neugierig | curious | Kinder sind von Natur aus [neugierig].
stolz auf | proud of | Ich bin [stolz] auf dich!
eifersüchtig | jealous | Er wird schnell [eifersüchtig].
aufgeregt | excited, nervous | Vor der Prüfung war ich sehr [aufgeregt].
erleichtert | relieved | Alle waren [erleichtert], als er anrief.
die Angst vor | fear of | Sie hat [Angst] vor Hunden.
die Überraschung | surprise | Die Party war eine echte [Überraschung].
die Freude | joy | Man sah ihr die [Freude] an.
die Laune | mood | Montags hat er oft schlechte [Laune].
sich ärgern über | to be annoyed about | Ich [ärgere] mich über den Lärm.
sich Sorgen machen | to worry | Mach dir keine [Sorgen], alles wird gut.
vermissen | to miss (someone) | Im Ausland habe ich meine Freunde sehr [vermisst].
das Vertrauen | trust | Ohne [Vertrauen] geht es nicht.
peinlich | embarrassing | Es war mir [peinlich], seinen Namen zu vergessen.
einsam | lonely | In der neuen Stadt fühlte er sich [einsam].
weinen | to cry | Am Ende des Films musste ich [weinen].
lächeln | to smile | Sie [lächelte] und gab mir die Hand.
die Langeweile | boredom | Aus [Langeweile] hat er den Keller aufgeräumt.
sich trauen | to dare | Ich [traue] mich nicht, ihn anzusprechen.
# Im Büro
der Kollege | colleague | Mein [Kollege] arbeitet heute zu Hause.
der Vertrag | contract | Lies den [Vertrag] genau, bevor du unterschreibst.
das Gehalt | salary | Das [Gehalt] kommt am Monatsende.
die Überstunde | hour of overtime | Diese Woche hat sie jede [Überstunde] aufgeschrieben.
die Bewerbung | application (job) | Er schreibt gerade eine [Bewerbung].
das Vorstellungsgespräch | job interview | Morgen habe ich ein [Vorstellungsgespräch].
die Erfahrung | experience | Für die Stelle braucht man viel [Erfahrung].
die Abteilung | department | Sie leitet die [Abteilung] seit zwei Jahren.
der Vorschlag | suggestion | Ich habe einen [Vorschlag]: Wir machen eine Pause.
erledigen | to get done, deal with | Das muss ich heute noch [erledigen].
verschieben | to postpone; to move | Können wir das Treffen auf Freitag [verschieben]?
der Drucker | printer | Der [Drucker] hat kein Papier mehr.
die Unterlagen (Pl.) | documents, papers | Die [Unterlagen] liegen auf deinem Schreibtisch.
pünktlich | punctual, on time | Seien Sie bitte [pünktlich].
selbstständig | independent; self-employed | Seit Mai ist er [selbstständig].
der Feiertag | public holiday | Am Donnerstag ist [Feiertag].
die Besprechung | meeting | Die [Besprechung] dauert höchstens eine Stunde.
die Ausbildung | (vocational) training | Sie macht eine [Ausbildung] zur Köchin.
arbeitslos | unemployed | Er war sechs Monate [arbeitslos].
der Betrieb | company; operation | In unserem [Betrieb] arbeiten 80 Leute.
# Natur und Wetter
das Gewitter | thunderstorm | In der Nacht gab es ein starkes [Gewitter].
der Nebel | fog | Bei [Nebel] muss man langsam fahren.
der Schatten | shade, shadow | Lass uns im [Schatten] sitzen.
der Himmel | sky | Heute ist der [Himmel] ganz blau.
der Wald | forest | Im [Wald] ist es schön kühl.
die Wiese | meadow | Die Kühe stehen auf der [Wiese].
der See | lake | Im Sommer baden wir im [See].
die See | sea | Im Urlaub fahren wir an die [See].
das Tier | animal | Der Wal ist das größte [Tier] der Welt.
die Pflanze | plant | Diese [Pflanze] braucht wenig Wasser.
der Fluss | river | Der [Fluss] ist hier sehr breit.
die Ernte | harvest | Die [Ernte] war dieses Jahr gut.
feucht | damp, humid | Die Luft ist warm und [feucht].
trocken | dry | Der Sommer war viel zu [trocken].
wachsen | to grow | Die Tomaten [wachsen] schnell.
frieren | to be cold, freeze | Zieh eine Jacke an, sonst [frierst] du.
der Vogel | bird | Am Morgen singt ein [Vogel] vor dem Fenster.
der Wetterbericht | weather forecast | Laut [Wetterbericht] regnet es morgen.
die Hitze | heat | Bei dieser [Hitze] kann ich nicht arbeiten.
die Gegend | area, region | Wir wohnen in einer ruhigen [Gegend].
# Freizeit
das Hobby | hobby | Mein liebstes [Hobby] ist Fotografieren.
der Verein | club, association | Sie spielt Fußball in einem [Verein].
trainieren | to train, work out | Er [trainiert] dreimal pro Woche.
gewinnen | to win | Unsere Mannschaft hat endlich [gewonnen].
verlieren | to lose | Ich [verliere] ständig meine Handschuhe.
die Mannschaft | team | Die [Mannschaft] hat gut gespielt.
das Konzert | concert | Das [Konzert] war schon ausverkauft.
die Veranstaltung | event | Die [Veranstaltung] beginnt um 19 Uhr.
die Eintrittskarte | admission ticket | Eine [Eintrittskarte] kostet zwölf Euro.
der Spaziergang | walk, stroll | Nach dem Essen machen wir einen [Spaziergang].
wandern | to hike | Im Herbst [wandern] wir in den Alpen.
sich beschäftigen mit | to spend time on, deal with | Abends [beschäftigt] sie sich mit Musik.
sich verabreden | to arrange to meet | Wir haben uns für Freitag [verabredet].
der Zuschauer | spectator, viewer | Jeder [Zuschauer] bekam ein Programm.
die Ausstellung | exhibition | Die [Ausstellung] läuft noch bis Mai.
spannend | exciting, gripping | Das Buch war bis zum Schluss [spannend].
langweilig | boring | Den Film fand ich ziemlich [langweilig].
basteln | to make things, do crafts | Die Kinder [basteln] eine Laterne.
der Ausgleich | balance, compensation | Sport ist für mich ein guter [Ausgleich].
grillen | to barbecue | Am Wochenende wollen wir im Park [grillen].
# Menschen beschreiben
höflich | polite | Er ist immer [höflich] zu den Gästen.
zuverlässig | reliable | Auf Mia kannst du zählen, sie ist sehr [zuverlässig].
schüchtern | shy | Als Kind war ich sehr [schüchtern].
ehrlich | honest | Sei bitte [ehrlich] zu mir.
faul | lazy | Am Sonntag bin ich gern [faul].
fleißig | hard-working | Sie lernt sehr [fleißig] für die Prüfung.
geduldig | patient | Unsere Lehrerin ist sehr [geduldig].
großzügig | generous | Danke, das ist sehr [großzügig] von dir!
mutig | brave | Es war [mutig], das laut zu sagen.
streng | strict | Mein Vater war früher ziemlich [streng].
vernünftig | sensible, reasonable | Sei [vernünftig] und geh zum Arzt.
schlank | slim | Er ist groß und [schlank].
ähnlich | similar | Die beiden Schwestern sehen sich sehr [ähnlich].
die Eigenschaft | characteristic, quality | Geduld ist eine gute [Eigenschaft].
der Charakter | character, personality | Sie hat einen starken [Charakter].
das Verhalten | behaviour | Sein [Verhalten] war nicht in Ordnung.
aussehen | to look, appear | Du siehst müde [aus].
streiten | to argue, quarrel | Die Kinder [streiten] um das Spielzeug.
erwachsen | grown-up, adult | Unsere Kinder sind schon [erwachsen].
verwandt | related (by family) | Sind Sie mit Herrn Weber [verwandt]?
# Geld
das Konto | account | Das Geld ist schon auf deinem [Konto].
überweisen | to transfer (money) | Ich [überweise] Ihnen den Betrag morgen.
sparen | to save (money) | Wir [sparen] für ein neues Auto.
die Schulden (Pl.) | debts | Er hat seine [Schulden] endlich bezahlt.
leihen | to lend; to borrow | Kannst du mir zehn Euro [leihen]?
die Steuer | tax | Die [Steuer] wird direkt vom Lohn abgezogen.
die Versicherung | insurance | Den Schaden bezahlt die [Versicherung].
der Betrag | amount, sum | Bitte überweisen Sie den [Betrag] bis Montag.
die Quittung | receipt | Ich brauche eine [Quittung] für das Taxi.
die Ermäßigung | reduction, concession | Für Studenten gibt es eine [Ermäßigung].
sich lohnen | to be worth it | Der weite Weg hat sich [gelohnt].
wert | worth | Das alte Bild ist viel Geld [wert].
das Trinkgeld | tip (for service) | Wie viel [Trinkgeld] gibt man hier?
die Ausgabe | expense, spending | Jede [Ausgabe] steht in dieser Liste.
das Einkommen | income | Sein [Einkommen] ist in diesem Jahr gestiegen.
der Kredit | loan | Die Bank hat ihnen einen [Kredit] gegeben.
abheben | to withdraw (cash) | Ich muss noch Geld [abheben].
reich | rich | Mit dieser Idee wurde sie [reich].
sparsam | thrifty, economical | Meine Großeltern lebten sehr [sparsam].
sich leisten können | to be able to afford | So eine Reise [kann] ich mir nicht leisten.
# Ämter und Papiere
das Amt | public office, authority | Das [Amt] hat nur vormittags geöffnet.
der Antrag | application (official) | Den [Antrag] können Sie online stellen.
das Formular | form | Bitte füllen Sie dieses [Formular] aus.
die Unterschrift | signature | Hier unten fehlt noch Ihre [Unterschrift].
die Frist verlängern | to extend the deadline | Können Sie die Frist bitte [verlängern]?
gültig | valid | Mein Pass ist noch zwei Jahre [gültig].
ablaufen | to expire | Mein Visum ist gestern [abgelaufen].
beantragen | to apply for | Ich möchte einen neuen Pass [beantragen].
die Bescheinigung | certificate, confirmation | Für die Schule brauche ich eine [Bescheinigung].
sich anmelden | to register | Nach dem Umzug muss man sich beim Amt [anmelden].
die Staatsangehörigkeit | nationality | Welche [Staatsangehörigkeit] haben Sie?
die Behörde | authority, agency | Die [Behörde] hat noch nicht geantwortet.
das Gesetz | law | Das neue [Gesetz] gilt ab Januar.
erlauben | to allow | Die Hausordnung [erlaubt] keine Hunde.
verboten | forbidden | Das Parken ist hier [verboten].
die Pflicht | duty, obligation | In Deutschland ist die Schule [Pflicht].
das Recht auf | right to | Jeder hat ein [Recht] auf Bildung.
der Personalausweis | identity card | Ihren [Personalausweis] können Sie nächste Woche abholen.
ausreichend | sufficient | Das Geld ist für einen Monat [ausreichend].
die Wartezeit | waiting time | Die [Wartezeit] beträgt zwei Stunden.`},
B2: {color: "#c8421f", text: `
# Meinung sagen
der Standpunkt | point of view, position | Ich kann deinen [Standpunkt] gut verstehen.
überzeugt von | convinced of | Ich bin von dieser Idee [überzeugt].
bezweifeln | to doubt | Ich [bezweifle], dass das funktioniert.
behaupten | to claim | Er [behauptet], nichts gewusst zu haben.
der Eindruck | impression | Ich habe den [Eindruck], dass etwas fehlt.
meines Erachtens | in my opinion | Meines [Erachtens] ist der Preis zu hoch.
im Grunde | basically | Im [Grunde] hast du recht.
der Widerspruch | contradiction; objection | Das ist ein klarer [Widerspruch].
einleuchten | to make sense (to someone) | Dieses Argument will mir nicht [einleuchten].
umstritten | controversial | Der Plan ist in der Stadt sehr [umstritten].
die Voraussetzung | requirement, precondition | Gute Deutschkenntnisse sind eine [Voraussetzung].
der Vorteil | advantage | Der große [Vorteil] ist die kurze Fahrt.
der Nachteil | disadvantage | Jede Lösung hat auch einen [Nachteil].
berücksichtigen | to take into account | Wir müssen auch die Kosten [berücksichtigen].
die Einigung | agreement, settlement | Nach zwei Tagen gab es endlich eine [Einigung].
Kritik üben an | to criticise | Viele haben an dem Plan [Kritik] geübt.
sinnvoll | sensible, meaningful | Ist es [sinnvoll], jetzt noch zu warten?
einverstanden mit | in agreement with | Sind alle mit dem Vorschlag [einverstanden]?
halten von | to think of (opinion) | Was [hältst] du von der neuen Chefin?
ausschließen | to rule out | Einen Fehler kann man nie ganz [ausschließen].
# Arbeitswelt
der Arbeitgeber | employer | Mein [Arbeitgeber] bezahlt den Kurs.
der Arbeitnehmer | employee | Jeder [Arbeitnehmer] hat Anspruch auf Urlaub.
die Kündigung | notice, dismissal | Die [Kündigung] kam völlig überraschend.
die Probezeit | trial period | Die [Probezeit] dauert sechs Monate.
die Gewerkschaft | trade union | Die [Gewerkschaft] fordert mehr Lohn.
der Streik | strike | Der [Streik] beginnt morgen früh um vier.
die Schicht | shift; layer | Nächste Woche habe ich die späte [Schicht].
die Fähigkeit | ability, skill | Die wichtigste [Fähigkeit] ist gutes Zuhören.
die Herausforderung | challenge | Die neue Aufgabe ist eine echte [Herausforderung].
die Leistung | performance, achievement | Ihre [Leistung] wurde gelobt.
die Führungskraft | manager, executive | Eine gute [Führungskraft] hört zu.
qualifiziert | qualified | Wir suchen [qualifizierte] Fachleute.
die Fachkraft | skilled worker | Eine gute [Fachkraft] ist schwer zu finden.
befristet | fixed-term, temporary | Mein Vertrag ist auf ein Jahr [befristet].
die Beförderung | promotion | Nach drei Jahren bekam sie eine [Beförderung].
der Lebenslauf | CV, résumé | Schicken Sie uns bitte Ihren [Lebenslauf].
das Zeugnis | reference; school report | Zum Abschied bekam er ein gutes [Zeugnis].
der Fachkräftemangel | shortage of skilled workers | Der [Fachkräftemangel] trifft viele Firmen.
die Teilzeit | part-time work | Seit der Geburt arbeitet er in [Teilzeit].
das Homeoffice | working from home | Zwei Tage pro Woche bin ich im [Homeoffice].
# Technik
das Gerät | device, appliance | Schalten Sie das [Gerät] zuerst aus.
herunterladen | to download | Die App kann man kostenlos [herunterladen].
der Bildschirm | screen | Der [Bildschirm] bleibt schwarz.
die Datei | file | Ich kann die [Datei] nicht öffnen.
speichern | to save, store | Vergiss nicht, den Text zu [speichern].
löschen | to delete; to extinguish | Ich habe die Mail aus Versehen [gelöscht].
der Anwender | user | Der [Anwender] merkt davon nichts.
die Sicherheitslücke | security flaw | Das Update schließt eine [Sicherheitslücke].
das Kennwort | password | Wählen Sie ein langes [Kennwort].
verschlüsseln | to encrypt | Wir [verschlüsseln] alle Kundendaten.
der Akku | rechargeable battery | Mein [Akku] ist fast leer.
aufladen | to charge | Ich muss mein Handy [aufladen].
die Störung | fault, disruption | Wegen einer technischen [Störung] fällt der Zug aus.
die Anwendung | application; use | Die [Anwendung] läuft auf jedem Handy.
künstliche Intelligenz | artificial intelligence | Viele Firmen nutzen künstliche [Intelligenz].
die Entwicklung | development | Die [Entwicklung] hat zwei Jahre gedauert.
das Verfahren | process, procedure | Das neue [Verfahren] spart viel Energie.
das Zubehör | accessories | Das [Zubehör] ist im Preis enthalten.
der Stecker | plug | Zieh bitte den [Stecker] aus der Steckdose.
veraltet | outdated | Diese Software ist völlig [veraltet].
# Umwelt
die Umweltverschmutzung | pollution | Die [Umweltverschmutzung] nimmt weiter zu.
der Klimawandel | climate change | Der [Klimawandel] betrifft uns alle.
die Energiewende | energy transition | Die [Energiewende] kostet viel Geld.
erneuerbar | renewable | Windkraft ist eine [erneuerbare] Energie.
der Verbrauch | consumption | Der [Verbrauch] von Strom ist gesunken.
verschwenden | to waste | Wir sollten kein Wasser [verschwenden].
die Dürre | drought | Nach der langen [Dürre] fehlt überall Wasser.
die Überschwemmung | flood | Die [Überschwemmung] zerstörte viele Häuser.
schädlich | harmful | Zu viel Sonne ist [schädlich] für die Haut.
der Rohstoff | raw material | Holz ist ein wichtiger [Rohstoff].
die Verpackung | packaging | Die [Verpackung] ist aus Papier.
wiederverwenden | to reuse | Die Gläser kann man mehrmals [wiederverwenden].
aussterben | to die out, become extinct | Viele Tierarten sind vom [Aussterben] bedroht.
der Lebensraum | habitat | Der Eisbär verliert seinen [Lebensraum].
umweltfreundlich | environmentally friendly | Bahnfahren ist [umweltfreundlich].
der Ausstoß | emission, output | Der [Ausstoß] von CO2 muss sinken.
die Folge | consequence | Die Hitze ist eine [Folge] des Klimawandels.
bedrohen | to threaten | Der steigende Meeresspiegel [bedroht] die Insel.
die Landwirtschaft | agriculture | Die [Landwirtschaft] braucht viel Wasser.
verzichten auf | to do without | Ich [verzichte] seit einem Jahr auf Fleisch.
# Medien
die Nachrichten (Pl.) | news | Um acht Uhr sehen wir die [Nachrichten].
die Schlagzeile | headline | Die [Schlagzeile] stand auf jeder Titelseite.
berichten über | to report on | Alle Zeitungen [berichten] über den Unfall.
veröffentlichen | to publish | Der Verlag will den Roman im Mai [veröffentlichen].
die Quelle | source; spring | Nennen Sie bitte immer die [Quelle].
glaubwürdig | credible | Diese Geschichte klingt nicht sehr [glaubwürdig].
das Gerücht | rumour | Das ist nur ein [Gerücht].
die Werbung | advertising | Die [Werbung] unterbricht jeden Film.
der Beitrag | contribution; article | Ihr [Beitrag] wurde tausendmal geteilt.
die Umfrage | survey, poll | Laut einer [Umfrage] sind die meisten zufrieden.
die Sendung | broadcast, programme | Die [Sendung] läuft jeden Donnerstag.
die Zeitschrift | magazine | Beim Arzt lese ich gern eine [Zeitschrift].
das Abonnement | subscription | Ich habe das [Abonnement] gekündigt.
der Einfluss | influence | Soziale Medien haben großen [Einfluss].
die Öffentlichkeit | the public | Die [Öffentlichkeit] erfuhr erst spät davon.
sich informieren über | to find out about | Ich möchte mich über den Kurs [informieren].
sich herausstellen | to turn out | Das Gerücht hat sich als falsch [herausgestellt].
die Zensur | censorship | In manchen Ländern gibt es [Zensur].
übertreiben | to exaggerate | Jetzt [übertreibst] du aber!
verbreiten | to spread | Falsche Meldungen [verbreiten] sich schnell.
# Charakter
ehrgeizig | ambitious | Sie ist [ehrgeizig] und will nach oben.
eingebildet | conceited | Seit dem Erfolg ist er ganz schön [eingebildet].
gelassen | calm, composed | Sie blieb trotz der Kritik [gelassen].
hartnäckig | persistent, stubborn | Er fragte so [hartnäckig], bis er eine Antwort bekam.
hilfsbereit | helpful | Unsere neuen Nachbarn sind sehr [hilfsbereit].
leichtsinnig | careless, reckless | Es war [leichtsinnig], ohne Licht zu fahren.
misstrauisch | suspicious, distrustful | Der günstige Preis machte mich [misstrauisch].
oberflächlich | superficial | Das Gespräch blieb ziemlich [oberflächlich].
rücksichtsvoll | considerate | Bitte fahren Sie [rücksichtsvoll].
schlagfertig | quick-witted | Auf jede Frage antwortet sie [schlagfertig].
selbstbewusst | self-confident | Er trat vor der Gruppe sehr [selbstbewusst] auf.
stur | stubborn | Sei nicht so [stur] und hör ihr zu!
verlegen | embarrassed | Das Lob machte ihn ganz [verlegen].
vorsichtig | careful | Sei [vorsichtig], der Boden ist nass.
zurückhaltend | reserved | In neuen Gruppen ist sie eher [zurückhaltend].
aufmerksam | attentive | Das Publikum hörte [aufmerksam] zu.
begabt | gifted | Das Mädchen ist musikalisch sehr [begabt].
bescheiden | modest | Trotz seines Erfolgs blieb er [bescheiden].
die Geduld verlieren | to lose patience | Nach einer Stunde [verlor] sie die Geduld.
sich beherrschen | to control oneself | Er musste sich [beherrschen], um nicht zu lachen.
# Gesellschaft
die Bevölkerung | population | Ein Drittel der [Bevölkerung] ist über 60.
die Gerechtigkeit | justice, fairness | Alle Kinder brauchen gleiche Chancen, das ist [Gerechtigkeit].
die Gleichberechtigung | equal rights | Für [Gleichberechtigung] wurde lange gekämpft.
die Minderheit | minority | Auch eine [Minderheit] muss gehört werden.
die Mehrheit | majority | Die [Mehrheit] stimmte dafür.
das Vorurteil | prejudice | Das ist ein altes [Vorurteil].
die Einwanderung | immigration | Der Bericht beschreibt die [Einwanderung] seit 1950.
sich engagieren für | to be committed to | Er [engagiert] sich für obdachlose Menschen.
ehrenamtlich | voluntary, unpaid | Sie arbeitet [ehrenamtlich] im Tierheim.
die Armut | poverty | Viele Kinder leben in [Armut].
der Wohlstand | prosperity | Der [Wohlstand] ist ungleich verteilt.
die Wahl | election; choice | Bei der [Wahl] gewann eine kleine Partei.
der Bürger | citizen | Jeder [Bürger] darf seine Meinung sagen.
fordern | to demand | Die Bewohner [fordern] mehr Spielplätze.
unterdrücken | to suppress, oppress | Man kann die Wahrheit nicht ewig [unterdrücken].
die Verantwortung | responsibility | Eltern tragen eine große [Verantwortung].
benachteiligen | to disadvantage | Niemand darf wegen seines Alters [benachteiligt] werden.
der Zusammenhalt | solidarity, cohesion | In der Krise war der [Zusammenhalt] groß.
die Bildung | education | Gute [Bildung] darf nicht vom Geld abhängen.
der Rentner | pensioner | Mein Vater ist seit einem Jahr [Rentner].
# Verbindungswörter
dennoch | nevertheless | Es war spät, [dennoch] blieb sie.
allerdings | however, though | Das Hotel war schön, [allerdings] etwas laut.
hingegen | in contrast, whereas | Er liebt Berge, sie [hingegen] das Meer.
außerdem | besides, in addition | Es ist zu teuer und [außerdem] zu klein.
folglich | consequently | Der Strom fiel aus, [folglich] stand alles still.
falls | in case, if | Ruf mich an, [falls] du Hilfe brauchst.
sofern | provided that | Wir kommen, [sofern] das Wetter hält.
indem | by (doing) | Man lernt, [indem] man Fehler macht.
während | while; during | Sie las, [während] er kochte.
bevor | before | Ruf an, [bevor] du kommst.
nachdem | after | [Nachdem] er gegessen hatte, schlief er ein.
sobald | as soon as | Ich melde mich, [sobald] ich etwas weiß.
solange | as long as | [Solange] es regnet, bleiben wir hier.
statt | instead of | [Statt] eines Autos kaufte sie ein Fahrrad.
sowohl … als auch | both … and | Sie spricht sowohl Deutsch [als] auch Polnisch.
weder … noch | neither … nor | Er trinkt weder Kaffee [noch] Tee.
entweder … oder | either … or | Wir treffen uns entweder heute [oder] morgen.
je … desto | the … the | Je mehr ich übe, [desto] besser werde ich.
insofern | in that respect | Sie hatte [insofern] recht, als das Geld fehlte.
infolge | as a result of | [Infolge] des Sturms fielen viele Züge aus.`},
C1: {color: "#8a3fd1", text: `
# Genau beschreiben
gravierend | serious, grave | Der Bericht enthält einen [gravierenden] Fehler.
unerlässlich | indispensable | Regelmäßiges Üben ist [unerlässlich].
beträchtlich | considerable | Der Schaden ist [beträchtlich].
geringfügig | slight, minor | Die Preise sind nur [geringfügig] gestiegen.
fragwürdig | questionable | Diese Methode ist ziemlich [fragwürdig].
einschlägig | relevant (in the field) | Bewerber brauchen [einschlägige] Berufserfahrung.
offenkundig | obvious, evident | Es ist [offenkundig], dass er lügt.
stichhaltig | sound, valid (argument) | Dafür gibt es keinen [stichhaltigen] Beweis.
langwierig | lengthy, protracted | Der Prozess war [langwierig] und teuer.
willkürlich | arbitrary | Die Auswahl wirkte völlig [willkürlich].
überflüssig | superfluous | Dieser Satz ist [überflüssig], streich ihn.
vielfältig | diverse, varied | Die Aufgaben sind [vielfältig] und spannend.
prägnant | concise, succinct | Fassen Sie das bitte kurz und [prägnant] zusammen.
schlüssig | conclusive, coherent | Ihre Erklärung klingt [schlüssig].
heikel | delicate, tricky | Das ist ein [heikles] Thema.
aufwendig | costly, elaborate | Die Reparatur ist sehr [aufwendig].
unumgänglich | unavoidable | Eine Operation ist leider [unumgänglich].
marginal | marginal | Der Unterschied ist nur [marginal].
ausschlaggebend | decisive | Der Preis war am Ende [ausschlaggebend].
zeitgemäß | up to date, modern | Diese Regelung ist nicht mehr [zeitgemäß].
# Argumentieren
die These | thesis, proposition | Diese [These] lässt sich leicht prüfen.
etwas in Frage stellen | to call into question | Niemand hat das Ergebnis in [Frage] gestellt.
etwas untermauern | to back up, substantiate | Die Zahlen [untermauern] ihre Aussage.
etwas entkräften | to refute, invalidate | Diesen Vorwurf konnte er leicht [entkräften].
etwas einräumen | to concede | Der Minister musste [einräumen], dass Fehler passiert sind.
der Aspekt | aspect | Ein wichtiger [Aspekt] fehlt noch.
die Schlussfolgerung | conclusion | Welche [Schlussfolgerung] ziehen Sie daraus?
etwas verdeutlichen | to clarify, illustrate | Ein Beispiel soll das Problem [verdeutlichen].
der Zusammenhang | connection, context | Zwischen beiden Fällen besteht ein [Zusammenhang].
nichtsdestotrotz | nonetheless | Es war riskant, [nichtsdestotrotz] hat es sich gelohnt.
demzufolge | accordingly, hence | Die Kosten steigen, [demzufolge] auch die Preise.
sich auswirken auf | to have an effect on | Der Lärm [wirkt] sich auf den Schlaf aus.
etwas voraussagen | to predict | Das hätte niemand [voraussagen] können.
ausgehend von | on the basis of, starting from | [Ausgehend] von diesen Zahlen planen wir neu.
im Hinblick auf | with regard to | Im [Hinblick] auf die Kosten gibt es Zweifel.
etwas abwägen | to weigh up | Man muss Nutzen und Risiko [abwägen].
der Einwand | objection | Ihr [Einwand] ist berechtigt.
sich erübrigen | to be unnecessary | Damit hat sich die Frage [erübrigt].
einer Sache zugrunde liegen | to underlie something | Dem Streit liegt ein Missverständnis [zugrunde].
etwas pauschalisieren | to generalise | Man sollte das nicht [pauschalisieren].
# Wirtschaft
die Konjunktur | economic situation, cycle | Die [Konjunktur] erholt sich langsam.
der Aufschwung | upturn, recovery | Die Branche erlebt einen [Aufschwung].
die Rezession | recession | Viele Experten fürchten eine [Rezession].
die Insolvenz | insolvency, bankruptcy | Die Firma musste [Insolvenz] anmelden.
die Nachfrage | demand | Die [Nachfrage] nach Wohnungen ist hoch.
der Wettbewerb | competition | Der [Wettbewerb] wird immer härter.
das Wachstum | growth | Das [Wachstum] lag bei zwei Prozent.
die Investition | investment | Die [Investition] zahlt sich erst später aus.
die Lieferkette | supply chain | Eine unterbrochene [Lieferkette] kostet Millionen.
der Vorstand | executive board | Der [Vorstand] tagt am Montag.
der Aktionär | shareholder | Jeder [Aktionär] hat eine Stimme.
die Übernahme | takeover | Die [Übernahme] wurde gestern bekannt.
die Marge | margin | Bei Lebensmitteln ist die [Marge] gering.
etwas subventionieren | to subsidise | Der Staat [subventioniert] den Nahverkehr.
der Haushaltsplan | budget (public) | Der [Haushaltsplan] wurde knapp beschlossen.
die Verschuldung | indebtedness | Die [Verschuldung] der Städte wächst.
wettbewerbsfähig | competitive | Nur so bleiben wir [wettbewerbsfähig].
einbrechen | to slump; to break in | Im März ist der Absatz [eingebrochen].
der Absatz | sales; paragraph | Der [Absatz] von E-Bikes steigt weiter.
etwas auslagern | to outsource | Die Buchhaltung wurde [ausgelagert].
# Recht und Regeln
die Haftung | liability | Für Garderobe übernehmen wir keine [Haftung].
der Anspruch auf | entitlement to | Sie haben [Anspruch] auf Entschädigung.
rechtskräftig | legally binding, final | Das Urteil ist noch nicht [rechtskräftig].
gegen etwas verstoßen | to violate, infringe | Das [verstößt] gegen den Datenschutz.
die Vorschrift | regulation | Diese [Vorschrift] gilt für alle Betriebe.
der Paragraf | section (of a law) | Welcher [Paragraf] regelt das?
jemanden verklagen | to sue someone | Der Mieter will den Eigentümer [verklagen].
das Urteil | verdict, judgement | Das [Urteil] fällt nächste Woche.
der Zeuge | witness | Ein [Zeuge] hat alles gesehen.
der Datenschutz | data protection | Beim [Datenschutz] gibt es keine Ausnahmen.
die Genehmigung | permit, approval | Ohne [Genehmigung] darf man hier nicht bauen.
etwas untersagen | to prohibit (formal) | Das Betreten der Baustelle ist [untersagt].
geltend machen | to assert (a claim) | Er will seinen Anspruch geltend [machen].
der Vorwurf | accusation, reproach | Den [Vorwurf] weist sie zurück.
die Auflage | condition, requirement | Der Antrag wurde mit einer [Auflage] genehmigt.
strafbar | punishable, criminal | Schwarzfahren ist [strafbar].
der Verdacht | suspicion | Der [Verdacht] fiel sofort auf ihn.
jemanden ermächtigen | to authorise someone | Hiermit [ermächtige] ich meine Tochter zur Abholung.
die Klausel | clause | Diese [Klausel] ist unwirksam.
unzulässig | not permitted, inadmissible | Eine solche Frage ist im Bewerbungsgespräch [unzulässig].
# Redewendungen
die Daumen drücken | to keep one's fingers crossed | Ich drücke dir für morgen die [Daumen]!
den Faden verlieren | to lose the thread | Entschuldigung, ich habe den [Faden] verloren.
auf der Hand liegen | to be obvious | Der Grund liegt auf der [Hand].
etwas auf die lange Bank schieben | to put off, procrastinate | Schieb das nicht auf die lange [Bank].
ins Fettnäpfchen treten | to put one's foot in it | Mit der Frage bin ich ins [Fettnäpfchen] getreten.
kein Blatt vor den Mund nehmen | not to mince one's words | Sie nimmt kein [Blatt] vor den Mund.
den Nagel auf den Kopf treffen | to hit the nail on the head | Damit triffst du den [Nagel] auf den Kopf.
Schwein haben | to be lucky | Da hast du aber [Schwein] gehabt!
etwas auf dem Herzen haben | to have something on one's mind | Du hast doch etwas auf dem [Herzen].
die Nase voll haben | to be fed up | Ich habe die [Nase] voll von dem Lärm.
jemandem auf den Keks gehen | to get on someone's nerves | Seine Witze gehen mir auf den [Keks].
Tomaten auf den Augen haben | to be blind to the obvious | Hast du [Tomaten] auf den Augen?
einen Kater haben | to have a hangover | Nach der Feier hatte er einen [Kater].
unter vier Augen | in private | Können wir kurz unter vier [Augen] sprechen?
im Stich lassen | to let down, abandon | Ich lasse dich nicht im [Stich].
aus dem Stegreif | off the cuff | Sie hielt die Rede aus dem [Stegreif].
das ist nicht mein Bier | that's not my problem | Wie er das löst, ist nicht mein [Bier].
um den heißen Brei reden | to beat about the bush | Rede nicht um den heißen [Brei] herum!
alles in Butter | everything is fine | Keine Sorge, alles in [Butter].
jemandem reinen Wein einschenken | to tell someone the truth | Es ist Zeit, ihm reinen [Wein] einzuschenken.
# Wissenschaft
die Erkenntnis | insight, finding | Diese [Erkenntnis] kam zu spät.
die Studie | study | Die [Studie] umfasst 2.000 Personen.
etwas erforschen | to research, explore | Sie [erforscht] die Sprache der Wale.
die Annahme | assumption | Diese [Annahme] war falsch.
der Nachweis | proof, evidence | Der [Nachweis] gelang erst im dritten Versuch.
der Versuch | attempt; experiment | Der erste [Versuch] ist gescheitert.
die Stichprobe | sample | Die [Stichprobe] war zu klein.
messbar | measurable | Der Effekt ist kaum [messbar].
repräsentativ | representative | Die Umfrage ist nicht [repräsentativ].
die Auswertung | evaluation, analysis | Die [Auswertung] der Daten dauert noch.
etwas schlussfolgern | to conclude | Daraus kann man nicht viel [schlussfolgern].
bahnbrechend | groundbreaking | Ihre Arbeit gilt als [bahnbrechend].
die Fragestellung | research question, issue | Die [Fragestellung] ist noch zu allgemein.
der Forscher | researcher | Ein [Forscher] aus Jena bekam den Preis.
die Wahrscheinlichkeit | probability | Die [Wahrscheinlichkeit] liegt bei zehn Prozent.
die Messung | measurement | Die [Messung] dauert nur wenige Sekunden.
die Abweichung | deviation | Eine kleine [Abweichung] ist normal.
umfassend | comprehensive | Das Buch gibt einen [umfassenden] Überblick.
das Phänomen | phenomenon | Dieses [Phänomen] ist noch nicht erklärt.
empirisch | empirical | Diese Theorie ist [empirisch] gut belegt.
# Zwischentöne
durchaus | certainly, quite | Das ist [durchaus] möglich.
immerhin | at least, after all | Er kam zu spät, aber [immerhin] kam er.
ohnehin | anyway | Ich muss [ohnehin] in die Stadt.
geradezu | downright, virtually | Das Angebot ist [geradezu] lächerlich.
lediglich | merely, only | Es fehlt [lediglich] eine Unterschrift.
keineswegs | by no means | Das ist [keineswegs] sicher.
zumal | especially since | Ich bleibe hier, [zumal] es regnet.
mitunter | sometimes, occasionally | Das kann [mitunter] Wochen dauern.
vermutlich | presumably | Sie steckt [vermutlich] im Stau.
offensichtlich | obviously | Er hat uns [offensichtlich] vergessen.
bislang | so far, until now | Das hat [bislang] niemand bemerkt.
einigermaßen | reasonably, somewhat | Mir geht es wieder [einigermaßen] gut.
gewissermaßen | in a way, so to speak | Sie ist [gewissermaßen] die Chefin hier.
grundsätzlich | in principle; as a rule | Ich bin [grundsätzlich] dafür, habe aber Fragen.
mittlerweile | by now, meanwhile | Er spricht [mittlerweile] fließend Deutsch.
nahezu | almost, nearly | Der Saal war [nahezu] leer.
ausgerechnet | of all (people, things) | Warum muss es [ausgerechnet] heute regnen?
beinahe | almost | Ich hätte es [beinahe] vergessen.
womöglich | possibly | Er hat [womöglich] den Zug verpasst.
schlichtweg | simply, quite plainly | Das ist [schlichtweg] falsch.
# Handeln und entscheiden
etwas in Angriff nehmen | to tackle something | Morgen nehmen wir das Problem in [Angriff].
auf etwas angewiesen sein | to depend on, rely on | Wir sind auf Ihre Hilfe [angewiesen].
etwas unterbinden | to put a stop to | Die Polizei konnte den Streit [unterbinden].
etwas gewährleisten | to guarantee, ensure | Wir [gewährleisten] eine schnelle Lieferung.
sich durchringen zu | to bring oneself to | Er konnte sich zu keiner Entscheidung [durchringen].
zögern | to hesitate | [Zögern] Sie nicht, mich anzurufen.
scheitern an | to fail because of | Der Plan ist am Geld [gescheitert].
etwas bewältigen | to cope with, manage | Diese Menge ist kaum zu [bewältigen].
jemanden umstimmen | to change someone's mind | Ich konnte ihn leider nicht [umstimmen].
etwas ergreifen | to seize; to take (measures) | Diese Chance solltest du [ergreifen].
sich weigern | to refuse | Er [weigert] sich, den Fehler zuzugeben.
etwas befolgen | to follow, obey | Bitte [befolgen] Sie die Anweisungen.
etwas hinnehmen | to put up with | So eine Antwort kann ich nicht [hinnehmen].
etwas aufschieben | to put off, delay | Unangenehmes sollte man nicht [aufschieben].
etwas delegieren | to delegate | Sie muss lernen, Aufgaben zu [delegieren].
etwas beschließen | to decide, resolve | Der Rat hat den Umbau [beschlossen].
auf etwas zurückgreifen | to fall back on | Im Notfall können wir auf Reserven [zurückgreifen].
etwas meistern | to master, handle | Sie hat die Krise gut [gemeistert].
etwas anordnen | to order, direct | Der Arzt hat strenge Bettruhe [angeordnet].
etwas in Kauf nehmen | to accept (a downside) | Den Umweg nehme ich gern in [Kauf].`},
C2: {color: "#b0184f", text: `
# Gehobene Sprache
obliegen | to be incumbent on | Die Aufsicht [obliegt] der Stadt.
etwas anmuten | to seem, strike one as | Der Vorschlag [mutet] etwas seltsam an.
unabdingbar | absolutely essential | Vertrauen ist dafür [unabdingbar].
einer Sache entbehren | to lack something | Dieser Vorwurf [entbehrt] jeder Grundlage.
hinreichend | sufficient, adequate | Das ist noch nicht [hinreichend] geklärt.
etwas erwägen | to consider, contemplate | Die Firma [erwägt] einen Umzug.
sich anschicken | to be about to, prepare to | Sie [schickte] sich an, zu gehen.
der Umstand | circumstance | Dieser [Umstand] blieb unerwähnt.
etwas bekunden | to express, declare | Viele [bekundeten] ihr Interesse.
ungeachtet | regardless of | [Ungeachtet] der Kritik blieb sie im Amt.
mutmaßlich | alleged, presumed | Der [mutmaßliche] Täter wurde befragt.
etwas herbeiführen | to bring about | Nur ein Gespräch kann eine Lösung [herbeiführen].
vermeintlich | supposed, ostensible | Der [vermeintliche] Fehler war Absicht.
sich vergewissern | to make sure | Sie [vergewisserte] sich, dass die Tür zu war.
etwas verinnerlichen | to internalise | Diese Regel hat er längst [verinnerlicht].
unweigerlich | inevitably | Das führt [unweigerlich] zu Streit.
der Inbegriff | epitome | Sie ist der [Inbegriff] von Eleganz.
einer Sache Rechnung tragen | to take account of | Das Gesetz muss dem [Rechnung] tragen.
das Augenmerk richten auf | to focus attention on | Wir richten unser [Augenmerk] auf die Qualität.
zuteilwerden | to be granted, bestowed | Ihr soll eine große Ehre [zuteilwerden].
# Redensarten
etwas aus dem Ärmel schütteln | to produce with ease | So ein Konzept schüttelt man nicht aus dem [Ärmel].
das Handtuch werfen | to throw in the towel | Nach zwei Jahren warf er das [Handtuch].
auf Messers Schneide stehen | to hang in the balance | Die Verhandlung steht auf Messers [Schneide].
jemandem einen Bären aufbinden | to pull someone's leg | Da hat er dir einen [Bären] aufgebunden.
den Teufel an die Wand malen | to imagine the worst | Mal nicht gleich den [Teufel] an die Wand!
die Kirche im Dorf lassen | not to get carried away | Lassen wir doch die [Kirche] im Dorf.
etwas durch die Blume sagen | to say something indirectly | Sie hat es ihm durch die [Blume] gesagt.
mit allen Wassern gewaschen sein | to know every trick | Dieser Händler ist mit allen [Wassern] gewaschen.
Öl ins Feuer gießen | to add fuel to the fire | Mit dem Satz hat er Öl ins [Feuer] gegossen.
zwischen den Stühlen sitzen | to be caught in the middle | Als Vermittler sitzt man oft zwischen den [Stühlen].
das Eis brechen | to break the ice | Ein kleiner Witz kann das [Eis] brechen.
jemandem den Wind aus den Segeln nehmen | to take the wind out of someone's sails | Mit dem Rabatt nahm sie ihm den [Wind] aus den Segeln.
aus allen Wolken fallen | to be flabbergasted | Als ich das hörte, fiel ich aus allen [Wolken].
den Löwenanteil bekommen | to get the lion's share | Den [Löwenanteil] bekam natürlich der Chef.
etwas unter den Teppich kehren | to sweep under the rug | Man wollte den Skandal unter den [Teppich] kehren.
das fünfte Rad am Wagen sein | to be the odd one out | Auf der Feier war ich das fünfte [Rad] am Wagen.
sich mit fremden Federn schmücken | to take credit for others' work | Er schmückt sich gern mit fremden [Federn].
ein zweischneidiges Schwert | a double-edged sword | Homeoffice ist ein zweischneidiges [Schwert].
der Tropfen auf den heißen Stein | a drop in the ocean | Die Spende ist nur ein [Tropfen] auf den heißen Stein.
in den sauren Apfel beißen | to bite the bullet | Wir müssen wohl in den sauren [Apfel] beißen.
# Kritik und Ironie
spöttisch | mocking | Er lachte [spöttisch] über den Vorschlag.
haarsträubend | outrageous, hair-raising | Das ist ein [haarsträubender] Unsinn.
hanebüchen | preposterous | Seine Ausrede war [hanebüchen].
süffisant | smug | Sie lächelte [süffisant] und schwieg.
bissig | cutting, biting | Auf die Frage kam nur ein [bissiger] Kommentar.
sich mokieren über | to mock, sneer at | Alle [mokierten] sich über seinen Hut.
beschönigen | to gloss over | Wir wollen nichts [beschönigen]: Es steht schlecht.
die Floskel | empty phrase, cliché | Der Brief besteht nur aus [Floskeln].
großspurig | boastful, grandiose | Er hatte [großspurig] einen Sieg angekündigt.
anmaßend | presumptuous, arrogant | Diese Forderung finde ich [anmaßend].
etwas verharmlosen | to play down, trivialise | Man darf die Gefahr nicht [verharmlosen].
scheinheilig | hypocritical | Tu nicht so [scheinheilig]!
der Seitenhieb | sideswipe | Diesen [Seitenhieb] konnte er sich nicht verkneifen.
abgedroschen | hackneyed, trite | Der Witz ist doch längst [abgedroschen].
sich echauffieren | to get worked up | Er [echauffierte] sich über den Service.
unverfroren | brazen, impudent | Sie hat [unverfroren] nach mehr Geld gefragt.
etwas ins Lächerliche ziehen | to ridicule | Zieh das bitte nicht ins [Lächerliche].
hochtrabend | pompous, high-flown | Hinter dem [hochtrabenden] Titel steckt wenig.
lapidar | terse, succinct | Er antwortete [lapidar]: Nein.
polemisch | polemical | Die Debatte wurde schnell [polemisch].
# Feine Unterschiede
nachgerade | positively, virtually | Das ist [nachgerade] eine Beleidigung.
sukzessive | gradually, step by step | Die Preise werden [sukzessive] erhöht.
latent | latent, underlying | Es gab immer eine [latente] Spannung im Team.
ambivalent | ambivalent | Mein Verhältnis zu dieser Stadt ist [ambivalent].
subtil | subtle | Der Unterschied ist sehr [subtil].
akribisch | meticulous | Sie hat alle Quellen [akribisch] geprüft.
lakonisch | laconic | Seine [lakonische] Antwort war: Pech gehabt.
minutiös | in minute detail | Der Ablauf war [minutiös] geplant.
stringent | rigorous, compelling | Ihr Vortrag war klar und [stringent].
probat | tried and tested | Ein Spaziergang ist ein [probates] Mittel gegen Stress.
obsolet | obsolete | Mit dem neuen System wird das alte [obsolet].
kohärent | coherent | Der Text ist noch nicht [kohärent].
eklatant | blatant, striking | Das ist ein [eklatanter] Verstoß.
diffus | vague, diffuse | Sie hatte ein [diffuses] Gefühl der Angst.
prekär | precarious | Die finanzielle Lage ist [prekär].
redundant | redundant | Diese Information ist [redundant].
vage | vague | Er machte nur [vage] Andeutungen.
rigoros | rigorous, strict | Die Regeln werden [rigoros] durchgesetzt.
profan | mundane, ordinary | Der Grund war ganz [profan]: Er hatte Hunger.
essenziell | essential | Schlaf ist für das Lernen [essenziell].
# Eleganter formulieren
zum Ausdruck bringen | to express | Sie brachte ihre Dankbarkeit zum [Ausdruck].
in Vergessenheit geraten | to fall into oblivion | Der Dichter ist in [Vergessenheit] geraten.
Anstoß erregen | to cause offence | Das Plakat hat [Anstoß] erregt.
Abhilfe schaffen | to remedy | Ein zweiter Drucker würde [Abhilfe] schaffen.
etwas zur Diskussion stellen | to put up for discussion | Ich möchte diesen Punkt zur [Diskussion] stellen.
auf Ablehnung stoßen | to meet with rejection | Die Idee stieß auf [Ablehnung].
in Erwägung ziehen | to take into consideration | Haben Sie einen Verkauf in [Erwägung] gezogen?
Einfluss nehmen auf | to exert influence on | Wir können darauf keinen [Einfluss] nehmen.
etwas in den Wind schlagen | to disregard (advice) | Er schlug alle Warnungen in den [Wind].
den Anschein erwecken | to give the impression | Das soll nicht den [Anschein] erwecken, wir hätten Zeit.
zur Geltung kommen | to show to advantage | Hier kommt das Bild gut zur [Geltung].
Nachsicht üben | to be lenient | Bei Anfängern sollte man [Nachsicht] üben.
in Verruf geraten | to fall into disrepute | Die Klinik ist in [Verruf] geraten.
Vorsicht walten lassen | to exercise caution | Hier sollte man [Vorsicht] walten lassen.
von Belang sein | to be of importance | Das ist für uns nicht von [Belang].
etwas außer Acht lassen | to disregard | Diesen Punkt dürfen wir nicht außer [Acht] lassen.
zum Erliegen kommen | to come to a standstill | Der Verkehr kam völlig zum [Erliegen].
Verzicht üben | to practise restraint | Alle müssen ein wenig [Verzicht] üben.
sich in Grenzen halten | to be limited | Meine Begeisterung hält sich in [Grenzen].
etwas unter Beweis stellen | to prove, demonstrate | Nun kann sie ihr Können unter [Beweis] stellen.`}
};

// Stations join the themes, so decks, reviews and lists treat them like every other topic.
Object.entries(LEVELS).forEach(([level, {color, text}]) => {
  text.trim().split(/^# /m).filter(Boolean).forEach((block, s) => {
    const [name, ...lines] = block.trim().split("\n"), t = THEMES.length, theme = {name, color, level, track: "level", ids: []};
    lines.forEach((line, i) => {
      const [w, en, ex] = line.split(" | "), n = i + 1, id = `l-${level.toLowerCase()}-${s + 1}-${String(n).padStart(2, "0")}`;
      WORDS[id] = {id, t, n, w, en, ex, de: "", pair: [w, en]};
      theme.ids.push(id);
      ORDER.push(id);
    });
    THEMES.push(theme);
  });
});
