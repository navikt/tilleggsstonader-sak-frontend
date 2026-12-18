import React from 'react';

import { PencilIcon } from '@navikt/aksel-icons';
import { BodyShort, HGrid, Hide, HStack, Label, Tag, VStack } from '@navikt/ds-react';

import { ReiseArbeidTransportfakta, transportTekst } from './typer/faktaReiseArbeid';
import { Reise } from './typer/vilkårReiseArbeid';
import { adresseLabel, beløpsfelt, reiseformål, Tallfelt, tallverdi, tilVilkårBase } from './utils';
import begrunnelseStyles from '../../../../komponenter/Begrunnelse.module.css';
import SmallButton from '../../../../komponenter/Knapper/SmallButton';
import { ResultatOgStatusKort } from '../../../../komponenter/ResultatOgStatusKort/ResultatOgStatusKort';
import { Skillelinje } from '../../../../komponenter/Skillelinje';
import { VertikalSkillelinje } from '../../../../komponenter/VertikalSkillelinje';
import { formaterDato } from '../../../../utils/dato';
import { formaterTallMedTusenSkilleEllerStrek } from '../../../../utils/fomatering';
import { LesevisningDelvilkår } from '../Felles/Lesevisning/LesevisningDelvilkår';
import { LesevisningNødvendigUtgift } from '../Felles/Lesevisning/LesevisningNødvendigUtgift';

interface Props {
    reise: Reise;
    behandlingId: string;
    kanRedigere: boolean;
    startRedigering: () => void;
}

export const ReiseArbeidLesevisning: React.FC<Props> = ({
    reise,
    behandlingId,
    kanRedigere,
    startRedigering,
}) => {
    const { fakta } = reise;
    const formål = reiseformål(reise);
    const dato = formaterDato(reise.reisedato);
    const transport =
        fakta.type === 'REISE_ARBEID_UBESTEMT' ? undefined : transportTekst[fakta.type];
    const delvilkår = (
        <LesevisningDelvilkår
            delvilkårsett={reise.delvilkårsett}
            slettetKommentar={reise.slettetKommentar ?? undefined}
            skalViseSkillelinje
        />
    );

    return (
        <ResultatOgStatusKort
            periode={tilVilkårBase(reise, behandlingId)}
            footer={
                (transport || kanRedigere) && (
                    <HStack justify="space-between" gap="space-8" padding="space-12">
                        <div>{transport && <Tag size="small">{transport}</Tag>}</div>
                        {kanRedigere && (
                            <SmallButton
                                variant="tertiary"
                                onClick={startRedigering}
                                icon={<PencilIcon aria-hidden />}
                                aria-label={['Rediger reise', dato, formål, transport]
                                    .filter(Boolean)
                                    .join(', ')}
                            />
                        )}
                    </HStack>
                )
            }
        >
            <VStack gap="space-12">
                <HStack gap="space-32">
                    <div>
                        <BodyShort size="small">Reisedato</BodyShort>
                        <Label size="small">{dato}</Label>
                    </div>
                    <div>
                        <BodyShort size="small">{adresseLabel}</BodyShort>
                        <Label size="small">{fakta.adresse}</Label>
                    </div>
                </HStack>
                <Skillelinje utenMargin />
                {fakta.type !== 'REISE_ARBEID_UBESTEMT' ? (
                    <HGrid
                        gap={{ xs: 'space-16', lg: 'space-32' }}
                        columns={{
                            xs: 'minmax(0, 1fr)',
                            md: 'minmax(0, 280px) 1px minmax(0, 1fr)',
                        }}
                    >
                        <LesevisningReisefakta fakta={fakta} />
                        <Hide below="md">
                            <VertikalSkillelinje />
                        </Hide>
                        {delvilkår}
                    </HGrid>
                ) : (
                    delvilkår
                )}
            </VStack>
        </ResultatOgStatusKort>
    );
};

const LesevisningReisefakta: React.FC<{ fakta: ReiseArbeidTransportfakta }> = ({ fakta }) => (
    <VStack gap="space-8" paddingBlock="space-16 space-0">
        {Object.entries(beløpsfelt).map(([felt, tekst]) => {
            const verdi = tallverdi(fakta, felt as Tallfelt);
            return verdi === undefined ? null : (
                <HStack key={felt} justify="space-between" gap="space-8">
                    <BodyShort size="small" weight="semibold">
                        {tekst}
                    </BodyShort>
                    <BodyShort size="small">
                        {formaterTallMedTusenSkilleEllerStrek(verdi)}
                    </BodyShort>
                </HStack>
            );
        })}
        {fakta.type === 'REISE_ARBEID_TAXI' && (
            <BodyShort size="small" className={begrunnelseStyles.bevarLinjeskift}>
                {fakta.begrunnelse}
            </BodyShort>
        )}
        <Skillelinje utenMargin />
        <LesevisningNødvendigUtgift
            nødvendigUtgift={fakta.nødvendigUtgift}
            medToppPadding={false}
        />
    </VStack>
);
