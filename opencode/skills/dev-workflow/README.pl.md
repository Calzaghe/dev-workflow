# `dev-workflow` — przewodnik użytkownika

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

`dev-workflow` to działający w ramach sesji proces planowania i realizacji zadań programistycznych: zgłoszeń z Jiry, błędów, próśb o nowe funkcje i innych zadań. Skill analizuje repozytorium, zadaje pytania tylko o istotne niejasności, tworzy uporządkowane i weryfikowalne TODO, czeka na zgodę, a następnie realizuje i sprawdza zatwierdzony zakres.

## Szybki start

Uruchom workflow, przekazując zadanie jako argument:

```text
/dev-workflow Dodaj paginację do endpointu wyszukiwania klientów. Zachowaj zgodność z obecnym formatem odpowiedzi.
```

Możesz też najpierw go włączyć, a potem wkleić opis z Jiry lub opisać zadanie:

```text
/dev-workflow
```

Asystent sprawdzi odpowiednie pliki i testy, podsumuje zakres oraz kryteria akceptacji, w razie potrzeby zada konkretne pytania i przedstawi TODO. Przed edycją plików musi poczekać na wyraźną zgodę.

## Komendy

| Komenda | Domyślnie | Działanie |
| --- | --- | --- |
| `/dev-workflow [zadanie]` | OFF | Włącza workflow w tej sesji; opcjonalnie rozpoczyna planowanie podanego zadania. |
| `/dev-workflow-stop` | — | Wyłącza workflow i przełącznik allow-all. |
| `/allow-all` | OFF | Automatycznie zatwierdza każdą prośbę o uprawnienia w bieżącej sesji, w tym shell, edycje i sieć. Wymaga włączonego dev-workflow. |
| `/allow-all-off` | — | Wyłącza automatyczne zatwierdzanie i przywraca standardowy proces uprawnień OpenCode. |
| `/changes-table-on` | OFF | Pokazuje tabelę zmienionych plików w raportach postępu i końcowym opisie na Git. |
| `/changes-table-off` | — | Ukrywa opcjonalną tabelę zmian. |

Działają też jawne komendy w czacie: `dev-workflow on`, `stop dev workflow`, `allow-all on`, `allow-all off`, `changes table on` i `changes table off`. Te przełączniki nie zmieniają sposobu działania trybu ADHD; oba tryby mogą być włączone równocześnie.

## Stan sesji i uprawnienia

- Wszystkie przełączniki są domyślnie wyłączone w nowej sesji.
- Panel boczny pokazuje `DEV: ON/OFF`, `ALL: ON/OFF` i `TABLE: ON/OFF`.
- `allow-all` automatycznie zatwierdza wszystkie prośby o uprawnienia obsługiwane przez hook OpenCode w tej sesji, również polecenia powłoki, edycje plików i operacje sieciowe. Nie zmienia trwałej konfiguracji ani innych sesji.
- `/dev-workflow-stop` wyłącza allow-all. Ustawienie istnieje tylko w bieżącej sesji.
- Gdy allow-all jest włączone, prośby o uprawnienia nie wymagają osobnego zatwierdzania. Włącz je tylko, jeśli jest to zamierzone.

## Zasady planowania

Przed edycją skill przedstawia cel, zakres i wyłączenia, kryteria akceptacji, istotne ryzyka i zależności, założenia oraz nierozstrzygnięte pytania. TODO zawsze ma następującą kolejność:

1. Nowa logika
2. Zmiany w istniejącej logice
3. Testy jednostkowe
4. Testy integracyjne

Sekcje bez zadań zawierają informację „Nie dotyczy” z uzasadnieniem. TODO składa się z małych, konkretnych czynności powiązanych z kryteriami akceptacji i metodą weryfikacji. Przed zmianami w plikach asystent czeka na wyraźną zgodę.

Podczas pracy aktualizuje postęp i zatrzymuje się przed istotną zmianą zakresu lub decyzją produktową. Na końcu przegląda diff, uruchamia dostępne testy, podaje dokładne wyniki i nie tworzy commita, nie wypycha zmian ani nie otwiera PR bez prośby.

## Przełącznik tabeli zmian

Tabela jest opcjonalna i domyślnie wyłączona. Po włączeniu pojawia się po raportach opisujących edycje oraz w angielskim podsumowaniu końcowym:

