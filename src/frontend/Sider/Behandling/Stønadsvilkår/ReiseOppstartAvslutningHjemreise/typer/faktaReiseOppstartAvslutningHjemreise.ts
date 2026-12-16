import { TypeVilkårFakta } from './regelstrukturReiseOppstartAvslutningHjemreise';
import { TypeReiseformål, TypeReiseROAH } from './vilkårReiseOppstartAvslutningHjemreise';
import type { NødvendigUtgift } from '../../../../../typer/nødvendigUtgift';

export interface FaktaReiseROAH {
    type: TypeReiseROAH;
    typeReiseformål?: TypeReiseformål;
}

export interface FaktaReiseROAHUbestemt extends FaktaReiseROAH {
    type: 'UBESTEMT';
}

export interface FaktaOffentligTransport extends FaktaReiseROAH {
    type: 'OFFENTLIG_TRANSPORT';
    utgifterOffentligTransport: number | undefined;
    begrunnelse?: string;
    nødvendigUtgift: NødvendigUtgift | undefined;
}

export interface FaktaPrivatBil extends FaktaReiseROAH {
    type: 'PRIVAT_BIL';
    begrunnelse?: string;
    nødvendigUtgift: NødvendigUtgift | undefined;

    reiseavstand: number | undefined;
    bompenger?: number;
    fergekostnad?: number;
    parkering?: number;
    piggdekkavgift?: number;
}

export interface FaktaMidlertidigBosted {
    type: 'MIDLERTIDIG_BOSTED';
    fraAdresse: string;
    tilAdresse: string;
    antallHjemreiserOrdinærKvote?: number;
    begrunnelseAntallHjemreiser?: string;
}

export const erFaktaOffentligTransport = (
    fakta: FaktaReiseROAH
): fakta is FaktaOffentligTransport => fakta.type === 'OFFENTLIG_TRANSPORT';

export const erFaktaPrivatBil = (fakta: FaktaReiseROAH): fakta is FaktaPrivatBil =>
    fakta.type === 'PRIVAT_BIL';

export const typeReiseOppstartAvslutningHjemreiseTilTypeVilkårFakta: Record<
    TypeReiseROAH,
    TypeVilkårFakta
> = {
    OFFENTLIG_TRANSPORT: 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT',
    PRIVAT_BIL: 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL',
    UBESTEMT: 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT',
};
