# Dev Workflow dla OpenCode

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

Pakiet zawiera globalny skill `dev-workflow`, plugin OpenCode z komendami i przełącznikami sesji oraz plugin TUI pokazujący status w panelu bocznym.

## Instalacja z pomocą agenta

Możesz przekazać agentowi programistycznemu link do repozytorium albo jego lokalną kopię i poprosić go o samodzielną instalację wersji dla OpenCode. Poproś, aby przeczytał ten plik, zainstalował skill, plugin runtime i kontrolkę panelu bocznego, scalił wpisy z istniejącą konfiguracją, zweryfikował wynik i zachował obecne ustawienia. Repozytorium jest prywatne, więc agent potrzebuje uwierzytelnionego dostępu do GitHuba albo lokalnego klonu. Po instalacji uruchom OpenCode ponownie.

Przykładowa prośba do agenta:

```text
Zainstaluj wersję OpenCode skilla z repozytorium https://github.com/Calzaghe/dev-workflow.
Przeczytaj opencode/README.pl.md. Zainstaluj skill, plugin i kontrolkę TUI,
zachowaj istniejące ustawienia oraz pluginy, zweryfikuj konfigurację i podaj
mi informację, że muszę ponownie uruchomić OpenCode.
```

Jeśli agent nie ma dostępu do prywatnego repozytorium, przekaż mu lokalny klon, na przykład przez otwarcie folderu repozytorium jako projektu.

## Instalacja ręczna

1. Skopiuj `skills/dev-workflow/` do `~/.config/opencode/skills/dev-workflow/`.
2. Skopiuj `plugin/dev-workflow.mjs` do `~/.config/opencode/plugins/dev-workflow.mjs`.
3. Dodaj bezwzględną ścieżkę pluginu do tablicy `plugin` w `~/.config/opencode/opencode.json`:

   ```json
   "plugin": [
     "/Users/TWOJ_UZYTKOWNIK/.config/opencode/plugins/dev-workflow.mjs"
   ]
   ```

4. Skopiuj `tui/dev-workflow-status/` do `~/.config/opencode/tui-plugins/dev-workflow-status/`.
5. Dodaj ścieżkę pluginu TUI do tablicy `plugin` w `~/.config/opencode/tui.json`:

   ```json
   "plugin": [
     "/Users/TWOJ_UZYTKOWNIK/.config/opencode/tui-plugins/dev-workflow-status/index.tsx"
   ]
   ```

6. Scal wpisy z istniejącymi tablicami, nie zastępuj pozostałych pluginów. Uruchom ponownie OpenCode.

## Przełączniki specyficzne dla platformy

Integracja OpenCode udostępnia `/dev-workflow`, `/dev-workflow-stop`, `/allow-all`, `/allow-all-off`, `/changes-table-on` i `/changes-table-off` oraz wskaźnik w panelu bocznym. Przełącznik allow-all automatycznie zatwierdza w bieżącej sesji prośby o uprawnienia obsługiwane przez OpenCode, w tym polecenia powłoki, edycje i operacje sieciowe. Domyślnie jest wyłączony i nie zapisuje trwałej reguły uprawnień. Ten przełącznik działa tylko w pluginie OpenCode; Codex i Claude Code zachowują własne mechanizmy zatwierdzania.

## Użycie i komendy

```text
/dev-workflow <zadanie>
```

| Komenda | Domyślnie | Działanie |
| --- | --- | --- |
| `/dev-workflow [zadanie]` | OFF | Rozpoczyna planowanie; może przyjąć opis zadania. |
| `/dev-workflow-stop` | — | Wyłącza workflow i przełącznik allow-all. |
| `/allow-all` | OFF | Automatycznie zatwierdza prośby o uprawnienia obsługiwane przez OpenCode w tej sesji. |
| `/allow-all-off` | — | Przywraca standardowe pytania o uprawnienia. |
| `/changes-table-on` | OFF | Pokazuje tabele zmienionych plików w raportach i podsumowaniu. |
| `/changes-table-off` | — | Ukrywa opcjonalne tabele zmian. |

Panel boczny pokazuje `DEV`, `ALL` i `TABLE` ze stanem ON/OFF. `allow-all` działa tylko w bieżącej sesji i obejmuje m.in. polecenia powłoki, edycję plików oraz operacje sieciowe obsługiwane przez hook uprawnień OpenCode. Włączaj go tylko wtedy, gdy chcesz automatycznie zatwierdzać te prośby bez osobnego potwierdzenia.

## Przebieg pracy

Źródłem instrukcji skilla jest [`skills/dev-workflow/SKILL.md`](./skills/dev-workflow/SKILL.md). Kolejność planu:

1. Nowa logika
2. Zmiany w istniejącej logice
3. Testy jednostkowe
4. Testy integracyjne

Skill analizuje odpowiedni kontekst projektu, kryteria akceptacji i istotne ryzyka, zadaje pytania o nierozstrzygnięte kwestie, a przed edycją czeka na wyraźną zgodę. Po implementacji przegląda diff, raportuje faktyczne wyniki testów i przygotowuje krótkie angielskie podsumowanie Markdown do wklejenia na Git. Tabela zmienionych plików jest domyślnie wyłączona.

Pełny przewodnik i przykłady znajdują się w [`skills/dev-workflow/README.pl.md`](./skills/dev-workflow/README.pl.md).
