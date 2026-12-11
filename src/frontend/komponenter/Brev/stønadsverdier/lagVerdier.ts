import { mapOpphørsdatoForPreutfyllingIBrevfanen } from './mapOpphørsdatoForPreutfyllingIBrevfanen';
import { mapVedtaksDatoerForPreutfyllingIBrevfanen } from './mapVedtaksDatoerForPreutfyllingIBrevfanen';
import { Brevverdier } from './verdier';
import { Behandling } from '../../../typer/behandling/behandling';
import { Stønadstype } from '../../../typer/behandling/behandlingTema';
import { Personopplysninger } from '../../../typer/personopplysninger';
import { TypeVedtak, VedtakResponse } from '../../../typer/vedtak/vedtak';
import { InnvilgelseBoutgifter } from '../../../typer/vedtak/vedtakBoutgifter';
import { InnvilgelseDagligReise } from '../../../typer/vedtak/vedtakDagligReise';
import { InnvilgelseFlytting } from '../../../typer/vedtak/vedtakFlytting';
import { InnvilgelseLæremidler } from '../../../typer/vedtak/vedtakLæremidler';
import { InnvilgelsePassAvBarn } from '../../../typer/vedtak/vedtakPassAvBarn';
import { InnvilgelseReiseOppstartAvslutningHjemreise } from '../../../typer/vedtak/vedtakReiseOppstartAvslutningHjemreise';
import { InnvilgelseReiseTilSamling } from '../../../typer/vedtak/vedtakReiseTilSamling';

const TOMME_VERDIER: Brevverdier = { variabelStore: {} };

function behandleInnvilgelse(
    behandling: Behandling,
    vedtak:
        | InnvilgelsePassAvBarn
        | InnvilgelseLæremidler
        | InnvilgelseBoutgifter
        | InnvilgelseDagligReise
        | InnvilgelseReiseTilSamling
        | InnvilgelseReiseOppstartAvslutningHjemreise
        | InnvilgelseFlytting
) {
    switch (behandling.stønadstype) {
        case Stønadstype.LÆREMIDLER: {
            const innvilgelseLæremidler = vedtak as InnvilgelseLæremidler;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseLæremidler.gjelderFraOgMed,
                innvilgelseLæremidler.gjelderTilOgMed
            );
        }

        case Stønadstype.BARNETILSYN: {
            const innvilgelsePassAvBarn = vedtak as InnvilgelsePassAvBarn;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelsePassAvBarn.beregningsresultat.gjelderFraOgMed,
                innvilgelsePassAvBarn.beregningsresultat.gjelderTilOgMed
            );
        }

        case Stønadstype.BOUTGIFTER: {
            const innvilgelseBoutgifter = vedtak as InnvilgelseBoutgifter;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseBoutgifter.gjelderFraOgMed,
                innvilgelseBoutgifter.gjelderTilOgMed
            );
        }

        case Stønadstype.DAGLIG_REISE_TSO: {
            const innvilgelseDagligReise = vedtak as InnvilgelseDagligReise;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseDagligReise.gjelderFraOgMed,
                innvilgelseDagligReise.gjelderTilOgMed
            );
        }

        case Stønadstype.DAGLIG_REISE_TSR: {
            const innvilgelseDagligReise = vedtak as InnvilgelseDagligReise;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseDagligReise.gjelderFraOgMed,
                innvilgelseDagligReise.gjelderTilOgMed
            );
        }

        case Stønadstype.REISE_TIL_SAMLING_TSO: {
            const innvilgelseReiseTilSamling = vedtak as InnvilgelseReiseTilSamling;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseReiseTilSamling.gjelderFraOgMed,
                innvilgelseReiseTilSamling.gjelderTilOgMed
            );
        }
        case Stønadstype.REISE_TIL_SAMLING_TSR: {
            const innvilgelseReiseTilSamling = vedtak as InnvilgelseReiseTilSamling;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseReiseTilSamling.gjelderFraOgMed,
                innvilgelseReiseTilSamling.gjelderTilOgMed
            );
        }
        case Stønadstype.FLYTTING_TSO: {
            const innvilgelseFlytting = vedtak as InnvilgelseFlytting;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseFlytting.gjelderFraOgMed,
                innvilgelseFlytting.gjelderTilOgMed
            );
        }
        case Stønadstype.FLYTTING_TSR: {
            const innvilgelseFlytting = vedtak as InnvilgelseFlytting;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelseFlytting.gjelderFraOgMed,
                innvilgelseFlytting.gjelderTilOgMed
            );
        }
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO:
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR: {
            const innvilgelse = vedtak as InnvilgelseReiseOppstartAvslutningHjemreise;
            return mapVedtaksDatoerForPreutfyllingIBrevfanen(
                innvilgelse.gjelderFraOgMed,
                innvilgelse.gjelderTilOgMed
            );
        }
        default:
            return TOMME_VERDIER;
    }
}

export const lagVerdier = (
    behandling: Behandling | undefined,
    vedtak: VedtakResponse | undefined,
    personopplysninger: Personopplysninger
): Brevverdier => {
    if (!behandling || !vedtak) {
        return TOMME_VERDIER;
    }

    switch (vedtak.type) {
        case TypeVedtak.OPPHØR: {
            return mapOpphørsdatoForPreutfyllingIBrevfanen(
                vedtak.opphørsdato,
                personopplysninger.navn.visningsnavn
            );
        }
        case TypeVedtak.INNVILGELSE: {
            return behandleInnvilgelse(behandling, vedtak);
        }
        default:
            return TOMME_VERDIER;
    }
};
