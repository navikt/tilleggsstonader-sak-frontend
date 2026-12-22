import React, { FC } from 'react';

import { Bleed, BodyShort, Box, Heading, HStack, Label, VStack } from '@navikt/ds-react';

import { AntallHjemreiser } from './AntallHjemreiser';
import { Skillelinje } from '../../../../../komponenter/Skillelinje';
import { formaterNullableIsoDato } from '../../../../../utils/dato';
import { svarIdTilTekst } from '../../../Vilkårvurdering/tekster';
import { TypeTagForResultat } from '../../Felles/Lesevisning/TypeTagForResultat';
import { VurderingRad, Vurderingsgrid } from '../../Felles/Lesevisning/Vurderingsgrid';
import { RegelIdROAH, regelIdTilSpørsmålROAH } from '../typer/regelstrukturROAH';
import { VilkårMidlertidigBosted } from '../typer/vilkårROAH';

export const LesevisningMidlertidigBostedPeriode: FC<{
    vilkår: VilkårMidlertidigBosted;
}> = ({ vilkår }) => {
    const vurderinger = vilkår.delvilkårsett.flatMap((delvilkår) => delvilkår.vurderinger);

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

            <div>
                <Heading level="5" size="xsmall" spacing>
                    Vurderinger
                </Heading>
                <Box background="neutral-soft" padding="space-16">
                    <Vurderingsgrid>
                        {vurderinger.map((vurdering) =>
                            vurdering.svar ? (
                                <VurderingRad
                                    key={vurdering.regelId}
                                    spørsmål={
                                        regelIdTilSpørsmålROAH[vurdering.regelId as RegelIdROAH]
                                    }
                                    svar={svarIdTilTekst[vurdering.svar] ?? vurdering.svar}
                                    begrunnelse={vurdering.begrunnelse}
                                />
                            ) : null
                        )}
                        {vilkår.fakta.antallHjemreiserOrdinærKvote != null && (
                            <VurderingRad
                                spørsmål="Antall hjemreiser innenfor ordinær kvote"
                                svar={vilkår.fakta.antallHjemreiserOrdinærKvote}
                                begrunnelse={vilkår.fakta.begrunnelseAntallHjemreiser}
                            />
                        )}
                    </Vurderingsgrid>
                </Box>
            </div>
            <TypeTagForResultat resultat={vilkår.resultat} style={{ alignSelf: 'start' }} />
        </VStack>
    );
};
