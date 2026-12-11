import React, { FC, useId } from 'react';

import { HouseIcon } from '@navikt/aksel-icons';
import { BodyShort, Box, Heading, HGrid, HStack, Table, VStack } from '@navikt/ds-react';

import {
    TableDataCellSmall,
    TableHeaderCellSmall,
} from '../../../../../../komponenter/TabellSmall';
import {
    BeregningsgrunnlagPrivatBilROAH,
    BeregningsresultatPeriodeMidlertidigBosted,
    BeregningsresultatROAH,
} from '../../../../../../typer/vedtak/vedtakReiseOppstartAvslutningHjemreise';
import { formaterIsoDato, formaterIsoPeriode } from '../../../../../../utils/dato';
import { tallMedTusenSkille } from '../../../../../../utils/fomatering';
import { kronerMedTusenSkilleEllerStrek } from '../../../../../../utils/tekstformatering';
import {
    typeReiseformålTilTekst,
    typeReiseOppstartAvslutningHjemreiseTilTekst,
} from '../../../../Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';

interface Props {
    beregningsresultat?: BeregningsresultatROAH;
}

export const Beregningsresultat: FC<Props> = ({ beregningsresultat }) => (
    <VStack gap="space-48">
        {beregningsresultat &&
            (beregningsresultat.perioder?.length ? (
                beregningsresultat.perioder.map((periode) => (
                    <BeregningsresultatMidlertidigBosted
                        key={`${periode.fom}-${periode.tom}-${periode.adresseOriginaltBosted}-${periode.adresseMidlertidigBosted}-${periode.reiser[0]?.reiseId ?? ''}`}
                        periode={periode}
                    />
                ))
            ) : (
                <BodyShort>Ingen reiser å vise</BodyShort>
            ))}
    </VStack>
);

const BeregningsresultatMidlertidigBosted: FC<{
    periode: BeregningsresultatPeriodeMidlertidigBosted;
}> = ({ periode }) => {
    const headingId = useId();

    return (
        <VStack>
            <Heading spacing size="xsmall" level="4" id={headingId}>
                Beregningsresultat for reiser i perioden{' '}
                {formaterIsoPeriode(periode.fom, periode.tom)}
            </Heading>
            <VStack gap="space-8" marginBlock="space-0 space-16">
                <HStack gap="space-8" align="center">
                    <HouseIcon aria-hidden="true" />
                    <BodyShort size="small">
                        Opprinnelig adresse: {periode.adresseOriginaltBosted || '-'}
                    </BodyShort>
                </HStack>
                <HStack gap="space-8" align="center">
                    <HouseIcon aria-hidden="true" />
                    <BodyShort size="small">
                        Midlertidig adresse: {periode.adresseMidlertidigBosted || '-'}
                    </BodyShort>
                </HStack>
            </VStack>

            <Box
                as="section"
                style={{ overflowX: 'auto' }}
                tabIndex={0}
                aria-labelledby={headingId}
            >
                <Table aria-labelledby={headingId}>
                    <Table.Header>
                        <Table.Row>
                            <TableHeaderCellSmall scope="col">Periode</TableHeaderCellSmall>
                            <TableHeaderCellSmall scope="col">Reiseformål</TableHeaderCellSmall>
                            <TableHeaderCellSmall scope="col">Reisemåte</TableHeaderCellSmall>
                            <TableHeaderCellSmall scope="col">Sats</TableHeaderCellSmall>
                            <TableHeaderCellSmall scope="col">
                                Total reiseavstand
                            </TableHeaderCellSmall>
                            <TableHeaderCellSmall scope="col">Ekstrakostnader</TableHeaderCellSmall>
                            <TableHeaderCellSmall scope="col" align="right">
                                Stønadsbeløp
                            </TableHeaderCellSmall>
                            <TableHeaderCellSmall
                                scope="col"
                                style={{ paddingInlineStart: 'var(--ax-space-16)' }}
                            >
                                Kommentar
                            </TableHeaderCellSmall>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {periode.reiser.map(({ reiseId, grunnlag, beløp }) => {
                            const { fom, tom, typeReiseformål, transportmiddel } = grunnlag;
                            const bil =
                                grunnlag.transportmiddel === 'PRIVAT_BIL' ? grunnlag : undefined;
                            const sats = tallMedTusenSkille(bil?.sats);
                            const avstand = tallMedTusenSkille(bil?.totalReiseavstand);

                            return (
                                <Table.Row key={`${reiseId}-${fom}-${tom}-${transportmiddel}`}>
                                    <TableDataCellSmall>
                                        {typeReiseformål === 'HJEMREISE'
                                            ? formaterIsoPeriode(fom, tom)
                                            : formaterIsoDato(fom)}
                                    </TableDataCellSmall>
                                    <TableDataCellSmall>
                                        {typeReiseformålTilTekst[typeReiseformål]}
                                    </TableDataCellSmall>
                                    <TableDataCellSmall>
                                        {
                                            typeReiseOppstartAvslutningHjemreiseTilTekst[
                                                transportmiddel
                                            ]
                                        }
                                    </TableDataCellSmall>
                                    <TableDataCellSmall>
                                        {sats ? `${sats} kr/km` : '-'}
                                    </TableDataCellSmall>
                                    <TableDataCellSmall>
                                        {avstand ? `${avstand} km` : '-'}
                                    </TableDataCellSmall>
                                    <TableDataCellSmall>
                                        <Ekstrakostnader kostnader={bil?.ekstrakostnader} />
                                    </TableDataCellSmall>
                                    <TableDataCellSmall align="right">
                                        {kronerMedTusenSkilleEllerStrek(beløp)}
                                    </TableDataCellSmall>
                                    <TableDataCellSmall
                                        style={{
                                            paddingInlineStart: 'var(--ax-space-16)',
                                            whiteSpace: 'pre-wrap',
                                        }}
                                    >
                                        {grunnlag.begrunnelse?.trim() || '-'}
                                    </TableDataCellSmall>
                                </Table.Row>
                            );
                        })}
                    </Table.Body>
                </Table>
            </Box>
        </VStack>
    );
};

const Ekstrakostnader: FC<{ kostnader?: BeregningsgrunnlagPrivatBilROAH['ekstrakostnader'] }> = ({
    kostnader,
}) => {
    const kostnadslinjer = [
        { navn: 'Bompenger', beløp: kostnader?.bompenger },
        { navn: 'Fergekostnad', beløp: kostnader?.fergekostnad },
        { navn: 'Parkering', beløp: kostnader?.parkering },
        { navn: 'Piggdekkavgift', beløp: kostnader?.piggdekkavgift },
    ].filter(({ beløp }) => beløp != null);

    return kostnadslinjer.length ? (
        <HGrid columns="1fr auto" gap="space-0 space-4">
            {kostnadslinjer.map(({ navn, beløp }) => (
                <React.Fragment key={navn}>
                    <BodyShort size="small">{navn}</BodyShort>
                    <BodyShort size="small" align="end">
                        {kronerMedTusenSkilleEllerStrek(beløp ?? undefined)}
                    </BodyShort>
                </React.Fragment>
            ))}
        </HGrid>
    ) : (
        '-'
    );
};
