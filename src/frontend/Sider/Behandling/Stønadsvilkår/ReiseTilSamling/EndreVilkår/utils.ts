import { Periode } from '../../../../../utils/periode';
import { initierSvarFraDelvilkår } from '../../regelstrukturUtils';
import {
    FaktaReiseTilSamling,
    FaktaOffentligTransport,
    FaktaPrivatBil,
    FaktaDrosje,
    typeReiseTilSamlingTilTypeVilkårFakta,
} from '../typer/faktaReiseTilSamling';
import { TypeVilkårFakta } from '../typer/regelstrukturReiseTilSamling';
import { SvarVilkårReiseTilSamling, VilkårReiseTilSamling } from '../typer/vilkårReiseTilSamling';

export function vilkårTilPeriode(vilkår: VilkårReiseTilSamling): Periode {
    return {
        fom: vilkår.fom || '',
        tom: vilkår.tom || '',
    };
}

export function initierPeriode(
    vilkår?: VilkårReiseTilSamling,
    periodeFraVilkårSomKopieres?: Periode
): Periode {
    if (vilkår) {
        return vilkårTilPeriode(vilkår);
    }
    return periodeFraVilkårSomKopieres ?? { fom: '', tom: '' };
}

export function initierAdresse(
    vilkår?: VilkårReiseTilSamling,
    adresseFraVilkårSomKopieres?: string
): string {
    if (vilkår) {
        return vilkår.adresse;
    }
    return adresseFraVilkårSomKopieres ?? '';
}

export const initierSvar = (
    eksisterendeVilkår: VilkårReiseTilSamling | undefined
): SvarVilkårReiseTilSamling =>
    initierSvarFraDelvilkår(eksisterendeVilkår?.delvilkårsett, tomtSvar);

export const initierGjeldendeFaktaType = (
    vilkår: VilkårReiseTilSamling | undefined
): TypeVilkårFakta => {
    if (!vilkår?.fakta) {
        return 'REISE_TIL_SAMLING_UBESTEMT';
    }
    return typeReiseTilSamlingTilTypeVilkårFakta[vilkår.fakta.type];
};

export const tomFaktaForType = (type: TypeVilkårFakta): FaktaReiseTilSamling => {
    if (type === 'REISE_TIL_SAMLING_OFFENTLIG_TRANSPORT') {
        return { ...tomtOffentligTransport };
    }
    if (type === 'REISE_TIL_SAMLING_PRIVAT_BIL') {
        return { ...tomtPrivatBil };
    }
    if (type === 'REISE_TIL_SAMLING_DROSJE') {
        return { ...tomtDrosje };
    }
    return { type: 'UBESTEMT' as const };
};
export const tomtSvar: SvarVilkårReiseTilSamling = {
    HAR_UTGIFTER_TIL_REISEN: undefined,
    AVSTAND_OVER_TRETTI_KM: undefined,
    ER_SAMLING_OBLIGATORISK: undefined,
    KAN_REISE_MED_OFFENTLIG_TRANSPORT: undefined,
    DOKUMENTERTE_UTGIFTER: undefined,
    KAN_REISE_MED_EGEN_BIL: undefined,
    KAN_REISE_MED_DROSJE: undefined,
    HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE: undefined,
};

export const tomtOffentligTransport: FaktaOffentligTransport = {
    type: 'OFFENTLIG_TRANSPORT',
    utgifterOffentligTransport: undefined,
    begrunnelse: undefined,
    nødvendigUtgift: undefined,
    aktivitet: undefined,
};

export const tomtPrivatBil: FaktaPrivatBil = {
    type: 'PRIVAT_BIL',
    reiseavstand: undefined,
    begrunnelse: undefined,
    nødvendigUtgift: undefined,
    aktivitet: undefined,
    bompenger: undefined,
    fergekostnad: undefined,
    parkering: undefined,
    piggdekkavgift: undefined,
};

export const tomtDrosje: FaktaDrosje = {
    type: 'DROSJE',
    utgifterDrosje: undefined,
    begrunnelse: undefined,
    nødvendigUtgift: undefined,
    aktivitet: undefined,
};
