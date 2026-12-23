import { Regelstruktur, Svaralternativ } from '../../../../../typer/regelstruktur';

export type RegelstrukturReiseTilSamling = Regelstruktur<RegelIdReiseTilSamling, TypeVilkårFakta>;

export enum RegelIdReiseTilSamling {
    HAR_UTGIFTER_TIL_REISEN = 'HAR_UTGIFTER_TIL_REISEN',
    AVSTAND_OVER_TRETTI_KM = 'AVSTAND_OVER_TRETTI_KM',
    ER_SAMLING_OBLIGATORISK = 'ER_SAMLING_OBLIGATORISK',
    KAN_REISE_MED_OFFENTLIG_TRANSPORT = 'KAN_REISE_MED_OFFENTLIG_TRANSPORT',
    DOKUMENTERTE_UTGIFTER = 'DOKUMENTERTE_UTGIFTER',
    KAN_REISE_MED_EGEN_BIL = 'KAN_REISE_MED_EGEN_BIL',
    KAN_REISE_MED_DROSJE = 'KAN_REISE_MED_DROSJE',
    HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE = 'HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE',
}

export type SvarAlternativ = Svaralternativ<RegelIdReiseTilSamling, TypeVilkårFakta>;

export type TypeVilkårFakta =
    | 'REISE_TIL_SAMLING_OFFENTLIG_TRANSPORT'
    | 'REISE_TIL_SAMLING_PRIVAT_BIL'
    | 'REISE_TIL_SAMLING_DROSJE'
    | 'REISE_TIL_SAMLING_UBESTEMT';
