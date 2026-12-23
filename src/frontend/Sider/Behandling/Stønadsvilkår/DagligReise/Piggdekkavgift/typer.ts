import { SvarId } from '../../../../../typer/regel';
import { Periode, tomPeriode } from '../../../../../utils/periode';
import { VilkårBase, Vilkårsresultat } from '../../../vilkår';

export type JaNeiSvar = 'JA' | 'NEI';

export type OblatType = 'SESONGOBLAT' | 'MÅNEDSOBLAT' | 'DAGSOBLAT';

export interface PiggdekkavgiftFakta {
    vurderingBilligsteOblat: string;
    typeOblat: OblatType;
    beløp: number;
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
    fakta: PiggdekkavgiftFakta | null;
    /** globalId til reisen med privat bil som piggdekkavgiften gjelder */
    privatBilVilkårGlobalId: string;
}

export interface LagreNyttVilkårDagligReisePiggdekk {
    fom: string;
    tom: string;
    svar: SvarVilkårDagligReisePiggdekk;
    fakta: PiggdekkavgiftFakta | null;
    privatBilVilkårGlobalId: string;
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
    privatBilVilkårGlobalId: string | undefined;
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
        privatBilVilkårGlobalId: undefined,
        harNødvendigeUtgifter: undefined,
        begrunnelseNødvendigeUtgifter: '',
        vurderingBilligsteOblat: '',
        typeOblat: undefined,
        beløp: undefined,
    };
}

export function finnBegrunnelseNødvendigeUtgifter(
    vilkår: VilkårDagligReisePiggdekk
): string | undefined {
    return vilkår.delvilkårsett
        .flatMap((delvilkår) => delvilkår.vurderinger)
        .find(
            (vurdering) =>
                vurdering.regelId ===
                RegelIdDagligReisePiggdekk.HAR_NØDVENDIGE_UTGIFTER_TIL_PIGGDEKKAVGIFT
        )?.begrunnelse;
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
        privatBilVilkårGlobalId: vilkår.privatBilVilkårGlobalId,
        begrunnelseNødvendigeUtgifter: finnBegrunnelseNødvendigeUtgifter(vilkår) || '',
        vurderingBilligsteOblat: vilkår.fakta?.vurderingBilligsteOblat ?? '',
        typeOblat: vilkår.fakta?.typeOblat,
        beløp: vilkår.fakta?.beløp,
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
    if (!vilkår.harNødvendigeUtgifter) {
        throw new Error('Mangler svar på nødvendige utgifter for piggdekk');
    }
    if (!vilkår.privatBilVilkårGlobalId) {
        throw new Error('Mangler reise med privat bil for piggdekk');
    }
    const svar = vilkår.harNødvendigeUtgifter;
    const begrunnelse = vilkår.begrunnelseNødvendigeUtgifter.trim() || undefined;

    return {
        fom: vilkår.periode.fom,
        tom: vilkår.periode.tom,
        svar: {
            [regelId]: {
                svar,
                begrunnelse,
            },
        },
        fakta: svar === 'JA' ? mapFakta(vilkår) : null,
        privatBilVilkårGlobalId: vilkår.privatBilVilkårGlobalId,
    };
}

function mapFakta(vilkår: PiggdekkavgiftVilkårSkjema): PiggdekkavgiftFakta {
    if (!vilkår.typeOblat) {
        throw new Error('Mangler type oblat for piggdekk');
    }
    if (vilkår.beløp === undefined) {
        throw new Error('Mangler beløp for piggdekk');
    }
    return {
        vurderingBilligsteOblat: vilkår.vurderingBilligsteOblat,
        typeOblat: vilkår.typeOblat,
        beløp: vilkår.beløp,
    };
}
