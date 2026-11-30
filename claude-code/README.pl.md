# Dev Workflow dla Claude Code

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

Pakiet zawiera natywny skill Claude Code do planowania i realizacji zgłoszeń z Jiry, błędów, próśb o nowe funkcje i innych zadań programistycznych. Skill znajduje się w [`skills/dev-workflow/SKILL.md`](./skills/dev-workflow/SKILL.md).

## Instalacja z pomocą agenta

Przekaż Claude Code lub innemu agentowi programistycznemu link do repozytorium albo jego lokalny klon. Poproś agenta, żeby przeczytał tę instrukcję i zainstalował `claude-code/skills/dev-workflow/` w odpowiednim katalogu skilli Claude Code. Niech zachowa istniejące pliki, sprawdzi skill i wyjaśni, jak go uruchomić. Repozytorium jest prywatne, więc agent potrzebuje uwierzytelnionego dostępu do GitHuba albo lokalnego klonu.

Przykładowa prośba:

```text
Zainstaluj skill dev-workflow dla Claude Code z repozytorium
https://github.com/Calzaghe/dev-workflow. Przeczytaj claude-code/README.pl.md,
skopiuj skill do mojego katalogu skilli użytkownika, zachowaj istniejące pliki,
zweryfikuj instalację i powiedz mi, jak uruchamiać skill.
```

## Instalacja ręczna

Skopiuj katalog `skills/dev-workflow/` do jednego z miejsc:

- Dla wszystkich projektów użytkownika: `~/.claude/skills/dev-workflow/`
- Tylko dla bieżącego repozytorium: `<repo>/.claude/skills/dev-workflow/`

Przykład dla klonu w `~/dev-workflow`:

```sh
mkdir -p ~/.claude/skills
cp -R ~/dev-workflow/claude-code/skills/dev-workflow ~/.claude/skills/
```

Claude Code wykrywa skille z tych lokalizacji. Jeśli skill się nie pojawi, uruchom Claude Code ponownie lub rozpocznij nową sesję.

## Użycie

Uruchom skill przez `/dev-workflow`, jeśli ta forma jest dostępna, albo poproś Claude Code o użycie skilla `dev-workflow` i wklej zgłoszenie z Jiry lub opis zadania. Claude Code może też automatycznie zastosować skill, jeśli prośba pasuje do jego opisu.

TODO zawsze ma następującą kolejność:

1. Nowa logika
2. Zmiany w istniejącej logice
3. Testy jednostkowe
4. Testy integracyjne

Workflow czeka na wyraźną zgodę przed edycją, weryfikuje zaakceptowane zmiany i kończy krótkim angielskim podsumowaniem Markdown do wklejenia na Git. Tabela zmienionych plików jest domyślnie wyłączona; można o nią poprosić dla danego zadania. Tryb uprawnień i zatwierdzanie narzędzi pozostają pod kontrolą Claude Code — skill nie włącza automatycznego zatwierdzania wszystkiego.

Przykłady znajdują się w [`skills/dev-workflow/README.pl.md`](./skills/dev-workflow/README.pl.md).
