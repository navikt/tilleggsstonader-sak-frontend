import React from 'react';

import { CardIcon } from '@navikt/aksel-icons';

import { ArbeidOgOppholdFelt } from './ArbeidOgOpphold';
import { HovedytelseFelt } from './Hovedytelse';
import { SøknadInfoSeksjon } from './Visningskomponenter';
import {
    FaktaArbeidOgOpphold,
    FaktaHovedytelse,
} from '../../../../typer/behandling/behandlingFakta/faktaHovedytelse';

export const YtelseSituasjon: React.FC<{
    faktaHovedytelse: FaktaHovedytelse;
    arbeidOgOpphold?: FaktaArbeidOgOpphold;
    children?: React.ReactNode;
}> = ({ faktaHovedytelse, arbeidOgOpphold, children }) => {
    const visHovedytelse = faktaHovedytelse.søknadsgrunnlag != null;
    const visArbeidOgOpphold = arbeidOgOpphold != null;

    if (!visHovedytelse && !visArbeidOgOpphold && !children) {
        return null;
    }

    return (
        <SøknadInfoSeksjon label="Ytelse/situasjon" ikon={<CardIcon />}>
            {visHovedytelse && <HovedytelseFelt faktaHovedytelse={faktaHovedytelse} />}
            {visArbeidOgOpphold && arbeidOgOpphold && (
                <ArbeidOgOppholdFelt fakta={arbeidOgOpphold} />
            )}
            {children}
        </SøknadInfoSeksjon>
    );
};
