import React, { FC } from 'react';

import { VStack } from '@navikt/ds-react';

import { Faktaliste, Faktarad, Fritekstfelt } from '../../../Felles/Lesevisning/Fakta';
import { LesevisningNødvendigUtgift } from '../../../Felles/Lesevisning/LesevisningNødvendigUtgift';
import { FaktaPrivatBil } from '../../typer/faktaReiseTilSamling';

export const LesevisningFaktaPrivatBil: FC<{
    fakta: FaktaPrivatBil;
}> = ({ fakta }) => {
    return (
        <VStack gap="space-16" paddingBlock="space-16 space-0">
            <LesevisningNødvendigUtgift nødvendigUtgift={fakta.nødvendigUtgift} />
            <Faktaliste>
                <Faktarad label="Reiseavstand i km" type="kilometer" verdi={fakta.reiseavstand} />
                <Faktarad label="Bompenger" type="kroner" verdi={fakta.bompenger} />
                <Faktarad label="Fergekostnad" type="kroner" verdi={fakta.fergekostnad} />
                <Faktarad label="Parkering" type="kroner" verdi={fakta.parkering} />
                <Faktarad label="Piggdekkavgift" type="kroner" verdi={fakta.piggdekkavgift} />
            </Faktaliste>
            <Fritekstfelt label="Spesifikasjon av utgift" tekst={fakta.begrunnelse} />
        </VStack>
    );
};
