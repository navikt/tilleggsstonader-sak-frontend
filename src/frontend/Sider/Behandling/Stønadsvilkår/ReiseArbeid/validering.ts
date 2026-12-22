import { ReiseArbeidFaktatype } from './typer/faktaReiseArbeid';
import { Svar } from './typer/vilkårReiseArbeid';
import { aktivGren, bilutgifter, Tallfelt } from './utils';
import { NødvendigUtgift } from '../../../../typer/nødvendigUtgift';
import { BegrunnelseRegel } from '../../../../typer/regel';
import { tilBeløp } from '../../../../utils/tall';

const påkrevdTallfelt: Record<ReiseArbeidFaktatype, Tallfelt> = {
    REISE_ARBEID_OFFENTLIG_TRANSPORT: 'utgifterOffentligTransport',
    REISE_ARBEID_PRIVAT_BIL: 'totalReiseavstand',
    REISE_ARBEID_TAXI: 'utgifterTaxi',
};

export function tallfeltFor(faktatype?: ReiseArbeidFaktatype): Tallfelt[] {
    if (!faktatype) return [];
    return [
        påkrevdTallfelt[faktatype],
        ...(faktatype === 'REISE_ARBEID_PRIVAT_BIL' ? bilutgifter : []),
    ];
}

interface FeilmeldingerReiseArbeid {
    dato?: string;
    adresse?: string;
    delvilkår: Partial<Record<string, { svar?: string; begrunnelse?: string }>>;
    tallfelter: Partial<Record<Tallfelt, string>>;
    nødvendigUtgift?: string;
    begrunnelseNødvendigUtgift?: string;
    spesifikasjon?: string;
}

export function validerReiseArbeid(
    dato: string,
    adresse: string,
    gren: ReturnType<typeof aktivGren>,
    svar: Record<string, Svar>,
    tallfelter: Partial<Record<Tallfelt, string>>,
    nødvendigUtgift: NødvendigUtgift | undefined,
    spesifikasjon: string
) {
    const feil: FeilmeldingerReiseArbeid = { delvilkår: {}, tallfelter: {} };
    const tallverdier: Partial<Record<Tallfelt, number>> = {};
    if (!dato) feil.dato = 'Velg reisedato';
    if (!adresse.trim()) feil.adresse = 'Skriv inn adressen brukeren skal reise til';
    for (const { regelId, valgt } of gren) {
        if (!valgt) {
            feil.delvilkår[regelId] = { svar: 'Velg et svar' };
        } else if (
            valgt.begrunnelseType === BegrunnelseRegel.PÅKREVD &&
            !svar[regelId]?.begrunnelse?.trim()
        ) {
            feil.delvilkår[regelId] = { begrunnelse: 'Begrunn svaret' };
        }
    }

    const sisteSvar = gren.at(-1)?.valgt;
    const faktatype = sisteSvar?.tilhørendeFaktaType;
    if (faktatype) {
        for (const felt of tallfeltFor(faktatype)) {
            const påkrevd = felt === påkrevdTallfelt[faktatype];
            const tekst = tallfelter[felt]?.trim() ?? '';
            if (!påkrevd && !tekst) continue;
            const verdi = tilBeløp(tekst);
            if (verdi === null || !Number.isFinite(verdi) || (påkrevd ? verdi <= 0 : verdi < 0)) {
                feil.tallfelter[felt] = påkrevd
                    ? 'Skriv inn et tall større enn 0'
                    : 'Skriv inn 0 eller et positivt tall';
            } else {
                tallverdier[felt] = verdi;
            }
        }
        if (!nødvendigUtgift) {
            feil.nødvendigUtgift = 'Velg om hele utgiften er nødvendig';
        } else if (
            nødvendigUtgift.erUtgiftenNødvendig === 'NEI' &&
            !nødvendigUtgift.begrunnelse?.trim()
        ) {
            feil.begrunnelseNødvendigUtgift = 'Begrunn hvorfor ikke hele utgiften er nødvendig';
        }
        if (faktatype === 'REISE_ARBEID_TAXI' && !spesifikasjon.trim()) {
            feil.spesifikasjon = 'Spesifiser utgiften til taxi';
        }
    }

    const kanLagres =
        !!sisteSvar &&
        !sisteSvar.nesteRegelId &&
        !feil.dato &&
        !feil.adresse &&
        Object.keys(feil.delvilkår).length === 0 &&
        Object.keys(feil.tallfelter).length === 0 &&
        !feil.nødvendigUtgift &&
        !feil.begrunnelseNødvendigUtgift &&
        !feil.spesifikasjon;

    return { feil, kanLagres, tallverdier };
}
