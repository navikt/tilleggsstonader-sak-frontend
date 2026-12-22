import React, { FC } from 'react';

import { BodyShort, VStack } from '@navikt/ds-react';

import { Faktarad } from './Fakta';
import begrunnelseStyles from '../../../../../komponenter/Begrunnelse.module.css';
import { jaNeiTilTekst } from '../../../../../typer/common';
import { NødvendigUtgift } from '../../../../../typer/nødvendigUtgift';

export const LesevisningNødvendigUtgift: FC<{
    nødvendigUtgift: NødvendigUtgift | undefined;
}> = ({ nødvendigUtgift }) => {
    if (!nødvendigUtgift) {
        return null;
    }

    return (
        <VStack gap="space-8">
            <Faktarad
                label="Nødvendig utgift"
                type="tekst"
                verdi={jaNeiTilTekst[nødvendigUtgift.erUtgiftenNødvendig]}
            />
            {nødvendigUtgift.erUtgiftenNødvendig === 'NEI' && (
                <BodyShort size="small" className={begrunnelseStyles.bevarLinjeskift}>
                    {nødvendigUtgift.begrunnelse || '-'}
                </BodyShort>
            )}
        </VStack>
    );
};
