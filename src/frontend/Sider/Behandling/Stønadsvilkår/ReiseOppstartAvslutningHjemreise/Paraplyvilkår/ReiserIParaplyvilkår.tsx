import React from 'react';

import { VStack } from '@navikt/ds-react';

import { useVilkårReiseOppstartAvslutningHjemreise } from '../../../../../context/VilkårReiseOppstartAvslutningHjemreiseContext/VilkårReiseOppstartAvslutningHjemreiseContext';
import { NyttVilkårReiseOppstartAvslutningHjemreise } from '../EndreVilkår/NyttVilkårReiseOppstartAvslutningHjemreise';
import {
    ParaplyvilkårReiseOppstartAvslutningHjemreise,
    RedigeringslåsROAH,
    VilkårSomSkalLagresReiseOppstartAvslutningHjemreise,
} from '../typer/vilkårReiseOppstartAvslutningHjemreise';
import { VisEllerEndreVilkårReiseOppstartAvslutningHjemreise } from '../VisEllerEndreVilkårReiseOppstartAvslutningHjemreise';

export const ReiserIParaplyvilkår: React.FC<{
    paraplyvilkår: ParaplyvilkårReiseOppstartAvslutningHjemreise;
    kanLeggeTilReise: boolean;
    redigeringslås: RedigeringslåsROAH;
}> = ({ paraplyvilkår, kanLeggeTilReise, redigeringslås }) => {
    const { lagreNyttVilkår, oppdaterVilkår, slettVilkår } =
        useVilkårReiseOppstartAvslutningHjemreise();

    const { redigererId, startRedigering, avsluttRedigering } = redigeringslås;
    const nyReiseId = `ny-reise-${paraplyvilkår.id}`;
    const globalId = paraplyvilkår.globalId;

    if (!globalId) return null;

    const lagreMedParentVilkår = (vilkår: VilkårSomSkalLagresReiseOppstartAvslutningHjemreise) => ({
        ...vilkår,
        parentVilkår: globalId,
    });

    const reiser = paraplyvilkår.reiser;

    return (
        <VStack gap="space-16">
            {reiser.map((reise) => (
                <VisEllerEndreVilkårReiseOppstartAvslutningHjemreise
                    key={reise.id}
                    vilkår={reise}
                    redigerer={redigererId === reise.id}
                    redigererAnnetVilkår={redigererId !== undefined && redigererId !== reise.id}
                    startRedigering={() => startRedigering(reise.id)}
                    avsluttRedigering={avsluttRedigering}
                    lagre={(vilkår) => oppdaterVilkår(reise.id, lagreMedParentVilkår(vilkår))}
                    slett={slettVilkår}
                />
            ))}
            {kanLeggeTilReise && (
                <NyttVilkårReiseOppstartAvslutningHjemreise
                    leggerTilNyttVilkår={redigererId === nyReiseId}
                    startRedigering={() => startRedigering(nyReiseId)}
                    avsluttRedigering={avsluttRedigering}
                    lagre={(vilkår) => lagreNyttVilkår(lagreMedParentVilkår(vilkår))}
                />
            )}
        </VStack>
    );
};
