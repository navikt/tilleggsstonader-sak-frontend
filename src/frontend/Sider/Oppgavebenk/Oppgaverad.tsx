import React, { useState } from 'react';

import { ChatElipsisIcon } from '@navikt/aksel-icons';
import { Button, CopyButton, HStack, Popover, Table, Tag } from '@navikt/ds-react';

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

    const [anker, settAnker] = useState<Element | null>(null);

    const togglePopover = (element: React.MouseEvent<HTMLElement>) => {
        settAnker(anker ? null : element.currentTarget);
    };

    const folkeregistrertIdent = utledetFolkeregisterIdent(oppgave);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [openState, setOpenState] = useState(false);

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
            <Table.DataCell onMouseEnter={togglePopover} onMouseLeave={togglePopover}>
                {formaterNullableIsoDato(oppgave.opprettetTidspunkt)}
                <Popover
                    id={`registreringstidspunkt-for-oppgave-${oppgave.id}`}
                    anchorEl={anker}
                    open={!!anker}
                    onClose={() => settAnker(null)}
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
                    <HStack align="center" gap="space-8">
                        {oppgave.venterPå?.map((årsak) => årsakTilTekst[årsak]).join(', ')}
                        {oppgave.sattPåventKommentar && (
                            <>
                                <Button
                                    ref={setAnchorEl}
                                    onClick={() => setOpenState(!openState)}
                                    aria-expanded={openState}
                                    aria-controls={openState ? popoverId : undefined}
                                    variant="tertiary"
                                    icon={
                                        <ChatElipsisIcon title="Vis kommentar" fontSize="1.5rem" />
                                    }
                                    size="xsmall"
                                />

                                <Popover
                                    open={openState}
                                    onClose={() => setOpenState(false)}
                                    anchorEl={anchorEl}
                                    id={popoverId}
                                >
                                    <Popover.Content>{oppgave.sattPåventKommentar}</Popover.Content>
                                </Popover>
                            </>
                        )}
                    </HStack>
                </Table.DataCell>
            )}
            {oppgaveRequest.oppgaverPåVent && (
                <Table.DataCell>
                    {oppgave.sattPåVentAv === 'VL' ? 'TS-sak' : oppgave.sattPåVentAv}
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
