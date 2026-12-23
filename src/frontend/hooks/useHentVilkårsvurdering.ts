import { useCallback, useEffect, useState } from 'react';

import { useApp } from '../context/AppContext';
import { useBehandling } from '../context/BehandlingContext';
import { VilkårDagligReisePiggdekk } from '../Sider/Behandling/Stønadsvilkår/DagligReise/Piggdekkavgift/typer';
import { VilkårDagligReise } from '../Sider/Behandling/Stønadsvilkår/DagligReise/typer/vilkårDagligReise';
import { VilkårFlytting } from '../Sider/Behandling/Stønadsvilkår/Flytting/typer/vilkårFlytting';
import { Reise } from '../Sider/Behandling/Stønadsvilkår/ReiseArbeid/typer/vilkårReiseArbeid';
import { VilkårReiseTilSamling } from '../Sider/Behandling/Stønadsvilkår/ReiseTilSamling/typer/vilkårReiseTilSamling';
import { AktivitetMedVilkårMidlertidigBosted } from '../Sider/Behandling/Stønadsvilkår/ROAH/typer/vilkårROAH';
import { StønadsvilkårType, Vilkårsvurdering } from '../Sider/Behandling/vilkår';
import { byggHenterRessurs, byggTomRessurs, Ressurs } from '../typer/ressurs';

const pathForVilkårstype: Record<StønadsvilkårType, string | undefined> = {
    [StønadsvilkårType.UTGIFTER_OVERNATTING]: undefined,
    [StønadsvilkårType.LØPENDE_UTGIFTER_EN_BOLIG]: undefined,
    [StønadsvilkårType.LØPENDE_UTGIFTER_TO_BOLIGER]: undefined,
    [StønadsvilkårType.PASS_BARN]: undefined,
    [StønadsvilkårType.FLYTTING_TSO]: 'flytting',
    [StønadsvilkårType.FLYTTING_TSR]: 'flytting',
    [StønadsvilkårType.REISE_ARBEID]: 'reise-arbeid',
    [StønadsvilkårType.DAGLIG_REISE]: 'daglig-reise',
    [StønadsvilkårType.DAGLIG_REISE_PIGGDEKK]: 'daglig-reise/piggdekk',
    [StønadsvilkårType.REISE_TIL_SAMLING]: 'reise-til-samling',
    [StønadsvilkårType.REISE_OPPSTART_AVSLUTNING_HJEMREISE]: 'reise-oppstart-avslutning-hjemreise',
};

const useHentVilkår = <T>(type: StønadsvilkårType): { eksisterendeVilkår: Ressurs<T> } => {
    const { request } = useApp();
    const { behandling } = useBehandling();
    const [eksisterendeVilkår, settEksisterendeVilkår] = useState<Ressurs<T>>(byggHenterRessurs());

    const path = pathForVilkårstype[type];
    if (!path) {
        throw new Error(`Mangler path for ${type}. Bruk useHentVilkårsvurdering i stedet.`);
    }

    useEffect(() => {
        request<T, null>(`/api/sak/vilkar/${path}/${behandling.id}`, 'GET').then(
            settEksisterendeVilkår
        );
    }, [request, behandling.id, path]);

    return { eksisterendeVilkår };
};

export const useHentVilkårFlytting = (
    vilkårType: StønadsvilkårType.FLYTTING_TSO | StønadsvilkårType.FLYTTING_TSR
) => useHentVilkår<VilkårFlytting[]>(vilkårType);

export const useHentVilkårReiseArbeid = () =>
    useHentVilkår<Reise[]>(StønadsvilkårType.REISE_ARBEID);

export const useHentVilkårDagligReise = () =>
    useHentVilkår<VilkårDagligReise[]>(StønadsvilkårType.DAGLIG_REISE);

export const useHentVilkårDagligReisePiggdekk = () =>
    useHentVilkår<VilkårDagligReisePiggdekk[]>(StønadsvilkårType.DAGLIG_REISE_PIGGDEKK);

export const useHentVilkårReiseTilSamling = () =>
    useHentVilkår<VilkårReiseTilSamling[]>(StønadsvilkårType.REISE_TIL_SAMLING);

export const useHentVilkårROAH = () =>
    useHentVilkår<AktivitetMedVilkårMidlertidigBosted[]>(
        StønadsvilkårType.REISE_OPPSTART_AVSLUTNING_HJEMREISE
    );

export const useHentVilkårsvurdering = (): {
    hentVilkårsvurdering: (behandlingsId: string) => void;
    vilkårsvurdering: Ressurs<Vilkårsvurdering>;
} => {
    const { request } = useApp();

    const [vilkårsvurdering, settVilkårsvurdering] =
        useState<Ressurs<Vilkårsvurdering>>(byggTomRessurs());

    const hentVilkårsvurdering = useCallback(
        (behandlingId: string) => {
            return request<Vilkårsvurdering, null>(`/api/sak/vilkar/${behandlingId}`).then(
                settVilkårsvurdering
            );
        },
        [request]
    );

    return {
        hentVilkårsvurdering,
        vilkårsvurdering,
    };
};
