---
title: "Chatbot-antwoorden over verwijzingen en machtigingen"
slug: chatbot-verwijsbrief-vraag-machtiging-huisartsenpraktijk
date: "2026-11-30"
excerpt: "Elke verwijsbrief vraag compleet binnen: vaste chatbotantwoorden over verwijzingen, kwijtgeraakte brieven en machtigingen, en de flow naar de assistente."
image: "/images/blog/chatbot-verwijsbrief-vraag-machtiging-huisartsenpraktijk.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Chatbot", "Administratie"]
cluster: "chatbot"
---

"Ik heb een verwijsbrief nodig voor de dermatoloog." "Mijn verwijzing is kwijt, kunnen jullie hem opnieuw sturen?" "De verzekeraar vraagt om een machtiging, hoe regel ik dat?" Elke assistente kent deze vragen. Ze komen elke dag binnen, via de telefoon, de balie en de mail, en ze zijn bijna altijd administratief. Toch kosten ze tijd, omdat ze vaak half binnenkomen en de assistente moet terugbellen voor de ontbrekende gegevens.

Een chatbot kan die vragen goed opvangen, zolang je de grens scherp trekt. Of iemand een verwijzing nodig heeft, beslist de arts. Hoe je een verwijzing aanvraagt, wat je bij een kwijtgeraakte brief doet en waar een machtiging vandaan komt, is proces. Dat proces kan een [ai chatbot voor huisartsen](/chatbot) uitleggen, en hij kan de aanvraag compleet klaarzetten voor de assistente. Zo wordt een verwijsbriefvraag één taak in plaats van drie telefoontjes.

## In het kort

- **De bot legt het proces uit, de arts beslist.** Of een verwijzing nodig is, staat nooit in een chatantwoord.
- **Vier vraagsoorten dekken bijna alles.** Een nieuwe verwijzing, een kwijtgeraakte brief, een vraag over een machtiging en de vraag of een verwijzing nodig is.
- **Elke aanvraag komt compleet binnen.** Naam, geboortedatum, telefoonnummer, voor welke zorgverlener en waarom de patiënt het vraagt.
- **Vaste antwoordteksten, door de praktijk geschreven.** De bot verzint niets en verwijst bij twijfel door.
- **Hetzelfde antwoord via chat en telefoon.** Patiënten krijgen één verhaal, welk kanaal ze ook kiezen.

## Welke verwijsvragen er binnenkomen

Kijk een week lang mee aan de balie en noteer elke vraag over verwijzingen en machtigingen. In de meeste praktijken vallen ze in vier groepen:

| Vraagsoort | Wie handelt af |
|---|---|
| Nieuwe verwijzing gevraagd | Arts beslist, assistente plant |
| Verwijsbrief kwijt of verlopen | Assistente |
| Machtiging zorgverzekeraar | Uitleg, vaak via verzekeraar |
| Heb ik een verwijzing nodig? | Uitleg, of naar de assistente |

Twee van de vier zijn puur administratief. De andere twee raken aan een beslissing van de arts. De chatbot doet bij alle vier hetzelfde: hij legt uit hoe het werkt en zet de aanvraag klaar. Een oordeel geeft hij bij geen van de vier.

## Wat de bot nooit beslist

Leg drie grenzen vast voordat je één antwoord schrijft:

1. **De bot zegt nooit of een verwijzing nodig of zinvol is.** Dat is een medische afweging.
2. **De bot kiest nooit een specialist of ziekenhuis.** Hij kan wel vragen of de patiënt al een voorkeur heeft.
3. **De bot belooft nooit dat een verwijzing er komt.** Hij belooft alleen dat de vraag bij de assistente ligt en wanneer die terugbelt.

Deze grenzen beschermen de patiënt en de praktijk. Ze zorgen ook dat de bot overal hetzelfde antwoordt. Hoe je een bot leert om binnen zulke grenzen te blijven, lees je in ons stuk over [een chatbot trainen met praktijkdata](/blog/ai-chatbot-trainen-huisartsenpraktijk-data).

## De antwoorden per vraagsoort

Schrijf per vraagsoort één vast antwoord, in de woorden van je praktijk. Deze opzet kun je aanpassen aan je eigen praktijk.

### Een nieuwe verwijzing

