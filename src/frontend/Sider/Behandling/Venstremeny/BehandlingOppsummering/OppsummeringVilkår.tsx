import React from 'react';

import { BodyShort, Label, VStack } from '@navikt/ds-react';

import { VilkårOppsummeringRad } from './OppsummeringRad';
import { OppsummeringROAH } from './OppsummeringROAH';
import { finnGjelderForOppsummertVilkår, finnTittelForStønadsvilkår } from './oppsummeringUtils';
import { useBehandling } from '../../../../context/BehandlingContext';
import { Stønadsvilkår } from '../../../../typer/behandling/behandlingOppsummering';
import { Stønadstype } from '../../../../typer/behandling/behandlingTema';
import { faneNavnStønadsvilkår } from '../../faner';

export const OppsummeringVilkår: React.FC<{
    vilkår: Stønadsvilkår[];
    stønadstype: Stønadstype;
}> = ({ vilkår, stønadstype }) => {
    const { behandlingFakta } = useBehandling();

    if (stønadstype === Stønadstype.REISE_ARBEID) {
        return null;
    }

    if (!vilkår.length && stønadstype !== Stønadstype.LÆREMIDLER) {
        return (
            <VStack gap="space-8">
                <Label size="small">{faneNavnStønadsvilkår[stønadstype]}</Label>
                <BodyShort size={'small'}>Ingen vilkår registrert</BodyShort>
            </VStack>
        );
    }

    if (
        stønadstype === Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO ||
        stønadstype === Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR
    ) {
        return (
            <OppsummeringROAH vilkår={vilkår.flatMap((stønadsvilkår) => stønadsvilkår.vilkår)} />
        );
    }

    return vilkår.map((etVilkår, indeks) => (
        <VStack gap="space-8" key={indeks}>
            <Label size="small">{finnTittelForStønadsvilkår(etVilkår, behandlingFakta)}</Label>
            {etVilkår.vilkår.map((vilkår) => (
                <VilkårOppsummeringRad
                    key={vilkår.id}
                    fom={vilkår.fom}
                    tom={vilkår.tom}
                    resultat={vilkår.resultat}
                    gjelder={finnGjelderForOppsummertVilkår(stønadstype, vilkår)}
                />
            ))}
        </VStack>
    ));
};
