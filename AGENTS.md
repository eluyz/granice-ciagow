# Economy Mode — zasady rozwoju (propozycja 22.12.2026)

- W checkpointach sprawdzaj zmieniony zakres i niezależnie weryfikuj wyniki matematyczne, przypadki brzegowe oraz treści. Przy zmianach UI uruchamiaj celowane testy przeglądarkowe, a przy dokumentacji kontrolę diffu.
- Pełny `node tests/browser.mjs` (z Playwright Chromium zgodnym z workflow) obowiązkowy przed odbiorem wydania na dokładnym SHA. Zachowaj istniejący automatyczny Browser checks na main i możliwość ręcznego workflow_dispatch; nie uruchamiaj pełnej regresji po każdym roboczym commicie. Brak testu = NOT RUN, nie PASS.
- Nie scalaj, nie publikuj ani nie zmieniaj Pages bez osobnej zgody. Zachowaj testy i asercje, nie publikuj danych prywatnych. Raportuj SHA, polecenia i faktyczne wyniki. Preferuj 2-core Codespaces i zatrzymuj bezczynne środowisko po zapisaniu pracy.
