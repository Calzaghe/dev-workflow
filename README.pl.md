# Dev Workflow

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

Międzyagentowe skille i integracje wspierające planowanie oraz realizację zadań programistycznych.

## Dostępne platformy

| Platforma | Status | Pliki |
| --- | --- | --- |
| OpenCode | Dostępna | [`opencode/`](./opencode/) |
| Codex | Dostępny | [`codex/`](./codex/) |
| Claude Code | Dostępny | [`claude-code/`](./claude-code/) |

Workflow współpracuje ze skillami kształtującymi styl odpowiedzi, takimi jak tryb ADHD. Instrukcje i integracje specyficzne dla platformy znajdują się w jej folderze; README opisuje dostępne przełączniki.

## Szybki start

Wybierz instrukcję dla swojej platformy: [OpenCode](./opencode/README.pl.md), [Codex](./codex/README.pl.md) lub [Claude Code](./claude-code/README.pl.md).

Dla OpenCode możesz zacząć od:

```text
/dev-workflow Dodaj paginację do wyszukiwania klientów bez zmiany obecnego formatu odpowiedzi.
```

Skill analizuje projekt, zadaje pytania o istotne niejasności, tworzy uporządkowane TODO i czeka na zgodę przed edycją plików.

## Instalacja z pomocą agenta

Możesz przekazać agentowi programistycznemu link do tego repozytorium albo jego lokalną kopię i poprosić go o instalację wersji dla wybranej platformy. Poproś, aby przeczytał odpowiednie README i zachował istniejącą konfigurację. Prywatne repozytorium wymaga dostępu do GitHuba; alternatywnie przekaż agentowi lokalny klon.

## Dodawanie kolejnej platformy

Dodaj natywny format skilla, instrukcję instalacji, przykłady i integracje środowiskowe w nowym folderze głównym. Opisuj wyłącznie funkcje faktycznie zaimplementowane dla danej platformy.
