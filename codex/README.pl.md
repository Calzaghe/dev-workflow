# Dev Workflow dla Codexa

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

Pakiet zawiera natywny skill Codexa do planowania i realizacji zgłoszeń z Jiry, błędów, próśb o nowe funkcje i innych zadań programistycznych. Skill znajduje się w [`skills/dev-workflow/SKILL.md`](./skills/dev-workflow/SKILL.md).

## Instalacja z pomocą agenta

Przekaż Codexowi lub innemu agentowi programistycznemu link do tego repozytorium albo jego lokalny klon. Poproś agenta, żeby przeczytał tę instrukcję i zainstalował `codex/skills/dev-workflow/` w odpowiednim katalogu skilli Codexa. Niech zachowa istniejące pliki, sprawdzi `SKILL.md` i wyjaśni, jak uruchomić skill. Repozytorium jest prywatne, więc agent potrzebuje uwierzytelnionego dostępu do GitHuba albo lokalnego klonu.

Przykładowa prośba:

```text
Zainstaluj skill dev-workflow dla Codexa z repozytorium
https://github.com/Calzaghe/dev-workflow. Przeczytaj codex/README.pl.md,
skopiuj skill do mojego katalogu skilli użytkownika, zachowaj istniejące pliki,
zweryfikuj instalację i powiedz mi, jak uruchamiać skill.
```

## Instalacja ręczna

Skopiuj katalog `skills/dev-workflow/` do jednego z miejsc:

- Dla wszystkich projektów użytkownika: `~/.agents/skills/dev-workflow/`
- Tylko dla bieżącego repozytorium: `<repo>/.agents/skills/dev-workflow/`

Przykład dla klonu w `~/dev-workflow`:

```sh
mkdir -p ~/.agents/skills
cp -R ~/dev-workflow/codex/skills/dev-workflow ~/.agents/skills/
```

Jeśli lista skilli nie odświeży się automatycznie, uruchom Codexa ponownie albo rozpocznij nową rozmowę.

## Użycie

Uruchom skill przez `$dev-workflow`, jeśli klient obsługuje taką składnię, albo poproś Codexa o użycie skilla `dev-workflow` i wklej zgłoszenie z Jiry lub opis zadania. Codex może też dobrać skill automatycznie, gdy zadanie pasuje do jego opisu.

Skill analizuje projekt, zadaje konkretne pytania, tworzy uporządkowane TODO i czeka na wyraźną zgodę przed edycją. TODO zawsze ma następującą kolejność:

1. Nowa logika
2. Zmiany w istniejącej logice
3. Testy jednostkowe
4. Testy integracyjne

Na końcu skill przygotowuje krótkie angielskie podsumowanie Markdown do wklejenia na Git. Tabela zmienionych plików jest opcjonalna i domyślnie wyłączona; poproś o nią w rozmowie, aby włączyć ją dla danego zadania. Uprawnieniami Codexa zarządzają ustawienia i potwierdzenia samego Codexa — skill ich nie omija.

Przykłady znajdziesz w [`skills/dev-workflow/README.pl.md`](./skills/dev-workflow/README.pl.md).
