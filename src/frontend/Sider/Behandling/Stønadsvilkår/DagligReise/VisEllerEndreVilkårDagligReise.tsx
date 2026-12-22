import React, { FC, useState } from 'react';

import { EndreVilkårDagligReise } from './EndreVilkår/EndreVilkårDagligReise';
import { avgrensFaktaPrivatBil, initierSvar } from './EndreVilkår/utils';
import { KopierVilkårDagligReiseModal } from './Lesevisning/Felles/KopierVilkårDagligReiseModal';
import { LesevisningVilkårDagligReise } from './Lesevisning/LesevisningVilkårDagligReise';
import { FaktaDagligReise, erFaktaPrivatBil } from './typer/faktaDagligReise';
import { SvarVilkårDagligReise, VilkårDagligReise } from './typer/vilkårDagligReise';
import { useSteg } from '../../../../context/StegContext';
import { useVilkårDagligReise } from '../../../../context/VilkårDagligReiseContext/VilkårDagligReiseContext';
import { Feil, feiletRessursTilFeilmelding } from '../../../../komponenter/Feil/feilmeldingUtils';
import { RessursStatus } from '../../../../typer/ressurs';
import { dagenFør } from '../../../../utils/dato';
import { Periode } from '../../../../utils/periode';
import { PeriodeStatus } from '../../Inngangsvilkår/typer/vilkårperiode/vilkårperiode';

interface Props {
    vilkår: VilkårDagligReise;
    redigerer: boolean;
    redigererAnnetVilkår: boolean;
    startRedigering: () => boolean;
    avsluttRedigering: () => void;
    startKopiering: (vilkår: VilkårDagligReise, kopidato: string) => void;
}

export const VisEllerEndreVilkårDagligReise: FC<Props> = ({
    vilkår,
    redigerer,
    redigererAnnetVilkår,
    startRedigering,
    avsluttRedigering,
    startKopiering,
}) => {
    const { erStegRedigerbart } = useSteg();
    const { oppdaterVilkår } = useVilkårDagligReise();

    const [visSplittModal, settVisSplittModal] = useState<boolean>(false);
    const [lasterOppdatering, settLasterOppdatering] = useState<boolean>(false);
    const [kopieringFeil, settKopieringFeil] = useState<Feil | undefined>(undefined);
    const [feilmeldingRedigering, settFeilmeldingRedigering] = useState<string | undefined>(
        undefined
    );

    const sjekkOgSettFeilmelding = (kanStarte: boolean) => {
        if (!kanStarte) {
            settFeilmeldingRedigering(
                'Ferdigstill redigering av annet vilkår før du starter ny redigering'
            );
        }
        return kanStarte;
    };

    const handleStartRedigering = () => {
        sjekkOgSettFeilmelding(startRedigering());
    };

    const handleStartKopiering = () => {
        if (sjekkOgSettFeilmelding(!redigererAnnetVilkår)) {
            settVisSplittModal(true);
        }
    };

    const nullstillFeilmeldingRedigering = () => {
        settFeilmeldingRedigering(undefined);
    };

    const skalViseRedigeringsknapp = !!erStegRedigerbart && vilkår.status !== PeriodeStatus.SLETTET;

    const lagre = async (
        periode: Periode,
        adresse: string | undefined,
        reiseId: string,
        svar: SvarVilkårDagligReise,
        fakta: FaktaDagligReise
    ) => {
        return await oppdaterVilkår(vilkår.id, {
            fom: periode.fom,
            tom: periode.tom,
            adresse: adresse || '',
            reiseId: reiseId,
            svar: svar,
            fakta: fakta,
        });
    };

    const handleBekreftKopiering = async (kopidato: string) => {
        settLasterOppdatering(true);
        settKopieringFeil(undefined);

        const { fakta, fom, tom } = vilkår;
        if (fom && tom && kopidato > fom && kopidato <= tom) {
            const nyTomDato = dagenFør(kopidato);
            const faktaForOriginal = erFaktaPrivatBil(fakta)
                ? avgrensFaktaPrivatBil(fakta, fom, nyTomDato)
                : fakta;
            const respons = await lagre(
                { fom, tom: nyTomDato },
                vilkår.adresse,
                vilkår.reiseId,
                initierSvar(vilkår),
                faktaForOriginal
            );

            settLasterOppdatering(false);

            if (respons.status === RessursStatus.SUKSESS) {
                settVisSplittModal(false);
                settKopieringFeil(undefined);
                const faktaForKopi = erFaktaPrivatBil(fakta)
                    ? avgrensFaktaPrivatBil(fakta, kopidato, tom)
                    : fakta;
                startKopiering({ ...vilkår, fakta: faktaForKopi }, kopidato);
            } else {
                settKopieringFeil(
                    feiletRessursTilFeilmelding(respons, 'Kunne ikke oppdatere eksisterende vilkår')
                );
            }
        } else {
            // kopidato <= fom eller kopidato > tom: Ikke oppdater eksisterende vilkår
            settLasterOppdatering(false);
            settVisSplittModal(false);
            settKopieringFeil(undefined);
            startKopiering(vilkår, kopidato);
        }
    };

    const handleLukkModal = () => {
        settVisSplittModal(false);
        settKopieringFeil(undefined);
    };

    return (
        <>
            <KopierVilkårDagligReiseModal
                visModal={visSplittModal}
                onClose={handleLukkModal}
                onBekreft={handleBekreftKopiering}
                eksisterendeFom={vilkår.fom!} // Vilkår har alltid fom/tom-dato for daglig reise
                eksisterendeTom={vilkår.tom!}
                laster={lasterOppdatering}
                feilmelding={kopieringFeil}
            />
            {erStegRedigerbart && redigerer ? (
                <EndreVilkårDagligReise
                    vilkår={vilkår}
                    lagre={lagre}
                    avsluttRedigering={avsluttRedigering}
                />
            ) : (
                <>
                    <LesevisningVilkårDagligReise
                        vilkår={vilkår}
                        skalViseRedigeringsknapp={skalViseRedigeringsknapp}
                        startRedigering={handleStartRedigering}
                        startKopiering={handleStartKopiering}
                        feilmeldingRedigering={feilmeldingRedigering}
                        nullstillFeilmeldingRedigering={nullstillFeilmeldingRedigering}
                    />
                </>
            )}
        </>
    );
};
