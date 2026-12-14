import React, { useEffect } from 'react';

import { Alert, Heading } from '@navikt/ds-react';

import { FagsakOversikt } from './FagsakOversikt';
import { useHentBehandlingsoversikt } from '../../../hooks/useHentBehandlingsoversikt';
import { useHentKlagebehandlinger } from '../../../hooks/useKlagebehandlinger';
import DataViewer from '../../../komponenter/DataViewer';
import { erFeilressurs, pakkUtHvisSuksess } from '../../../typer/ressurs';

export const Behandlingsoversikt: React.FC<{ fagsakPersonId: string }> = ({ fagsakPersonId }) => {
    const { hentBehandlingsoversikt, behandlingsoversikt } = useHentBehandlingsoversikt();
    const { hentKlagebehandlinger, klagebehandlinger } = useHentKlagebehandlinger();
    useEffect(() => {
        hentBehandlingsoversikt(fagsakPersonId);
        hentKlagebehandlinger(fagsakPersonId);
    }, [fagsakPersonId, hentBehandlingsoversikt, hentKlagebehandlinger]);

    const rekjørHentKlagebehandlinger = () => hentKlagebehandlinger(fagsakPersonId);
    const rekjørHentBehandlinger = () => hentBehandlingsoversikt(fagsakPersonId);

    const utpakkedeKlagebehandlinger = pakkUtHvisSuksess(klagebehandlinger);

    return (
        <>
            <Heading size="small">Behandlinger i TS-sak</Heading>
            <DataViewer type={'behandlingsoversikt'} response={{ behandlingsoversikt }}>
                {({ behandlingsoversikt }) => (
                    <>
                        {behandlingsoversikt.tilsynBarn && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.tilsynBarn}
                                klagebehandlinger={utpakkedeKlagebehandlinger?.tilsynBarn ?? []}
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSO"
                            />
                        )}
                        {behandlingsoversikt.læremidler && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.læremidler}
                                klagebehandlinger={utpakkedeKlagebehandlinger?.læremidler ?? []}
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSO"
                            />
                        )}
                        {behandlingsoversikt.boutgifter && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.boutgifter}
                                klagebehandlinger={utpakkedeKlagebehandlinger?.boutgifter ?? []}
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSO"
                            />
                        )}
                        {behandlingsoversikt.dagligReiseTso && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.dagligReiseTso}
                                klagebehandlinger={utpakkedeKlagebehandlinger?.dagligReiseTso ?? []}
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSO"
                                visKjørelisteDetaljerSwitch={true}
                            />
                        )}
                        {behandlingsoversikt.dagligReiseTsr && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.dagligReiseTsr}
                                klagebehandlinger={utpakkedeKlagebehandlinger?.dagligReiseTsr ?? []}
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSR"
                                visKjørelisteDetaljerSwitch={true}
                            />
                        )}
                        {behandlingsoversikt.reiseTilSamlingTso && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.reiseTilSamlingTso}
                                klagebehandlinger={
                                    utpakkedeKlagebehandlinger?.reiseTilSamlingTso ?? []
                                }
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSO"
                            />
                        )}
                        {behandlingsoversikt.reiseTilSamlingTsr && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.reiseTilSamlingTsr}
                                klagebehandlinger={
                                    utpakkedeKlagebehandlinger?.reiseTilSamlingTsr ?? []
                                }
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSR"
                            />
                        )}
                        {behandlingsoversikt.reiseOppstartAvslutningHjemreiseTso && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={
                                    behandlingsoversikt.reiseOppstartAvslutningHjemreiseTso
                                }
                                klagebehandlinger={
                                    utpakkedeKlagebehandlinger?.reiseOppstartAvslutningHjemreiseTso ??
                                    []
                                }
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSO"
                            />
                        )}
                        {behandlingsoversikt.reiseOppstartAvslutningHjemreiseTsr && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={
                                    behandlingsoversikt.reiseOppstartAvslutningHjemreiseTsr
                                }
                                klagebehandlinger={
                                    utpakkedeKlagebehandlinger?.reiseOppstartAvslutningHjemreiseTsr ??
                                    []
                                }
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSR"
                            />
                        )}
                        {behandlingsoversikt.flyttingTso && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.flyttingTso}
                                klagebehandlinger={utpakkedeKlagebehandlinger?.flyttingTso ?? []}
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSO"
                            />
                        )}
                        {behandlingsoversikt.flyttingTsr && (
                            <FagsakOversikt
                                fagsakMedBehandlinger={behandlingsoversikt.flyttingTsr}
                                klagebehandlinger={utpakkedeKlagebehandlinger?.flyttingTsr ?? []}
                                hentBehandlinger={rekjørHentBehandlinger}
                                hentKlagebehandlinger={rekjørHentKlagebehandlinger}
                                gjelderTema="TSR"
                            />
                        )}
                    </>
                )}
            </DataViewer>
            {erFeilressurs(klagebehandlinger) && (
                <Alert variant="error">
                    Kunne ikke hente klagesaker. {klagebehandlinger.frontendFeilmelding}
                </Alert>
            )}
        </>
    );
};
