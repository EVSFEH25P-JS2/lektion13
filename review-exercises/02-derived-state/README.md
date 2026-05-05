# Övning 2 — Derived state smell

**Format:** individuell, ~20 min.

Öppna `UserList.jsx`. Koden fungerar, det finns inga buggar, men komponenten gör mer jobb än vad som är nödvändigt. Som reviewer ska du föreslå en förbättring.

## Din uppgift

Skriv ned dina svar någonstans - detta kommer lämnas in efteråt.

1. **Trace the renders.** när föräldern passerar en ny `search` prop, hur många gånger blir `UserList` re-rendered?
2. **Spot the smell.** Två states är _derived_ - de kan räknas ut från existerande inputs. Vilka är dem och vad deriveras de från?
3. **Refaktorera.** Skriv om komponenten utan att derivera states. Funktionalitet skall vara identisk. Vad är fördelarna och nackdelarna med detta sätt över föregående sätt?

Ta hjälp av en kamrat eller AI om du fastnar för länge.
