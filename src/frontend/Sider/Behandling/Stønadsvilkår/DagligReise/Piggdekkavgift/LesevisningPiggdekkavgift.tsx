import React, { FC } from 'react';

import { PencilIcon } from '@navikt/aksel-icons';
import { BodyShort, HStack, Label, Tag, VStack } from '@navikt/ds-react';

import styles from './Piggdekkavgift.module.css';
import {
    finnBegrunnelseNødvendigeUtgifter,
    oblatTypeTilTekst,
    VilkårDagligReisePiggdekk,
} from './typer';
import SmallButton from '../../../../../komponenter/Knapper/SmallButton';
import { ResultatOgStatusKort } from '../../../../../komponenter/ResultatOgStatusKort/ResultatOgStatusKort';
import { Skillelinje } from '../../../../../komponenter/Skillelinje';
import { formaterIsoPeriode } from '../../../../../utils/dato';
import { formaterTallMedTusenSkilleEllerStrek } from '../../../../../utils/fomatering';
import {
    AktivitetType,
    AktivitetTypeTilTekst,
} from '../../../Inngangsvilkår/typer/vilkårperiode/aktivitet';
import { Fritekstfelt } from '../../Felles/Lesevisning/Fakta';
import { VurderingRad, Vurderingsgrid } from '../../Felles/Lesevisning/Vurderingsgrid';

interface Props {
    vilkår: VilkårDagligReisePiggdekk;
    skalViseRedigeringsknapp: boolean;
    startRedigering: () => void;
    feilmeldingRedigering?: string;
    nullstillFeilmeldingRedigering: () => void;
}

export const LesevisningPiggdekkavgift: FC<Props> = ({
    vilkår,
    skalViseRedigeringsknapp,
    startRedigering,
    feilmeldingRedigering,
    nullstillFeilmeldingRedigering,
}) => {
    const { fakta } = vilkår;
    const aktivitetType = fakta?.aktivitetType;
    return (
        <ResultatOgStatusKort
            periode={vilkår}
            footer={
                <HStack
                    justify="space-between"
                    paddingInline="space-16"
                    paddingBlock="space-0 space-16"
                >
                    <Tag size="small">Piggdekkavgift</Tag>
                    <HStack gap="space-8">
                        {skalViseRedigeringsknapp && (
                            <SmallButton
                                variant="tertiary"
                                icon={<PencilIcon />}
                                onClick={() => {
                                    nullstillFeilmeldingRedigering();
                                    startRedigering();
                                }}
                            />
                        )}
                    </HStack>
                </HStack>
            }
        >
            <VStack>
                <HStack gap="space-32" wrap={false} marginBlock="space-0 space-12">
                    <VStack gap="space-2">
                        <BodyShort size="small">Periode</BodyShort>
                        <Label size="small">{formaterIsoPeriode(vilkår.fom, vilkår.tom)}</Label>
                    </VStack>
                    <VStack gap="space-2">
                        <BodyShort size="small">Aktivitet</BodyShort>
                        <Label size="small">
                            {!fakta
                                ? '-'
                                : aktivitetType
                                  ? (AktivitetTypeTilTekst[aktivitetType as AktivitetType] ??
                                    aktivitetType)
                                  : 'Aktiviteten er ikke tilgjengelig'}
                        </Label>
                    </VStack>
                    <VStack gap="space-2">
                        <BodyShort size="small">Type</BodyShort>
                        <Label size="small">
                            {fakta ? oblatTypeTilTekst[fakta.typeOblat] : '-'}
                        </Label>
                    </VStack>
                    <VStack gap="space-2">
                        <BodyShort size="small">Beløp som dekkes</BodyShort>
                        <Label size="small">
                            {fakta
                                ? `${formaterTallMedTusenSkilleEllerStrek(fakta.beløp)} kr`
                                : '-'}
                        </Label>
                    </VStack>
                </HStack>

                <Skillelinje utenMargin />

                <VStack gap="space-16" paddingBlock="space-16 space-0">
                    <Vurderingsgrid>
                        <VurderingRad
                            spørsmål="Nødvendige utgifter?"
                            svar={vilkår.resultat === 'OPPFYLT' ? 'Ja' : 'Nei'}
                            begrunnelse={finnBegrunnelseNødvendigeUtgifter(vilkår) || '-'}
                        />
                    </Vurderingsgrid>
                    <Fritekstfelt
                        label="Vurdering av oblatalternativer"
                        tekst={fakta?.vurderingBilligsteOblat}
                    />
                </VStack>
            </VStack>
            {feilmeldingRedigering && (
                <BodyShort size="small" className={styles.feilmelding}>
                    {feilmeldingRedigering}
                </BodyShort>
            )}
        </ResultatOgStatusKort>
    );
};
