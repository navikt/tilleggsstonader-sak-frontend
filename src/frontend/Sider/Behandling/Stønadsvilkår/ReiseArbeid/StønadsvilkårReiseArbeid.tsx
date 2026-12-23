import React, { useEffect, useState } from 'react';

import { BriefcaseIcon, PlusIcon } from '@navikt/aksel-icons';
import { VStack } from '@navikt/ds-react';

import { ReiseArbeidLesevisning } from './LesevisningReiseArbeid';
import { ReiseArbeidSkjema } from './ReiseArbeidSkjema';
import { RegelstrukturReiseArbeid } from './typer/regelstrukturReiseArbeid';
import { useApp } from '../../../../context/AppContext';
import { useBehandling } from '../../../../context/BehandlingContext';
import {
    useVilkårReiseArbeid,
    VilkårReiseArbeidProvider,
} from '../../../../context/VilkårReiseArbeidContext';
import { useHentVilkårReiseArbeid } from '../../../../hooks/useHentVilkårsvurdering';
import { useRegelstruktur } from '../../../../hooks/useRegler';
import DataViewer from '../../../../komponenter/DataViewer';
import SmallButton from '../../../../komponenter/Knapper/SmallButton';
import { StegKnapp } from '../../../../komponenter/Stegflyt/StegKnapp';
import { VilkårPanel } from '../../../../komponenter/VilkårPanel/VilkårPanel';
import { Steg } from '../../../../typer/behandling/steg';
import { StønadsvilkårType, Vilkårsresultat } from '../../vilkår';

export const StønadsvilkårReiseArbeid: React.FC = () => {
    const { toggleKanSaksbehandle } = useBehandling();
    const { eksisterendeVilkår } = useHentVilkårReiseArbeid();
    const { regelStruktur } = useRegelstruktur<RegelstrukturReiseArbeid>(
        StønadsvilkårType.REISE_ARBEID
    );

    return (
        <DataViewer type="reisevilkår" response={{ eksisterendeVilkår, regelStruktur }}>
            {({ eksisterendeVilkår, regelStruktur }) => (
                <VStack gap="space-16">
                    <VilkårReiseArbeidProvider
                        eksisterendeVilkår={eksisterendeVilkår}
                        regelstruktur={regelStruktur}
                    >
                        <ReiseArbeidInnhold />
                        {toggleKanSaksbehandle && (
                            <StegKnapp steg={Steg.VILKÅR}>
                                Fullfør vilkårsvurdering og gå videre
                            </StegKnapp>
                        )}
                    </VilkårReiseArbeidProvider>
                </VStack>
            )}
        </DataViewer>
    );
};

const ReiseArbeidInnhold: React.FC = () => {
    const { settUlagretKomponent, nullstillUlagretKomponent } = useApp();
    const { behandling } = useBehandling();
    const { reiser, kanEndre, nullstillFeil } = useVilkårReiseArbeid();
    const [redigererId, settRedigererId] = useState<string>();
    const skjemaÅpent = redigererId !== undefined;

    useEffect(() => {
        if (!skjemaÅpent) return;
        const id = 'reise til arbeid';
        settUlagretKomponent(id);
        return () => nullstillUlagretKomponent(id);
    }, [skjemaÅpent, settUlagretKomponent, nullstillUlagretKomponent]);

    function avslutt() {
        settRedigererId(undefined);
        nullstillFeil();
    }

    return (
        <VilkårPanel tittel="Reise til arbeid" ikon={<BriefcaseIcon />}>
            <VStack gap="space-16">
                {[...reiser]
                    .sort((a, b) => a.reisedato.localeCompare(b.reisedato))
                    .map((reise) =>
                        redigererId === reise.id ? (
                            <ReiseArbeidSkjema
                                key={reise.id}
                                reise={reise}
                                behandlingId={behandling.id}
                                avbryt={avslutt}
                            />
                        ) : (
                            <ReiseArbeidLesevisning
                                key={reise.id}
                                reise={reise}
                                behandlingId={behandling.id}
                                kanRedigere={
                                    kanEndre &&
                                    !skjemaÅpent &&
                                    reise.resultat !== Vilkårsresultat.SLETTET
                                }
                                startRedigering={() => settRedigererId(reise.id)}
                            />
                        )
                    )}
                {redigererId === 'ny' && (
                    <ReiseArbeidSkjema behandlingId={behandling.id} avbryt={avslutt} />
                )}
                {kanEndre && !skjemaÅpent && (
                    <SmallButton
                        variant="secondary"
                        icon={<PlusIcon aria-hidden />}
                        onClick={() => settRedigererId('ny')}
                    >
                        Legg til reise
                    </SmallButton>
                )}
            </VStack>
        </VilkårPanel>
    );
};
