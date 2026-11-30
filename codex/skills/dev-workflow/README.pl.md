# `dev-workflow` dla Codexa — przykłady

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

## Zgłoszenie funkcji

**Zgłoszenie:** „Dodaj przycisk eksportu CSV na stronie faktur. Eksportować mogą tylko administratorzy. CSV ma zawierać numer faktury, datę i kwotę.”

Skill najpierw sprawdza stronę faktur, wzorce autoryzacji, narzędzia CSV i testy. Proponuje kryteria akceptacji i pyta tylko o brakujące decyzje produktowe — na przykład format daty, jeśli nie wynika z konwencji projektu.

Plan przed uzyskaniem zgody ma wymaganą kolejność:

1. **Nowa logika:** serializer CSV z escapowaniem; odpowiedź do pobrania.
2. **Zmiany w istniejącej logice:** akcja na stronie faktur; autoryzacja administratora po stronie serwera.
3. **Testy jednostkowe:** nagłówki, wartości, escapowanie, pusty wynik i właściwa granica autoryzacji.
4. **Testy integracyjne:** poprawne pobranie przez administratora i odmowa dla pozostałych użytkowników.

Następnie skill czeka na zgodę przed zmianą plików.

## Błąd z niepełnym opisem

**Zgłoszenie:** „Link do resetowania hasła czasami nie działa.”

Sprawdź generowanie i wygasanie tokenów, adres w mailu, routing i testy. Oddziel obserwacje od hipotez. Zapytaj o konkretny błąd lub moment jego występowania tylko wtedy, gdy jest to potrzebne do ustalenia zachowania. Niezależną analizę można kontynuować, ale nie należy implementować decyzji produktowej opartej na niepotwierdzonym założeniu.

## Opcjonalna tabela postępu

Tabela jest domyślnie wyłączona. Jeśli użytkownik o nią poprosi, dodaj ją po raporcie opisującym zmiany w kodzie:

| Plik / obszar | Zakres zmian |
| --- | --- |
| `src/invoices/export.ts` | Dodano serializację CSV i escapowanie wartości. |
| `src/invoices/export.test.ts` | Dodano testy kolumn, cudzysłowów i pustego wyniku. |

## Końcowy opis do wklejenia na Git

Końcowe podsumowanie zawsze jest po angielsku. Przykład z włączoną tabelą:

```markdown
## Summary
- Added an admin-only CSV export for invoices with invoice number, date, and total.
- Enforced server-side authorization and covered CSV escaping and empty results.

## Files changed
| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and download response handling. |
| `src/invoices/export.test.ts` | Added unit tests for columns, escaping, and empty results. |

## Verification
- `pytest tests/invoices/test_export.py` — passed.
- `pytest tests/invoices/test_export_integration.py` — passed.
```

Podawaj wyłącznie polecenia faktycznie uruchomione. Gdy tabela jest wyłączona, pomiń sekcję `Files changed`.
