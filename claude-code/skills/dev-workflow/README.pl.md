# `dev-workflow` dla Claude Code — przykłady

**Języki:** [English](./README.md) | [Polski](./README.pl.md)

## Planowanie nowej funkcji

**Zgłoszenie:** „Dodaj przycisk eksportu CSV do faktur. Eksportować mogą tylko administratorzy. Uwzględnij numer faktury, datę i kwotę.”

Sprawdź UI faktur, autoryzację, narzędzia CSV i odpowiednie testy. Zapytaj o formatowanie tylko wtedy, gdy konwencje projektu go nie określają. Następnie przedstaw plan:

1. **Nowa logika:** serializer z zaakceptowanymi kolumnami i escapowaniem CSV; odpowiedź do pobrania.
2. **Zmiany w istniejącej logice:** akcja na stronie faktur; autoryzacja administratora po stronie serwera.
3. **Testy jednostkowe:** nagłówki, wartości, przecinki/cudzysłowy, pusty wynik i właściwa granica autoryzacji.
4. **Testy integracyjne:** administrator pobiera plik, pozostały użytkownik otrzymuje odmowę.

Przed edycją poczekaj na wyraźną zgodę.

## Doprecyzowanie błędu

**Zgłoszenie:** „Link do resetowania hasła czasami nie działa.”

Sprawdź tworzenie i wygasanie tokenów, link w mailu, routing i testy. Oddziel fakty od hipotez. Pytaj tylko o brakujące informacje zmieniające zachowanie. Kontynuuj niezależną analizę, ale nie koduj na podstawie niepotwierdzonych założeń produktowych.

## Opcjonalna tabela postępu

Tabela jest domyślnie wyłączona. Po prośbie użytkownika dodawaj ją po raportach opisujących edycje kodu:

| Plik / obszar | Zakres zmian |
| --- | --- |
| `src/invoices/export.ts` | Dodano serializację CSV i escapowanie. |
| `src/invoices/export.test.ts` | Dodano testy kolumn i pustego wyniku. |

## Podsumowanie do wklejenia na Git

Końcowy Markdown jest zawsze po angielsku. Przykład z włączoną tabelą:

```markdown
## Summary
- Added an admin-only CSV export with invoice number, date, and total.
- Enforced server-side authorization and covered CSV escaping.

## Files changed
| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added serializer and download response. |
| `src/invoices/export.test.ts` | Added unit coverage for columns and escaping. |

## Verification
- `npm test -- invoices/export.test.ts` — passed.
```

Wymieniaj tylko testy faktycznie uruchomione. Gdy tabela jest wyłączona, pomiń ją.
