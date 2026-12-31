import React, { FC, useState } from 'react';

import { BodyShort, Heading, HStack, Switch, Table, VStack } from '@navikt/ds-react';

import {
    TableDataCellSmall,
    TableHeaderCellSmall,
} from '../../../../../../komponenter/TabellSmall';
import { BeregningsresultatPiggdekk } from '../../../../../../typer/vedtak/vedtakDagligReise';
import { formaterIsoDato, formaterIsoPeriode } from '../../../../../../utils/dato';
import { kronerMedTusenSkilleEllerStrek } from '../../../../../../utils/tekstformatering';
import { oblatTypeTilTekst } from '../../../../Stønadsvilkår/DagligReise/Piggdekkavgift/typer';

interface Props {
    beregningsresultat: BeregningsresultatPiggdekk;
}

export const BeregningPiggdekkavgift: FC<Props> = ({ beregningsresultat }) => {
    const [visTidligereUtbetalinger, setVisTidligereUtbetalinger] = useState(false);

    const harUtbetalingerFraTidligereVedtak = beregningsresultat.piggdekkavgifter.some(
        (piggdekkavgift) => piggdekkavgift.fraTidligereVedtak
    );
    const piggdekkavgifter = beregningsresultat.piggdekkavgifter.filter(
        (piggdekkavgift) => visTidligereUtbetalinger || !piggdekkavgift.fraTidligereVedtak
    );

    return (
        <VStack gap="space-8">
            <HStack justify="space-between">
                <Heading size="xsmall" level="4">
                    Piggdekkavgift
                </Heading>
                {harUtbetalingerFraTidligereVedtak && (
                    <Switch
                        position="left"
                        size="small"
                        checked={visTidligereUtbetalinger}
                        onChange={() => setVisTidligereUtbetalinger((prev) => !prev)}
                    >
                        Vis tidligere utbetalinger
                    </Switch>
                )}
            </HStack>
            {piggdekkavgifter.length === 0 ? (
                <BodyShort size="small">Ingen nye piggdekkavgifter</BodyShort>
            ) : (
                <Table size="small">
                    <Table.Header>
                        <Table.Row>
                            <TableHeaderCellSmall>Reise</TableHeaderCellSmall>
                            <TableHeaderCellSmall>Periode</TableHeaderCellSmall>
                            <TableHeaderCellSmall>Type oblat</TableHeaderCellSmall>
                            <TableHeaderCellSmall>Utbetalingsdato</TableHeaderCellSmall>
                            <TableHeaderCellSmall>Beløp</TableHeaderCellSmall>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {piggdekkavgifter.map((piggdekkavgift, index) => (
                            <Table.Row
                                key={`${piggdekkavgift.reiseId}-${piggdekkavgift.fom}-${index}`}
                            >
                                <TableDataCellSmall>
                                    {piggdekkavgift.adresse ?? '-'}
                                </TableDataCellSmall>
                                <TableDataCellSmall>
                                    {formaterIsoPeriode(piggdekkavgift.fom, piggdekkavgift.tom)}
                                </TableDataCellSmall>
                                <TableDataCellSmall>
                                    {oblatTypeTilTekst[piggdekkavgift.typeOblat]}
                                </TableDataCellSmall>
                                <TableDataCellSmall>
                                    {formaterIsoDato(piggdekkavgift.utbetalingsdato)}
                                </TableDataCellSmall>
                                <TableDataCellSmall>
                                    {kronerMedTusenSkilleEllerStrek(piggdekkavgift.beløp)}
                                </TableDataCellSmall>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table>
            )}
        </VStack>
    );
};
