import { FormErrors } from '../../../../hooks/felles/useFormState';
import {
    AvklartKjørtDagStatus,
    GodkjentGjennomførtKjøring,
    RedigerbarAvklartDag,
    UkeVurdering,
} from '../../../../typer/kjøreliste';
import { harTallverdi } from '../../../../utils/tall';
import { harIkkeVerdi, harVerdi } from '../../../../utils/utils';

export const validerAvklarteDager = (
    avklarteDager: RedigerbarAvklartDag[],
    uke: UkeVurdering
): FormErrors<RedigerbarAvklartDag[]> =>
    avklarteDager.map((avklartDag) => {
        const feil: FormErrors<RedigerbarAvklartDag> = {
            dato: undefined,
            godkjentGjennomførtKjøring: undefined,
            parkeringsutgift: undefined,
            begrunnelse: undefined,
        };

        const originalDag = uke.dager.find((dag) => dag.dato === avklartDag.dato);
        if (
            originalDag?.erDagSlettet ||
            originalDag?.avklartDag?.avklartKjørtDagStatus === AvklartKjørtDagStatus.SLETTET
        ) {
            return feil;
        }

        if (avklartDag.godkjentGjennomførtKjøring === GodkjentGjennomførtKjøring.IKKE_VURDERT) {
            return {
                ...feil,
                godkjentGjennomførtKjøring: 'Må settes',
            };
        }

        if (harTallverdi(avklartDag.parkeringsutgift)) {
            if (
                avklartDag.godkjentGjennomførtKjøring !== GodkjentGjennomførtKjøring.JA &&
                avklartDag.parkeringsutgift > 0
            ) {
                return {
                    ...feil,
                    parkeringsutgift: 'Parkeringsutgift kan kun fylles ut hvis kjøring er godkjent',
                };
            }

            if (avklartDag.parkeringsutgift > 100 && harIkkeVerdi(avklartDag.begrunnelse)) {
                return {
                    ...feil,
                    begrunnelse: 'Må begrunne parkeringsutgift over 100 kr',
                };
            }
        }

        const feilmeldingDersomBegrunnelseManglerVedAvvikFraKjøreliste =
            validerAvvikFraKjørelisteErBegrunnet(avklartDag, uke);

        if (feilmeldingDersomBegrunnelseManglerVedAvvikFraKjøreliste) {
            return {
                ...feil,
                begrunnelse: feilmeldingDersomBegrunnelseManglerVedAvvikFraKjøreliste,
            };
        }

        return feil;
    });

const validerAvvikFraKjørelisteErBegrunnet = (
    avklartDag: RedigerbarAvklartDag,
    uke: UkeVurdering
): string | undefined => {
    // Validerer kun at begrunnelse er satt og ikke hva som står
    if (harVerdi(avklartDag.begrunnelse)) return undefined;

    const innsendtFraBruker = uke.dager.find((dag) => dag.dato === avklartDag.dato)?.kjørelisteDag;

    if (dagErIkkeGodkjentOgBrukerMeldteKjøring(avklartDag, innsendtFraBruker?.harKjørt)) {
        return 'Må begrunne hvorfor kjøring ikke er godkjent når bruker meldte kjøring';
    }

    if (dagErGodkjentOgBrukerMeldteIngenKjøring(avklartDag, innsendtFraBruker?.harKjørt)) {
        return 'Må begrunne hvorfor kjøring er godkjent når bruker ikke har meldt kjøring';
    }

    const parkeringsutgiftFraKjøreliste = innsendtFraBruker?.parkeringsutgift ?? 0;
    const parkeringsutgiftAvklartDag = avklartDag.parkeringsutgift ?? 0;

    if (parkeringsutgiftFraKjøreliste !== parkeringsutgiftAvklartDag) {
        return 'Må begrunne endring i parkeringsutgift';
    }
};

const dagErIkkeGodkjentOgBrukerMeldteKjøring = (
    avklartDag: RedigerbarAvklartDag,
    brukerHarKjørt: boolean | undefined
): boolean => {
    return (
        brukerHarKjørt === true &&
        avklartDag.godkjentGjennomførtKjøring === GodkjentGjennomførtKjøring.NEI
    );
};

const dagErGodkjentOgBrukerMeldteIngenKjøring = (
    avklartDag: RedigerbarAvklartDag,
    brukerHarKjørt: boolean | undefined
): boolean => {
    return (
        brukerHarKjørt === false &&
        avklartDag.godkjentGjennomførtKjøring === GodkjentGjennomførtKjøring.JA
    );
};
