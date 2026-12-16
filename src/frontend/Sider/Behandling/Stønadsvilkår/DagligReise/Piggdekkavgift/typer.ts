import { SvarId } from '../../../../../typer/regel';
import { Periode, tomPeriode } from '../../../../../utils/periode';
import { VilkårBase, Vilkårsresultat } from '../../../vilkår';

export type JaNeiSvar = 'JA' | 'NEI';

export type OblatType = 'SESONGOBLAT' | 'MÅNEDSOBLAT' | 'DAGSOBLAT';

export interface PiggdekkavgiftFakta {
    aktivitetId: string;
    vurderingBilligsteOblat: string;
    typeOblat?: OblatType;
    beløp?: number;
    begrunnelse?: string;
}

export enum RegelIdDagligReisePiggdekk {
    HAR_NØDVENDIGE_UTGIFTER_TIL_PIGGDEKKAVGIFT = 'HAR_NØDVENDIGE_UTGIFTER_TIL_PIGGDEKKAVGIFT',
}

export interface SvarOgBegrunnelsePiggdekk {
    svar: SvarId;
    begrunnelse: string | undefined;
}

export type SvarVilkårDagligReisePiggdekk = Record<
    RegelIdDagligReisePiggdekk,
    SvarOgBegrunnelsePiggdekk | undefined
>;

export interface VilkårDagligReisePiggdekk extends VilkårBase {
    fom: string;
    tom: string;
    fakta: PiggdekkavgiftFakta & { aktivitetType?: string | null };
}

export interface LagreNyttVilkårDagligReisePiggdekk {
    fom: string;
    tom: string;
    svar: SvarVilkårDagligReisePiggdekk;
    fakta: PiggdekkavgiftFakta;
}

export interface SlettVilkårDagligReisePiggdekkRequest {
    kommentar?: string;
}

export interface SlettVilkårDagligReisePiggdekkRespons {
    slettetPermanent: boolean;
    vilkår: VilkårDagligReisePiggdekk;
}

export interface PiggdekkavgiftVilkårSkjema {
    periode: Periode;
    aktivitetId: string | undefined;
    harNødvendigeUtgifter: JaNeiSvar | undefined;
    begrunnelseNødvendigeUtgifter: string;
    vurderingBilligsteOblat: string;
    typeOblat: OblatType | undefined;
    beløp: number | undefined;
}

export const oblatTypeTilTekst: Record<OblatType, string> = {
    SESONGOBLAT: 'Sesongoblat',
    MÅNEDSOBLAT: 'Månedsoblat',
    DAGSOBLAT: 'Dagsoblat',
};

export interface RegelstrukturPiggdekkInfo {
    erHovedregel: boolean;
}

export type RegelstrukturDagligReisePiggdekk = Record<
    RegelIdDagligReisePiggdekk,
    RegelstrukturPiggdekkInfo
>;

export function tomtPiggdekkavgiftVilkår(): PiggdekkavgiftVilkårSkjema {
    return {
        periode: tomPeriode,
        aktivitetId: undefined,
        harNødvendigeUtgifter: undefined,
        begrunnelseNødvendigeUtgifter: '',
        vurderingBilligsteOblat: '',
        typeOblat: undefined,
        beløp: undefined,
    };
}

export function mapTilSkjemaVilkår(
    vilkår: VilkårDagligReisePiggdekk | undefined
): PiggdekkavgiftVilkårSkjema {
    if (!vilkår) {
        return tomtPiggdekkavgiftVilkår();
    }

    return {
        periode: {
            fom: vilkår.fom,
            tom: vilkår.tom,
        },
        harNødvendigeUtgifter: vilkår.resultat === Vilkårsresultat.OPPFYLT ? 'JA' : 'NEI',
        aktivitetId: vilkår.fakta.aktivitetId,
        begrunnelseNødvendigeUtgifter: vilkår.fakta.begrunnelse || '',
        vurderingBilligsteOblat: vilkår.fakta.vurderingBilligsteOblat,
        typeOblat: vilkår.fakta.typeOblat,
        beløp: vilkår.fakta.beløp,
    };
}

export function finnHovedregelIdPiggdekk(
    regelstruktur: RegelstrukturDagligReisePiggdekk
): RegelIdDagligReisePiggdekk {
    const hovedregel = Object.entries(regelstruktur).find(([, info]) => info.erHovedregel)?.[0] as
        RegelIdDagligReisePiggdekk | undefined;

    if (!hovedregel) {
        throw new Error('Mangler hovedregel for piggdekk i regelstruktur fra backend');
    }

    return hovedregel;
}

export function mapSkjemaTilLagrePayload(
    vilkår: PiggdekkavgiftVilkårSkjema,
    regelId: RegelIdDagligReisePiggdekk
): LagreNyttVilkårDagligReisePiggdekk {
    if (!vilkår.aktivitetId) {
        throw new Error('Mangler aktivitet for piggdekk');
    }

    if (!vilkår.harNødvendigeUtgifter) {
        throw new Error('Mangler svar på nødvendige utgifter for piggdekk');
    }
    const svar = vilkår.harNødvendigeUtgifter === 'JA' ? 'JA' : 'NEI';
    const begrunnelse = vilkår.begrunnelseNødvendigeUtgifter.trim() || undefined;
    const erOppfylt = svar === 'JA';

    if (erOppfylt && !vilkår.typeOblat) {
        throw new Error('Mangler type oblat for piggdekk');
    }

    if (erOppfylt && vilkår.beløp === undefined) {
        throw new Error('Mangler beløp for piggdekk');
    }

    return {
        fom: vilkår.periode.fom,
        tom: vilkår.periode.tom,
        svar: {
            [regelId]: {
                svar,
                begrunnelse,
            },
        },
        fakta: {
            aktivitetId: vilkår.aktivitetId,
            vurderingBilligsteOblat: erOppfylt ? vilkår.vurderingBilligsteOblat : '',
            typeOblat: erOppfylt ? vilkår.typeOblat : undefined,
            beløp: erOppfylt ? vilkår.beløp : undefined,
            begrunnelse,
        },
    };
}
