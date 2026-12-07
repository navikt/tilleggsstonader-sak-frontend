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

    const [visNyeKjøresliter, setvisNyeKjøresliter] = useState(false);

    return (
        <div className={styles.container}>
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
                {stønadstype === 'DAGLIG_REISE_TSO' || stønadstype === 'DAGLIG_REISE_TSR' ? (
                    <Switch
                        position="right"
                        size="small"
                        checked={visNyeKjøresliter}
                        onChange={() => setvisNyeKjøresliter((prev) => !prev)}
                    >
                        Vis kjørelistedestaljer
                    </Switch>
                ) : null}
            </HStack>
            <BehandlingTabell
                tabellbehandlinger={tabellbehandlinger}
                visNyeKjøresliter={visNyeKjøresliter}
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
