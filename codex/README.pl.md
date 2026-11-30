# Dev Workflow dla Codexa

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

**Status: planowane.** Ten folder będzie zawierał wersję skilla `dev-workflow` dostosowaną do Codexa.

Nie zakładamy, że pakiet OpenCode będzie działał w Codexie bez zmian. Codex ma własne konwencje wykrywania skilli, komend, uprawnień i interfejsu. Przyszła implementacja powinna zawierać natywny format skilla, instrukcję instalacji, przykłady i sposób weryfikacji, zachowując wspólną kolejność planu:

1. Nowa logika
2. Zmiany w istniejącej logice
3. Testy jednostkowe
4. Testy integracyjne

Skill powinien analizować kontekst, pytać o istotne niejasności, czekać na zgodę przed zmianami w kodzie, weryfikować wdrożenie i przygotowywać angielskie podsumowanie do wklejenia na Git.
