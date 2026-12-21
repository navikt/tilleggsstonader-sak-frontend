import React, { FC, useEffect, useId, useState } from 'react';

import { PlusCircleIcon, SnowIcon } from '@navikt/aksel-icons';
import { BodyShort, VStack } from '@navikt/ds-react';

import { RegelstrukturDagligReisePiggdekk } from './typer';
import { VisEllerEndrePiggdekkavgift } from './VisEllerEndrePiggdekkavgift';
import { useApp } from '../../../../../context/AppContext';
import { useBehandling } from '../../../../../context/BehandlingContext';
import { useSteg } from '../../../../../context/StegContext';
import {
    useVilkårDagligReisePiggdekk,
    VilkårDagligReisePiggdekkProvider,
} from '../../../../../context/VilkårDagligReisePiggdekkContext/VilkårDagligReisePiggdekkContext';
import { useHentVilkårDagligReisePiggdekk } from '../../../../../hooks/useHentVilkårsvurdering';
import { useRegelstruktur } from '../../../../../hooks/useRegler';
import DataViewer from '../../../../../komponenter/DataViewer';
import SmallButton from '../../../../../komponenter/Knapper/SmallButton';
import { VilkårPanel } from '../../../../../komponenter/VilkårPanel/VilkårPanel';

export const PiggdekkPanel: FC = () => {
    const { eksisterendeVilkår } = useHentVilkårDagligReisePiggdekk();
    const { behandling } = useBehandling();
    const { regelStruktur } = useRegelstruktur<RegelstrukturDagligReisePiggdekk>(
        behandling.stønadstype
    );

    return (
        <DataViewer type="vilkår" response={{ eksisterendeVilkår, regelStruktur }}>
            {({ eksisterendeVilkår, regelStruktur }) => (
                <VilkårDagligReisePiggdekkProvider
                    eksisterendeVilkår={eksisterendeVilkår}
                    regelstruktur={regelStruktur}
                >
                    <PiggdekkPanelInnhold />
                </VilkårDagligReisePiggdekkProvider>
            )}
        </DataViewer>
    );
};

const PiggdekkPanelInnhold: FC = () => {
    const { settUlagretKomponent, nullstillUlagretKomponent } = useApp();
    const { erStegRedigerbart } = useSteg();
    const { vilkårsett } = useVilkårDagligReisePiggdekk();

    const [redigererVilkårId, settRedigererVilkårId] = useState<string | 'nytt' | undefined>(
        undefined
    );
    const [feilmeldingRedigering, settFeilmeldingRedigering] = useState<string | undefined>(
        undefined
    );

    const komponentId = useId();

    useEffect(() => {
        if (redigererVilkårId !== undefined) {
            settUlagretKomponent(komponentId);
        } else {
            nullstillUlagretKomponent(komponentId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [redigererVilkårId]);

    const startRedigering = (vilkårId: string | 'nytt') => {
        if (redigererVilkårId !== undefined) {
            return false;
        }

        settFeilmeldingRedigering(undefined);
        settRedigererVilkårId(vilkårId);
        return true;
    };

    const avsluttRedigering = () => {
        settRedigererVilkårId(undefined);
    };

    return (
        <VilkårPanel tittel="Piggdekkavgift" ikon={<SnowIcon />}>
            <VStack gap="space-8">
                {vilkårsett.map((vilkår) => (
                    <VisEllerEndrePiggdekkavgift
                        key={vilkår.id}
                        vilkår={vilkår}
                        redigerer={redigererVilkårId === vilkår.id}
                        startRedigering={() => startRedigering(vilkår.id)}
                        avsluttRedigering={avsluttRedigering}
                    />
                ))}

                {(vilkårsett.length === 0 || redigererVilkårId === 'nytt') && (
                    <VisEllerEndrePiggdekkavgift
                        vilkår={undefined}
                        redigerer={redigererVilkårId === 'nytt'}
                        startRedigering={() => startRedigering('nytt')}
                        avsluttRedigering={avsluttRedigering}
                    />
                )}

                {vilkårsett.length > 0 && erStegRedigerbart && (
                    <SmallButton
                        variant="secondary"
                        onClick={() => {
                            if (!startRedigering('nytt')) {
                                settFeilmeldingRedigering(
                                    'Ferdigstill redigering av annet vilkår før du starter ny redigering'
                                );
                            }
                        }}
                        icon={<PlusCircleIcon />}
                    >
                        Legg til piggdekkavgift
                    </SmallButton>
                )}

                {feilmeldingRedigering && (
                    <BodyShort size="small">{feilmeldingRedigering}</BodyShort>
                )}
            </VStack>
        </VilkårPanel>
    );
};
