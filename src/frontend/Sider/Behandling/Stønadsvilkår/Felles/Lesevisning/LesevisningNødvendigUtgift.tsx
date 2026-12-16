import React, { FC } from 'react';

import { BodyShort, HStack, VStack } from '@navikt/ds-react';

import begrunnelseStyles from '../../../../../komponenter/Begrunnelse.module.css';
import { jaNeiTilTekst } from '../../../../../typer/common';
import { NødvendigUtgift } from '../../../../../typer/nødvendigUtgift';

export const LesevisningNødvendigUtgift: FC<{
    nødvendigUtgift: NødvendigUtgift | undefined;
    medToppPadding?: boolean;
}> = ({ nødvendigUtgift, medToppPadding = true }) => {
    if (!nødvendigUtgift) {
        return null;
    }

    return (
        <VStack gap="space-8" paddingBlock={medToppPadding ? 'space-16 space-0' : undefined}>
            <HStack justify={'space-between'}>
                <BodyShort size="small" weight="semibold">
                    Nødvendig utgift
                </BodyShort>
                <BodyShort size="small">
                    {jaNeiTilTekst[nødvendigUtgift.erUtgiftenNødvendig]}
                </BodyShort>
            </HStack>
            {nødvendigUtgift.erUtgiftenNødvendig === 'NEI' && (
                <BodyShort size="small" className={begrunnelseStyles.bevarLinjeskift}>
                    {nødvendigUtgift.begrunnelse || '-'}
                </BodyShort>
            )}
        </VStack>
    );
};
