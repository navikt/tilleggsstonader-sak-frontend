import React, { FC } from 'react';

import { VStack } from '@navikt/ds-react';

import { Faktaliste, Faktarad, Fritekstfelt } from '../../../Felles/Lesevisning/Fakta';
import { LesevisningNødvendigUtgift } from '../../../Felles/Lesevisning/LesevisningNødvendigUtgift';
import { FaktaDrosje } from '../../typer/faktaReiseTilSamling';

export const LesevisningFaktaDrosje: FC<{
    fakta: FaktaDrosje;
}> = ({ fakta }) => {
    return (
        <VStack gap="space-16" paddingBlock="space-16 space-0">
            <LesevisningNødvendigUtgift nødvendigUtgift={fakta.nødvendigUtgift} />
            <Faktaliste>
                <Faktarad label="Utgifter til drosje" type="kroner" verdi={fakta.utgifterDrosje} />
            </Faktaliste>
            <Fritekstfelt label="Spesifikasjon av utgift" tekst={fakta.begrunnelse} />
        </VStack>
    );
};
