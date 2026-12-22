import { useCallback, useEffect, useState } from 'react';

import { useApp } from '../context/AppContext';
import { StønadsvilkårType } from '../Sider/Behandling/vilkår';
import { Stønadstype } from '../typer/behandling/behandlingTema';
import { ReglerResponse } from '../typer/regel';
import { Ressurs, byggTomRessurs } from '../typer/ressurs';

interface Response {
    hentRegler: () => void;
    regler: Ressurs<ReglerResponse>;
}
export const useRegler = (): Response => {
    const { request } = useApp();
    const [regler, settRegler] = useState<Ressurs<ReglerResponse>>(byggTomRessurs());

    const hentRegler = useCallback(() => {
        request<ReglerResponse, null>(`/api/sak/vilkar/regler`).then(settRegler);
    }, [request]);

    return {
        hentRegler,
        regler,
    };
};

const regelstrukturUrl = (vilkårType: StønadsvilkårType): string => {
    switch (vilkårType) {
        case StønadsvilkårType.DAGLIG_REISE:
            return '/api/sak/vilkar/daglig-reise/regler';
        case StønadsvilkårType.DAGLIG_REISE_PIGGDEKK:
            return '/api/sak/vilkar/daglig-reise/piggdekk/regler';
        case StønadsvilkårType.REISE_ARBEID:
            return `/api/sak/vilkar/reise-arbeid/regler`;
        case StønadsvilkårType.REISE_TIL_SAMLING:
            return '/api/sak/vilkar/reise-til-samling/regler';
        case StønadsvilkårType.REISE_OPPSTART_AVSLUTNING_HJEMREISE:
            return '/api/sak/vilkar/reise-oppstart-avslutning-hjemreise/regler';
        case StønadsvilkårType.FLYTTING_TSO:
            return `/api/sak/vilkar/flytting/regler?stonadstype=${Stønadstype.FLYTTING_TSO}`;
        case StønadsvilkårType.FLYTTING_TSR:
            return `/api/sak/vilkar/flytting/regler?stonadstype=${Stønadstype.FLYTTING_TSR}`;
        default:
            throw new Error(`Har ikke regelstruktur for vilkårType=${vilkårType}`);
    }
};

export const useRegelstruktur = <T>(
    vilkårType: StønadsvilkårType
): { regelStruktur: Ressurs<T> } => {
    const { request } = useApp();
    const [regelStruktur, settRegelstruktur] = useState<Ressurs<T>>(byggTomRessurs());

    const url = regelstrukturUrl(vilkårType);

    useEffect(() => {
        request<T, null>(url, 'GET').then(settRegelstruktur);
    }, [request, url]);

    return { regelStruktur };
};
