import { useState } from 'react';

import constate from 'constate';

import { useApp } from './AppContext';
import { useBehandling } from './BehandlingContext';
import { useSteg } from './StegContext';
import { Feil, feiletRessursTilFeilmelding } from '../komponenter/Feil/feilmeldingUtils';
import { RegelstrukturReiseArbeid } from '../Sider/Behandling/Stønadsvilkår/ReiseArbeid/typer/regelstrukturReiseArbeid';
import {
    LagreReise,
    Reise,
} from '../Sider/Behandling/Stønadsvilkår/ReiseArbeid/typer/vilkårReiseArbeid';
import { byggRessursFeilet, RessursStatus } from '../typer/ressurs';

interface Props {
    eksisterendeVilkår: Reise[];
    regelstruktur: RegelstrukturReiseArbeid;
}

type Sletteresultat = { slettetPermanent: boolean; vilkår: Reise };

export const [VilkårReiseArbeidProvider, useVilkårReiseArbeid] = constate(
    ({ eksisterendeVilkår, regelstruktur }: Props) => {
        const { request } = useApp();
        const { behandling, toggleKanSaksbehandle } = useBehandling();
        const { erStegRedigerbart } = useSteg();
        const [reiser, settReiser] = useState(eksisterendeVilkår);
        const [venter, settVenter] = useState(false);
        const [feil, settFeil] = useState<Feil>();
        const url = `/api/sak/vilkar/reise-arbeid/${behandling.id}`;
        const kanEndre = erStegRedigerbart && toggleKanSaksbehandle;

        function nullstillFeil() {
            settFeil(undefined);
        }

        async function lagre(payload: LagreReise, id?: string) {
            if (!kanEndre || venter) return false;
            settVenter(true);
            nullstillFeil();
            try {
                const respons = await request<Reise, LagreReise>(
                    id ? `${url}/${id}` : url,
                    id ? 'PUT' : 'POST',
                    payload
                );
                if (respons.status === RessursStatus.SUKSESS) {
                    settReiser((forrige) =>
                        id
                            ? forrige.map((reise) => (reise.id === id ? respons.data : reise))
                            : [...forrige, respons.data]
                    );
                    return true;
                }
                settFeil(feiletRessursTilFeilmelding(respons, 'Kunne ikke lagre reisen'));
                return false;
            } finally {
                settVenter(false);
            }
        }

        async function slett(reise: Reise, kommentar?: string) {
            if (!kanEndre || venter) {
                return byggRessursFeilet('Reisen kan ikke slettes nå');
            }
            if (!reise.kanSlettesPermanent && !kommentar?.trim()) {
                return byggRessursFeilet('Begrunn hvorfor vilkåret skal slettes');
            }
            settVenter(true);
            nullstillFeil();
            try {
                const respons = await request<Sletteresultat, { kommentar?: string }>(
                    `${url}/${reise.id}`,
                    'DELETE',
                    reise.kanSlettesPermanent ? {} : { kommentar }
                );
                if (respons.status === RessursStatus.SUKSESS) {
                    settReiser((forrige) =>
                        respons.data.slettetPermanent
                            ? forrige.filter((rad) => rad.id !== reise.id)
                            : forrige.map((rad) =>
                                  rad.id === reise.id ? respons.data.vilkår : rad
                              )
                    );
                }
                return respons;
            } finally {
                settVenter(false);
            }
        }

        return { reiser, regelstruktur, venter, feil, kanEndre, nullstillFeil, lagre, slett };
    }
);
