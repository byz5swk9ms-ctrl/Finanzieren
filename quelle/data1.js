// Kursinhalt Teil 1: Meta + Themen + Zusammenfassungen. Quelle: ausschließlich die PDF (Seitenangaben = PDF-Seite).
module.exports = {
  meta: {
    id: 'finanzieren-2026',
    title: 'Finanzieren',
    subtitle: 'Prüfungsvorbereitung Beratungsgespräch',
    source: 'Eigene Unterlagen (PDF, 34 Seiten)',
    examDate: '2026-12-15',
    examTime: '12:00',
    note: 'Alle Inhalte stammen aus deinen Unterlagen. „S.“ = Seite in der PDF.'
  },
  topics: [
    { id: 'kredit', title: 'Kreditvertrag & Grundlagen', short: 'Grundlagen',
      summary: [
        { h: 'Was ist ein Kreditvertrag?', src: [1], pts: [
          'Ein Kreditvertrag ist ein Darlehensvertrag über Geld, bei dem ein Entgelt (Zinsen) vereinbart wird.',
          'Beim Kredit stellen Kreditgeber:innen den Kreditnehmer:innen Finanzmittel gegen Entgelt (Zinsen) zur Verfügung.',
          'Die Verrechnung erfolgt kontokorrentmäßig: Zahlungen werden täglich berücksichtigt und die Zinsberechnung erfolgt auf Basis dieser Zahlungen.'
        ]},
        { h: 'Geschäftsfähigkeit', src: [1], pts: [
          'Wer einen Vertrag abschließen will, muss geschäftsfähig sein: sich selbst durch Vertrag zu Leistungen verpflichten können.',
          'Richtet sich nach Alter und geistigem Zustand.',
          'Kinder unter 7 Jahren und geistig schwer behinderte Personen (jeden Alters): nicht geschäftsfähig.',
          'Zwischen 7 und 18 Jahren: beschränkt geschäftsfähig.',
          'Ab 18 Jahren: grundsätzlich unbeschränkt geschäftsfähig. Auch Volljährige können nicht voll geschäftsfähig sein (z. B. Erwachsenenvertretung).'
        ]},
        { h: 'Bedingungen der Kreditgewährung', src: [1], pts: [
          'Der Kreditvertrag enthält die wesentlichen Bedingungen: Betrag, Konditionen, Sicherheiten und Rückzahlung.',
          'Außerdem wird vereinbart, dass die AGB und die „Rahmenbedingungen für Finanzierungen“ gelten. Sie enthalten Bestimmungen für alle (Finanzierungs-)Verträge, damit diese nicht in jedem Vertrag neu vereinbart werden müssen.'
        ]},
        { h: 'Zinsverrechnung und Tilgungsplan', src: [1], pts: [
          'Zinsverrechnung im Vorhinein = antizipativ.',
          'Zinsverrechnung im Nachhinein = dekursiv.',
          'Der Tilgungsplan gibt eine Übersicht über Zahlungstermine, Höhe der Tilgung bzw. Zinszahlung und die jeweils verbleibende Restschuld.'
        ]},
        { h: 'Kreditfähigkeit und Kreditwürdigkeit', src: [8], pts: [
          'Kreditfähigkeit: HHR, Leistbarkeitsprüfung.',
          'Kreditwürdigkeit: Vertrauen und Zuverlässigkeit des KN – KSV, CRIF, Umsätze, vergangene Rückführung, Inkassozahlungen?'
        ]},
        { h: 'Welches Gesetz?', src: [8, 26], pts: [
          'HIKrG: Wohnkredit.',
          'VKrG (VVI): Konsumkredit – Konsumfinanzierungen, die nicht mit einer Hypothek besichert sind.'
        ]},
        { h: 'Ehegattenbelehrung (§ 25a KSchG)', src: [2], pts: [
          'Kreditinstitute müssen Ehegatt:innen, die gemeinsam für einen Kredit haften (Mitkreditnehmer:in oder Bürg:in), in einer eigenen Urkunde aufklären, dass',
          '… jede und jeder für den ganzen Kredit in Anspruch genommen werden kann,',
          '… diese Haftung auch bei Auflösung der Ehe bestehen bleibt und',
          '… das Gericht bei einer Scheidung diese Haftung (auf Antrag) auf eine Ausfallsbürgschaft beschränken kann (§ 98 Ehegesetz).'
        ]}
      ]
    },
    { id: 'hhr', title: 'Haushaltsrechnung & Leistbarkeit', short: 'Haushaltsrechnung',
      summary: [
        { h: 'Vorab zu erledigen: Kundendaten', src: [4], pts: [
          'Familienstand, Anzahl der Kinder, Berufsstand und ÖNACE, KfZ korrekt erfassen.'
        ]},
        { h: 'Einkommen – was darf angesetzt werden?', src: [4], pts: [
          'Nur nachgewiesenes Einkommen. Ausnahme: branchenübliches Trinkgeld bei Privatkunden (50/30/300-Regel).',
          '50/30/300-Regel: max. 50 % des vom Kunden angegebenen Trinkgelds, max. jedoch 30 % vom Nettoeinkommen, jedoch max. EUR 300,–.',
          'Unterlagen unverzüglich scannen bzw. dem FAN beilegen.',
          'Lohnzettel der letzten 3 Monate.',
          'EST-Erklärung bzw. -Bescheid nicht älter als 30 Monate.',
          'Einkommen von Kindern bzw. Eltern, Geschwistern darf nicht angesetzt werden (nicht koppeln).',
          'Inoffizielles Einkommen (Nachbarschaftshilfe …) darf nicht angesetzt werden.',
          'Mieteinnahmen lt. Kontoumsätzen: 70 % der Nettomiete, wenn ein Mietvertrag vorliegt, sonst 50 % der Mieteingänge.',
          'Bei Vermietung und Verpachtung EAR vorlegen lassen, damit AfA und Zinsen korrigiert werden können.',
          'Kein Ansatz von Zuschüssen der Eltern (Votum vom Kreditrisikomanagement erforderlich).',
          'Eingang von Honorarnoten: EAR vorlegen lassen.',
          'Verpflichtende Stellungnahme zu angesetzten Zusatzeinkommen bzw. zur Reduktion der Standardausgaben.'
        ]},
        { h: 'Ausgaben-Felder', src: [4], pts: [
          'Kommunikation/Medien: Basiswert EUR 45,– ist in den Standardlebenshaltungskosten enthalten. Höhere Ausgaben im Zusatzfeld Kommunikation/Medien eingeben.',
          'Mobilität: EUR 270,– Pauschale, wenn der Kunde ein Auto hat. Feld „Sonstige Mobilität“ mit EUR 130,– befüllen bei zwei Autos auf Wechselkennzeichen, pro Motorrad und wenn die KFZ-Versicherung EUR 150,– im Monat übersteigt.',
          'Wohnkosten: Liegt kein Nachweis vor, mindestens EUR 700,– (Mietkosten) ansetzen.',
          'Sonderfall Kunde wohnt bei den Eltern (Adressabgleich): reduzierte Wohnkosten möglich, plausible Altersgrenze beachten.'
        ]},
        { h: 'HHR-Pauschalsätze', src: [5], pts: [
          'Ab 15.04.2026: Lebenshaltungskosten 1. Person EUR 780,–, 2. Person EUR 450,–, jedes Kind EUR 320,–, Mobilität pro KfZ EUR 270,–.',
          'Davor (seit 17.11.2025): 752,– / 437,– / 310,– / 262,–. Erhöhung um 28,– / 13,– / 10,– / 8,–.'
        ]},
        { h: 'Haushaltseinkommen (VKrG ab 20.11.)', src: [2], pts: [
          'Beantragt nur 1 Person den Kredit, kann bei Familienstand „verheiratet“, „verpartnert“ oder „in Lebensgemeinschaft“ das Haushaltseinkommen angegeben werden.',
          'Es umfasst das Nettoeinkommen von Antragsteller:in und Partner:in in Summe, ohne Familienbeihilfe und/oder Alimente. Das Partnereinkommen muss nicht belegt werden.',
          'Liegt das Einkommen der Kreditnehmer:in unter 75 % des Haushaltseinkommens, werden Fixausgaben und Standardlebenshaltungskosten um 25 % reduziert (mit Hinweis dokumentiert).',
          'Die Erfassung des Haushaltseinkommens ist in der Stellungnahme zu dokumentieren.'
        ]},
        { h: 'Zweiter Kreditnehmer / 2. Person', src: [2, 3], pts: [
          'Daten kommen aus „Kunde“ bzw. „ONE“, wenn die Personen verknüpft sind. Kundenbeziehungen korrekt anlegen.',
          'Als zweite Person nur Ehepartner oder Lebensgefährten im gemeinsamen Haushalt.',
          'Einkommen eines zweiten Kreditnehmers nur, wenn er mitverpflichtet ist (Mitkreditnehmer oder Bürge). Nachvollziehbarer Nutzen bzw. eigenes wirtschaftliches Interesse muss gegeben sein.',
          'Zustimmungserklärung 2. Person: nur bei Überziehungsrahmen, wenn bereits eine gemeinsame Finanzierung besteht und ohne das Einkommen der 2. Person keine positive HHR darstellbar wäre.',
          'Zusätzlich schriftliche Erklärung des Partners, dass seine Einkommensdaten verwendet werden dürfen. Abrufbar im Vorlagen-Service, vor Verwendung zu unterfertigen.',
          'Die 2. Person ist in der EDV anzulegen und zu legitimieren.',
          'Unterfertigte Erklärung inkl. Einkommensunterlagen im Dokumentenportal unter Bonitätsunterlagen/Einkommensnachweis verscannen.',
          'Achtung: gilt nur für den aktuellen Geschäftsfall, nicht für Wohn- und Konsumfinanzierungen.'
        ]},
        { h: 'Studierende und vermögende Kunden', src: [3], pts: [
          'Studierende – anerkannt: regelmäßige Unterstützung aus dem Familienkreis, Studienbeihilfe, sonstige regelmäßige und nachvollziehbare Zahlungseingänge (Erfassung unter „sonstige monatliche Einkommen“).',
          'Nicht anerkannt: Eigenüberweisungen, Erlöse aus Willhaben, eBay, Vinted etc., einmalige oder unregelmäßige Eingänge, nicht nachvollziehbare Gutschriften. Plausibilisierung anhand der Kontoumsätze.',
          'Vermögende Kunden: Leistbarkeit über Vermögenserträge (Zinsen, Dividenden, Fonds-Ausschüttungen, Mieteinnahmen, sonstige nachhaltige Erträge).',
          'Voraussetzung: nachvollziehbare Dokumentation und Nachweis der Nachhaltigkeit über mindestens 24 Monate.'
        ]},
        { h: 'Leistbarkeit und Kennzahlen', src: [5, 6, 9], pts: [
          'Leistbarkeit und Rückzahlungsfähigkeit sind zentrale Voraussetzungen für die Kreditvergabe.',
          'Negative Leistbarkeit bei Konsumkrediten (Klick Kredit, Konsumkredit Select im FAN): Unterdeckung in der HHR und/oder Regel „DSTI > 50 %“ schlägt an.',
          'Bei Überziehungsrahmen und Kreditkarten mit Teilzahlung: DSTI > 50 % und/oder DTI größer dem Threshold je Risikoklasse.',
          'DTI (Debt to Income) = Gesamtverschuldung / Jahresnettoeinkommen. DSTI (Debt Service to Income) stellt den Gesamtschuldendienst dem Einkommen gegenüber.',
          'Wohnfinanzierung (S. 9): BELQ 90 %, DSTI (Schuldendienstquote) 40 %, LFZ 35 Jahre – AA wird rot, wenn eins davon nicht passt.',
          'Ältere Kunden, die länger finanzieren möchten: Nachweis (Vorberechnung) der PVA verlangen, um die Leistbarkeit zu prüfen.'
        ]},
        { h: 'Ablehnung und Beratungsprotokoll', src: [5], pts: [
          'Ablehnungsschreiben lt. VKrG: Ablehnung wegen Spielumsätzen, keiner ordentlichen Rückführung vergangener Kredite, Umsätzen … oder wegen negativer Leistbarkeit.',
          'Beratungsprotokoll: bei jeder Beratung erstellen und unterschreiben lassen.'
        ]}
      ]
    },
    { id: 'sicher', title: 'Sicherheiten, Hypotheken & Bürgschaften', short: 'Sicherheiten',
      summary: [
        { h: 'Sicherheiten', src: [6], pts: [
          'Wohnfinanzierungen sollen frei von Risiken sein: den Wohntraum verwirklichen und Hindernisse frühzeitig beseitigen.',
          'Beispiele: Grundstück, Gold, Rückkaufswert, Depot …',
          'Man darf vom Verkehrswert max. 80 % finanzieren (S. 6). Nicht verwechseln: Die BELQ 90 % (S. 9) ist ein eigener Grenzwert in der AA – beide Werte gelten.'
        ]},
        { h: 'Begriffe', src: [6], pts: [
          'BELQ (Beleihungsquote): wie hoch ein Kredit im Verhältnis zum Wert der Immo ist.',
          'Pfandurkunde: Urkunde, die die Grundlage für die Eintragung des Pfandrechts an einer Liegenschaft bildet.',
          'Vorrangeinräumung: einem anderen wird ein besserer Rang im Grundbuch eingeräumt.',
          'Belastungs- und Veräußerungsverbot: Eigentümer darf ohne Zustimmung der begünstigten Person nicht verkaufen, verschenken oder belasten.',
          'Wechselwidmungserklärung: wenn vereinbart wurde, dass der Kunde der Bank einen Blanko-Rekta-Wechsel zur Besicherung übergibt – noch nicht ausgefüllt und nicht weiter übertragbar.',
          'Beispiel Kreditablöse/Umschuldung: Es wird festgelegt, dass ein eingehender Betrag zur Tilgung eines bestimmten Kredits oder mehrerer konkreter Verbindlichkeiten verwendet wird.',
          'Darlehen: werden eingeräumt bei Finanzierung mit Wohnbauförderung und/oder wenn eine tilgungsplanmäßige Verrechnung gewünscht wird.'
        ]},
        { h: 'Bewertung der Immobilie', src: [7], pts: [
          'Daten der Zustandsbeschreibung: Grundgröße, Gebäudegröße, Zustand, Alter.',
          'Schätzwert (Verkehrswert): der bankintern festgestellte Wert der Immo.',
          'Plausibilität: Grundrissplan, Grundbuchauszug, Kaufvertrag.',
          'Wertermittlung: Vergleichs-, Sach- oder Ertragswert (eine Methode auswählen).',
          'Baukonto: zwei Jahre befristet, danach Umwandlung in einen Wohnkredit.'
        ]},
        { h: 'Hypotheken', src: [7], pts: [
          'Festbetragshypothek: nur für einen Kredit. Fixer Höchstbetrag im Grundbuch, Sicherheit bis zu diesem Betrag; meist für einen konkreten Kredit mit festgelegter Höhe.',
          'Höchstbetragshypothek: fasst mehrere Forderungen zusammen, maximaler Haftungsbetrag eingetragen. Vorteil: Flexibilität – bei Aufstockungen oder Umschuldungen oft keine neue Grundbucheintragung nötig, weniger Gebühren und Aufwand.',
          'Simultanhypothek: mehr als eine Liegenschaft. Wenn eine Immobilie nicht ausreicht oder die Bank zusätzliche Sicherheiten verlangt. Alle Liegenschaften haften für den gesamten Kredit; bei Verzug Zugriff auf jede.',
          'Merksatz: Bei der Simultanhypothek wird ein Kredit durch mehrere Liegenschaften besichert, weil die Sicherheit einer einzelnen nicht ausreicht oder zusätzliche Sicherheiten benötigt werden.'
        ]},
        { h: 'Hinterlegte Pfandurkunde', src: [10], pts: [
          'Bei der Bank hinterlegt, Kunde und Bank wissen davon. Unterschrieben und notariell beglaubigt.',
          'Die Bank kann sie ins Grundbuch eintragen lassen, wenn der Kunde nicht zahlt.',
          'Ab C1 ist eine hinterlegte Pfandurkunde nichts mehr wert.',
          'Braucht der Kunde eine Konsumfinanzierung: Sicherheitenverstärkung. Eintragungsgebühr 1,2 %.'
        ]},
        { h: 'Bürgschaften', src: [9], pts: [
          'Ausfallsbürge: schwächste Form. Kann nur belangt werden, wenn der KN nicht mehr zahlen kann und alle Sicherheiten verwertet sind.',
          'Bürge und Zahler: stärkste Form, haftet genauso, kann jederzeit herangezogen werden.',
          'Wechselbürge (Avalist): Bürgschaft direkt auf dem Wechsel (Wechselaval). Haftet wie die Person, für die er gebürgt hat; der Wechselinhaber kann ihn unmittelbar in Anspruch nehmen. Strenger als eine gewöhnliche Bürgschaft.'
        ]}
      ]
    },
    { id: 'grundbuch', title: 'Grundbuch', short: 'Grundbuch',
      summary: [
        { h: 'Zweck und Aufbau', src: [7, 8], pts: [
          'Zweck: die einzelnen Grundstücke samt den damit verbundenen Rechten und Lasten verzeichnen.',
          'Jedes Dokument liegt in der Urkundensammlung beim Gericht (kostenpflichtig).',
          'Urkundensammlung zeigt die dazugehörigen Belege, das Grundbuch zeigt das Recht.',
          'Hauptbuch: A-, B-, C-Blatt.',
          'A-Blatt = Gutbestandsblatt.',
          'B-Blatt = Eigentumsblatt (Eigentümer, Eigentumsverhältnisse).',
          'C-Blatt = Lastenblatt (Rechte und Lasten, Vorrangeinräumung).'
        ]},
        { h: 'Rang', src: [6, 7], pts: [
          'Rangordnung: Reihenfolge der im Grundbuch eingetragenen Rechte.',
          'Rangprinzip: hängt davon ab, wann der Antrag auf Eintragung beim Grundbuchgericht eingegangen ist.'
        ]},
        { h: 'Dienstbarkeiten', src: [8], pts: [
          'Persönliche Dienstbarkeiten, z. B. Wohnrecht.',
          'Grunddienstbarkeiten, z. B. Geh- und Fahrtrecht.'
        ]},
        { h: 'Grundbuchsprinzipien', src: [8], pts: [
          'Öffentlichkeitsprinzip: Das Grundbuch ist öffentlich.',
          'Antragsprinzip: Eintragungen nur aufgrund eines Antrags nach dessen Maßgaben.',
          'Vertrauensprinzip: Angaben im Grundbuch sind richtig.',
          'Bestimmungsprinzip: Eintragungen beziehen sich immer auf alle in ein und derselben Einlage befindlichen Grundstücke.',
          'Eintragungsprinzip: Durch Eintragungen werden grundbücherliche Rechte aufgehoben, erworben, übertragen oder beschränkt.'
        ]},
        { h: 'Ideelle Anteile', src: [8], pts: [
          'Bei zwei Anteilhabern gehört beiden das ganze Haus.'
        ]}
      ]
    },
    { id: 'hikrg', title: 'HIKrG', short: 'HIKrG',
      summary: [
        { h: 'Geltungsbereich', src: [11, 26], pts: [
          'In Kraft seit 21. März 2016, hat Teile des VKrG abgelöst.',
          'Nach HIKrG (Neugeschäft und Aufstockungen): hypothekarisch besicherte Finanzierungen und/oder Finanzierungen zum Erwerb bzw. Erhalt von Eigentumsrechten.',
          'Zum Vergleich VKrG: Konsumfinanzierungen, die nicht mit einer Hypothek besichert sind.'
        ]},
        { h: 'Wichtige Bestandteile', src: [27], pts: [
          'Verpflichtendes Beratungsprotokoll, vorvertragliche Information (ESIS-Merkblatt), Rücktrittsrecht, Anlastung der Gebühren und Spesen, Vorfälligkeitsentschädigung (Pönale), Refundierung Bearbeitungsgebühr, Berechnung Effektivzinssatz, Informationspflicht § 9 (7) bei Ablehnung.'
        ]},
        { h: 'Beratungsprotokoll: Erläutern vs. Beraten', src: [11, 28], pts: [
          'Erläutern: nur Vor- und Nachteile eines Produkts darstellen, keine individuelle Empfehlung. Die Kund:in entscheidet selbst.',
          'Beraten: Bedürfnisse, finanzielle Situation und persönliche Umstände analysieren, darauf aufbauend konkrete Produkte empfehlen. Dokumentation im Beratungsprotokoll, von allen Kund:innen unterschrieben.',
          'EB und Sparkassen haben sich für die Beratungsdienstleistung entschieden, weil Wohnfinanzierungsberatung zu den Kernkompetenzen zählt und ein wesentlicher Bestandteil der Geschäftspolitik ist.',
          'Sobald die Beratung im eigentlichen Sinn beginnt (HHR, Kundenpräferenzen, Absicherung), muss das Protokoll erstellt werden – unterschrieben spätestens vor Weiterleitung zur FAN-Erfassung/Verbriefung bzw. vor Vertragserstellung.'
        ]},
        { h: 'VVI vs. ESIS, Rücktrittsrecht', src: [12, 29], pts: [
          'VVI = vorvertragliche Informationspflichten. Für Konsumfinanzierungen (nicht HIKrG) im VKrG geregelt.',
          'Für Wohnimmobilienfinanzierungen im HIKrG in Form des ESIS-Merkblatts geregelt.',
          '§ 8 HIKrG: zugeschnittene Informationen, damit die Verbraucher:in Kreditprodukte vergleichen und fundiert entscheiden kann – rechtzeitig vor einer Bindung an einen Kreditvertrag, mittels ESIS-Merkblatt.',
          'Rücktrittsrecht: 2 Werktage ab Erhalt des ESIS-Merkblatts.'
        ]},
        { h: 'Anlastung der Gebühren und Spesen', src: [12, 30], pts: [
          'Gebühren und Spesen (z. B. Bearbeitungsprovision, KSV-Auskunftsgebühr) werden dem Kreditbetrag aufgeschlagen (Rahmen erhöhen) oder dem Verrechnungskonto angelastet (Anlastungskonto belasten).',
          'Eine Verminderung des Auszahlungsbetrages ist nicht mehr möglich.'
        ]},
        { h: 'Vorfälligkeitsentschädigung (Pönale)', src: [9, 12, 31], pts: [
          'Bestimmungen vom VKrG übernommen, Höhe gleich. Ermittlung über Echtschadensberechnung.',
          'Höchstens 1 % (bzw. 0,5 %, wenn Restlaufzeit kleiner als 1 Jahr) – wenn dies weniger ist als die vertraglichen Zinsen bis Laufzeitende.',
          'Nicht hypothekarisch (auch hinterlegte Pfandurkunde) besichert: Fixzinsvereinbarung UND vorzeitig zurückgezahlter Betrag über EUR 10.000,– in 12 Monaten.',
          'Hypothekarisch besichert: bei Nichteinhaltung einer vereinbarten 6-Monats-Kündigungsfrist (institutsindividuell) ODER bei Fixzinskrediten der Fixzinsfrist.',
          'Merke (S. 9): max. 10.000,– pönalefrei innerhalb 12 Monaten, sonst 1 % vom offenen Kreditbetrag. Bei variabler Verzinsung keine Pönale.'
        ]},
        { h: 'Refundierung Bearbeitungsgebühr', src: [32], pts: [
          'Seit 1.1.2021: Refundierung laufzeitunabhängiger Kosten bei vorzeitiger (Teil-)Rückzahlung (VKrG und HIKrG).',
          'Konsumkredite (VKrG) abgeschlossen ab 12. September 2019 und vorzeitige (Teil-)Tilgung ab 1. Jänner 2021.',
          'Wohnkredite (HIKrG) abgeschlossen ab 1. Jänner 2021 und vorzeitige (Teil-)Tilgung ab 1. Jänner 2021.',
          'Für Neukredite meist keine Bearbeitungsgebühr mehr; manche haben sie in die Kontoführungsgebühren eingearbeitet. Ob einmalige Bearbeitungsgebühren verrechnet werden, entscheidet jede SPK selbst.'
        ]},
        { h: 'Effektivzinssatz', src: [12, 33], pts: [
          'Europaweit nach einer standardisierten Formel, nur mehr im Neugeschäft.',
          'Grundbuchseintragungsgebühr und Eingabegebühr werden mit einberechnet.',
          'Prämien neuer Personenversicherungen, die als Sicherheit dienen, werden berücksichtigt.',
          'Wohnimmobilien zusätzlich: bei Fixzinssätzen wird eine niedrigere Anschlusskondition nicht mehr berücksichtigt; ein zusätzlicher Effektivzinssatz als „Worst Case Szenario“ ist auszuweisen.'
        ]},
        { h: 'Informationspflicht § 9 (7) bei Ablehnung', src: [13, 34], pts: [
          'Wird eine verbriefte Finanzierung wegen eines negativen KSV- oder CRIF-(Deltavista-)Eintrags abgelehnt, ist ein entsprechendes Schreiben auszuhändigen.',
          'Ablehnung wegen negativem KSV: immer auszugeben (auch wenn zusätzlich CRIF negativ). Zusätzlich Ausdruck der KSV-Abfrage mitgeben; wenn technisch nicht möglich: Passus „KSV gesperrt – Ausdruck nicht möglich“.',
          'Ablehnung wegen negativem CRIF (Deltavista): nur, wenn sonst keine negativen Datenbankeinträge bestehen.',
          'Nur allgemein auf CRIF verweisen; für Details muss sich die Kund:in selbst an CRIF wenden.',
          'Eine Kopie des Ablehnungsschreibens ist einzuscannen.'
        ]}
      ]
    },
    { id: 'esis', title: 'ESIS & Beratungsprotokoll', short: 'ESIS & Protokoll',
      summary: [
        { h: 'Unverbindliche vs. verbindliche ESIS', src: [8, 9], pts: [
          'ESIS = Europäisches Standardisiertes Merkblatt.',
          'Unverbindliche ESIS: in der Beratungsphase erstellt, dient Information und Vergleich. Zinssatz und Konditionen können sich noch ändern; kein Anspruch auf Abschluss.',
          'Verbindliche ESIS: nach positiver Kreditentscheidung, konkretes Kreditangebot. Konditionen für die Bindungsfrist verbindlich; Kunde kann innerhalb der Frist annehmen.',
          'Prüfungsmerksatz: Unverbindliche ESIS = Informations- und Vergleichsangebot vor der Kreditentscheidung. Verbindliche ESIS = konkretes, für die Bank befristet bindendes Kreditangebot nach positiver Kreditentscheidung.',
          'Rücktrittsrecht bei Wohnfinanzierung: zwei Werktage ab Erhalt des ESIS.',
          'ESIS immer vor dem KV unterschreiben!'
        ]},
        { h: 'Beratungsprotokoll: Präferenzen und Ziele', src: [14, 15], pts: [
          'Beratung ist kostenlos, basiert auf eigener Produktpalette, Produkten der s Bausparkasse und Förderprodukten des Landes.',
          'Variabel: Zinsniveau nützen, niedrige/sinkende Zinsen erwartet. Achtung: steigende Zinsen erhöhen Rate und Gesamtbelastung (Beispiel EUR 100.000 auf 30 Jahre: 3 % → 436,36; 4 % → 493,43; 5 % → 553,79; 6 % → 617,46; 7 % → 683,69).',
          'Fixzinsphase: Zinssatz bleibt für bestimmte Laufzeit gleich. Achtung: man profitiert nicht von sinkenden Zinsen; danach gilt der variable Zinssatz nach dem dann aktuellen Niveau – evtl. höhere Belastung.',
          'Variabel mit Absicherung (z. B. Höchstzinssatz oder Zinscap-Optionsschein): zusätzliche Kosten.',
          'Zwischenfinanzierung: sichert Liquidität, z. B. für Wohnbauförderung, gebundene Eigenmittel.',
          'Lebensumstände absichern (Ablebens- oder Unfallversicherung): Abschluss hängt von der Prüfung durch die Versicherung ab.',
          '(Wohnbau-)Förderungen nutzen: Bewilligung von der Förderstelle; Konditionen und Gebühren können vorgegeben sein.'
        ]},
        { h: 'Beratungsprotokoll: Produkte', src: [15], pts: [
          's Wohnkredit mit Hypothek oder ohne Hypothek (Fixzinsphase / variabel / andere Zinsabsicherung; Pauschalrate / Kapitalrate).',
          's Bauspardarlehen (lang- oder kurzfristiger Fixzinssatz / mit Ober- und Untergrenze; Standardrate / Zinsenrate / Dynamische Rate).',
          'Landesspezifische Förderfinanzierung (vorbehaltlich Förderzusage), sonstige Finanzierung, s Wohnbaukonto zur Zwischenfinanzierung.',
          'Ablebens-, Unfall-, Sachversicherung.'
        ]},
        { h: 'Beratungsprotokoll: Leistbarkeit und Anmerkungen', src: [15, 16], pts: [
          'Vor der Entscheidung Einkommen, Ausgaben und wirtschaftliche Verhältnisse im Detail ansehen; vollständige, belegte Angaben nötig – sonst keine Zusage.',
          'Abfrage: Einkommensveränderungen während der Laufzeit absehbar (z. B. Karenz, Pensionsantritt)?',
          'Anmerkungen dokumentieren Abweichungen von der Empfehlung, z. B. „Entgegen unserer Empfehlung hat sich die Kund:in für einen variablen Zinssatz entschieden“, „verzichtet auf eine Ablebensversicherung“.',
          'Bei negativer HHR: begründen, warum Leistbarkeit trotzdem plausibel ist – Belege für nicht angesetzte Einkünfte. Bei Vermögen: „Rückzahlung aus …“ (nachgewiesene Guthaben).',
          'Bei vermindertem Einkommen (Pension): „Trotz verminderten Einkommens ist der Kredit über die gesamte Laufzeit leistbar, da … (Abfertigung …)“.',
          'Energieausweis vorhanden? Wenn nein: Begründung.',
          'Bei Liegenschaftstransaktionen anwaltliches/notarielles Treuhandbuch verwenden; Verzicht kann riskant sein.',
          'Hypothekarisch besicherte Finanzierungen können in den Deckungsstock der Sparkassengruppe aufgenommen werden.',
          'Kunde erhält Kopie des Protokolls und das Informationsblatt zu den Zinssatzvarianten.'
        ]},
        { h: 'Aus dem ESIS-Muster', src: [17, 18, 19, 21, 22], pts: [
          'Im Muster: Informationen 14 Tage gültig; EUR 160.000 auf 20 Jahre, 240 Monatsraten; 4 % fix bis 2034, danach 1,75 % Marge über 3-Monats-EURIBOR.',
          'Effektiver Jahreszins = Gesamtkosten des Kredits als jährlicher Prozentsatz; erleichtert den Vergleich verschiedener Angebote.',
          'Bei (teilweise) variablem Zins kann der tatsächliche Effektivzins abweichen – daher Beispiel mit höherem Zinssatz (Worst Case).',
          'Zinsen kontokorrentmäßig im Nachhinein, quartalsweise angelastet und kapitalisiert.',
          'Vorzeitige Rückzahlung im Muster: Kündigungsfrist bis Ende der Fixzinsperiode, danach 6 Monate; Entschädigung max. 1 % bzw. 0,5 %.',
          'Folgen bei Nichtzahlung: z. B. Zwangsversteigerung; Kündigung möglich bei mind. 6 Wochen Verzug nach Ankündigung mit zweiwöchiger Frist.',
          'Aufsicht über Kreditgeber: BMF, OeNB, FMA. Beschwerden: Ombudsmann des Sparkassenverbands, Gemeinsame Schlichtungsstelle der Österreichischen Kreditwirtschaft.'
        ]}
      ]
    },
    { id: 'praxis', title: 'Beratungspraxis & Stellungnahme', short: 'Praxis',
      summary: [
        { h: 'Relevante Fragen bei Haus- oder Wohnungskauf', src: [9], pts: [
          'Wer soll Kreditnehmer werden?',
          'Neue Wohnkosten in der HHR ansetzen, nicht die alten!',
          'Kunden vorher fragen, wie viel Geld er im Monat braucht.',
          'Sicherheiten kurz anschneiden.',
          'Versicherungsdatenauszug verlangen bei kurzer Beschäftigung bzw. Neukunde.'
        ]},
        { h: 'Was steht in der Stellungnahme?', src: [10], pts: [
          'Antragszweck.',
          'Person des KN (berufliche und familiäre Situation).',
          'HHR, Leistbarkeit.',
          'Geschäftsverbindung (Rückbuchungen, Kontoumsätze).',
          'Vermögens- und Schuldenstatus.',
          'Höherer Geldeingang?',
          'Finanzielle Schwierigkeiten/Forbearance (wie kam es dazu).',
          'Besicherung.',
          'Eingehen auf gelbe und rote Ampeln.'
        ]},
        { h: 'Kaufnebenkosten', src: [10], pts: [
          '3,5 % Grunderwerbsteuer, 1,1 % Eigentümereintragung, 2 % Notar, 3,6 % Makler – ca. 10 %.'
        ]}
      ]
    }
  ]
};
