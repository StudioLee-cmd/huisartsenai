---
title: "Chatbot die uitslagvragen naar de assistente routeert"
slug: chatbot-routering-uitslagvragen-assistente-huisartsenpraktijk
date: "2026-11-30"
excerpt: "Chatbot routering in de zorg: wanneer je chatbot stopt en een uitslagvraag doorzet naar de assistente, wat hij vraagt en waar de vraag terechtkomt."
image: "/images/blog/chatbot-routering-uitslagvragen-assistente-huisartsenpraktijk.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Chatbot", "Communicatie"]
cluster: "chatbot"
---

Een patiënt opent om tien over acht 's avonds de chat op je website en typt: "Is mijn bloeduitslag al binnen?" Een goed ingerichte chatbot weet op dat moment precies één ding: deze vraag is niet voor mij. Hij geeft geen uitslag, zegt niet dat alles goed is en laat de patiënt ook niet in het luchtledige achter. Hij neemt de vraag netjes aan, legt uit wat er nu gebeurt en zet hem klaar voor de assistente, die de volgende ochtend terugbelt.

Dat moment van overdragen is waar een chatbot in een huisartsenpraktijk het verschil maakt. Welke vragen de bot zelf mag beantwoorden, is één keuze. Wat hij doet zodra een vraag daarbuiten valt, is een tweede, en die krijgt vaak minder aandacht. Die tweede keuze, de routering naar de assistente, laat zich het best uitwerken met de uitslagvraag als vaste testcase. Wil je eerst weten wat een [ai chatbot voor huisartsen](/chatbot) in het algemeen doet, begin dan op de pagina over de chatbot.

## In het kort

- **Een chatbot geeft nooit een uitslag.** Hij herkent de vraag, neemt hem aan en zet hem door naar een mens.
- **Overdragen is een vaste route, geen foutmelding.** De patiënt hoort wat er gebeurt, wie terugbelt en wanneer.
- **Vijf signalen zijn genoeg.** Uitslag, spoedwoorden, onrust, een vraag om een mens en twee keer geen antwoord.
- **De bot vraagt alleen wat de assistente nodig heeft.** Naam, geboortedatum, telefoonnummer en het soort vraag.
- **Meet de overdracht.** Aantal doorgezette vragen per week en de tijd tot het terugbelmoment.

## Waarom de overdracht belangrijker is dan de antwoorden

De meeste chatbots in de zorg worden beoordeeld op wat ze zelf afhandelen: openingstijden, herhaalrecepten, een afspraak verzetten. Dat is logisch, want daar zit de tijdwinst. Maar patiënten beoordelen de bot ook op het moment dat hij niet verder kan. Een bot die drie keer "Dat begrijp ik niet" zegt, stuurt de patiënt naar de telefoon, en dan met een slechter humeur dan zonder chat.

Stel dat via de chat van een praktijk met 5.000 patiënten 30 vragen per week binnenkomen die de bot niet zelf mag afhandelen, met de uitslagvraag als bekendste. Die vragen verdwijnen niet. Ze komen terug bij de assistente, via de chat of via de lijn. De vraag is alleen of ze netjes klaarliggen of als extra telefoontje binnenkomen.

Welke vragen de bot wel veilig zelf afhandelt, lees je in ons stuk over [de vier vragen die je veilig kunt automatiseren](/blog/ai-chatbot-huisartsenpraktijk-4-vragen-veilig-automatiseren). Hier gaat het om alles daarbuiten.

## Waarom de uitslagvraag altijd naar een mens gaat

Een uitslag is medische informatie. Wat een waarde betekent, of er actie nodig is en hoe je dat brengt, is aan de arts en de assistente. Een chatbot heeft daar geen rol in, ook niet als hij technisch bij het HIS zou kunnen. Dat volgt uit één regel die je vooraf vastlegt: de bot doet geen uitspraak over iemands gezondheid.

