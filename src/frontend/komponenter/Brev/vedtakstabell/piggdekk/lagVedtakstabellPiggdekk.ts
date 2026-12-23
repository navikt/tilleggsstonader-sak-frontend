import { oblatTypeTilTekst } from '../../../../Sider/Behandling/Stønadsvilkår/DagligReise/Piggdekkavgift/typer';
import { Behandling } from '../../../../typer/behandling/behandling';
import { Stønadstype } from '../../../../typer/behandling/behandlingTema';
import { VedtakResponse } from '../../../../typer/vedtak/vedtak';
import { VedtakDagligReise } from '../../../../typer/vedtak/vedtakDagligReise';
import { formaterIsoDato, formaterIsoPeriodeMedTankestrek } from '../../../../utils/dato';
import { kronerMedTusenSkilleEllerStrek } from '../../../../utils/tekstformatering';

/**
 * Tabell over piggdekkavgift som innvilges i dette vedtaket. Hele beløpet utbetales én gang.
 * Piggdekkavgift som er videreført fra tidligere vedtak, er allerede meddelt og tas ikke med.
 */
export function lagVedtakstabellPiggdekk(
    behandling: Behandling | undefined,
    vedtak: VedtakResponse | undefined
): string {
    if (!behandling || !vedtak) return '';
    if (
        behandling.stønadstype !== Stønadstype.DAGLIG_REISE_TSO &&
        behandling.stønadstype !== Stønadstype.DAGLIG_REISE_TSR
    ) {
        return '';
    }

    const vedtakDagligReise = vedtak as VedtakDagligReise;
    if (vedtakDagligReise.type !== 'INNVILGELSE') return '';

    const piggdekkavgifter =
        vedtakDagligReise.beregningsresultat.piggdekk?.piggdekkavgifter.filter(
            (piggdekkavgift) => !piggdekkavgift.fraTidligereVedtak
        ) ?? [];
    if (piggdekkavgifter.length === 0) return '';

    const rader = piggdekkavgifter
        .map(
            (piggdekkavgift) => `
          <tr class="vedtakstabell-rad">
            <td style="border:1px solid;padding:4px 8px;font-size:0.95em;text-align:left;">${piggdekkavgift.adresse ?? '-'}</td>
            <td style="border:1px solid;padding:4px 8px;font-size:0.95em;text-align:left;">${formaterIsoPeriodeMedTankestrek(piggdekkavgift)}</td>
            <td style="border:1px solid;padding:4px 8px;font-size:0.95em;text-align:left;">${oblatTypeTilTekst[piggdekkavgift.typeOblat]}</td>
            <td style="border:1px solid;padding:4px 8px;font-size:0.95em;text-align:left;">${formaterIsoDato(piggdekkavgift.utbetalingsdato)}</td>
            <td style="border:1px solid;padding:4px 8px;font-size:0.95em;text-align:right;">${kronerMedTusenSkilleEllerStrek(piggdekkavgift.beløp)}</td>
          </tr>`
        )
        .join('');

    return `
        <p style="margin-bottom:2px;font-weight:500;">Piggdekkavgift:</p>
        <table style="border-collapse:collapse;border:1px solid;width:100%;margin:0;">
            <thead>
                <tr class="vedtakstabell-rad">
                    <th style="border:1px solid;padding:4px 8px;font-size:0.90em;font-weight:500;text-align:left;">Reise til</th>
                    <th style="border:1px solid;padding:4px 8px;font-size:0.90em;font-weight:500;text-align:left;">Periode</th>
                    <th style="border:1px solid;padding:4px 8px;font-size:0.90em;font-weight:500;text-align:left;">Type oblat</th>
                    <th style="border:1px solid;padding:4px 8px;font-size:0.90em;font-weight:500;text-align:left;">Utbetalingsdato</th>
                    <th style="border:1px solid;padding:4px 8px;font-size:0.90em;font-weight:500;text-align:right;">Beløp</th>
                </tr>
            </thead>
            <tbody>${rader}</tbody>
        </table>
    `;
}
