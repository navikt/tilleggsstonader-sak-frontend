import React, { FC } from 'react';

import { VStack } from '@navikt/ds-react';

import { Fritekstfelt } from './Fakta';
import { VurderingRad, Vurderingsgrid } from './Vurderingsgrid';
import { Delvilkår } from '../../../vilkår';
import {
    regelIdTilSpørsmålKortversjon,
    svarIdTilTekstKorversjon,
} from '../../../Vilkårvurdering/tekster';

export const LesevisningDelvilkår: FC<{
    delvilkårsett: Delvilkår[];
    slettetKommentar?: string;
    skalViseSkillelinje: boolean;
}> = ({ delvilkårsett, slettetKommentar, skalViseSkillelinje }) => {
    return (
        <VStack gap="space-16" paddingBlock="space-16 space-0">
            {delvilkårsett.map((delvilkår, index) => (
                <Vurderingsgrid key={index} skalViseSkillelinje={skalViseSkillelinje}>
                    {delvilkår.vurderinger.map((vurdering) =>
                        vurdering.svar ? (
                            <VurderingRad
                                key={vurdering.regelId}
                                spørsmål={regelIdTilSpørsmålKortversjon[vurdering.regelId]}
                                svar={svarIdTilTekstKorversjon[vurdering.svar]}
                                begrunnelse={vurdering.begrunnelse}
                            />
                        ) : null
                    )}
                </Vurderingsgrid>
            ))}
            {slettetKommentar && (
                <Fritekstfelt label="Begrunnelse for sletting" tekst={slettetKommentar} />
            )}
        </VStack>
    );
};
