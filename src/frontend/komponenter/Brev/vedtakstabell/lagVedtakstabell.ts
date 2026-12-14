import { lagVedtakstabellBoutgifter } from './lagVedtakstabellBoutgifter';
import { lagVedtakstabellDagligReise } from './lagVedtakstabellDagligReise';
import { lagVedtakstabellLæremidler } from './lagVedtakstabellLæremidler';
import { lagVedtakstabellPassAvBarn } from './lagVedtakstabellPassAvBarn';
import { lagVedtakstabellFlytting } from './VedtakstabellFlytting';
import { lagVedtakstabellReiseTilSamling } from './vedtakstabellReiseTilSamling/VedtakstabellReiseTilSamling';
import { lagVedtakstabellROAH } from './VedtakstabellROAH';
import { Behandling } from '../../../typer/behandling/behandling';
import { Stønadstype } from '../../../typer/behandling/behandlingTema';
import { VedtakResponse } from '../../../typer/vedtak/vedtak';
import { BeregningsresultatBoutgifter } from '../../../typer/vedtak/vedtakBoutgifter';
import { BeregningsresultatDagligReise } from '../../../typer/vedtak/vedtakDagligReise';
import { BeregningsresultatFlytting } from '../../../typer/vedtak/vedtakFlytting';
import { BeregningsresultatLæremidler } from '../../../typer/vedtak/vedtakLæremidler';
import { BeregningsresultatPassAvBarn } from '../../../typer/vedtak/vedtakPassAvBarn';
import { BeregningsresultatROAH } from '../../../typer/vedtak/vedtakReiseOppstartAvslutningHjemreise';
import { BeregningResultatReiseTilSamling } from '../../../typer/vedtak/vedtakReiseTilSamling';

/**
 * Lager en vedtakstabell i html som vises i innvilgelsebrevet
 * @param behandling trengs for å vite hvilken stønadstype det er for å kunne typecaste
 */
export const lagVedtakstabell = (
    behandling: Behandling | undefined,
    vedtak: VedtakResponse | undefined
): string => {
    if (!behandling || !vedtak) {
        return '';
    }
    if (vedtak.type !== 'INNVILGELSE') {
        return '';
    }

    switch (behandling.stønadstype) {
        case Stønadstype.BARNETILSYN:
            return lagVedtakstabellPassAvBarn(
                vedtak.beregningsresultat as BeregningsresultatPassAvBarn
            );
        case Stønadstype.LÆREMIDLER:
            return lagVedtakstabellLæremidler(
                vedtak.beregningsresultat as BeregningsresultatLæremidler
            );
        case Stønadstype.BOUTGIFTER:
            return lagVedtakstabellBoutgifter(
                vedtak.beregningsresultat as BeregningsresultatBoutgifter
            );
        case Stønadstype.DAGLIG_REISE_TSO:
            return lagVedtakstabellDagligReise(
                vedtak.beregningsresultat as BeregningsresultatDagligReise
            );
        case Stønadstype.DAGLIG_REISE_TSR:
            return lagVedtakstabellDagligReise(
                vedtak.beregningsresultat as BeregningsresultatDagligReise
            );
        case Stønadstype.REISE_TIL_SAMLING_TSO:
            return lagVedtakstabellReiseTilSamling(
                vedtak.beregningsresultat as BeregningResultatReiseTilSamling
            );
        case Stønadstype.REISE_TIL_SAMLING_TSR:
            return lagVedtakstabellReiseTilSamling(
                vedtak.beregningsresultat as BeregningResultatReiseTilSamling
            );
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO:
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR:
            return lagVedtakstabellROAH(vedtak.beregningsresultat as BeregningsresultatROAH);
        case Stønadstype.FLYTTING_TSO:
        case Stønadstype.FLYTTING_TSR:
            return lagVedtakstabellFlytting(
                vedtak.beregningsresultat as BeregningsresultatFlytting
            );
        default:
            return '';
    }
};
