import { useCallback, useEffect, useRef, useState } from 'react';

import { useFlag } from '@unleash/proxy-client-react';
import constate from 'constate';

import { useApp } from './AppContext';
import { FeilmeldingHåndterOppgave } from '../Sider/Oppgavebenk/FeilmeldingHåndterOppgaveModal';
import { hentLagretOppgaveRequest } from '../Sider/Oppgavebenk/filter/oppgavefilterStorage';
import { defaultOppgaveRequest } from '../Sider/Oppgavebenk/oppgaverequestUtil';
import { oppdaterOppgaveIOppgaveResponse } from '../Sider/Oppgavebenk/oppgaveutils';
import {
    Behandlingstema,
    Oppgave,
    OppgaveRequest,
    OppgaverResponse,
} from '../Sider/Oppgavebenk/typer/oppgave';
import { byggHenterRessurs, byggTomRessurs, Ressurs, RessursStatus } from '../typer/ressurs';
import { Toggle } from '../utils/toggles';

export const [OppgaveProvider, useOppgave] = constate(() => {
    const { request, saksbehandler, appEnv } = useApp();
    const visReiseArbeidToggle = useFlag(Toggle.VIS_REISE_ARBEID);
    const visReiseArbeid = appEnv.unleashEnv !== 'production' && visReiseArbeidToggle;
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

    const fjernSkjultBehandlingstema = useCallback(
        (data: OppgaveRequest): OppgaveRequest =>
            !visReiseArbeid && data.behandlingstema === Behandlingstema.REISE_ARBEID
                ? { ...data, behandlingstema: undefined, offset: 0 }
                : data,
        [visReiseArbeid]
    );

    const hentOppgaver = useCallback(
        (data: OppgaveRequest) => {
            settOppgaveRessurs(byggHenterRessurs());
            request<OppgaverResponse, OppgaveRequest>(
                `/api/sak/oppgave/soek`,
                'POST',
                fjernSkjultBehandlingstema(data)
            ).then((response) => {
                if (response.status === RessursStatus.SUKSESS) {
                    settViserOppgaverPåVent(data.oppgaverPåVent);
                }
                settOppgaveRessurs(response);
            });
        },
        [request, fjernSkjultBehandlingstema]
    );

    useEffect(() => {
        const initialiseringsnøkkel = `${saksbehandler.navIdent}:${appEnv.unleashEnv}`;
        if (sistInitialisert.current === initialiseringsnøkkel) {
            return;
        }

        sistInitialisert.current = initialiseringsnøkkel;
        const lagretFiltrering = fjernSkjultBehandlingstema(
            hentLagretOppgaveRequest(appEnv, saksbehandler)
        );
        settOppgaveRequest(lagretFiltrering);
        settLasterOppgaveRequestFraLocaleStorage(false);
        hentOppgaver(lagretFiltrering);
    }, [hentOppgaver, saksbehandler, appEnv, fjernSkjultBehandlingstema]);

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
        oppgaveRequest: fjernSkjultBehandlingstema(oppgaveRequest),
        settOppgaveRequest,
        viserOppgaverPåVent,
        visReiseArbeid,
    };
});
