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

type VilkårMedRegelstruktur = 'DAGLIG_REISE' | 'REISE_TIL_SAMLING' | 'ROAH' | 'FLYTTING';

const regelstrukturUrl: Record<VilkårMedRegelstruktur, (stønadstype?: Stønadstype) => string> = {
    DAGLIG_REISE: () => '/api/sak/vilkar/daglig-reise/regler',
    REISE_TIL_SAMLING: () => '/api/sak/vilkar/reise-til-samling/regler',
    ROAH: () => '/api/sak/vilkar/reise-oppstart-avslutning-hjemreise/regler',
    FLYTTING: (stønadstype) => {
        if (!stønadstype) {
            throw new Error('Stønadstype må være satt for å hente regelstruktur for flytting');
        }
        return `/api/sak/vilkar/flytting/regler?stonadstype=${stønadstype}`;
    },
};

export const useRegelstruktur = <T>(
    vilkår: VilkårMedRegelstruktur,
    stønadstype?: Stønadstype
): { regelStruktur: Ressurs<T> } => {
    const { request } = useApp();
    const [regelStruktur, settRegelstruktur] = useState<Ressurs<T>>(byggTomRessurs());

    const url = regelstrukturUrl[vilkår](stønadstype);

    useEffect(() => {
        request<T, null>(url, 'GET').then(settRegelstruktur);
    }, [request, url]);

    return { regelStruktur };
};
