import { AktivitetType } from '../../Sider/Behandling/Inngangsvilkår/typer/vilkårperiode/aktivitet';
import { Studienivå } from '../../Sider/Behandling/Inngangsvilkår/typer/vilkårperiode/aktivitetLæremidler';
import { MålgruppeType } from '../../Sider/Behandling/Inngangsvilkår/typer/vilkårperiode/målgruppe';
import { VilkårPeriodeResultat } from '../../Sider/Behandling/Inngangsvilkår/typer/vilkårperiode/vilkårperiode';
import { TypeVilkårFakta as TypeVilkårFaktaBoutgifter } from '../../Sider/Behandling/Stønadsvilkår/Boutgifter/typer/typeVilkårFaktaBoutgifter';
import { TypeVilkårFakta as TypeVilkårFaktaDagligReise } from '../../Sider/Behandling/Stønadsvilkår/DagligReise/typer/regelstrukturDagligReise';
import { TypeVilkårFaktaFlytting } from '../../Sider/Behandling/Stønadsvilkår/Flytting/typer/faktaFlytting';
import { TypeVilkårFaktaReiseArbeid } from '../../Sider/Behandling/Stønadsvilkår/ReiseArbeid/typer/faktaReiseArbeid';
import { TypeVilkårFakta as TypeVilkårFaktaReiseTilSamling } from '../../Sider/Behandling/Stønadsvilkår/ReiseTilSamling/typer/regelstrukturReiseTilSamling';
import { TypeVilkårFakta as TypeVilkårFaktaROAH } from '../../Sider/Behandling/Stønadsvilkår/ROAH/typer/regelstrukturROAH';
import { TypeReiseformål } from '../../Sider/Behandling/Stønadsvilkår/ROAH/typer/vilkårROAH';
import { StønadsvilkårType, Vilkårsresultat } from '../../Sider/Behandling/vilkår';
import { TypeVedtak, ÅrsakAvslag, ÅrsakOpphør } from '../vedtak/vedtak';
import { Vedtaksperiode } from '../vedtak/vedtakperiode';

export type TypeVilkårFakta =
    | TypeVilkårFaktaBoutgifter
    | TypeVilkårFaktaDagligReise
    | TypeVilkårFaktaReiseTilSamling
    | TypeVilkårFaktaFlytting
    | TypeVilkårFaktaReiseArbeid
    | TypeVilkårFaktaROAH;

export interface BehandlingOppsummering {
    aktiviteter: OppsummertVilkårperiode<AktivitetType>[];
    målgrupper: OppsummertVilkårperiode<MålgruppeType>[];
    vilkår: Stønadsvilkår[];
    vedtak: OppsummertVedtak;
    finnesDataÅOppsummere: boolean;
}

export type OppsummertVilkårperiode<T extends AktivitetType | MålgruppeType> = {
    id: string;
    fom: string;
    tom: string;
    resultat: VilkårPeriodeResultat;
    type: T;
    aktivitetsdager?: number;
    varient?: string;
    studienivå: Studienivå;
    studieprosent?: number;
};

export interface Stønadsvilkår {
    type: StønadsvilkårType;
    barnId: string | null;
    vilkår: OppsummertVilkår[];
}

export interface OppsummertVilkår {
    id: string;
    fom?: string;
    tom?: string;
    resultat: Vilkårsresultat;
    utgift?: number;
    typeFakta?: TypeVilkårFakta;
    typeReiseformål?: TypeReiseformål;
    undervilkår: OppsummertVilkår[];
}

export type OppsummertVedtak =
    OppsummertVedtakInnvilgelse | OppsummertVedtakAvslag | OppsummertVedtakOpphør;

export interface OppsummertVedtakInnvilgelse {
    resultat: TypeVedtak.INNVILGELSE;
    vedtaksperioder: Vedtaksperiode[];
}

export interface OppsummertVedtakAvslag {
    resultat: TypeVedtak.AVSLAG;
    årsaker: ÅrsakAvslag[];
}

export interface OppsummertVedtakOpphør {
    resultat: TypeVedtak.OPPHØR;
    årsaker: ÅrsakOpphør[];
    opphørsdato: string;
}