"Of een verwijzing nodig is, bespreekt de huisarts met je. Ik zet je vraag klaar voor de assistente. Zij belt je terug en plant zo nodig een afspraak of telefonisch consult in. Mag ik je naam, geboortedatum, telefoonnummer en voor welke zorgverlener je een verwijzing vraagt?"

De bot vraagt naar de zorgverlener, niet naar de klacht. Wil de patiënt meer vertellen, dan zegt de bot dat de assistente dat graag aan de telefoon hoort.

### Een kwijtgeraakte of verlopen verwijsbrief

"Is je verwijsbrief kwijt, dan kan de assistente nagaan of hij opnieuw verstuurd kan worden. Vaak gaat een verwijzing digitaal naar het ziekenhuis, en dan heb je de papieren brief niet nodig. Mag ik je naam, geboortedatum, telefoonnummer en de naam van het ziekenhuis of de zorgverlener?"

Een verlopen verwijzing volgt dezelfde route. Hoe lang een verwijzing geldig is, bepaalt de zorgverlener of de verzekeraar; de bot noemt daar geen termijn bij.

### Een machtiging van de zorgverzekeraar

"Een machtiging regel je meestal met je zorgverzekeraar, vaak via de zorgverlener die de behandeling geeft. Kijk in je polis of bel je verzekeraar om te horen wat zij nodig hebben. Vraagt de verzekeraar iets van de huisarts, dan zet ik dat graag voor de assistente klaar."

Dit is het antwoord dat de meeste tijd scheelt. Veel machtigingsvragen komen bij de praktijk terecht terwijl de patiënt eerst zijn verzekeraar moet spreken.

### Heb ik een verwijzing nodig?

"Of je voor deze zorg een verwijzing nodig hebt, verschilt per zorgverlener en per polis. Kijk in je polisvoorwaarden of vraag het de zorgverlener. Wil je dat de assistente met je meekijkt, dan zet ik je vraag voor haar klaar."

## De aanvraag-flow achter de chat

![De aanvraag-flow achter de chat](/images/blog/chatbot-verwijsbrief-vraag-machtiging-huisartsenpraktijk-2.jpg)

Een antwoord is pas half werk. Wat telt, is waar de aanvraag daarna terechtkomt. Bouw de flow in vijf stappen:

1. **De bot herkent de vraagsoort** aan woorden als verwijzing, verwijsbrief, doorverwijzen of machtiging.
2. **De bot geeft het vaste antwoord** voor die vraagsoort.
3. **De bot vraagt de vier velden**: naam, geboortedatum, telefoonnummer en zorgverlener.
4. **De aanvraag komt als taak in de wachtrij** van de assistente, met de vraagsoort als label.
5. **De patiënt krijgt een bevestiging** met het moment waarop de assistente terugbelt.

Stap 4 is waar [workflow automatisering voor huisartsen](/automatisering) het werk doet. De taak landt in één lijst, met een label per vraagsoort, zodat de assistente alle verwijsvragen in één blok kan afwerken. Dat scheelt schakelen tussen de telefoon, de mail en de balie.

## Vastleggen: wie vroeg wat en wanneer

Belt een patiënt twee dagen later opnieuw over dezelfde verwijzing, dan wil de assistente zien dat de vraag er al ligt. Leg daarom elke aanvraag vast met datum, kanaal en status. Een [crm voor huisartsen](/crm) houdt dat contactoverzicht bij, naast het medisch dossier en zonder medische inhoud.

Spreek drie statussen af: ontvangen, in behandeling en afgehandeld. Meer is niet nodig. Met drie statussen ziet de praktijkmanager in één blik hoeveel verwijsvragen er openstaan.

## Voorbeeld: een week verwijsvragen

Neem een groepspraktijk met 2 assistentes. Stel dat er op een maandag 12 verwijsvragen binnenkomen, waarvan 5 via de chat.

- **Zonder chatbot** komen de 5 vragen als telefoontje binnen. Bij 3 ervan ontbreekt de naam van het ziekenhuis, dus de assistente belt 3 keer terug. Samen 8 contacten.
- **Met chatbot** komen de 5 vragen compleet binnen, met alle vier velden. De assistente werkt de 4 aanvragen die bij haar landen om 11 uur in één blok af. Samen 4 contacten.
- **De machtigingsvraag** onder die 5 krijgt direct het antwoord dat de patiënt eerst zijn verzekeraar belt. Die vraag komt helemaal niet meer bij de assistente.

