import { Begrunnelse, RegelId, SvarId } from '../../typer/regel';
import { PeriodeStatus } from './Inngangsvilkår/typer/vilkårperiode/vilkårperiode';

export enum Vilkårsresultat {
    OPPFYLT = 'OPPFYLT',
    AUTOMATISK_OPPFYLT = 'AUTOMATISK_OPPFYLT',
    IKKE_OPPFYLT = 'IKKE_OPPFYLT',
    IKKE_AKTUELL = 'IKKE_AKTUELL',
    IKKE_TATT_STILLING_TIL = 'IKKE_TATT_STILLING_TIL',
    SKAL_IKKE_VURDERES = 'SKAL_IKKE_VURDERES',
    SLETTET = 'SLETTET',
}

export type Vilkårtype = Inngangsvilkårtype | StønadsvilkårType;

export enum Inngangsvilkårtype {
    MÅLGRUPPE = 'MÅLGRUPPE',
    MÅLGRUPPE_AAP = 'MÅLGRUPPE_AAP',
    MÅLGRUPPE_AAP_FERDIG_AVKLART = 'MÅLGRUPPE_AAP_FERDIG_AVKLART',
    AKTIVITET = 'AKTIVITET',
    AKTIVITET_TILTAK = 'AKTIVITET_TILTAK',
    AKTIVITET_UTDANNING = 'AKTIVITET_UTDANNING',
}

export enum StønadsvilkårType {
    UTGIFTER_OVERNATTING = 'UTGIFTER_OVERNATTING',
    LØPENDE_UTGIFTER_EN_BOLIG = 'LØPENDE_UTGIFTER_EN_BOLIG',
    LØPENDE_UTGIFTER_TO_BOLIGER = 'LØPENDE_UTGIFTER_TO_BOLIGER',
    PASS_BARN = 'PASS_BARN',
    DAGLIG_REISE = 'DAGLIG_REISE',
    DAGLIG_REISE_PIGGDEKK = 'DAGLIG_REISE_PIGGDEKK',
    REISE_TIL_SAMLING = 'REISE_TIL_SAMLING',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE = 'REISE_OPPSTART_AVSLUTNING_HJEMREISE',
    FLYTTING_TSO = 'FLYTTING_TSO',
    FLYTTING_TSR = 'FLYTTING_TSR',
    REISE_ARBEID = 'REISE_ARBEID',
}

export interface Vurdering {
    regelId: RegelId;
    svar?: SvarId;
    begrunnelse?: Begrunnelse;
}

export interface VilkårBase {
    id: string;
    behandlingId: string;
    fom?: string;
    tom?: string;
    resultat: Vilkårsresultat;
    status: PeriodeStatus;
    vilkårType: StønadsvilkårType;
    delvilkårsett: Delvilkår[];
    slettetKommentar?: string;
}
export interface Vilkår extends VilkårBase {
    barnId?: string;
    utgift?: number;
    erFremtidigUtgift?: boolean;
    boutgifterEnBolig?: BoutgifterEnBolig;
}

export interface BoutgifterEnBolig {
    utgiftHjemsted: number;
    utgiftAktivitetssted: number;
}

export interface Opphavsvilkår {
    behandlingId: string;
    endretTid: string;
}

export interface Delvilkår {
    resultat: Vilkårsresultat;
    vurderinger: Vurdering[];
}

export interface Vilkårsvurdering {
    vilkårsett: Vilkår[];
}

export type SvarPåVilkår = Pick<
    Vilkår,
    'id' | 'delvilkårsett' | 'behandlingId' | 'fom' | 'tom' | 'utgift' | 'boutgifterEnBolig'
>;

export type NyttVilkår = Pick<
    Vilkår,
    | 'barnId'
    | 'delvilkårsett'
    | 'vilkårType'
    | 'behandlingId'
    | 'fom'
    | 'tom'
    | 'utgift'
    | 'boutgifterEnBolig'
>;

// Brukes for nullstilling av vilkår
export type OppdaterVilkår = Pick<Vilkår, 'id' | 'behandlingId'>;

export type SlettVilkår = Pick<Vilkår, 'id' | 'behandlingId'> & { kommentar?: string };

export interface SlettVilkårRespons {
    slettetPermanent: boolean;
    vilkår: Vilkår;
}

// Internt bruk av felter som kan oppdateres i komponent
export type RedigerbareVilkårfelter = Pick<
    Vilkår,
    'delvilkårsett' | 'fom' | 'tom' | 'utgift' | 'erFremtidigUtgift' | 'boutgifterEnBolig'
>;

export const erOppfylt = (vilkårsresultat: Vilkårsresultat) => {
    switch (vilkårsresultat) {
        case Vilkårsresultat.OPPFYLT:
        case Vilkårsresultat.AUTOMATISK_OPPFYLT:
            return true;
        case Vilkårsresultat.IKKE_OPPFYLT:
        case Vilkårsresultat.IKKE_AKTUELL:
        case Vilkårsresultat.IKKE_TATT_STILLING_TIL:
        case Vilkårsresultat.SKAL_IKKE_VURDERES:
            return false;
    }
};
