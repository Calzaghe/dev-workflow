# Dev Workflow

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

Międzyagentowe skille i integracje wspierające planowanie oraz realizację zadań programistycznych.

## Dostępne platformy

| Platforma | Status | Pliki |
| --- | --- | --- |
| OpenCode | Dostępna | [`opencode/`](./opencode/) |
| Codex | Planowana | [`codex/README.pl.md`](./codex/README.pl.md) |

Workflow współpracuje ze skillami kształtującymi styl odpowiedzi, takimi jak tryb ADHD. Komendy i integracje interfejsu specyficzne dla platformy znajdują się w jej folderze.

## Szybki start dla OpenCode

Instrukcje instalacji i listę komend znajdziesz w [`opencode/README.pl.md`](./opencode/README.pl.md). Przykładowe uruchomienie:

```text
/dev-workflow Dodaj paginację do wyszukiwania klientów bez zmiany obecnego formatu odpowiedzi.
```

Skill analizuje projekt, zadaje pytania o istotne niejasności, tworzy uporządkowane TODO i czeka na zgodę przed edycją plików.

## Instalacja z pomocą agenta

Możesz przekazać agentowi programistycznemu link do tego repozytorium albo jego lokalną kopię i poprosić go o instalację wersji dla wybranej platformy. Dla OpenCode poproś agenta, aby przeczytał [`opencode/README.pl.md`](./opencode/README.pl.md), zainstalował skill, plugin i opcjonalną kontrolkę boczną oraz zachował istniejącą konfigurację. Prywatne repozytorium wymaga dostępu do GitHuba; alternatywnie przekaż agentowi lokalny klon.

## Dodawanie kolejnej platformy

Dodaj natywny format skilla, instrukcję instalacji, przykłady i integracje środowiskowe w nowym folderze głównym. Opisuj wyłącznie funkcje faktycznie zaimplementowane dla danej platformy.