| Plik / obszar | Zakres zmian |
| --- | --- |
| `src/search/pagination.ts` | Dodano obsługę kursora i metadane paginacji. |
| `src/search/pagination.test.ts` | Dodano testy pierwszej strony, kursora i błędnego kursora. |

Gdy tabela jest wyłączona, asystent nadal krótko opisuje zmiany w tekście.

## Przykłady

### A — planowanie funkcji z Jiry

**Zgłoszenie:** „Dodaj przycisk eksportu CSV na stronie faktur. Eksportować mogą tylko administratorzy. CSV ma zawierać numer faktury, datę i kwotę.”

Asystent najpierw sprawdza stronę faktur, wzorce autoryzacji, narzędzia CSV i testy. Proponuje weryfikowalne kryteria, a pyta tylko o brakujące decyzje produktowe — na przykład format daty, jeśli nie wynika z konwencji projektu.

Przykładowe TODO przed implementacją:

1. **Nowa logika**
   - Dodać serializację CSV faktur z zaakceptowanymi kolumnami i escapowaniem.
   - Dodać odpowiedź umożliwiającą pobranie eksportu.
2. **Zmiany w istniejącej logice**
   - Dodać akcję eksportu na stronie faktur, zgodnie z obecnymi wzorcami UI i autoryzacji.
   - Wymusić uprawnienia administratora po stronie serwera.
3. **Testy jednostkowe**
   - Sprawdzić nagłówki, wartości, przecinki/cudzysłowy, pusty wynik i odmowę dostępu tam, gdzie pasuje do granic testowanego komponentu.
4. **Testy integracyjne**
   - Sprawdzić pobranie CSV przez administratora oraz odmowę dla pozostałych użytkowników.

Na tym etapie asystent zatrzymuje się i czeka na zgodę. Nie może wcześniej edytować plików.

### B — błąd z niepełnym opisem

**Zgłoszenie:** „Link do resetowania hasła czasami nie działa.”

Asystent sprawdza generowanie tokenów, ich wygaśnięcie, budowanie linku w mailu, routing i testy. Oddziela potwierdzone fakty od hipotez. Może zapytać o treść błędu lub zależność od czasu wygaśnięcia tokena, ale nie pyta o zachowanie widoczne już w kodzie.

Jeśli użytkownik nie zna odpowiedzi, asystent może opisać założenie i kontynuować niezależną analizę, ale przed implementacją zachowania zależnego od tej decyzji musi ponownie uzyskać odpowiedź.

### C — raport postępu z włączoną tabelą

| Plik / obszar | Zakres zmian |
| --- | --- |
| `src/invoices/export.ts` | Dodano serializację CSV i escapowanie wartości. |
| `src/invoices/export.test.ts` | Dodano testy nagłówków, cudzysłowów i pustego wyniku. |

**Testy:** `pnpm test -- invoices/export.test.ts` — zaliczone.

### D — końcowy opis Markdown do wklejenia na Git

Końcowy opis jest po angielsku:

```markdown
## Summary
- Added an admin-only CSV export for invoices with invoice number, date, and total.
- Enforced authorization on the server and covered empty exports and CSV escaping.

## Files changed
| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and download response handling. |
| `src/invoices/export.test.ts` | Added unit tests for columns, escaping, and empty results. |
| `src/invoices/export.integration.test.ts` | Verified admin download and non-admin denial. |

## Verification
- `pnpm test -- invoices/export.test.ts` — passed.
- `pnpm test:integration -- invoices/export.integration.test.ts` — passed.
```

Wyniki należy podawać tylko dla testów faktycznie uruchomionych. Jeśli tabela jest wyłączona, pomiń sekcję `Files changed` i opisz zmiany krótkim tekstem.

## Rozwiązywanie problemów

- **Panel pokazuje `DEV: OFF`:** wpisz `/dev-workflow` w tej sesji.
- **Allow-all się nie włącza:** najpierw uruchom `/dev-workflow`, potem `/allow-all`; sprawdź, czy panel pokazuje `ALL: ON`.
- **Chcesz znowu zatwierdzać wszystkie uprawnienia ręcznie:** wpisz `/allow-all-off` i sprawdź, czy panel pokazuje `ALL: OFF`.
- **Nie chcesz tabeli:** wpisz `/changes-table-off`; to ustawienie jest niezależne od workflow.
- **Nowa sesja albo ponowne uruchomienie pluginu:** wszystkie przełączniki wracają do OFF.

Po zmianie pluginów lub konfiguracji OpenCode uruchom aplikację ponownie.
