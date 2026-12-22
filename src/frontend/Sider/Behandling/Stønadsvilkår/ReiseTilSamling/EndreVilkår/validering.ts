import { erSvarJaNei } from '../../../../../typer/nødvendigUtgift';
import { BegrunnelseRegel } from '../../../../../typer/regel';
import { Periode, validerPeriode } from '../../../../../utils/periode';
import { harVerdi } from '../../../../../utils/utils';
import { finnBegrunnelsestypeForSvar } from '../../regelstrukturUtils';
import {
    erFaktaOffentligTransport,
    erFaktaPrivatBil,
    erFaktaDrosje,
    FaktaDrosje,
    FaktaOffentligTransport,
    FaktaPrivatBil,
    FaktaReiseTilSamling,
} from '../typer/faktaReiseTilSamling';
import {
    RegelIdReiseTilSamling,
    RegelstrukturReiseTilSamling,
} from '../typer/regelstrukturReiseTilSamling';
import { SvarOgBegrunnelse, SvarVilkårReiseTilSamling } from '../typer/vilkårReiseTilSamling';

const MAKS_BOMPENGER = 900;
const MAKS_FERGEKOSTNAD = 900;
const MAKS_PARKERING = 2000;
const MAKS_PIGGDEKKAVGIFT = 1400;

export type FeilmeldingerFaktaOffentligTransport = {
    utgifterOffentligTransport?: string;
    aktivitet?: string;
    spesifikasjonAvUtgift?: string;
    nødvendigUtgift?: string;
    begrunnelseNødvendigUtgift?: string;
};

export type FeilmeldingerFaktaPrivatBil = {
    reiseavstand?: string;
    aktivitet?: string;
    bompenger?: string;
    fergekostnad?: string;
    parkering?: string;
    spesifikasjonAvUtgift?: string;
    piggdekkavgift?: string;
    nødvendigUtgift?: string;
    begrunnelseNødvendigUtgift?: string;
};

export type FeilmeldingerFaktaDrosje = {
    utgifterDrosje?: string;
    aktivitet?: string;
    spesifikasjonAvUtgift?: string;
    nødvendigUtgift?: string;
    begrunnelseNødvendigUtgift?: string;
};

type FeilmeldingerNødvendigUtgift = Pick<
    FeilmeldingerFaktaOffentligTransport,
    'nødvendigUtgift' | 'begrunnelseNødvendigUtgift'
>;

export type FeilmeldingerReiseTilSamling = {
    fom?: string;
    tom?: string;
    adresse?: string;
    reiseId?: string;
    fakta?:
        | FeilmeldingerFaktaOffentligTransport
        | FeilmeldingerFaktaPrivatBil
        | FeilmeldingerFaktaDrosje;
    begrunnelse?: Partial<Record<RegelIdReiseTilSamling, string>>;
};

export function harValideringsFeil(valideringsfeil: FeilmeldingerReiseTilSamling) {
    const { fakta, ...resten } = valideringsfeil;
    const harAndreFeil = Object.keys(resten).length > 0;
    if (harAndreFeil) return true;
    if (Array.isArray(fakta)) {
        return fakta.some((obj) => Object.keys(obj).length > 0);
    }
    if (typeof fakta === 'object' && fakta !== null) {
        return Object.keys(fakta).length > 0;
    }
    return false;
}

export const validerVilkår = (
    periode: Periode,
    adresse: string,
    svar: SvarVilkårReiseTilSamling,
    fakta: FaktaReiseTilSamling,
    regelstruktur: RegelstrukturReiseTilSamling,
    gjelderTsr: boolean
): FeilmeldingerReiseTilSamling => {
    const periodeValidering = validerPeriode(periode);
    const adresseValidering = validerAdresse(adresse);
    const faktaValidering = validerFakta(fakta, gjelderTsr);
    const svarValidering = validerSvar(svar, regelstruktur);

    return {
        ...periodeValidering,
        ...adresseValidering,
        ...svarValidering,
        ...{ fakta: faktaValidering },
    };
};

