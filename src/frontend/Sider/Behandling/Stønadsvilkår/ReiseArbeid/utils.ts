import { ReiseArbeidFakta, ReiseArbeidFaktatype } from './typer/faktaReiseArbeid';
import { RegelstrukturReiseArbeid, Regel, Svaralternativ } from './typer/regelstrukturReiseArbeid';
import { Reise, Svar } from './typer/vilkårReiseArbeid';
import { NødvendigUtgift } from '../../../../typer/nødvendigUtgift';
import { StønadsvilkårType, VilkårBase } from '../../vilkår';
import { svarIdTilTekst } from '../../Vilkårvurdering/tekster';

export const beløpsfelt = {
    utgifterOffentligTransport: 'Utgift til offentlig transport (kr)',
    utgifterTaxi: 'Utgift til taxi (kr)',
    totalReiseavstand: 'Samlet kjøreavstand tur/retur i km',
    bompenger: 'Bompenger (kr)',
    fergekostnad: 'Ferge (kr)',
    parkering: 'Parkering (kr)',
    piggdekkavgift: 'Piggdekkavgift (kr)',
};

export type Tallfelt = keyof typeof beløpsfelt;

export const bilutgifter = ['bompenger', 'fergekostnad', 'parkering', 'piggdekkavgift'] as const;

export const adresseLabel = 'Adresse brukeren skal reise til';

export function tallverdi(fakta: ReiseArbeidFakta | undefined, felt: Tallfelt) {
    if (fakta?.type === 'REISE_ARBEID_UBESTEMT') return undefined;
    const tallfelter: Partial<Record<Tallfelt, number | null>> | undefined = fakta ?? undefined;
    return tallfelter?.[felt] ?? undefined;
}

export function vurderinger(reise?: Reise) {
    return reise?.delvilkårsett.flatMap((delvilkår) => delvilkår.vurderinger) ?? [];
}

export function reiseformål(reise: Reise) {
    const formål = vurderinger(reise).find(
        ({ regelId }) =>
            regelId === 'FORMÅL_MED_REISE_ARBEID' ||
            regelId === 'FORMÅL_MED_REISE_VED_FORMIDLING_FRA_UTLANDET'
    );
    return formål?.svar && svarIdTilTekst[formål.svar];
}

export function tilVilkårBase(reise: Reise, behandlingId: string): VilkårBase {
    return {
        id: reise.id,
        behandlingId,
        fom: reise.reisedato,
        tom: reise.reisedato,
        resultat: reise.resultat,
        status: reise.status,
        delvilkårsett: reise.delvilkårsett,
        slettetKommentar: reise.slettetKommentar ?? undefined,
        vilkårType: StønadsvilkårType.REISE_ARBEID,
    };
}

export function aktivGren(regler: RegelstrukturReiseArbeid, svar: Record<string, Svar>) {
    const gren: { regelId: string; regel: Regel; valgt: Svaralternativ | undefined }[] = [];
    let regelId = Object.keys(regler).find((id) => regler[id].erHovedregel);
    while (regelId && regler[regelId]) {
        const regel: Regel = regler[regelId];
        const svarId = svar[regelId]?.svar;
        const valgt = regel.svaralternativer.find((alternativ) => alternativ.svarId === svarId);
        gren.push({ regelId, regel, valgt });
        regelId = valgt?.nesteRegelId ?? undefined;
    }

    return gren;
}

interface ReisefaktaFraSkjema {
    faktatype?: ReiseArbeidFaktatype;
    adresse: string;
    tallverdier: Partial<Record<Tallfelt, number>>;
    nødvendigUtgift?: NødvendigUtgift;
    spesifikasjon: string;
}

export function byggReisefakta({
    faktatype,
    adresse,
    tallverdier,
    nødvendigUtgift,
    spesifikasjon,
}: ReisefaktaFraSkjema): ReiseArbeidFakta | undefined {
    const trimmetAdresse = adresse.trim();
    if (!faktatype) return { type: 'REISE_ARBEID_UBESTEMT', adresse: trimmetAdresse };
    if (!nødvendigUtgift) return undefined;

    const { utgifterOffentligTransport, totalReiseavstand, utgifterTaxi } = tallverdier;
    switch (faktatype) {
        case 'REISE_ARBEID_OFFENTLIG_TRANSPORT':
            if (utgifterOffentligTransport === undefined) return undefined;
            return {
                type: faktatype,
                adresse: trimmetAdresse,
                nødvendigUtgift,
                utgifterOffentligTransport,
            };
        case 'REISE_ARBEID_PRIVAT_BIL':
            if (totalReiseavstand === undefined) return undefined;
            return {
                type: faktatype,
                adresse: trimmetAdresse,
                nødvendigUtgift,
                totalReiseavstand,
                ...Object.fromEntries(
                    bilutgifter
                        .filter((felt) => tallverdier[felt] !== undefined)
                        .map((felt) => [felt, tallverdier[felt]])
                ),
            };
        case 'REISE_ARBEID_TAXI':
            if (utgifterTaxi === undefined) return undefined;
            return {
                type: faktatype,
                adresse: trimmetAdresse,
                nødvendigUtgift,
                utgifterTaxi,
                begrunnelse: spesifikasjon,
            };
    }
}
