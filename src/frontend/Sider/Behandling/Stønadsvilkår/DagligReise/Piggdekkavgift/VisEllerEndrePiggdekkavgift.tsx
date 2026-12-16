import React, { FC, useState } from 'react';

import { BodyShort, VStack } from '@navikt/ds-react';

import { EndrePiggdekkavgift } from './EndrePiggdekkavgift';
import { LesevisningPiggdekkavgift } from './LesevisningPiggdekkavgift';
import styles from './Piggdekkavgift.module.css';
import {
    finnHovedregelIdPiggdekk,
    mapSkjemaTilLagrePayload,
    oblatTypeTilTekst,
    PiggdekkavgiftVilkårSkjema,
    VilkårDagligReisePiggdekk,
} from './typer';
import { useSteg } from '../../../../../context/StegContext';
import { useVilkårDagligReisePiggdekk } from '../../../../../context/VilkårDagligReisePiggdekkContext/VilkårDagligReisePiggdekkContext';
import SmallButton from '../../../../../komponenter/Knapper/SmallButton';
import { RessursStatus } from '../../../../../typer/ressurs';
import SlettVilkårModal from '../../../Vilkårvurdering/EndreVilkår/SlettVilkårModal';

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
        return (
            <EndrePiggdekkavgift
                vilkår={vilkår}
                lagre={lagre}
                avsluttRedigering={avsluttRedigering}
            />
        );
    }

    if (!vilkår) {
        return (
            <VStack gap="space-8">
                <BodyShort size="small">Ingen piggdekkavgift registrert.</BodyShort>
                {erStegRedigerbart && (
                    <SmallButton variant="secondary" onClick={handleStartRedigering}>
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
        <>
            <LesevisningPiggdekkavgift
                vilkår={vilkår}
                skalViseRedigeringsknapp={!!erStegRedigerbart}
                startRedigering={handleStartRedigering}
                feilmeldingRedigering={feilmeldingRedigering}
                nullstillFeilmeldingRedigering={nullstillFeilmeldingRedigering}
            />
            {erStegRedigerbart && (
                <SlettVilkårModal
                    vilkår={vilkår}
                    avsluttRedigering={avsluttRedigering}
                    kanSlettesPermanent={vilkår.status === 'NY'}
                    slettVilkår={(slettetBegrunnelse) => slettVilkår(vilkår.id, slettetBegrunnelse)}
                    metadataLabel="Type oblat"
                    metadata={oblatTypeTilTekst[vilkår.fakta.typeOblat]}
                />
            )}
        </>
    );
};
