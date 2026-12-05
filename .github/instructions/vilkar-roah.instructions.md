# ROAH-vilkår (reise ved oppstart, avslutning og hjemreise)

Les denne før du endrer koden i `src/frontend/Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/` eller `src/frontend/context/VilkårReiseOppstartAvslutningHjemreiseContext/`. Domene og beslutninger: `tilleggsstonader-docs/docs/Saksbehandling/vilkår-roah.md`. Regler for backend: `.github/instructions/vilkar-roah.instructions.md` i `tilleggsstonader-sak`.

## Hvor koden ligger

| Sti under `ReiseOppstartAvslutningHjemreise/` | Innhold |
|---|---|
| `Paraplyvilkår/` | `MidlertidigBostedParaplyvilkår`, `ParaplyvilkårListe`, `ReiserIParaplyvilkår`, `MidlertidigBostedFakta` |
| `typer/` | Typer for vilkår og fakta, og `regelIdTilBeskrivelseROAH` med underteksten til spørsmålene |
| `EndreVilkårsVurderinger/` | Redigering av delvilkår |

## Regler som ikke må brytes

- Backend er kilden for validering. Frontend kan validere tidligere for å gi raskere tilbakemelding, men skal ikke ha regler som backend mangler.
- Resultatet på reiser kommer fra backend, som utleder det fra paraplyen. Ikke regn det ut i frontend.
- Endringer i diskriminatorer (`REISEVILKÅR`, `PARAPLYVILKÅR`) eller i strukturen på DTO-ene er breaking. Backend og frontend må deployes samtidig. Si fra om dette.
- Utkastet har adressene som flate felt. De mappes til `fakta` ved lagring.
- Sletting går gjennom ROAH-endepunktet, ikke `DELETE /api/vilkar`. Vis `frontendFeilmelding` fra backend når sletting blir avvist.
- Paraplyvilkår på en aktivitet som ikke er `OPPFYLT`, skal fortsatt vises i lesemodus. Bare «Legg til ny periode» krever at steget er redigerbart og at aktiviteten er `OPPFYLT`.
- Endring av paraplyvilkår fra før et tidligere vedtak krever bekreftelse i en modal.
- Tekst som saksbehandler ser, skal si «perioden hvor bruker bor borte», ikke «paraplyvilkår».

## Navn

Mappene og contexten har det lange navnet `ReiseOppstartAvslutningHjemreise`. Ikke rename dem som en bieffekt av en annen endring.

## Validering

Det finnes ingen automatiske tester. Kjør `yarn lint` og `yarn build`. Si fra om endringen ikke er prøvd i nettleser.