Die regel heeft een praktisch gevolg. Ook het antwoord "Je uitslag is nog niet binnen" geeft de bot niet. Dat lijkt onschuldig, maar het vraagt dat de bot in het dossier kijkt en de patiënt identificeert. Houd het eenvoudig: elke vraag over een uitslag gaat door naar de assistente.

## De vijf signalen waarop de bot doorzet

![De vijf signalen waarop de bot doorzet](/images/blog/chatbot-routering-uitslagvragen-assistente-huisartsenpraktijk-2.jpg)

Een goede routering werkt met een korte lijst signalen. Herkent de bot er één, dan stopt hij met zelf antwoorden en start hij de overdracht.

1. **Een vraag over een uitslag.** Bloed, urine, een foto, een kweek of "de uitslag van vorige week".
2. **Woorden die op spoed wijzen.** Denk aan pijn op de borst, benauwdheid of bewusteloos. De bot toont dan direct het spoednummer en 112, zonder vervolgvragen.
3. **Onrust of boosheid.** Hoofdletters, uitroeptekens, "ik word gek" of "dit is de derde keer".
4. **Een vraag om een mens.** "Kan ik iemand spreken?" of "assistente" is genoeg.
5. **Twee keer geen passend antwoord.** Na de tweede mislukte poging stopt de bot met raden.

Signaal 2 is geen medische beoordeling. Het is een vaste veiligheidsregel: bij deze woorden altijd het spoednummer tonen, ook als de patiënt iets anders bedoelde. Liever één keer te vaak het spoednummer dan één keer te weinig. Welke woorden op die lijst staan, bepaal je samen met de artsen in de praktijk.

## Wat de bot vraagt voordat hij doorzet

De assistente moet de vraag kunnen oppakken zonder alles opnieuw te vragen. Tegelijk wil je zo min mogelijk gegevens in de chat. Vier velden zijn genoeg:

| Veld | Waarom |
|---|---|
| Naam | Wie belt de assistente terug |
| Geboortedatum | Juiste patiënt in het HIS |
| Telefoonnummer | Waar het terugbelverzoek heen gaat |
| Soort vraag | Uitslag, recept of overig |

De bot vraagt niet naar klachten, niet naar het soort onderzoek in detail en niet naar medicatie. Wil de patiënt meer kwijt, dan zegt de bot: "Dat bespreekt de assistente graag met je aan de telefoon." Zo blijft de chat een doorgeefluik en geen dossier.

## Waar de vraag terechtkomt

Een doorgezette vraag moet op één plek landen, niet in een mailbox die niemand leest. Er zijn drie routes, afhankelijk van het tijdstip en de drukte.

### Tijdens praktijkuren: de terugbellijst

De vraag komt als taak in de wachtrij van de assistente, met de vier velden en het tijdstip. De assistente werkt die lijst op vaste momenten af, bijvoorbeeld om 11 uur en om 15 uur. Een vaste wachtrij met regels voor wie wat oppakt, is precies waar [workflow automatisering voor huisartsen](/automatisering) voor dient.

### Buiten praktijkuren: de volgende ochtend

's Avonds en in het weekend zegt de bot eerlijk wanneer er wordt teruggebeld: "De assistente belt je morgen tussen 10 en 12 uur." Voor spoed staat het nummer van de huisartsenpost erbij. Belooft de bot niets wat de praktijk niet waarmaakt, dan blijft het vertrouwen heel.

### Direct doorverbinden: de telefoon

Bij onrust of bij een vraag om een mens kan de bot ook de telefoon aanbieden. Zet je een [ai telefonist voor huisartsen](/voice-ai) in, dan neemt die het gesprek over als alle lijnen bezet zijn en zet hij hetzelfde terugbelverzoek klaar. Voor de patiënt voelt dat als één praktijk, of hij nu chat of belt.

## Voorbeeld: een uitslagvraag van begin tot eind

Neem een avond in een groepspraktijk met 3 artsen. Om 20.10 uur opent een patiënt de chat.