const validerAdresse = (adresse: string): Partial<FeilmeldingerReiseTilSamling> => {
    if (!adresse) {
        return { adresse: 'Adresse er påkrevd' };
    }
    return {};
};

const validerSvar = (
    svarMap: SvarVilkårReiseTilSamling | undefined,
    regelstruktur: RegelstrukturReiseTilSamling
): Partial<FeilmeldingerReiseTilSamling> | undefined => {
    if (!svarMap) {
        return;
    }

    const begrunnelseFeil: Partial<Record<RegelIdReiseTilSamling, string>> = {};

    for (const [regelId, svar] of Object.entries(svarMap)) {
        if (!validerBegrunnelseForRegel(regelId as RegelIdReiseTilSamling, svar, regelstruktur)) {
            begrunnelseFeil[regelId as RegelIdReiseTilSamling] = 'Mangler begrunnelse';
        }
    }

    const finnesFeil = Object.keys(begrunnelseFeil).length > 0;

    return finnesFeil ? { begrunnelse: begrunnelseFeil } : undefined;
};

const validerNødvendigUtgift = (
    nødvendigUtgift:
        | FaktaOffentligTransport['nødvendigUtgift']
        | FaktaPrivatBil['nødvendigUtgift']
        | FaktaDrosje['nødvendigUtgift']
): FeilmeldingerNødvendigUtgift => {
    const feil: FeilmeldingerNødvendigUtgift = {};
    if (!nødvendigUtgift || !erSvarJaNei(nødvendigUtgift.erUtgiftenNødvendig)) {
        feil.nødvendigUtgift = 'Du må velge om utgiften er nødvendig';
        return feil;
    }

    if (nødvendigUtgift.erUtgiftenNødvendig === 'NEI' && !harVerdi(nødvendigUtgift.begrunnelse)) {
        feil.begrunnelseNødvendigUtgift =
            'Du må begrunne hvorfor utgiften ikke vurderes som nødvendig';
    }

    return feil;
};

const validerFaktaOffentligTransport = (
    fakta: FaktaOffentligTransport,
    gjelderTsr: boolean
): FeilmeldingerFaktaOffentligTransport => {
    const feil: FeilmeldingerFaktaOffentligTransport = {};

    if (!fakta.utgifterOffentligTransport) {
        feil.utgifterOffentligTransport = 'Mangler utgifter for offentlig transport';
    }
    if (fakta.utgifterOffentligTransport && fakta.utgifterOffentligTransport < 0) {
        feil.utgifterOffentligTransport = 'Utgifter for offentlig transport må være større enn 0';
    }
    if (!harVerdi(fakta.begrunnelse)) {
        feil.spesifikasjonAvUtgift = 'Mangler spesifikasjon av utgift';
    }

    Object.assign(feil, validerNødvendigUtgift(fakta.nødvendigUtgift));

    if (gjelderTsr && !fakta.aktivitet?.aktivitetId) {
        feil.aktivitet = 'Du må velge en aktivitet';
    }

    return feil;
};

