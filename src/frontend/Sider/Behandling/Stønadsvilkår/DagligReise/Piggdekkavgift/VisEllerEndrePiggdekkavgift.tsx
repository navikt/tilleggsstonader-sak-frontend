import React, { FC, useState } from 'react';

import { PlusCircleIcon } from '@navikt/aksel-icons';
import { BodyShort, VStack } from '@navikt/ds-react';

import { EndrePiggdekkavgift } from './EndrePiggdekkavgift';
import { LesevisningPiggdekkavgift } from './LesevisningPiggdekkavgift';
import styles from './Piggdekkavgift.module.css';
import {
    finnHovedregelIdPiggdekk,
    mapSkjemaTilLagrePayload,
    PiggdekkavgiftVilkårSkjema,
    VilkårDagligReisePiggdekk,
} from './typer';
import { useSteg } from '../../../../../context/StegContext';
import { useVilkårDagligReisePiggdekk } from '../../../../../context/VilkårDagligReisePiggdekkContext/VilkårDagligReisePiggdekkContext';
import SmallButton from '../../../../../komponenter/Knapper/SmallButton';
import { RessursStatus } from '../../../../../typer/ressurs';

interface Props {
    vilkår: VilkårDagligReisePiggdekk | undefined;
    redigerer: boolean;
    startRedigering: () => boolean;
    avsluttRedigering: () => void;
}

export const VisEllerEndrePiggdekkavgift: FC<Props> = ({
    vilkår,
    redigerer,
    startRedigering,
    avsluttRedigering,
}) => {
    const { erStegRedigerbart } = useSteg();
    const { regelstruktur, lagreNyttVilkår, oppdaterVilkår, slettVilkår } =
        useVilkårDagligReisePiggdekk();
    const [feilmeldingRedigering, settFeilmeldingRedigering] = useState<string | undefined>(
        undefined
    );

    const handleStartRedigering = () => {
        if (!startRedigering()) {
            settFeilmeldingRedigering(
                'Ferdigstill redigering av annet vilkår før du starter ny redigering'
            );
        }
    };

    const nullstillFeilmeldingRedigering = () => {
        settFeilmeldingRedigering(undefined);
    };

    const lagre = async (oppdatertVilkår: PiggdekkavgiftVilkårSkjema) => {
        const regelId = finnHovedregelIdPiggdekk(regelstruktur);
        const payload = mapSkjemaTilLagrePayload(oppdatertVilkår, regelId);
        const respons = vilkår
            ? await oppdaterVilkår(vilkår.id, payload)
            : await lagreNyttVilkår(payload);

        if (respons.status === RessursStatus.SUKSESS) {
            avsluttRedigering();
        }

        return respons;
    };

    if (erStegRedigerbart && redigerer) {
        const slett = vilkår
            ? (slettetBegrunnelse: string | undefined) => slettVilkår(vilkår.id, slettetBegrunnelse)
            : undefined;

        return (
            <EndrePiggdekkavgift
                vilkår={vilkår}
                lagre={lagre}
                avsluttRedigering={avsluttRedigering}
                slettVilkår={slett}
            />
        );
    }

    if (!vilkår) {
        return (
            <VStack gap="space-8">
                {erStegRedigerbart && (
                    <SmallButton
                        variant="secondary"
                        onClick={handleStartRedigering}
                        icon={<PlusCircleIcon />}
                    >
                        Registrer piggdekkavgift
                    </SmallButton>
                )}
                {feilmeldingRedigering && (
                    <BodyShort size="small" className={styles.feilmelding}>
                        {feilmeldingRedigering}
                    </BodyShort>
                )}
            </VStack>
        );
    }

    return (
        <LesevisningPiggdekkavgift
            vilkår={vilkår}
            skalViseRedigeringsknapp={!!erStegRedigerbart}
            startRedigering={handleStartRedigering}
            feilmeldingRedigering={feilmeldingRedigering}
            nullstillFeilmeldingRedigering={nullstillFeilmeldingRedigering}
        />
    );
};
