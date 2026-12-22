import React, { FC } from 'react';

import { VStack } from '@navikt/ds-react';

import { Faktaliste, Faktarad, Fritekstfelt } from '../../../Felles/Lesevisning/Fakta';
import { LesevisningNødvendigUtgift } from '../../../Felles/Lesevisning/LesevisningNødvendigUtgift';
import { FaktaOffentligTransport } from '../../typer/faktaROAH';

export const LesevisningFaktaOffentligTransport: FC<{
    fakta: FaktaOffentligTransport | undefined;
}> = ({ fakta }) => {
    if (!fakta) {
        return null;
    }

    return (
        <VStack gap="space-16" paddingBlock="space-16 space-0">
            <LesevisningNødvendigUtgift nødvendigUtgift={fakta.nødvendigUtgift} />
            <Faktaliste>
                <Faktarad
                    label="Utgifter offentlig transport"
                    type="kroner"
                    verdi={fakta.utgifterOffentligTransport}
                />
            </Faktaliste>
            <Fritekstfelt label="Spesifikasjon av utgift" tekst={fakta.begrunnelse} />
        </VStack>
    );
};
