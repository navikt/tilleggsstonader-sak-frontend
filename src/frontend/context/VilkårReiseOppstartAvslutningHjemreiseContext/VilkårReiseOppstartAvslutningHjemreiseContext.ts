import { useState } from 'react';

import constate from 'constate';

import { byttUtParaplyvilkår, fjernParaplyvilkår } from './utils';
import { Aktivitet } from '../../Sider/Behandling/Inngangsvilkår/typer/vilkårperiode/aktivitet';
import { RegelstrukturROAH } from '../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/regelstrukturReiseOppstartAvslutningHjemreise';
import {
    LagreNyttParaplyvilkårReiseOppstartAvslutningHjemreise,
    LagreNyttVilkårReiseOppstartAvslutningHjemreise,
    LagreVilkårROAH,
    SlettVilkårReiseOppstartAvslutningHjemreiseRequest,
    SlettVilkårReiseOppstartAvslutningHjemreiseRespons,
    ParaplyvilkårReiseOppstartAvslutningHjemreise,
} from '../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';
import { RessursFeilet, RessursStatus, RessursSuksess } from '../../typer/ressurs';
import { useApp } from '../AppContext';
import { useBehandling } from '../BehandlingContext';

interface Props {
    eksisterendeVilkår: ParaplyvilkårReiseOppstartAvslutningHjemreise[];
    regelstruktur: RegelstrukturROAH;
    aktiviteter: Aktivitet[];
}

type LagreRespons<T> = Promise<RessursSuksess<T> | RessursFeilet>;

interface UseVilkårReiseOppstartAvslutningHjemreiseResponse {
    paraplyvilkår: ParaplyvilkårReiseOppstartAvslutningHjemreise[];
    regelstruktur: RegelstrukturROAH;
    aktiviteter: Aktivitet[];
    lagreNyttVilkår: (
        nyttVilkår: LagreNyttVilkårReiseOppstartAvslutningHjemreise
    ) => LagreRespons<ParaplyvilkårReiseOppstartAvslutningHjemreise>;
    oppdaterVilkår: (
        vilkårId: string,
        vilkårSomSkalOppdateres: LagreNyttVilkårReiseOppstartAvslutningHjemreise
    ) => LagreRespons<ParaplyvilkårReiseOppstartAvslutningHjemreise>;
    lagreNyttParaplyvilkår: (
        nyttVilkår: LagreNyttParaplyvilkårReiseOppstartAvslutningHjemreise
    ) => LagreRespons<ParaplyvilkårReiseOppstartAvslutningHjemreise>;
    oppdaterParaplyvilkår: (
        vilkårId: string,
        vilkårSomSkalOppdateres: LagreNyttParaplyvilkårReiseOppstartAvslutningHjemreise
    ) => LagreRespons<ParaplyvilkårReiseOppstartAvslutningHjemreise>;
    slettVilkår: (
        vilkårId: string,
        slettetKommentar: string | undefined
    ) => Promise<
        RessursSuksess<SlettVilkårReiseOppstartAvslutningHjemreiseRespons> | RessursFeilet
    >;
}

export const [
    VilkårReiseOppstartAvslutningHjemreiseProvider,
    useVilkårReiseOppstartAvslutningHjemreise,
] = constate(
    ({
        eksisterendeVilkår,
        regelstruktur,
        aktiviteter,
    }: Props): UseVilkårReiseOppstartAvslutningHjemreiseResponse => {
        const { request } = useApp();
        const { behandling } = useBehandling();

        const [vilkårsett, settVilkårsett] =
            useState<ParaplyvilkårReiseOppstartAvslutningHjemreise[]>(eksisterendeVilkår);

        const url = `/api/sak/vilkar/reise-oppstart-avslutning-hjemreise/${behandling.id}`;

        const lagre = async (vilkår: LagreVilkårROAH, vilkårId?: string) => {
            const respons = await request<
                ParaplyvilkårReiseOppstartAvslutningHjemreise,
                LagreVilkårROAH
            >(vilkårId ? `${url}/${vilkårId}` : url, vilkårId ? 'PUT' : 'POST', vilkår);

            if (respons.status === RessursStatus.SUKSESS) {
                settVilkårsett((prev) => byttUtParaplyvilkår(prev, respons.data));
            }

            return respons;
        };

        const slettVilkår = async (vilkårId: string, slettetKommentar: string | undefined) => {
            const respons = await request<
                SlettVilkårReiseOppstartAvslutningHjemreiseRespons,
                SlettVilkårReiseOppstartAvslutningHjemreiseRequest
            >(`${url}/${vilkårId}`, 'DELETE', { kommentar: slettetKommentar });

            if (respons.status === RessursStatus.SUKSESS) {
                settVilkårsett((prev) =>
                    respons.data.paraplyvilkår
                        ? byttUtParaplyvilkår(prev, respons.data.paraplyvilkår)
                        : fjernParaplyvilkår(prev, respons.data.vilkårId)
                );
            }

            return respons;
        };

        return {
            paraplyvilkår: vilkårsett,
            regelstruktur,
            aktiviteter,
            lagreNyttVilkår: (vilkår) => lagre(vilkår),
            oppdaterVilkår: (vilkårId, vilkår) => lagre(vilkår, vilkårId),
            lagreNyttParaplyvilkår: (vilkår) => lagre(vilkår),
            oppdaterParaplyvilkår: (vilkårId, vilkår) => lagre(vilkår, vilkårId),
            slettVilkår,
        };
    }
);
