import { FaktaMidlertidigBosted, FaktaReiseROAH } from './faktaReiseOppstartAvslutningHjemreise';
import { RegelIdROAH } from './regelstrukturReiseOppstartAvslutningHjemreise';
import { SvarId } from '../../../../../typer/regel';
import { RessursFeilet, RessursSuksess } from '../../../../../typer/ressurs';
import { VilkårBase } from '../../../vilkår';

export interface ReisevilkårROAH extends VilkårBase {
    globalId?: string;
    reiseId: string;
    fakta: FaktaReiseROAH;
}

export interface VilkårMidlertidigBosted extends VilkårBase {
    globalId?: string;
    aktivitetId: string;
    fakta: FaktaMidlertidigBosted;
    reiser: ReisevilkårROAH[];
}

export const erReisevilkår = (
    vilkår: ReisevilkårROAH | VilkårMidlertidigBosted
): vilkår is ReisevilkårROAH => 'reiseId' in vilkår;

export type TypeReiseROAH = 'OFFENTLIG_TRANSPORT' | 'PRIVAT_BIL' | 'UBESTEMT';

export const typeReiseROAHTilTekst: Record<TypeReiseROAH, string> = {
    OFFENTLIG_TRANSPORT: 'Offentlig transport',
    PRIVAT_BIL: 'Privat bil',
    UBESTEMT: 'UBESTEMT',
};

/**
 * Hvilken type reise vilkåret gjelder (oppstart, avslutning eller hjemreise). Lagres i fakta på vilkåret,
 * satt direkte av saksbehandler – er ikke en del av selve regelverket/vurderingene.
 */
export type TypeReiseformål = 'OPPSTART' | 'AVSLUTNING' | 'HJEMREISE';

export const typeReiseformålTilTekst: Record<TypeReiseformål, string> = {
    OPPSTART: 'Oppstart',
    AVSLUTNING: 'Avslutning',
    HJEMREISE: 'Hjemreise',
};

export interface SvarOgBegrunnelse {
    svar: SvarId;
    begrunnelse: string | undefined;
}

export type SvarVilkårROAH = Partial<Record<RegelIdROAH, SvarOgBegrunnelse | undefined>>;

export interface VilkårSomSkalLagresROAH {
    type: 'REISEVILKÅR';
    fom: string;
    tom: string;
    reiseId: string;
    svar: SvarVilkårROAH;
    fakta: FaktaReiseROAH;
}

export interface LagreNyttReisevilkårROAH extends VilkårSomSkalLagresROAH {
    parentVilkår: string;
}

export interface LagreNyttVilkårMidlertidigBostedROAH {
    type: 'PARAPLYVILKÅR';
    fom: string;
    tom: string;
    aktivitetId: string;
    svar: SvarVilkårROAH;
    fakta: FaktaMidlertidigBosted;
}

export type LagreVilkårROAH = LagreNyttReisevilkårROAH | LagreNyttVilkårMidlertidigBostedROAH;

export type LagreVilkårFunksjon = (
    vilkår: VilkårSomSkalLagresROAH
) => Promise<RessursSuksess<VilkårMidlertidigBosted> | RessursFeilet>;

export interface RedigeringslåsROAH {
    redigererId: string | undefined;
    startRedigering: (id: string) => boolean;
    avsluttRedigering: () => void;
}

export type SlettVilkårFunksjon = (
    vilkårId: string,
    slettetBegrunnelse: string | undefined
) => Promise<RessursSuksess<SlettVilkårROAHRespons> | RessursFeilet>;

export interface SlettVilkårROAHRequest {
    kommentar?: string;
}

export interface SlettVilkårROAHRespons {
    slettetPermanent: boolean;
    vilkårId: string;
    paraplyvilkår?: VilkårMidlertidigBosted | null;
}

/** Responsen fra GET-endepunktet grupperer paraplyvilkår per aktivitet. */
export interface AktivitetMedVilkårMidlertidigBosted {
    aktivitetId: string;
    aktivitetType: string;
    tiltaksvariant?: string;
    fom: string;
    tom: string;
    paraplyvilkår: VilkårMidlertidigBosted[];
}
