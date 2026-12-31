import React, { useState } from 'react';

import { BriefcaseIcon, PlusIcon } from '@navikt/aksel-icons';
import { LocalAlert, VStack } from '@navikt/ds-react';

import { FlyttingSkjema } from './FlyttingSkjema';
import { FlyttingLesevisning } from './LesevisningFlytting';
import { RegelstrukturFlytting } from './typer/regelstrukturFlytting';
import { useBehandling } from '../../../../context/BehandlingContext';
import { useSteg } from '../../../../context/StegContext';
import {
    useVilkårFlytting,
    VilkårFlyttingProvider,
} from '../../../../context/VilkårFlyttingContext';
import { useHentVilkårFlytting } from '../../../../hooks/useHentVilkårsvurdering';
import { useRegelstruktur } from '../../../../hooks/useRegler';
import { useVilkårperioder } from '../../../../hooks/useVilkårperioder';
import DataViewer from '../../../../komponenter/DataViewer';
import SmallButton from '../../../../komponenter/Knapper/SmallButton';
import { StegKnapp } from '../../../../komponenter/Stegflyt/StegKnapp';
import { VilkårPanel } from '../../../../komponenter/VilkårPanel/VilkårPanel';
import { Stønadstype } from '../../../../typer/behandling/behandlingTema';
import { Steg } from '../../../../typer/behandling/steg';
import { formaterDato } from '../../../../utils/dato';
import { Målgruppe } from '../../Inngangsvilkår/typer/vilkårperiode/målgruppe';
import { StønadsvilkårType } from '../../vilkår';

export const StønadsvilkårFlytting: React.FC = () => {
    const { behandling } = useBehandling();
    const vilkårType =
        behandling.stønadstype === Stønadstype.FLYTTING_TSR
            ? StønadsvilkårType.FLYTTING_TSR
            : StønadsvilkårType.FLYTTING_TSO;

    const { eksisterendeVilkår } = useHentVilkårFlytting(vilkårType);
    const { regelStruktur } = useRegelstruktur<RegelstrukturFlytting>(vilkårType);
    const { vilkårperioderResponse } = useVilkårperioder(behandling.id);

    return (
        <VStack gap="space-16">
            <DataViewer
                type="vilkår"
                response={{ eksisterendeVilkår, regelStruktur, vilkårperioderResponse }}
            >
                {({ eksisterendeVilkår, regelStruktur, vilkårperioderResponse }) => (
                    <VilkårFlyttingProvider
                        eksisterendeVilkår={eksisterendeVilkår}
                        regelstruktur={regelStruktur}
                    >
                        <Innhold målgrupper={vilkårperioderResponse.vilkårperioder.målgrupper} />
                    </VilkårFlyttingProvider>
                )}
            </DataViewer>
            <StegKnapp steg={Steg.VILKÅR}>Fullfør vilkårsvurdering og gå videre</StegKnapp>
        </VStack>
    );
};

const Innhold: React.FC<{ målgrupper: Målgruppe[] }> = ({ målgrupper }) => {
    const { behandling } = useBehandling();
    const { erStegRedigerbart } = useSteg();
    const { vilkårsett, lagreNyttVilkår, oppdaterVilkår } = useVilkårFlytting();
    const [redigererId, settRedigererId] = useState<string>();

    return (
        <VilkårPanel tittel="Flytting" ikon={<BriefcaseIcon />}>
            <VStack gap="space-16">
                {vilkårsett.map((vilkår) => (
                    <section
                        key={vilkår.id}
                        aria-label={`Flyttevilkår ${formaterDato(vilkår.flyttedato)}`}
                    >
                        {redigererId === vilkår.id ? (
                            <FlyttingSkjema
                                vilkår={vilkår}
                                målgrupper={målgrupper}
                                avbryt={() => settRedigererId(undefined)}
                                lagre={(payload) => oppdaterVilkår(vilkår.id, payload)}
                            />
                        ) : (
                            <FlyttingLesevisning
                                vilkår={vilkår}
                                behandlingId={behandling.id}
                                kanRedigere={erStegRedigerbart && redigererId === undefined}
                                startRedigering={() => settRedigererId(vilkår.id)}
                            />
                        )}
                    </section>
                ))}
                {redigererId === 'ny' && (
                    <FlyttingSkjema
                        målgrupper={målgrupper}
                        avbryt={() => settRedigererId(undefined)}
                        lagre={lagreNyttVilkår}
                    />
                )}
                {erStegRedigerbart && redigererId === undefined && (
                    <SmallButton
                        variant="secondary"
                        icon={<PlusIcon aria-hidden />}
                        onClick={() => settRedigererId('ny')}
                    >
                        Legg til flyttevilkår
                    </SmallButton>
                )}
                {vilkårsett.length === 0 && !erStegRedigerbart && (
                    <LocalAlert status="announcement">
                        <LocalAlert.Header>
                            <LocalAlert.Title>Ingen flyttevilkår registrert</LocalAlert.Title>
                        </LocalAlert.Header>
                        <LocalAlert.Content>
                            Det er ikke registrert flyttevilkår.
                        </LocalAlert.Content>
                    </LocalAlert>
                )}
            </VStack>
        </VilkårPanel>
    );
};
