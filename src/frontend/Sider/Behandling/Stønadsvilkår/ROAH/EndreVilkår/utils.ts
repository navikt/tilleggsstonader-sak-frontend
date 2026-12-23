import { VilkårBase } from '../../../vilkår';
import { initierSvarFraDelvilkår } from '../../regelstrukturUtils';
import {
    FaktaOffentligTransport,
    FaktaPrivatBil,
    FaktaReiseROAHUbestemt,
    typeReiseROAHTilTypeVilkårFakta,
} from '../typer/faktaROAH';
import {
    RegelIdROAH,
    Regelstruktur,
    RegelstrukturROAH,
    TypeVilkårFakta,
} from '../typer/regelstrukturROAH';
import { SvarVilkårROAH, TypeReiseformål, ReisevilkårROAH } from '../typer/vilkårROAH';

export const initierSvar = (eksisterendeVilkår: VilkårBase | undefined): SvarVilkårROAH =>
    initierSvarFraDelvilkår(eksisterendeVilkår?.delvilkårsett, tomtSvar);

export const initierGjeldendeFaktaType = (vilkår: ReisevilkårROAH | undefined): TypeVilkårFakta => {
    if (!vilkår?.fakta) {
        return 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT';
    }
    return typeReiseROAHTilTypeVilkårFakta[vilkår.fakta.type];
};

export const finnStartRegelId = (regelstruktur: Regelstruktur): RegelIdROAH | undefined => {
    const hovedregel = Object.entries(regelstruktur).find(([, regel]) => regel?.erHovedregel);
    return hovedregel?.[0] as RegelIdROAH | undefined;
};

export const finnRegelstrukturForReiseformål = (
    regelstruktur: RegelstrukturROAH,
    typeReiseformål: TypeReiseformål | undefined
): Regelstruktur | undefined => {
    if (typeReiseformål === 'OPPSTART') {
        return regelstruktur.oppstart;
    }
    if (typeReiseformål === 'AVSLUTNING') {
        return regelstruktur.avslutning;
    }
    if (typeReiseformål === 'HJEMREISE') {
        return regelstruktur.hjemreise;
    }

    return undefined;
};

export const tomtSvar: SvarVilkårROAH = {
    ROAH_HAR_UTGIFTER_TIL_REISEN: undefined,
    ROAH_KAN_REISE_MED_OFFENTLIG_TRANSPORT: undefined,
    ROAH_HAR_DOKUMENTERTE_UTGIFTER_TIL_REISEN: undefined,
    ROAH_KAN_BENYTTE_PRIVAT_BIL: undefined,
    ROAH_BENYTTET_TAXI: undefined,
    ROAH_HJEMREISE_HAR_REISER_IGJEN_AV_KVOTE: undefined,
    ROAH_HJEMREISE_SÆRLIG_BEHOV_UTENFOR_KVOTE: undefined,
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_UTENFOR_KVOTE: undefined,
    ROAH_HJEMREISE_SÆRLIG_BEHOV_INNENFOR_KVOTE: undefined,
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_INNENFOR_KVOTE: undefined,
};

export const tomtUbestemtFakta: FaktaReiseROAHUbestemt = {
    type: 'UBESTEMT',
};

export const tomtOffentligTransport = (): FaktaOffentligTransport => ({
    type: 'OFFENTLIG_TRANSPORT',
    utgifterOffentligTransport: undefined,
    begrunnelse: undefined,
    nødvendigUtgift: undefined,
});

export const tomtPrivatBil = (): FaktaPrivatBil => ({
    type: 'PRIVAT_BIL',
    begrunnelse: undefined,
    nødvendigUtgift: undefined,
    reiseavstand: undefined,
    bompenger: undefined,
    fergekostnad: undefined,
    parkering: undefined,
    piggdekkavgift: undefined,
});
