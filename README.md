# Administrační systém Skicentrum Medvědín

Tento projekt je frontendová SPA aplikace vytvořená v rámci semestrální práce. Slouží k efektivní správě inventáře půjčovny lyží a snowboardů (příjem zboží, sledování stavu skladu, statistiky vytížení).


## Instrukce pro spuštění

Aby aplikace fungovala správně, postupujte podle následujících kroků:


1. **Instalace závislostí:**
   Otevřete terminál v kořenové složce projektu a spusťte:

   Bash
   `npm install`

2.  **Spuštění aplikace: Následně spusťte vývojový server příkazem:**

Bash
`npm run dev`
Aplikace bude dostupná na adrese, kterou vypíše terminál (standardně http://localhost:5173).


3. **Testování a kvalita kódu**

Projekt obsahuje automatizované unit testy pro ověření funkčnosti komponent:

Spuštění testů: `npm test`

Nástroj: Vitest & React Testing Library

Výkon aplikace byl ověřen nástrojem Lighthouse s důrazem na přístupnost a dodržování best practices (viz přiložená dokumentace v PDF).


4. **Technická specifikace**

Framework: React 18 (Vite)

Routing: React Router v6 (5 různých zobrazení)

Správa stavu: React Context API

Data: Persistence na straně klienta pomocí LocalStorage

Validace: Implementována kontrola délky vstupů a povinných polí


5. **Autor**

Filip Šaroun Semestrální práce | 2026