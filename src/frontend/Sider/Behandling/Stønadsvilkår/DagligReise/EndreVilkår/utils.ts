import { initierSvarFraDelvilkår } from '../../regelstrukturUtils';
import {
    FaktaOffentligTransport,
    FaktaPrivatBil,
    typeDagligReiseTilTypeVilkårfakta,
} from '../typer/faktaDagligReise';
import { TypeVilkårFakta } from '../typer/regelstrukturDagligReise';
import { SvarVilkårDagligReise, VilkårDagligReise } from '../typer/vilkårDagligReise';

export const initierSvar = (
    eksisterendeVilkår: VilkårDagligReise | undefined
): SvarVilkårDagligReise => initierSvarFraDelvilkår(eksisterendeVilkår?.delvilkårsett, tomtSvar);

export const initierGjeldendeFaktaType = (
    vilkår: VilkårDagligReise | undefined
): TypeVilkårFakta => {
    if (!vilkår?.fakta) {
        return 'DAGLIG_REISE_UBESTEMT';
    }
    return typeDagligReiseTilTypeVilkårfakta[vilkår.fakta.type];
};

export const tomtSvar: SvarVilkårDagligReise = {
    AVSTAND_OVER_SEKS_KM: undefined,
    UNNTAK_SEKS_KM: undefined,
    KAN_REISE_MED_OFFENTLIG_TRANSPORT: undefined,
    KAN_KJØRE_MED_EGEN_BIL: undefined,
    KAN_REISE_MED_TAXI: undefined,
};

export const tomtOffentligTransport: FaktaOffentligTransport = {
    type: 'OFFENTLIG_TRANSPORT',
    reisedagerPerUke: undefined,
    prisEnkelbillett: undefined,
    prisSyvdagersbillett: undefined,
    prisTrettidagersbillett: undefined,
    tiltaksvariant: undefined,
};

export const defaultPrivatBilPeriode = {
    fom: '', // tom streng istedenfor undefined
    tom: '', // tom streng istedenfor undefined
    reisedagerPerUke: undefined,
    bompengerPerDag: undefined,
    fergekostnadPerDag: undefined,
    skalBehandlesManuelt: false,
    begrunnelseManuellBehandling: undefined,
};

export const tomtPrivatBil: FaktaPrivatBil = {
    type: 'PRIVAT_BIL',
    totalReiseavstand: undefined,
    faktaDelperioder: [{ ...defaultPrivatBilPeriode }],
    aktivitetId: '',
    aktivitetType: undefined,
};

export function avgrensFaktaPrivatBil(
    fakta: FaktaPrivatBil,
    fom: string,
    tom: string
): FaktaPrivatBil {
    return {
        ...fakta,
        faktaDelperioder: fakta.faktaDelperioder
            .filter((periode) => periode.fom <= tom && periode.tom >= fom)
            .map((periode) => ({
                ...periode,
                fom: periode.fom < fom ? fom : periode.fom,
                tom: periode.tom > tom ? tom : periode.tom,
            })),
    };
}