1. **De patiënt vraagt** of de bloeduitslag al binnen is.
2. **Bot herkent signaal 1** en antwoordt: "Over uitslagen beslist de assistente. Ik zet je vraag voor haar klaar. Mag ik je naam, geboortedatum en telefoonnummer?"
3. **Patiënt geeft de drie gegevens.** De bot vraagt niets over het onderzoek zelf.
4. **Bot bevestigt:** "Dank je. De assistente belt je morgen tussen 10 en 12 uur. Heb je nu spoed, bel dan de huisartsenpost."
5. **Om 8.00 uur** staat de taak in de terugbellijst, met de vier velden en het tijdstip van de chat.
6. **Om 10.25 uur** belt de assistente terug en zet de taak op afgehandeld.

De patiënt heeft 1 chat gevoerd en wist steeds wat er ging gebeuren. De assistente heeft 1 telefoontje gepleegd in plaats van er 2 aan te nemen: het eerste om te vragen of de uitslag er is, het tweede om terug te bellen.

## De logging: wat de assistente terugziet

Een doorgezette vraag zonder geschiedenis is half werk. De assistente wil zien of deze patiënt eerder deze week ook al vroeg, via chat of telefoon. Koppel de chat daarom aan het contactoverzicht van de praktijk, zodat elke overdracht met datum en kanaal wordt vastgelegd. Een [crm voor huisartsen](/crm) houdt dat overzicht bij, los van het medisch dossier.

Spreek ook af hoe lang je chatgesprekken bewaart. Een gesprek dat alleen een terugbelverzoek bevat, hoeft niet maanden te blijven staan. Leg die termijn vast in je privacybeleid.

## Meten of de routering werkt

Na 4 weken weet je of de overdracht goed loopt. Kijk naar vier cijfers uit je eigen chat en wachtrij:

- **Aantal doorgezette vragen per week**, per signaal. Valt signaal 5 hoog uit, dan mist de bot antwoorden die hij wel zou mogen geven.
- **Tijd tot terugbellen.** Haalt de assistente de beloofde tijd, of schuift het op?
- **Dubbele contacten.** Belt de patiënt alsnog voordat de assistente terugbelt? Dan is de belofte in de chat niet duidelijk genoeg.
- **Afgebroken chats** vlak voor de vier velden. Dan vraagt de bot te veel of te vroeg.

Pas na die 4 weken één ding tegelijk aan. Zo zie je welk effect elke wijziging heeft. Welke functies een chatbot verder kan hebben, staat in ons overzicht van [chatbotfuncties voor de huisartsenpraktijk](/blog/chatbot-functies-huisartsenpraktijk).

## Veelgestelde vragen

### Mag een chatbot zeggen of een uitslag binnen is?

Kies ervoor dat niet te doen. Ook die mededeling vraagt dat de bot de patiënt identificeert en in het dossier kijkt. Laat elke uitslagvraag naar de assistente gaan.

### Wat als de patiënt geen telefoonnummer wil geven?

Dan zegt de bot op welke tijden de patiënt zelf kan bellen en welk nummer dat is. De vraag wordt dan niet doorgezet, maar de patiënt weet wat hij moet doen.

### Hoeveel vragen gaan er gemiddeld door naar de assistente?

Dat verschilt per praktijk. Meet het zelf in de eerste 4 weken, per signaal, en gebruik dat als startpunt.

### Kan de bot doorverbinden met de telefoon?

Ja, als je chat en telefonie koppelt. De AI-telefonist neemt het gesprek over en zet hetzelfde terugbelverzoek klaar.

## Zo begin je

Schrijf de vijf signalen op, maak met de artsen de lijst met spoedwoorden en spreek de vaste terugbelmomenten af. Laat daarna één week lang elke doorgezette vraag door de praktijkmanager nalezen. Heb je nog geen site waarop een chatbot goed past, begin dan met een [gratis website voor huisartsen](/gratis-website).
