import React, { FC } from 'react';

import { Box } from '@navikt/ds-react';

import { Faktaliste, Faktarad } from '../../../Felles/Lesevisning/Fakta';
import { FaktaOffentligTransport } from '../../typer/faktaDagligReise';

export const LesevisningFaktaOffentligTransport: FC<{
    fakta: FaktaOffentligTransport;
}> = ({ fakta }) => {
    return (
        <Box paddingBlock="space-16 space-0">
            <Faktaliste>
                <Faktarad label="Reisedager pr uke" type="tall" verdi={fakta?.reisedagerPerUke} />
                <Faktarad
                    label="Pris enkeltbillett"
                    type="kroner"
                    verdi={fakta?.prisEnkelbillett}
                />
                <Faktarad
                    label="Pris 7-dagersbillett"
                    type="kroner"
                    verdi={fakta?.prisSyvdagersbillett}
                />
                <Faktarad
                    label="Pris 30-dagersbillett"
                    type="kroner"
                    verdi={fakta?.prisTrettidagersbillett}
                />
            </Faktaliste>
        </Box>
    );
};
