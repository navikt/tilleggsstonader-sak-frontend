import React from 'react';

import { BodyShort, HStack, Pagination, Table } from '@navikt/ds-react';
import { SortState } from '@navikt/ds-react';

import Oppgaverad from './Oppgaverad';
import {
    defaultSortering,
    OPPGAVE_SIDE_STØRRELSE,
    utledAntallSider,
    utledSide,
} from './oppgaverequestUtil';
import styles from './Oppgavetabell.module.css';
import {
    Oppgave,
    OppgaveBrukerType,
    OppgaveOrderBy,
    OppgaveRequest,
    OppgaverResponse,
} from './typer/oppgave';
import { useOppgave } from '../../context/OppgaveContext';
import { ÅrsakSettPåVent } from '../../komponenter/SettPåVent/typer';
import { PartialRecord } from '../../typer/common';

interface Props {
    oppgaverResponse: OppgaverResponse;
}

const tabellHeaders: PartialRecord<keyof Oppgave, { tittel: string; orderBy?: OppgaveOrderBy }> = {
    oppgavetype: { tittel: 'Oppgavetype' },
    behandlingstema: { tittel: 'Stønad' },
    opprettetTidspunkt: { tittel: 'Opprettet', orderBy: 'OPPRETTET_TIDSPUNKT' },
    fristFerdigstillelse: { tittel: 'Frist', orderBy: 'FRIST' },
    bruker: { tittel: 'Ident' },
    navn: { tittel: 'Navn' },
    tilordnetRessurs: { tittel: 'Tildelt' },
    venterPå: { tittel: 'Venter på' },
    opprettetAv: { tittel: 'Satt på vent av' },
};

const orderByTilHeader: Record<OppgaveOrderBy, keyof Oppgave> = Object.entries(
    tabellHeaders
).reduce(
    (prev, [key, { orderBy }]) => ({
        ...prev,
        ...(orderBy ? { [orderBy]: key } : {}),
    }),
    {} as Record<OppgaveOrderBy, keyof Oppgave>
);

export const utledetFolkeregisterIdent = (oppgave: Oppgave) =>
    (oppgave.bruker?.type === OppgaveBrukerType.PERSON && oppgave.bruker.ident) || 'Ukjent ident';

const utledOrderByFraKey = (oppgaveKey: keyof Oppgave): OppgaveOrderBy =>
    tabellHeaders[oppgaveKey]?.orderBy ?? defaultSortering.orderBy;

const utledTabellSort = (oppgaveRequest: OppgaveRequest): SortState => ({
    orderBy: orderByTilHeader[oppgaveRequest.orderBy] ?? 'opprettetTidspunkt',
    direction: oppgaveRequest.order === 'ASC' ? 'ascending' : 'descending',
});

const Oppgavetabell: React.FC<Props> = ({ oppgaverResponse }) => {
    const {
        oppgaveRequest,
        settOppgaveRequest,
        hentOppgaver,
        inkluderOppgaverSomVenterPåAnnenBehandling,
    } = useOppgave();
    const side = utledSide(oppgaveRequest);
    const antallSider = utledAntallSider(oppgaverResponse);

    const oppdaterValgtSide = (valgtSide: number) => {
        const oppdatertOppgaveRequest: OppgaveRequest = {
            ...oppgaveRequest,
            offset: (valgtSide - 1) * OPPGAVE_SIDE_STØRRELSE,
        };
        settOppgaveRequest(oppdatertOppgaveRequest);
        hentOppgaver(oppdatertOppgaveRequest);
    };

    const oppdaterSortering = (orderKey: keyof Oppgave) => {
        const oppdatertOppgaveRequest: OppgaveRequest = {
            ...oppgaveRequest,
            orderBy: utledOrderByFraKey(orderKey),
            order: oppgaveRequest.order === 'ASC' ? 'DESC' : 'ASC',
            offset: 0,
        };
        settOppgaveRequest(oppdatertOppgaveRequest);
        hentOppgaver(oppdatertOppgaveRequest);
    };

    return (
        <>
            <Table
                className={styles.tabell}
                size="small"
                sort={utledTabellSort(oppgaveRequest)}
                onSortChange={(sortKey) => oppdaterSortering(sortKey as keyof Oppgave)}
                zebraStripes
            >
                <Table.Header>
                    <Table.Row>
                        {Object.entries(tabellHeaders)
                            .filter(
                                ([key]) =>
                                    oppgaveRequest.oppgaverPåVent ||
                                    (key !== 'venterPå' && key !== 'opprettetAv')
                            )
                            .map(([key, value], indeks) => (
                                <Table.ColumnHeader
                                    key={`${indeks}${key}`}
                                    sortKey={key}
                                    sortable={!!value.orderBy}
                                >
                                    {value.tittel}
                                </Table.ColumnHeader>
                            ))}
                        <Table.ColumnHeader /* Knapp */ />
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {oppgaverResponse.oppgaver
                        .filter(
                            (oppgave) =>
                                inkluderOppgaverSomVenterPåAnnenBehandling ||
                                !oppgave.venterPå?.includes(ÅrsakSettPåVent.ANNEN_BEHANDLING)
                        )
                        .map((oppgave) => (
                            <Oppgaverad key={oppgave.id} oppgave={oppgave} />
                        ))}
                </Table.Body>
            </Table>
            <HStack align="center" gap="space-56">
                {antallSider > 1 && (
                    <Pagination
                        page={side}
                        count={antallSider}
                        onPageChange={oppdaterValgtSide}
                        size="small"
                    />
                )}
                <BodyShort>Totalt {oppgaverResponse.antallTreffTotalt} treff</BodyShort>
            </HStack>
        </>
    );
};

export default Oppgavetabell;
