import type { NødvendigUtgift } from '../../../../../typer/nødvendigUtgift';

export type ReiseArbeidFaktatype =
    'REISE_ARBEID_OFFENTLIG_TRANSPORT' | 'REISE_ARBEID_PRIVAT_BIL' | 'REISE_ARBEID_TAXI';

export type TypeVilkårFaktaReiseArbeid = ReiseArbeidFaktatype | 'REISE_ARBEID_UBESTEMT';

export interface FaktaReiseArbeidOffentligTransport {
    type: 'REISE_ARBEID_OFFENTLIG_TRANSPORT';
    adresse: string;
    utgifterOffentligTransport: number;
    nødvendigUtgift: NødvendigUtgift;
}

export interface FaktaReiseArbeidPrivatBil {
    type: 'REISE_ARBEID_PRIVAT_BIL';
    adresse: string;
    totalReiseavstand: number;
    bompenger?: number;
    fergekostnad?: number;
    parkering?: number;
    piggdekkavgift?: number;
    nødvendigUtgift: NødvendigUtgift;
}

export interface FaktaReiseArbeidTaxi {
    type: 'REISE_ARBEID_TAXI';
    adresse: string;
    utgifterTaxi: number;
    begrunnelse: string;
    nødvendigUtgift: NødvendigUtgift;
}

export interface FaktaReiseArbeidUbestemt {
    type: 'REISE_ARBEID_UBESTEMT';
    adresse: string;
}

export type ReiseArbeidTransportfakta =
    FaktaReiseArbeidOffentligTransport | FaktaReiseArbeidPrivatBil | FaktaReiseArbeidTaxi;

export type ReiseArbeidFakta = ReiseArbeidTransportfakta | FaktaReiseArbeidUbestemt;

export const transportTekst: Record<ReiseArbeidFaktatype, string> = {
    REISE_ARBEID_OFFENTLIG_TRANSPORT: 'Offentlig transport',
    REISE_ARBEID_PRIVAT_BIL: 'Privat bil',
    REISE_ARBEID_TAXI: 'Taxi',
};
