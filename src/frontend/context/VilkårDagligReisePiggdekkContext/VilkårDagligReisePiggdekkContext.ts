import { useState } from 'react';

import constate from 'constate';

import { fjernVilkårFraListe, oppdaterVilkårIListe } from './utils';
import {
    LagreNyttVilkårDagligReisePiggdekk,
    RegelstrukturDagligReisePiggdekk,
    SlettVilkårDagligReisePiggdekkRequest,
    SlettVilkårDagligReisePiggdekkRespons,
    VilkårDagligReisePiggdekk,
} from '../../Sider/Behandling/Stønadsvilkår/DagligReise/Piggdekkavgift/typer';
import { RessursFeilet, RessursStatus, RessursSuksess } from '../../typer/ressurs';
import { useApp } from '../AppContext';
import { useBehandling } from '../BehandlingContext';

interface Props {
    eksisterendeVilkår: VilkårDagligReisePiggdekk[];
    regelstruktur: RegelstrukturDagligReisePiggdekk;
}

interface UseVilkårDagligReisePiggdekkResponse {
    vilkårsett: VilkårDagligReisePiggdekk[];
    regelstruktur: RegelstrukturDagligReisePiggdekk;
    lagreNyttVilkår: (
        nyttVilkår: LagreNyttVilkårDagligReisePiggdekk
    ) => Promise<RessursSuksess<VilkårDagligReisePiggdekk> | RessursFeilet>;
    oppdaterVilkår: (
        vilkårId: string,
        vilkårSomSkalOppdateres: LagreNyttVilkårDagligReisePiggdekk
    ) => Promise<RessursSuksess<VilkårDagligReisePiggdekk> | RessursFeilet>;
    slettVilkår: (
        vilkårId: string,
        slettetKommentar: string | undefined
    ) => Promise<RessursSuksess<SlettVilkårDagligReisePiggdekkRespons> | RessursFeilet>;
}

export const [VilkårDagligReisePiggdekkProvider, useVilkårDagligReisePiggdekk] = constate(
    ({ eksisterendeVilkår, regelstruktur }: Props): UseVilkårDagligReisePiggdekkResponse => {
        const { request } = useApp();
        const { behandling } = useBehandling();

        const [vilkårsett, settVilkårsett] =
            useState<VilkårDagligReisePiggdekk[]>(eksisterendeVilkår);

        const lagreNyttVilkår = async (vilkår: LagreNyttVilkårDagligReisePiggdekk) => {
            const respons = await request<
                VilkårDagligReisePiggdekk,
                LagreNyttVilkårDagligReisePiggdekk
            >(`/api/sak/vilkar/daglig-reise/piggdekk/${behandling.id}`, 'POST', vilkår);

            if (respons.status === RessursStatus.SUKSESS) {
                settVilkårsett((forrige) => [...forrige, respons.data]);
            }

            return respons;
        };

        const oppdaterVilkår = async (
            vilkårId: string,
            vilkår: LagreNyttVilkårDagligReisePiggdekk
        ) => {
            const respons = await request<
                VilkårDagligReisePiggdekk,
                LagreNyttVilkårDagligReisePiggdekk
            >(`/api/sak/vilkar/daglig-reise/piggdekk/${behandling.id}/${vilkårId}`, 'PUT', vilkår);

            if (respons.status === RessursStatus.SUKSESS) {
                settVilkårsett((forrige) => oppdaterVilkårIListe(forrige, respons.data));
            }

            return respons;
        };

        const slettVilkår = async (vilkårId: string, slettetKommentar: string | undefined) => {
            const respons = await request<
                SlettVilkårDagligReisePiggdekkRespons,
                SlettVilkårDagligReisePiggdekkRequest
            >(`/api/sak/vilkar/daglig-reise/piggdekk/${behandling.id}/${vilkårId}`, 'DELETE', {
                kommentar: slettetKommentar,
            });

            if (respons.status === RessursStatus.SUKSESS) {
                if (respons.data.slettetPermanent) {
                    settVilkårsett((forrige) => fjernVilkårFraListe(forrige, vilkårId));
                } else {
                    settVilkårsett((forrige) => oppdaterVilkårIListe(forrige, respons.data.vilkår));
                }
            }

            return respons;
        };

        return {
            vilkårsett,
            regelstruktur,
            lagreNyttVilkår,
            oppdaterVilkår,
            slettVilkår,
        };
    }
);
