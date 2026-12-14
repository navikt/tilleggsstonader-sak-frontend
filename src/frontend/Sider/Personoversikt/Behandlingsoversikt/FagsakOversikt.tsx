import React, { useState } from 'react';

import { BodyShort, Heading, HStack, Switch, Tag } from '@navikt/ds-react';

import BehandlingTabell from './BehandlingTabell';
import styles from './FagsakOversikt.module.css';
import { OpprettNyBehandlingModal } from './OpprettNyBehandling/OpprettNyBehandlingModal';
import { useApp } from '../../../context/AppContext';
import { usePersonopplysninger } from '../../../context/PersonopplysningerContext';
import { FagsakMedBehandlinger } from '../../../typer/behandling/behandlingoversikt';
import { stønadstypeTilTekst } from '../../../typer/behandling/behandlingTema';
import { KlageBehandling } from '../../../typer/klage';
import {
    mapFagsakPersonTilTabellrader,
    mapKlagesakerTilTabellrader,
    sorterBehandlinger,
} from '../../../utils/behandlingutil';
import { kanBehandleTema } from '../../../utils/tilganger';

interface Props {
    fagsakMedBehandlinger: FagsakMedBehandlinger;
    klagebehandlinger: KlageBehandling[];
    hentBehandlinger: () => void;
    hentKlagebehandlinger: () => void;
    gjelderTema: 'TSO' | 'TSR';
    visKjørelisteDetaljerSwitch?: boolean;
}

export const FagsakOversikt: React.FC<Props> = ({
    fagsakMedBehandlinger,
    klagebehandlinger,
    hentBehandlinger,
    hentKlagebehandlinger,
    gjelderTema,
}) => {
    const { saksbehandler, appEnv } = useApp();
    const { personopplysninger } = usePersonopplysninger();

    const { fagsakId, stønadstype, eksternFagsakId, erLøpende, behandlinger } =
        fagsakMedBehandlinger;

    const tabellbehandlinger = [
        ...mapFagsakPersonTilTabellrader(behandlinger),
        ...mapKlagesakerTilTabellrader(klagebehandlinger),
    ].sort(sorterBehandlinger);

    const kanOppretteBehandling = kanBehandleTema(
        saksbehandler,
        gjelderTema,
        personopplysninger,
        appEnv
    );

    const [visNyeKjørelister, setvisNyeKjørelister] = useState(false);

    return (
        <div className={styles.container}>
            <HStack gap="space-40" justify="start">
                <HStack className={styles.tittelLinje}>
                    <Heading size="small" level="3">
                        {stønadstypeTilTekst[stønadstype]}
                    </Heading>
                    <BodyShort size="small">(Saksnummer: {eksternFagsakId})</BodyShort>
                    {erLøpende && (
                        <Tag data-color="info" variant={'outline'} size={'small'}>
                            Løpende
                        </Tag>
                    )}
                </HStack>
                <HStack>
                    {stønadstype === 'DAGLIG_REISE_TSO' || stønadstype === 'DAGLIG_REISE_TSR' ? (
                        <Switch
                            position="left"
                            size="small"
                            checked={visNyeKjørelister}
                            onChange={() => setvisNyeKjørelister((prev) => !prev)}
                        >
                            Vis kjørelistedetaljer
                        </Switch>
                    ) : null}
                </HStack>
            </HStack>
            <BehandlingTabell
                tabellbehandlinger={tabellbehandlinger}
                visNyeKjørelister={visNyeKjørelister}
            />
            {kanOppretteBehandling && (
                <OpprettNyBehandlingModal
                    fagsakId={fagsakId}
                    stønadstype={stønadstype}
                    hentKlagebehandlinger={hentKlagebehandlinger}
                    hentBehandlinger={hentBehandlinger}
                />
            )}
        </div>
    );
};
