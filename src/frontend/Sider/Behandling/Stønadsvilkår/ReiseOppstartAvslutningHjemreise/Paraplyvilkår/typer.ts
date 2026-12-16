import { initierSvar, tomtSvar } from '../EndreVilkår/utils';
import {
    SvarVilkårROAH,
    VilkårMidlertidigBosted,
} from '../typer/vilkårReiseOppstartAvslutningHjemreise';

/** Paraplyvilkåret for midlertidig bosted mens det redigeres */
export interface MidlertidigBostedUtkast {
    fom: string | undefined;
    tom: string | undefined;
    fraAdresse: string;
    tilAdresse: string;
    antallHjemreiserOrdinærKvote: string;
    begrunnelseAntallHjemreiser: string;
    svar: SvarVilkårROAH;
}

export const tomtMidlertidigBostedUtkast: MidlertidigBostedUtkast = {
    fom: undefined,
    tom: undefined,
    fraAdresse: '',
    tilAdresse: '',
    antallHjemreiserOrdinærKvote: '',
    begrunnelseAntallHjemreiser: '',
    svar: tomtSvar,
};

export const tilUtkast = (vilkår: VilkårMidlertidigBosted): MidlertidigBostedUtkast => ({
    fom: vilkår.fom,
    tom: vilkår.tom,
    fraAdresse: vilkår.fakta.fraAdresse,
    tilAdresse: vilkår.fakta.tilAdresse,
    antallHjemreiserOrdinærKvote: vilkår.fakta.antallHjemreiserOrdinærKvote?.toString() ?? '',
    begrunnelseAntallHjemreiser: vilkår.fakta.begrunnelseAntallHjemreiser ?? '',
    svar: initierSvar(vilkår),
});

export function erHovedspørsmålBesvartJa(svar: SvarVilkårROAH): boolean {
    return svar.ROAH_MÅ_BO_MIDLERTIDIG_BORTE?.svar === 'JA';
}
