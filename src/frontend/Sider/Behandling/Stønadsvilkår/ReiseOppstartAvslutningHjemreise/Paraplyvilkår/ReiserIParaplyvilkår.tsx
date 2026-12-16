import React, { useId } from 'react';

import { Heading, Table, VStack } from '@navikt/ds-react';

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
    const overskriftId = useId();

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
            {reiser.length > 0 && (
                <VStack paddingBlock="space-12 space-0" gap="space-8">
                    <Heading id={overskriftId} size="xsmall" level="5">
                        Reiser
                    </Heading>
                    <Table size="small" aria-labelledby={overskriftId}>
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell scope="col" align="center">
                                    Resultat
                                </Table.HeaderCell>
                                <Table.HeaderCell scope="col">Dato</Table.HeaderCell>
                                <Table.HeaderCell scope="col">Reiseformål</Table.HeaderCell>
                                <Table.HeaderCell scope="col">Reisemåte</Table.HeaderCell>
                                <Table.HeaderCell scope="col">Status</Table.HeaderCell>
                                <Table.HeaderCell scope="col" aria-label="Handlinger" />
                                <Table.HeaderCell scope="col" aria-label="Reisedetaljer" />
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            {reiser.map((reise) => (
                                <VisEllerEndreVilkårReiseOppstartAvslutningHjemreise
                                    key={reise.id}
                                    vilkår={reise}
                                    redigerer={redigererId === reise.id}
                                    startRedigering={() => startRedigering(reise.id)}
                                    avsluttRedigering={avsluttRedigering}
                                    lagre={(vilkår) =>
                                        oppdaterVilkår(reise.id, lagreMedParentVilkår(vilkår))
                                    }
                                    slett={slettVilkår}
                                />
                            ))}
                        </Table.Body>
                    </Table>
                </VStack>
            )}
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
