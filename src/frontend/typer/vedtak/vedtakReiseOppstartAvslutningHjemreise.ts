import { Beregningsplan } from './beregningsplan';
import { TypeVedtak } from './vedtak';
import { Vedtaksperiode } from './vedtakperiode';
import { TypeReiseformål } from '../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';

export type VedtakReiseOppstartAvslutningHjemreise = InnvilgelseReiseOppstartAvslutningHjemreise;

export const vedtakErInnvilgelse = (
    vedtak: VedtakReiseOppstartAvslutningHjemreise
): vedtak is InnvilgelseReiseOppstartAvslutningHjemreise => vedtak.type === TypeVedtak.INNVILGELSE;

export type BeregnReiseOppstartAvslutningHjemreiseRequest = {
    vedtaksperioder: Vedtaksperiode[];
};

export interface BeregningsresultatROAH {
    beregningsplan: Beregningsplan;
    perioder: BeregningsresultatPeriodeMidlertidigBosted[];
}

export interface BeregningsresultatPeriodeMidlertidigBosted {
    adresseOriginaltBosted: string;
    adresseMidlertidigBosted: string;
    fom: string;
    tom: string;
    reiser: BeregningsresultatReiseROAH[];
}

export interface BeregningsresultatReiseROAH {
    reiseId: string;
    beløp: number;
    grunnlag: BeregningsgrunnlagOffentligTransportROAH | BeregningsgrunnlagPrivatBilROAH;
}

interface BeregningsgrunnlagFellesROAH {
    typeReiseformål: TypeReiseformål;
    fom: string;
    tom: string;
    begrunnelse?: string;
}

export interface BeregningsgrunnlagOffentligTransportROAH extends BeregningsgrunnlagFellesROAH {
    transportmiddel: 'OFFENTLIG_TRANSPORT';
    utgifter: number;
}

export interface BeregningsgrunnlagPrivatBilROAH extends BeregningsgrunnlagFellesROAH {
    transportmiddel: 'PRIVAT_BIL';
    sats: number;
    totalReiseavstand: number;
    ekstrakostnader: {
        bompenger?: number | null;
        fergekostnad?: number | null;
        parkering?: number | null;
        piggdekkavgift?: number | null;
    };
}

export interface InnvilgelseReiseOppstartAvslutningHjemreise {
    type: TypeVedtak.INNVILGELSE;
    vedtaksperioder: Vedtaksperiode[];
    gjelderFraOgMed?: string;
    gjelderTilOgMed?: string;
    begrunnelse?: string;
    beregningsresultat?: BeregningsresultatROAH;
}
