import { useState } from 'react';

import constate from 'constate';

import { byttUtParaplyvilkår, fjernParaplyvilkår } from './utils';
import { Aktivitet } from '../../Sider/Behandling/Inngangsvilkår/typer/vilkårperiode/aktivitet';
import { RegelstrukturROAH } from '../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/regelstrukturReiseOppstartAvslutningHjemreise';
import {
    LagreNyttVilkårMidlertidigBostedROAH,
    LagreNyttReisevilkårROAH,
    LagreVilkårROAH,
    SlettVilkårROAHRequest,
    SlettVilkårROAHRespons,
    VilkårMidlertidigBosted,
} from '../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';
import { RessursFeilet, RessursStatus, RessursSuksess } from '../../typer/ressurs';
import { useApp } from '../AppContext';
import { useBehandling } from '../BehandlingContext';

interface Props {
    eksisterendeVilkår: VilkårMidlertidigBosted[];
    regelstruktur: RegelstrukturROAH;
    aktiviteter: Aktivitet[];
}

type LagreRespons<T> = Promise<RessursSuksess<T> | RessursFeilet>;

interface UseVilkårROAHResponse {
    paraplyvilkår: VilkårMidlertidigBosted[];
    regelstruktur: RegelstrukturROAH;
    aktiviteter: Aktivitet[];
    lagreNyttVilkår: (
        nyttVilkår: LagreNyttReisevilkårROAH
    ) => LagreRespons<VilkårMidlertidigBosted>;
    oppdaterVilkår: (
        vilkårId: string,
        vilkårSomSkalOppdateres: LagreNyttReisevilkårROAH
    ) => LagreRespons<VilkårMidlertidigBosted>;
    lagreNyttParaplyvilkår: (
        nyttVilkår: LagreNyttVilkårMidlertidigBostedROAH
    ) => LagreRespons<VilkårMidlertidigBosted>;
    oppdaterParaplyvilkår: (
        vilkårId: string,
        vilkårSomSkalOppdateres: LagreNyttVilkårMidlertidigBostedROAH
    ) => LagreRespons<VilkårMidlertidigBosted>;
    slettVilkår: (
        vilkårId: string,
        slettetKommentar: string | undefined
    ) => Promise<RessursSuksess<SlettVilkårROAHRespons> | RessursFeilet>;
}

export const [VilkårROAHProvider, useVilkårROAH] = constate(
    ({ eksisterendeVilkår, regelstruktur, aktiviteter }: Props): UseVilkårROAHResponse => {
        const { request } = useApp();
        const { behandling } = useBehandling();

        const [vilkårsett, settVilkårsett] =
            useState<VilkårMidlertidigBosted[]>(eksisterendeVilkår);

        const url = `/api/sak/vilkar/reise-oppstart-avslutning-hjemreise/${behandling.id}`;

        const lagre = async (vilkår: LagreVilkårROAH, vilkårId?: string) => {
            const respons = await request<VilkårMidlertidigBosted, LagreVilkårROAH>(
                vilkårId ? `${url}/${vilkårId}` : url,
                vilkårId ? 'PUT' : 'POST',
                vilkår
            );

            if (respons.status === RessursStatus.SUKSESS) {
                settVilkårsett((prev) => byttUtParaplyvilkår(prev, respons.data));
            }

            return respons;
        };

        const slettVilkår = async (vilkårId: string, slettetKommentar: string | undefined) => {
            const respons = await request<SlettVilkårROAHRespons, SlettVilkårROAHRequest>(
                `${url}/${vilkårId}`,
                'DELETE',
                { kommentar: slettetKommentar }
            );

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
