import { useCallback, useEffect, useRef, useState } from 'react';

import constate from 'constate';

import { useApp } from './AppContext';
import { FeilmeldingHåndterOppgave } from '../Sider/Oppgavebenk/FeilmeldingHåndterOppgaveModal';
import { hentLagretOppgaveRequest } from '../Sider/Oppgavebenk/filter/oppgavefilterStorage';
import { defaultOppgaveRequest } from '../Sider/Oppgavebenk/oppgaverequestUtil';
import { oppdaterOppgaveIOppgaveResponse } from '../Sider/Oppgavebenk/oppgaveutils';
import { Oppgave, OppgaveRequest, OppgaverResponse } from '../Sider/Oppgavebenk/typer/oppgave';
import { byggHenterRessurs, byggTomRessurs, Ressurs, RessursStatus } from '../typer/ressurs';

export const [OppgaveProvider, useOppgave] = constate(() => {
    const { request, saksbehandler, appEnv } = useApp();
    const [oppgaveRessurs, settOppgaveRessurs] =
        useState<Ressurs<OppgaverResponse>>(byggTomRessurs());
    const [laster, settLaster] = useState<boolean>(false);
    const [lasterOppgaveRequestFraLocaleStorage, settLasterOppgaveRequestFraLocaleStorage] =
        useState<boolean>(true);
    const [feilmeldingHåndterOppgave, settFeilmeldingHåndterOppgave] =
        useState<FeilmeldingHåndterOppgave>();

    const [oppgaveRequest, settOppgaveRequest] = useState<OppgaveRequest>(defaultOppgaveRequest);
    const [viserOppgaverPåVent, settViserOppgaverPåVent] = useState(false);
    const sistInitialisert = useRef<string | undefined>(undefined);

    const hentOppgaver = useCallback(
        (data: OppgaveRequest) => {
            settOppgaveRessurs(byggHenterRessurs());
            request<OppgaverResponse, OppgaveRequest>(`/api/sak/oppgave/soek`, 'POST', data).then(
                (response) => {
                    if (response.status === RessursStatus.SUKSESS) {
                        settViserOppgaverPåVent(data.oppgaverPåVent);
                    }
                    settOppgaveRessurs(response);
                }
            );
        },
        [request]
    );

    useEffect(() => {
        const initialiseringsnøkkel = `${saksbehandler.navIdent}:${appEnv.unleashEnv}`;
        if (sistInitialisert.current === initialiseringsnøkkel) {
            return;
        }

        sistInitialisert.current = initialiseringsnøkkel;
        const lagretFiltrering = hentLagretOppgaveRequest(appEnv, saksbehandler);
        settOppgaveRequest(lagretFiltrering);
        settLasterOppgaveRequestFraLocaleStorage(false);
        hentOppgaver(lagretFiltrering);
    }, [hentOppgaver, saksbehandler, appEnv]);

    const oppdaterOppgaveEtterOppdatering = (oppdatertOppgave: Oppgave) => {
        settOppgaveRessurs((prevState) =>
            oppdaterOppgaveIOppgaveResponse(prevState, oppdatertOppgave)
        );
    };

    return {
        laster,
        settLaster,
        oppgaveRessurs,
        hentOppgaver,
        feilmeldingHåndterOppgave,
        settFeilmeldingHåndterOppgave,
        oppdaterOppgaveEtterOppdatering,
        lasterOppgaveRequestFraLocaleStorage,
        oppgaveRequest,
        settOppgaveRequest,
        viserOppgaverPåVent,
    };
});
