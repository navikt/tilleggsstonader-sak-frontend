import React, { FC } from 'react';

import { Box, HGrid } from '@navikt/ds-react';

import { LesevisningFaktaOffentligTransport } from './OffentligTransport/LesevisningFaktaOffentligTransport';
import { LesevisningFaktaPrivatBil } from './PrivatBil/LesevisningFaktaPrivatBil';
import { VertikalSkillelinje } from '../../../../../komponenter/VertikalSkillelinje';
import { LesevisningDelvilkår } from '../../Felles/Lesevisning/LesevisningDelvilkår';
import {
    erFaktaOffentligTransport,
    erFaktaPrivatBil,
} from '../typer/faktaReiseOppstartAvslutningHjemreise';
import { VilkårReiseOppstartAvslutningHjemreise } from '../typer/vilkårReiseOppstartAvslutningHjemreise';

export const LesevisningVilkårReiseOppstartAvslutningHjemreise: FC<{
    vilkår: VilkårReiseOppstartAvslutningHjemreise;
}> = ({ vilkår }) => {
    const { fakta, delvilkårsett } = vilkår;

    const erOffentligTransport = erFaktaOffentligTransport(fakta);
    const erPrivatBil = erFaktaPrivatBil(fakta);

    return (
        <Box background="neutral-soft" paddingBlock="space-8 space-24" paddingInline="space-24">
            {erOffentligTransport || erPrivatBil ? (
                <HGrid
                    gap={{ md: 'space-16', lg: 'space-32' }}
                    columns="minmax(auto, 234px) 1px auto"
                >
                    {erOffentligTransport && <LesevisningFaktaOffentligTransport fakta={fakta} />}
                    {erPrivatBil && <LesevisningFaktaPrivatBil fakta={fakta} />}
                    <VertikalSkillelinje />
                    <LesevisningDelvilkår
                        delvilkårsett={delvilkårsett}
                        skalViseSkillelinje={false}
                    />
                </HGrid>
            ) : (
                <LesevisningDelvilkår delvilkårsett={delvilkårsett} skalViseSkillelinje={false} />
            )}
        </Box>
    );
};
