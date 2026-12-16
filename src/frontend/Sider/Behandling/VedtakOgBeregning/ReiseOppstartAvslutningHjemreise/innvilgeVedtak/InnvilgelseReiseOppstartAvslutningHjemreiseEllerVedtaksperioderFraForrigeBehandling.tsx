import React, { useEffect } from 'react';

import { InnvilgeROAH } from './InnvilgeReiseOppstartAvslutningHjemreise';
import { useBehandling } from '../../../../../context/BehandlingContext';
import { useSteg } from '../../../../../context/StegContext';
import { useVedtakForrigeBehandling } from '../../../../../hooks/useVedtak';
import DataViewer from '../../../../../komponenter/DataViewer';
import { Stønadstype } from '../../../../../typer/behandling/behandlingTema';
import { TypeVedtak } from '../../../../../typer/vedtak/vedtak';
import { Vedtaksperiode } from '../../../../../typer/vedtak/vedtakperiode';
import {
    InnvilgelseROAH,
    VedtakROAH,
} from '../../../../../typer/vedtak/vedtakReiseOppstartAvslutningHjemreise';

export const InnvilgelseROAHEllerVedtaksperioderFraForrigeBehandling: React.FC<{
    lagretVedtak: InnvilgelseROAH | undefined;
}> = ({ lagretVedtak }) => {
    const { erStegRedigerbart } = useSteg();
    const { behandling } = useBehandling();

    if (lagretVedtak || !erStegRedigerbart || !behandling.forrigeIverksatteBehandlingId) {
        return (
            <InnvilgeROAH
                lagretVedtak={lagretVedtak}
                vedtaksperioderForrigeBehandling={undefined}
            />
        );
    } else {
        return (
            <InnvilgeROAHMedPerioderFraForrigeBehandling
                stønadstype={behandling.stønadstype}
                forrigeIverksatteBehandlingId={behandling.forrigeIverksatteBehandlingId}
            />
        );
    }
};

const InnvilgeROAHMedPerioderFraForrigeBehandling = ({
    stønadstype,
    forrigeIverksatteBehandlingId,
}: {
    stønadstype: Stønadstype;
    forrigeIverksatteBehandlingId: string;
}) => {
    const { forrigeVedtak, hentForrigeVedtak } = useVedtakForrigeBehandling<VedtakROAH>();

    useEffect(() => {
        hentForrigeVedtak(stønadstype, forrigeIverksatteBehandlingId);
    }, [hentForrigeVedtak, forrigeIverksatteBehandlingId, stønadstype]);

    return (
        <DataViewer type={'forrige vedtak'} response={{ forrigeVedtak }}>
            {({ forrigeVedtak }) => (
                <InnvilgeROAH
                    lagretVedtak={undefined}
                    vedtaksperioderForrigeBehandling={vedtaksperioderFraForrigeVedtak(
                        forrigeVedtak
                    )}
                />
            )}
        </DataViewer>
    );
};

function vedtaksperioderFraForrigeVedtak(vedtak: VedtakROAH): Vedtaksperiode[] | undefined {
    if (vedtak.type === TypeVedtak.INNVILGELSE) {
        return vedtak.vedtaksperioder;
    }
    return undefined;
}
