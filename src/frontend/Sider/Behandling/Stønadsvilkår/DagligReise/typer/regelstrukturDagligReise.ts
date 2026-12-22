import { Regelstruktur, Svaralternativ } from '../../../../../typer/regelstruktur';

export type RegelstrukturDagligReise = Regelstruktur<RegelIdDagligReise, TypeVilkårFakta>;

export enum RegelIdDagligReise {
    AVSTAND_OVER_SEKS_KM = 'AVSTAND_OVER_SEKS_KM',
    UNNTAK_SEKS_KM = 'UNNTAK_SEKS_KM',
    KAN_REISE_MED_OFFENTLIG_TRANSPORT = 'KAN_REISE_MED_OFFENTLIG_TRANSPORT',
    KAN_KJØRE_MED_EGEN_BIL = 'KAN_KJØRE_MED_EGEN_BIL',
    KAN_REISE_MED_TAXI = 'KAN_REISE_MED_TAXI',
}

export type SvarAlternativ = Svaralternativ<RegelIdDagligReise, TypeVilkårFakta>;

export type TypeVilkårFakta =
    | 'DAGLIG_REISE_OFFENTLIG_TRANSPORT'
    | 'DAGLIG_REISE_PRIVAT_BIL'
    | 'DAGLIG_REISE_TAXI'
    | 'DAGLIG_REISE_UBESTEMT';