Het verschil zit niet in de vraag zelf, maar in hoe compleet hij binnenkomt.

## Dezelfde vraag aan de telefoon

Een deel van je patiënten belt liever. Die patiënten verdienen hetzelfde antwoord. Gebruik daarom dezelfde vaste teksten voor de telefoon. Zet je een [ai telefonist voor huisartsen](/voice-ai) in, dan herkent die de verwijsvraag op dezelfde woorden, geeft hetzelfde antwoord en zet dezelfde taak klaar. Voor de assistente maakt het dan niet uit of een vraag via de chat of via de lijn binnenkwam.

Ook je website hoort dit verhaal te vertellen. Een korte vraag op je FAQ-pagina over verwijzingen en machtigingen vangt een deel van de vragen al op voordat iemand de chat opent. Welke vragen daar horen, lees je in [welke vragen op je FAQ-pagina staan](/blog/faq-pagina-huisartsenpraktijk-welke-vragen-erop).

## Waar het in de praktijk misgaat

De meeste chatbots die op verwijsvragen vastlopen, maken een van deze vijf fouten. Loop ze na voordat je de bot live zet.

- **De bot antwoordt te inhoudelijk.** Een zin als "Voor deze klacht heb je meestal een verwijzing nodig" is al een medisch oordeel. Houd elk antwoord bij het proces.
- **De bot vraagt te veel.** Een patiënt die zes vragen moet beantwoorden, haakt af en belt alsnog. Vier velden zijn genoeg.
- **De aanvraag landt in een gewone mailbox.** Daar raakt hij tussen de nieuwsbrieven en de facturen. Gebruik één wachtrij met labels.
- **De belofte in de chat klopt niet.** Zegt de bot dat de assistente vandaag terugbelt en gebeurt dat morgen, dan belt de patiënt zelf. Noem alleen een moment dat de praktijk echt haalt.
- **De teksten verouderen.** Verandert de manier waarop je verwijst, bijvoorbeeld door een nieuw ziekenhuis in de regio, pas dan dezelfde week de vaste antwoorden aan.

Plan daarom elk kwartaal 15 minuten waarin de praktijkmanager de vier antwoorden naleest. Een antwoord dat niet meer klopt, kost meer telefoontjes dan het scheelt.

## Meten wat het oplevert

Houd 4 weken lang drie cijfers bij:

- **Aantal verwijsvragen per kanaal.** Chat, telefoon, balie en mail.
- **Aantal keer terugbellen voor ontbrekende gegevens.** Dit cijfer moet dalen.
- **Aantal machtigingsvragen dat bij de verzekeraar bleef.** Zie je ze toch terug aan de balie, maak het antwoord dan duidelijker.

Pas daarna de antwoorden aan. Een antwoord dat patiënten niet begrijpen, zie je terug in dubbele contacten.

## Veelgestelde vragen

### Mag een chatbot een verwijzing aanmaken?

Nee. De bot zet de vraag klaar voor de assistente. Of er een verwijzing komt, bespreekt de arts met de patiënt.

### Wat als de patiënt in de chat zijn klachten beschrijft?

De bot vraagt niet naar klachten en slaat ze niet op in de taak. Hij zegt dat de assistente dat graag aan de telefoon bespreekt.

### Kan de bot zeggen hoe lang een verwijzing geldig is?

Kies ervoor dat niet te doen. De geldigheid verschilt per zorgverlener en verzekeraar. De bot verwijst naar de polis of de zorgverlener.

### Hoeveel tijd kost het om de antwoorden te schrijven?

Vier vaste antwoorden schrijf je in een middag. Laat een arts ze lezen voordat de bot ze gebruikt.

## Zo begin je

Tel een week lang de verwijs- en machtigingsvragen per kanaal, schrijf de vier vaste antwoorden en laat een arts ze goedkeuren. Zet daarna de aanvraag-flow op met één wachtrij en drie statussen. Wil je weten wat een chatbot met deze flow voor jouw praktijk kost, kijk dan bij de [tarieven van HuisartsenAI](/tarieven).
