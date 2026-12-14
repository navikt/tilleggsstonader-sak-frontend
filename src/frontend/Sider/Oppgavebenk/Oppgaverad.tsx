import React, { useState } from 'react';

import { ChatElipsisIcon } from '@navikt/aksel-icons';
import { Button, CopyButton, HGrid, HStack, Popover, Table, Tag, VStack } from '@navikt/ds-react';

import Oppgaveknapp from './Oppgaveknapp';
import { utledetFolkeregisterIdent } from './Oppgavetabell';
import { skalViseKjørelisteTag, skalViseOpphørTag, utledTypeBehandling } from './oppgaveutils';
import { Oppgave } from './typer/oppgave';
import { oppgaveTypeTilTekst } from './typer/oppgavetema';
import { useApp } from '../../context/AppContext';
import { useOppgave } from '../../context/OppgaveContext';
import { årsakTilTekst } from '../../komponenter/SettPåVent/typer';
import { formaterNullableIsoDato, formaterNullableIsoDatoTid } from '../../utils/dato';
import { Saksbehandler } from '../../utils/saksbehandler';

const utledTildeltRessurs = (oppgave: Oppgave, saksbehandler: Saksbehandler) => {
    if (!oppgave.tilordnetRessurs) {
        return 'Ikke tildelt';
    } else if (oppgave.tilordnetRessurs === saksbehandler.navIdent) {
        return 'Meg';
    } else {
        return oppgave.tilordnetRessurs;
    }
};

const Oppgaverad: React.FC<{ oppgave: Oppgave }> = ({ oppgave }) => {
    const { saksbehandler } = useApp();
    const {
        settFeilmeldingHåndterOppgave,
        oppdaterOppgaveEtterOppdatering,
        laster,
        settLaster,
        oppgaveRequest,
    } = useOppgave();

    const [registreringstidspunktAnker, settRegistreringstidspunktAnker] = useState<Element | null>(
        null
    );

    const toggleRegistreringstidspunktPopover = (element: React.MouseEvent<HTMLElement>) => {
        settRegistreringstidspunktAnker(registreringstidspunktAnker ? null : element.currentTarget);
    };

    const folkeregistrertIdent = utledetFolkeregisterIdent(oppgave);
    const [kommentarAnker, settKommentarAnker] = useState<HTMLElement | null>(null);

    const popoverId = `venter-pa-kommentar-${oppgave.id}`;

    return (
        <Table.Row key={oppgave.id}>
            <Table.DataCell>
                <HStack gap={'space-8'} align={'center'}>
                    {oppgave.oppgavetype
                        ? oppgaveTypeTilTekst[oppgave.oppgavetype]
                        : 'Mangler oppgavetype'}
                    {skalViseOpphørTag(oppgave) && (
                        <Tag data-color="danger" variant={'outline'} size={'small'}>
                            Opphør
                        </Tag>
                    )}
                    {skalViseKjørelisteTag(oppgave) && (
                        <Tag data-color="info" variant={'outline'} size={'small'}>
                            Kjøreliste
                        </Tag>
                    )}
                </HStack>
            </Table.DataCell>
            <Table.DataCell>
                {utledTypeBehandling(oppgave.behandlingstype, oppgave.behandlingstema)}
            </Table.DataCell>
            <Table.DataCell
                onMouseEnter={toggleRegistreringstidspunktPopover}
                onMouseLeave={toggleRegistreringstidspunktPopover}
            >
                {formaterNullableIsoDato(oppgave.opprettetTidspunkt)}
                <Popover
                    id={`registreringstidspunkt-for-oppgave-${oppgave.id}`}
                    anchorEl={registreringstidspunktAnker}
                    open={!!registreringstidspunktAnker}
                    onClose={() => settRegistreringstidspunktAnker(null)}
                    placement={'right'}
                    tabIndex={-1}
                >
                    <Popover.Content>
                        Registreringstidspunkt:{' '}
                        {formaterNullableIsoDatoTid(oppgave.opprettetTidspunkt)}
                    </Popover.Content>
                </Popover>
            </Table.DataCell>
            <Table.DataCell>{formaterNullableIsoDato(oppgave.fristFerdigstillelse)}</Table.DataCell>
            <Table.DataCell>
                <HStack align="center" wrap={false}>
                    {folkeregistrertIdent}
                    <CopyButton size="small" copyText={folkeregistrertIdent} />
                </HStack>
            </Table.DataCell>
            <Table.DataCell>{oppgave.navn}</Table.DataCell>
            <Table.DataCell>{utledTildeltRessurs(oppgave, saksbehandler)}</Table.DataCell>
            {oppgaveRequest.oppgaverPåVent && (
                <Table.DataCell>
                    <HGrid columns="minmax(0, 1fr) auto" align="center" gap="space-8">
                        <VStack gap="space-4">
                            {oppgave.venterPå?.map((årsak) => (
                                <span key={årsak}>{årsakTilTekst[årsak]}</span>
                            ))}
                        </VStack>
                        {oppgave.sattPåventKommentar && (
                            <>
                                <Button
                                    onClick={(event) =>
                                        settKommentarAnker(
                                            kommentarAnker ? null : event.currentTarget
                                        )
                                    }
                                    aria-expanded={!!kommentarAnker}
                                    aria-controls={kommentarAnker ? popoverId : undefined}
                                    variant="tertiary"
                                    icon={
                                        <ChatElipsisIcon title="Vis kommentar" fontSize="1.5rem" />
                                    }
                                    size="xsmall"
                                />

                                <Popover
                                    open={!!kommentarAnker}
                                    onClose={() => settKommentarAnker(null)}
                                    anchorEl={kommentarAnker}
                                    id={popoverId}
                                >
                                    <Popover.Content>{oppgave.sattPåventKommentar}</Popover.Content>
                                </Popover>
                            </>
                        )}
                    </HGrid>
                </Table.DataCell>
            )}
            <Table.DataCell>
                <Oppgaveknapp
                    oppgave={oppgave}
                    oppdaterOppgaveEtterOppdatering={oppdaterOppgaveEtterOppdatering}
                    settFeilmelding={(feilmelding) => settFeilmeldingHåndterOppgave(feilmelding)}
                    laster={laster}
                    settLaster={settLaster}
                />
            </Table.DataCell>
        </Table.Row>
    );
};

export default Oppgaverad;
