---
applyTo: "**/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/**,**/context/VilkårReiseOppstartAvslutningHjemreiseContext/**"
---

# ROAH-vilkår (reise ved oppstart, avslutning og hjemreise)

Domene og beslutninger står i `tilleggsstonader-docs/docs/Saksbehandling/vilkår-roah.md`. Backendregler står i `.github/instructions/vilkar-roah.instructions.md` i `tilleggsstonader-sak`.

## Regler som ikke må brytes

- Backend er kilden for validering. Frontend kan validere tidligere for å gi raskere tilbakemelding, men skal ikke ha regler som backend mangler.
- Backend beregner reiseresultatet fra paraplyvilkåret. Ikke beregn det på nytt i frontend.
- Bevar kompatibilitet med backend ved endringer i diskriminatorer eller DTO-er. Samtidig deploy er ikke tilstrekkelig.
- Bruk ROAH-endepunktet for sletting, ikke `DELETE /api/vilkar`. Vis `frontendFeilmelding` fra backend hvis sletting avvises.
- Vis lagrede paraplyvilkår i lesemodus også når aktiviteten ikke er `OPPFYLT`. «Legg til ny periode» krever både et redigerbart steg og en aktivitet med resultatet `OPPFYLT`.
- Tekst som saksbehandler ser, skal si «perioden hvor bruker bor borte», ikke «paraplyvilkår».
