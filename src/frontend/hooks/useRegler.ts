import { useCallback, useEffect, useState } from 'react';

import { useApp } from '../context/AppContext';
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

const regelstrukturUrl = (stønadstype: Stønadstype): string => {
    switch (stønadstype) {
        case Stønadstype.REISE_ARBEID:
            return '/api/sak/vilkar/reise-arbeid/regler';
        case Stønadstype.DAGLIG_REISE_TSO:
        case Stønadstype.DAGLIG_REISE_TSR:
            return '/api/sak/vilkar/daglig-reise/regler';
        case Stønadstype.REISE_TIL_SAMLING_TSO:
        case Stønadstype.REISE_TIL_SAMLING_TSR:
            return '/api/sak/vilkar/reise-til-samling/regler';
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO:
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR:
            return '/api/sak/vilkar/reise-oppstart-avslutning-hjemreise/regler';
        case Stønadstype.FLYTTING_TSO:
        case Stønadstype.FLYTTING_TSR:
            return `/api/sak/vilkar/flytting/regler?stonadstype=${stønadstype}`;
        default:
            throw new Error(`Har ikke regelstruktur for stønadstype=${stønadstype}`);
    }
};

export const useRegelstruktur = <T>(stønadstype: Stønadstype): { regelStruktur: Ressurs<T> } => {
    const { request } = useApp();
    const [regelStruktur, settRegelstruktur] = useState<Ressurs<T>>(byggTomRessurs());

    const url = regelstrukturUrl(stønadstype);

    useEffect(() => {
        request<T, null>(url, 'GET').then(settRegelstruktur);
    }, [request, url]);

    return { regelStruktur };
};