const validerFaktaPrivatBil = (
    fakta: FaktaPrivatBil,
    gjelderTsr: boolean
): FeilmeldingerFaktaPrivatBil => {
    const feil: FeilmeldingerFaktaPrivatBil = {};

    if (!fakta.reiseavstand) {
        feil.reiseavstand = 'Reiseavstand må fylles ut';
    }
    if (fakta.bompenger !== undefined && fakta.bompenger < 0) {
        feil.bompenger = 'Bompenger kan ikke være negativt';
    }
    if (fakta.bompenger !== undefined && fakta.bompenger > MAKS_BOMPENGER) {
        feil.bompenger = `Skal du innvilge med bompenger høyere enn ${MAKS_BOMPENGER}kr må du ta kontakt med Tilleggsstønader-teamet`;
    }
    if (fakta.fergekostnad !== undefined && fakta.fergekostnad < 0) {
        feil.fergekostnad = 'Fergekostnad kan ikke være negativ';
    }
    if (fakta.fergekostnad !== undefined && fakta.fergekostnad > MAKS_FERGEKOSTNAD) {
        feil.fergekostnad = `Skal du innvilge med fergekostnad høyere enn ${MAKS_FERGEKOSTNAD}kr må du ta kontakt med Tilleggsstønader-teamet`;
    }
    if (fakta.parkering !== undefined && fakta.parkering < 0) {
        feil.parkering = 'Parkering kan ikke være negativ';
    }
    if (fakta.parkering !== undefined && fakta.parkering > MAKS_PARKERING) {
        feil.parkering = `Skal du innvilge med parkering høyere enn ${MAKS_PARKERING}kr må du ta kontakt med Tilleggsstønader-teamet`;
    }
    if (fakta.piggdekkavgift !== undefined && fakta.piggdekkavgift < 0) {
        feil.piggdekkavgift = 'Piggdekkavgift kan ikke være negativ';
    }
    if (fakta.piggdekkavgift !== undefined && fakta.piggdekkavgift > MAKS_PIGGDEKKAVGIFT) {
        feil.piggdekkavgift = `Skal du innvilge med piggdekkavgift høyere enn ${MAKS_PIGGDEKKAVGIFT}kr må du ta kontakt med Tilleggsstønader-teamet`;
    }
    Object.assign(feil, validerNødvendigUtgift(fakta.nødvendigUtgift));
    if (gjelderTsr && !fakta.aktivitet?.aktivitetId) {
        feil.aktivitet = 'Du må velge en aktivitet';
    }

    return feil;
};

const validerFaktaDrosje = (fakta: FaktaDrosje, gjelderTsr: boolean): FeilmeldingerFaktaDrosje => {
    const feil: FeilmeldingerFaktaDrosje = {};

    if (!fakta.utgifterDrosje) {
        feil.utgifterDrosje = 'Mangler utgifter for drosje';
    }
    if (!fakta.utgifterDrosje || fakta.utgifterDrosje < 0) {
        feil.utgifterDrosje = 'Utgifter til drosje må være større enn 0';
    }
    if (!harVerdi(fakta.begrunnelse)) {
        feil.spesifikasjonAvUtgift = 'Mangler spesifikasjon av utgift';
    }

    Object.assign(feil, validerNødvendigUtgift(fakta.nødvendigUtgift));

    if (gjelderTsr && !fakta.aktivitet?.aktivitetId) {
        feil.aktivitet = 'Du må velge en aktivitet';
    }

    return feil;
};

const validerFakta = (
    fakta: FaktaReiseTilSamling,
    gjelderTsr: boolean
):
    | FeilmeldingerFaktaOffentligTransport
    | FeilmeldingerFaktaPrivatBil
    | FeilmeldingerFaktaDrosje => {
    if (erFaktaOffentligTransport(fakta)) {
        return validerFaktaOffentligTransport(fakta, gjelderTsr);
    }

    if (erFaktaPrivatBil(fakta)) {
        return validerFaktaPrivatBil(fakta, gjelderTsr);
    }

    if (erFaktaDrosje(fakta)) {
        return validerFaktaDrosje(fakta, gjelderTsr);
    }

    return {};
};

function validerBegrunnelseForRegel(
    regelId: RegelIdReiseTilSamling,
    svar: SvarOgBegrunnelse | undefined,
    regelstruktur: RegelstrukturReiseTilSamling
): boolean {
    const svaralternativerForRegel = regelstruktur[regelId].svaralternativer;
    const begrunnelsesType = finnBegrunnelsestypeForSvar(svaralternativerForRegel, svar?.svar);

    const begrunnelseErObligatoriskOgUtfylt =
        begrunnelsesType === BegrunnelseRegel.PÅKREVD && harVerdi(svar?.begrunnelse);

    const regelKreverIkkeBegrunnelse = begrunnelsesType !== BegrunnelseRegel.PÅKREVD;

    return begrunnelseErObligatoriskOgUtfylt || regelKreverIkkeBegrunnelse;
}
