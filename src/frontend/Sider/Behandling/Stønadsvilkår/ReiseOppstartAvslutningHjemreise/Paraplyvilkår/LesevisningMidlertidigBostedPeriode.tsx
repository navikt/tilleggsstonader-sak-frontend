import React, { FC, Fragment } from 'react';

import { Bleed, BodyShort, Box, Heading, HGrid, HStack, Label, VStack } from '@navikt/ds-react';

import { AntallHjemreiser } from './AntallHjemreiser';
import begrunnelseStyles from '../../../../../komponenter/Begrunnelse.module.css';
import { Skillelinje } from '../../../../../komponenter/Skillelinje';
import { formaterNullableIsoDato } from '../../../../../utils/dato';
import { svarIdTilTekst } from '../../../Vilkårvurdering/tekster';
import { TypeTagForResultat } from '../../Felles/Lesevisning/TypeTagForResultat';
import {
    RegelIdROAH,
    regelIdTilSpørsmålROAH,
} from '../typer/regelstrukturReiseOppstartAvslutningHjemreise';
import { ParaplyvilkårReiseOppstartAvslutningHjemreise } from '../typer/vilkårReiseOppstartAvslutningHjemreise';

export const LesevisningMidlertidigBostedPeriode: FC<{
    vilkår: ParaplyvilkårReiseOppstartAvslutningHjemreise;
}> = ({ vilkår }) => {
    const besvarteVurderinger = vilkår.delvilkårsett
        .flatMap((delvilkår) => delvilkår.vurderinger)
        .flatMap(({ svar, ...vurdering }) => (svar == null ? [] : [{ ...vurdering, svar }]));

    return (
        <VStack gap="space-16">
            <HStack justify="space-between" gap="space-32">
                <HStack gap="space-32">
                    <div>
                        <BodyShort size="small">Fra</BodyShort>
                        <Label size="small">{formaterNullableIsoDato(vilkår.fom) ?? '-'}</Label>
                    </div>
                    <div>
                        <BodyShort size="small">Til</BodyShort>
                        <Label size="small">{formaterNullableIsoDato(vilkår.tom) ?? '-'}</Label>
                    </div>
                    <div>
                        <BodyShort size="small">Fra adresse</BodyShort>
                        <Label size="small">{vilkår.fakta.fraAdresse || '-'}</Label>
                    </div>
                    <div>
                        <BodyShort size="small">Til adresse</BodyShort>
                        <Label size="small">{vilkår.fakta.tilAdresse || '-'}</Label>
                    </div>
                </HStack>
                <AntallHjemreiser paraplyvilkår={vilkår} />
            </HStack>
            <Bleed marginInline="space-16 space-64">
                <Skillelinje utenMargin />
            </Bleed>
            {(besvarteVurderinger.length > 0 ||
                vilkår.fakta.antallHjemreiserOrdinærKvote != null) && (
                <div>
                    <Heading level="5" size="xsmall" spacing>
                        Vurderinger
                    </Heading>
                    <Box background="neutral-soft" padding="space-16">
                        <HGrid
                            gap="space-20 space-24"
                            columns="minmax(100px, max-content) 1fr"
                            height="fit-content"
                        >
                            {besvarteVurderinger.map((vurdering) => (
                                <Fragment key={vurdering.regelId}>
                                    <VStack gap="space-2">
                                        <BodyShort size="small" weight="semibold">
                                            {
                                                regelIdTilSpørsmålROAH[
                                                    vurdering.regelId as RegelIdROAH
                                                ]
                                            }
                                        </BodyShort>
                                        <BodyShort size="small">
                                            {svarIdTilTekst[vurdering.svar] ?? vurdering.svar}
                                        </BodyShort>
                                    </VStack>
                                    <BodyShort
                                        size="small"
                                        className={begrunnelseStyles.bevarLinjeskift}
                                    >
                                        {vurdering.begrunnelse}
                                    </BodyShort>
                                </Fragment>
                            ))}
                            {vilkår.fakta.antallHjemreiserOrdinærKvote != null && (
                                <Fragment>
                                    <VStack gap="space-2">
                                        <BodyShort size="small" weight="semibold">
                                            Antall hjemreiser innenfor ordinær kvote
                                        </BodyShort>
                                        <BodyShort size="small">
                                            {vilkår.fakta.antallHjemreiserOrdinærKvote}
                                        </BodyShort>
                                    </VStack>
                                    {vilkår.fakta.begrunnelseAntallHjemreiser && (
                                        <BodyShort
                                            size="small"
                                            className={begrunnelseStyles.bevarLinjeskift}
                                        >
                                            {vilkår.fakta.begrunnelseAntallHjemreiser}
                                        </BodyShort>
                                    )}
                                </Fragment>
                            )}
                        </HGrid>
                    </Box>
                </div>
            )}
            <TypeTagForResultat resultat={vilkår.resultat} style={{ alignSelf: 'start' }} />
        </VStack>
    );
};
