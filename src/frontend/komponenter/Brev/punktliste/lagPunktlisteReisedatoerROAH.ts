import { typeReiseformålTilTekst } from '../../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';
import { BeregningsresultatROAH } from '../../../typer/vedtak/vedtakReiseOppstartAvslutningHjemreise';
import { formaterTilTekstligDato } from '../../../utils/dato';

export function lagPunktlisteReisedatoerROAH(
    beregningsresultat: BeregningsresultatROAH | undefined
): string {
    const reiser = beregningsresultat?.perioder?.flatMap(({ reiser }) => reiser) ?? [];
    if (reiser.length === 0) {
        return '';
    }

    return `<ul style="margin: 0; padding-top: 0">
    ${reiser
        .map(({ grunnlag }) => {
            const dato = formaterTilTekstligDato(grunnlag.fom);
            const datoer =
                grunnlag.typeReiseformål === 'HJEMREISE'
                    ? `${dato} til ${formaterTilTekstligDato(grunnlag.tom)}`
                    : dato;
            const reiseformål = typeReiseformålTilTekst[grunnlag.typeReiseformål].toLowerCase();
            return `<li style="margin: 0;">${datoer} (${reiseformål})</li>`;
        })
        .join('')}
    </ul>`;
}
