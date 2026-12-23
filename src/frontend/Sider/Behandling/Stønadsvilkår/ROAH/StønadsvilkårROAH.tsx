import React, { useEffect, useId } from 'react';

import { BriefcaseIcon } from '@navikt/aksel-icons';
import { BodyShort, Box, Heading, VStack } from '@navikt/ds-react';

import { ParaplyvilkårListe } from './Paraplyvilkår/ParaplyvilkårListe';
import { RegelstrukturROAH } from './typer/regelstrukturROAH';
import { useApp } from '../../../../context/AppContext';
import { useBehandling } from '../../../../context/BehandlingContext';
import { useSteg } from '../../../../context/StegContext';
import { paraplyvilkårFraAktiviteter } from '../../../../context/VilkårROAHContext/utils';
import {
    useVilkårROAH,
    VilkårROAHProvider,
} from '../../../../context/VilkårROAHContext/VilkårROAHContext';
import { useHentVilkårROAH } from '../../../../hooks/useHentVilkårsvurdering';
import { useRegelstruktur } from '../../../../hooks/useRegler';
import { useVilkårperioder } from '../../../../hooks/useVilkårperioder';
import DataViewer from '../../../../komponenter/DataViewer';
import { StegKnapp } from '../../../../komponenter/Stegflyt/StegKnapp';
import { VilkårPanel } from '../../../../komponenter/VilkårPanel/VilkårPanel';
import { Steg } from '../../../../typer/behandling/steg';
import { formaterIsoPeriode } from '../../../../utils/dato';
import {
    Aktivitet,
    AktivitetTypeTilTekst,
} from '../../Inngangsvilkår/typer/vilkårperiode/aktivitet';
import { VilkårPeriodeResultat } from '../../Inngangsvilkår/typer/vilkårperiode/vilkårperiode';
import { StønadsvilkårType } from '../../vilkår';

export const StønadsvilkårROAH: React.FC = () => {
    const { behandling } = useBehandling();
    const { regelStruktur } = useRegelstruktur<RegelstrukturROAH>(
        StønadsvilkårType.REISE_OPPSTART_AVSLUTNING_HJEMREISE
    );
    const { eksisterendeVilkår } = useHentVilkårROAH();
    const { vilkårperioderResponse } = useVilkårperioder(behandling.id);

    return (
        <VStack gap="space-16">
            <DataViewer
                type="vilkår"
                response={{ eksisterendeVilkår, regelStruktur, vilkårperioderResponse }}
            >
                {({ eksisterendeVilkår, regelStruktur, vilkårperioderResponse }) => (
                    <VilkårROAHProvider
                        eksisterendeVilkår={paraplyvilkårFraAktiviteter(eksisterendeVilkår)}
                        regelstruktur={regelStruktur}
                        aktiviteter={vilkårperioderResponse.vilkårperioder.aktiviteter}
                    >
                        <StønadsvilkårInnhold />
                    </VilkårROAHProvider>
                )}
            </DataViewer>
            <StegKnapp steg={Steg.VILKÅR}>Fullfør vilkårsvurdering og gå videre</StegKnapp>
        </VStack>
    );
};

const StønadsvilkårInnhold = () => {
    const { aktiviteter } = useVilkårROAH();
    const { settUlagretKomponent, nullstillUlagretKomponent } = useApp();
    const { behandling } = useBehandling();
    const { erStegRedigerbart } = useSteg();

    const [redigererId, settRedigererId] = React.useState<string | undefined>(undefined);

    const komponentId = useId();

    useEffect(() => {
        if (redigererId !== undefined) {
            settUlagretKomponent(komponentId);
        } else {
            nullstillUlagretKomponent(komponentId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [redigererId]);

    const startRedigering = (id: string) => {
        if (redigererId !== undefined) {
            return false;
        }
        settRedigererId(id);
        return true;
    };

    const avsluttRedigering = () => {
        settRedigererId(undefined);
    };

    const aktiviteterSortert = [...aktiviteter].sort((a, b) => a.fom.localeCompare(b.fom));

    return (
        <VilkårPanel tittel={'Oppstart, avslutning og hjemreiser'} ikon={<BriefcaseIcon />}>
            <VStack gap="space-16">
                {aktiviteterSortert.length === 0 && (
                    <BodyShort>
                        Det finnes ingen aktiviteter å knytte reiser til. Legg til en aktivitet
                        under inngangsvilkår.
                    </BodyShort>
                )}
                {aktiviteterSortert.map((aktivitet: Aktivitet) => (
                    <Box
                        key={aktivitet.globalId}
                        background="default"
                        borderColor="neutral-subtle"
                        borderRadius="12"
                        borderWidth="1"
                        padding="space-16"
                    >
                        <VStack gap="space-12">
                            <Heading size="xsmall" level="3">
                                {AktivitetTypeTilTekst[aktivitet.type]} (
                                {formaterIsoPeriode(aktivitet.fom, aktivitet.tom)})
                            </Heading>
                            <ParaplyvilkårListe
                                key={`${behandling.id}-${aktivitet.globalId}`}
                                aktivitet={aktivitet}
                                redigeringslås={{
                                    redigererId,
                                    startRedigering,
                                    avsluttRedigering,
                                }}
                                kanLeggeTilNytt={
                                    erStegRedigerbart &&
                                    aktivitet.resultat === VilkårPeriodeResultat.OPPFYLT
                                }
                            />
                        </VStack>
                    </Box>
                ))}
            </VStack>
        </VilkårPanel>
    );
};
