import { useCallback, useEffect, useState } from 'react';

import { useApp } from '../context/AppContext';
import { RegelstrukturDagligReisePiggdekk } from '../Sider/Behandling/Stønadsvilkår/DagligReise/Piggdekkavgift/typer';
import { Regelstruktur } from '../Sider/Behandling/Stønadsvilkår/DagligReise/typer/regelstrukturDagligReise';
import { RegelstrukturFlytting } from '../Sider/Behandling/Stønadsvilkår/Flytting/typer/regelstrukturFlytting';
import { RegelstrukturROAH } from '../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/regelstrukturReiseOppstartAvslutningHjemreise';
import { RegelstrukturReiseTilSamling } from '../Sider/Behandling/Stønadsvilkår/ReiseTilSamling/typer/regelstrukturReiseTilSamling';
import { Stønadstype } from '../typer/behandling/behandlingTema';
import { ReglerResponse } from '../typer/regel';
import { Ressurs, byggTomRessurs } from '../typer/ressurs';

export const useRegelstrukturFlytting = (
    stønadstype: Stønadstype
): {
    regelStruktur: Ressurs<RegelstrukturFlytting>;
} => {
    const { request } = useApp();
    const [regelStruktur, settRegelstruktur] =
        useState<Ressurs<RegelstrukturFlytting>>(byggTomRessurs());

    useEffect(() => {
        request<RegelstrukturFlytting, null>(
            `/api/sak/vilkar/flytting/regler?stonadstype=${stønadstype}`,
            'GET'
        ).then(settRegelstruktur);
    }, [request, stønadstype]);

    return { regelStruktur };
};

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

export const useRegelstruktur = (): {
    regelStruktur: Ressurs<Regelstruktur>;
} => {
    const { request } = useApp();

    const [regelStruktur, settRegelstruktur] = useState<Ressurs<Regelstruktur>>(byggTomRessurs());

    const hentRegelstruktur = useCallback(() => {
        request<Regelstruktur, null>('/api/sak/vilkar/daglig-reise/regler', 'GET').then(
            settRegelstruktur
        );
    }, [request]);

    useEffect(() => {
        hentRegelstruktur();
    }, [hentRegelstruktur]);

    return {
        regelStruktur,
    };
};

export const useRegelstrukturDagligReisePiggdekk = (): {
    regelStruktur: Ressurs<RegelstrukturDagligReisePiggdekk>;
} => {
    const { request } = useApp();

    const [regelStruktur, settRegelstruktur] =
        useState<Ressurs<RegelstrukturDagligReisePiggdekk>>(byggTomRessurs());

    const hentRegelstruktur = useCallback(() => {
        request<RegelstrukturDagligReisePiggdekk, null>(
            '/api/sak/vilkar/daglig-reise/piggdekk/regler',
            'GET'
        ).then(settRegelstruktur);
    }, [request]);

    useEffect(() => {
        hentRegelstruktur();
    }, [hentRegelstruktur]);

    return {
        regelStruktur,
    };
};

export const useRegelstrukturReiseTilSamling = (): {
    regelStruktur: Ressurs<RegelstrukturReiseTilSamling>;
} => {
    const { request } = useApp();

    const [regelStruktur, settRegelstruktur] =
        useState<Ressurs<RegelstrukturReiseTilSamling>>(byggTomRessurs());

    const hentRegelstruktur = useCallback(() => {
        request<RegelstrukturReiseTilSamling, null>(
            '/api/sak/vilkar/reise-til-samling/regler',
            'GET'
        ).then(settRegelstruktur);
    }, [request]);

    useEffect(() => {
        hentRegelstruktur();
    }, [hentRegelstruktur]);

    return {
        regelStruktur,
    };
};

export const useRegelstrukturReiseOppstartAvslutningHjemreise = (): {
    regelStruktur: Ressurs<RegelstrukturROAH>;
} => {
    const { request } = useApp();

    const [regelStruktur, settRegelstruktur] =
        useState<Ressurs<RegelstrukturROAH>>(byggTomRessurs());

    const hentRegelstruktur = useCallback(() => {
        request<RegelstrukturROAH, null>(
            '/api/sak/vilkar/reise-oppstart-avslutning-hjemreise/regler',
            'GET'
        ).then(settRegelstruktur);
    }, [request]);

    useEffect(() => {
        hentRegelstruktur();
    }, [hentRegelstruktur]);

    return {
        regelStruktur,
    };
};
