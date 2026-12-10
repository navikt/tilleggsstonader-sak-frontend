import React, { FormEvent, useCallback, useRef, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { Alert, Button, Popover, Search, VStack } from '@navikt/ds-react';

import styles from './PersonSøk.module.css';
import { useApp } from '../context/AppContext';
import { RessursFeilet, RessursStatus, RessursSuksess } from '../typer/ressurs';
import { Feil, lagFeilmelding } from './Feil/feilmeldingUtils';

export type Søkeresultat = {
    personIdent: string;
    visningsnavn: string;
    fagsakPersonId?: string;
};

const erPositivtTall = (verdi: string) => /^\d+$/.test(verdi) && Number(verdi) !== 0;

const PersonSøk: React.FC = () => {
    const { request } = useApp();
    const navigate = useNavigate();
    const søkRef = useRef<HTMLDivElement>(null);
    const [søkestreng, settSøkestreng] = useState<string>();
    const [søkeresultat, settSøkeresultat] = useState<
        RessursFeilet | RessursSuksess<Søkeresultat>
    >();
    const [feilmelding, settFeilmelding] = useState<Feil>();

    const [oppretterFaksakPerson, settOppretterFaksakPerson] = useState<boolean>(false);

    const nullstillSøkefelt = () => {
        settSøkeresultat(undefined);
        settSøkestreng('');
        if (søkRef.current) {
            søkRef.current.blur();
        }
    };

    const søkPerson = useCallback(
        (personIdent: string) => {
            request<Søkeresultat, { personIdent: string }>(`/api/sak/sok/person`, 'POST', {
                personIdent: personIdent,
            }).then((resultat) => {
                if (resultat.status === RessursStatus.SUKSESS && resultat.data.fagsakPersonId) {
                    nullstillSøkefelt();
                    navigate(`/person/${resultat.data.fagsakPersonId}`);
                } else {
                    settSøkeresultat(resultat);
                }
            });
        },
        [navigate, request]
    );

    const søkPersonEksternFagsakId = useCallback(
        (eksternFagsakId: string) => {
            request<Søkeresultat, null>(
                `/api/sak/sok/person/fagsak-ekstern/${eksternFagsakId}`
            ).then((resultat) => {
                if (resultat.status === RessursStatus.SUKSESS) {
                    nullstillSøkefelt();
                    navigate(`/person/${resultat.data.fagsakPersonId}`);
                } else {
                    settSøkeresultat(resultat);
                }
            });
        },
        [navigate, request]
    );

    const søk = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!søkestreng) return;
        if (erPositivtTall(søkestreng) && søkestreng.length !== 11) {
            if (søkestreng.length > 11) {
                settFeilmelding(lagFeilmelding('For mange siffer i søk'));
            } else {
                søkPersonEksternFagsakId(søkestreng);
            }
        } else {
            søkPerson(søkestreng);
        }
    };

    const opprettFagsakPerson = () => {
        if (!søkestreng) return;
        settOppretterFaksakPerson(true);

        request<string, { ident: string }>(`/api/sak/fagsak-person`, 'POST', {
            ident: søkestreng,
        }).then((resultat) => {
            if (resultat.status === RessursStatus.SUKSESS) {
                nullstillSøkefelt();
                navigate(`/person/${resultat.data}`);
            } else {
                settSøkeresultat(resultat);
            }

            settOppretterFaksakPerson(false);
        });
    };

    return (
        <div className={styles.container}>
            <form autoComplete="off" role="search" onSubmit={søk}>
                <Search
                    variant="simple"
                    label="Søk etter fagsak for en person"
                    name="søk"
                    onChange={settSøkestreng}
                    value={søkestreng}
                    ref={søkRef}
                    size="small"
                    autoComplete="off"
                />
            </form>
            <Popover
                anchorEl={søkRef.current}
                open={søkeresultat !== undefined || feilmelding !== undefined}
                onClose={() => {
                    settSøkeresultat(undefined);
                    settFeilmelding(undefined);
                }}
                placement="bottom"
            >
                <Popover.Content
                    style={{
                        padding: '0px',
                    }}
                >
                    {feilmelding && (
                        <Alert className={styles.alertMedFastBredde} variant="error">
                            {feilmelding?.feilmelding}
                        </Alert>
                    )}
                    {søkeresultat && søkeresultat.status === RessursStatus.SUKSESS && (
                        <Alert className={styles.alertMedFastBredde} variant="info">
                            <VStack>
                                <span>Personen finnes i Arena</span>
                                <Button
                                    size={'small'}
                                    onClick={opprettFagsakPerson}
                                    loading={oppretterFaksakPerson}
                                >
                                    Opprett personen
                                </Button>
                            </VStack>
                        </Alert>
                    )}
                    {søkeresultat && søkeresultat.status !== RessursStatus.SUKSESS && (
                        <Alert className={styles.alertMedFastBredde} variant="error">
                            {søkeresultat.frontendFeilmelding}
                        </Alert>
                    )}
                </Popover.Content>
            </Popover>
        </div>
    );
};

export default PersonSøk;
