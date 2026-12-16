import { useCallback, useEffect, useState } from 'react';

import { useApp } from '../context/AppContext';
import { useBehandling } from '../context/BehandlingContext';
import { paraplyvilkårFraAktiviteter } from '../context/VilkårReiseOppstartAvslutningHjemreiseContext/utils';
import { VilkårDagligReisePiggdekk } from '../Sider/Behandling/Stønadsvilkår/DagligReise/Piggdekkavgift/typer';
import { VilkårDagligReise } from '../Sider/Behandling/Stønadsvilkår/DagligReise/typer/vilkårDagligReise';
import { VilkårFlytting } from '../Sider/Behandling/Stønadsvilkår/Flytting/typer/vilkårFlytting';
import {
    AktivitetMedParaplyvilkår,
    ParaplyvilkårReiseOppstartAvslutningHjemreise,
} from '../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';
import { VilkårReiseTilSamling } from '../Sider/Behandling/Stønadsvilkår/ReiseTilSamling/typer/vilkårReiseTilSamling';
import { Vilkårsvurdering } from '../Sider/Behandling/vilkår';
import {
    byggHenterRessurs,
    byggRessursSuksess,
    byggTomRessurs,
    Ressurs,
    RessursStatus,
} from '../typer/ressurs';

export const useHentVilkårFlytting = (): {
    eksisterendeVilkår: Ressurs<VilkårFlytting[]>;
} => {
    const { request } = useApp();
    const { behandling } = useBehandling();
    const [eksisterendeVilkår, settEksisterendeVilkår] =
        useState<Ressurs<VilkårFlytting[]>>(byggHenterRessurs());

    useEffect(() => {
        request<VilkårFlytting[], null>(`/api/sak/vilkar/flytting/${behandling.id}`, 'GET').then(
            settEksisterendeVilkår
        );
    }, [request, behandling.id]);

    return { eksisterendeVilkår };
};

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

export const useHentVilkårDagligReise = (): {
    eksisterendeVilkår: Ressurs<VilkårDagligReise[]>;
} => {
    const { request } = useApp();
    const { behandling } = useBehandling();

    const [eksisterendeVilkår, settEksisterendeVilkår] =
        useState<Ressurs<VilkårDagligReise[]>>(byggTomRessurs());

    const hentEksisterendeVilkår = useCallback(() => {
        request<VilkårDagligReise[], null>(
            `/api/sak/vilkar/daglig-reise/${behandling.id}`,
            'GET'
        ).then(settEksisterendeVilkår);
    }, [request, behandling.id]);

    useEffect(() => {
        hentEksisterendeVilkår();
    }, [hentEksisterendeVilkår]);

    return {
        eksisterendeVilkår,
    };
};

export const useHentVilkårReiseTilSamling = (): {
    eksisterendeVilkår: Ressurs<VilkårReiseTilSamling[]>;
} => {
    const { request } = useApp();
    const { behandling } = useBehandling();

    const [eksisterendeVilkår, settEksisterendeVilkår] =
        useState<Ressurs<VilkårReiseTilSamling[]>>(byggTomRessurs());

    const hentEksisterendeVilkår = useCallback(() => {
        request<VilkårReiseTilSamling[], null>(
            `/api/sak/vilkar/reise-til-samling/${behandling.id}`,
            'GET'
        ).then(settEksisterendeVilkår);
    }, [request, behandling.id]);

    useEffect(() => {
        hentEksisterendeVilkår();
    }, [hentEksisterendeVilkår]);

    return {
        eksisterendeVilkår,
    };
};

export const useHentVilkårReiseOppstartAvslutningHjemreise = (): {
    eksisterendeVilkår: Ressurs<ParaplyvilkårReiseOppstartAvslutningHjemreise[]>;
} => {
    const { request } = useApp();
    const { behandling } = useBehandling();

    const [eksisterendeVilkår, settEksisterendeVilkår] =
        useState<Ressurs<ParaplyvilkårReiseOppstartAvslutningHjemreise[]>>(byggTomRessurs());

    const hentEksisterendeVilkår = useCallback(() => {
        request<AktivitetMedParaplyvilkår[], null>(
            `/api/sak/vilkar/reise-oppstart-avslutning-hjemreise/${behandling.id}`,
            'GET'
        ).then((respons) => {
            if (respons.status === RessursStatus.SUKSESS) {
                settEksisterendeVilkår(
                    byggRessursSuksess(paraplyvilkårFraAktiviteter(respons.data))
                );
            } else {
                settEksisterendeVilkår(respons);
            }
        });
    }, [request, behandling.id]);

    useEffect(() => {
        hentEksisterendeVilkår();
    }, [hentEksisterendeVilkår]);

    return {
        eksisterendeVilkår,
    };
};

export const useHentVilkårDagligReisePiggdekk = (): {
    eksisterendeVilkår: Ressurs<VilkårDagligReisePiggdekk[]>;
} => {
    const { request } = useApp();
    const { behandling } = useBehandling();

    const [eksisterendeVilkår, settEksisterendeVilkår] =
        useState<Ressurs<VilkårDagligReisePiggdekk[]>>(byggTomRessurs());

    const hentEksisterendeVilkår = useCallback(() => {
        request<VilkårDagligReisePiggdekk[], null>(
            `/api/sak/vilkar/daglig-reise/piggdekk/${behandling.id}`,
            'GET'
        ).then(settEksisterendeVilkår);
    }, [request, behandling.id]);

    useEffect(() => {
        hentEksisterendeVilkår();
    }, [hentEksisterendeVilkår]);

    return {
        eksisterendeVilkår,
    };
};
