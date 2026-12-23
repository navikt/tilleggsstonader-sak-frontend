import React, { useState } from 'react';

import { VStack } from '@navikt/ds-react';

import { EndreDelvilkår } from './EndreDelvilkår';
import { useVilkårReiseTilSamling } from '../../../../../context/VilkårReiseTilSamlingContext/VilkårReiseTilSamlingContext';
import { SvarId } from '../../../../../typer/regel';
import { initierAktiveDelvilkår } from '../../regelstrukturUtils';
import { FeilmeldingerReiseTilSamling } from '../EndreVilkår/validering';
import {
    RegelIdReiseTilSamling,
    SvarAlternativ,
    TypeVilkårFakta,
} from '../typer/regelstrukturReiseTilSamling';
import { SvarOgBegrunnelse, SvarVilkårReiseTilSamling } from '../typer/vilkårReiseTilSamling';

interface Props {
    vurderinger: SvarVilkårReiseTilSamling;
    oppdaterVurderinger: (nyeSvar: SvarVilkårReiseTilSamling) => void;
    oppdaterGjeldendeFaktaType: (gjeldendeFakta: TypeVilkårFakta) => void;
    feilmeldinger: FeilmeldingerReiseTilSamling;
}

export const EndreVurderinger: React.FC<Props> = ({
    vurderinger,
    oppdaterVurderinger,
    oppdaterGjeldendeFaktaType,
    feilmeldinger,
}) => {
    const { regelstruktur } = useVilkårReiseTilSamling();

    const [aktiveVurderinger, settAktiveVurdering] = useState<Map<RegelIdReiseTilSamling, boolean>>(
        initierAktiveDelvilkår(vurderinger, regelstruktur)
    );

    const finnSvarMappingForRegel = (regelId: RegelIdReiseTilSamling): SvarAlternativ[] => {
        return regelstruktur[regelId].svaralternativer;
    };

    const oppdaterVurdering = (
        endretRegelId: RegelIdReiseTilSamling,
        nyVurdering: SvarOgBegrunnelse
    ) => {
        const oppdaterteVurderinger = {
            ...vurderinger,
            [endretRegelId]: nyVurdering,
        };

        const reglerSomSkalNullstilles = regelstruktur[endretRegelId].reglerSomMåNullstilles;

        reglerSomSkalNullstilles.forEach((regelId) => {
            oppdaterteVurderinger[regelId] = undefined;
        });

        oppdaterVurderinger(oppdaterteVurderinger);

        oppdaterAktiveSpørsmålOgGjeldedeFaktaType(
            reglerSomSkalNullstilles,
            endretRegelId,
            nyVurdering.svar
        );
    };

    const oppdaterAktiveSpørsmålOgGjeldedeFaktaType = (
        reglerSomErNullstilt: RegelIdReiseTilSamling[],
        endretRegelId: RegelIdReiseTilSamling,
        nyttSvar: SvarId
    ) => {
        const aktiveVurderingerKopi = new Map(aktiveVurderinger);

        reglerSomErNullstilt.forEach((spørsmål) => {
            aktiveVurderingerKopi.set(spørsmål, false);
        });

        const svar = finnSvarMappingForRegel(endretRegelId).find(
            (svar) => svar.svarId === nyttSvar
        );

        if (svar?.nesteRegelId) {
            aktiveVurderingerKopi.set(svar.nesteRegelId, true);
        }

        settAktiveVurdering(aktiveVurderingerKopi);

        oppdaterGjeldendeFaktaType(svar?.tilhørendeFaktaType ?? 'REISE_TIL_SAMLING_UBESTEMT');
    };

    /**
     * Begrunnelse har egen oppdateringsfunksjon fordi vi ikke ønsker å nullstille
     * andre delvilkår eller oppdatere aktive spørsmål når kun begrunnelsen endres.
     */
    const oppdaterBegrunnelse = (
        regelId: RegelIdReiseTilSamling,
        svar: SvarId,
        nyBegrunnelse: string
    ) => {
        oppdaterVurderinger({
            ...vurderinger,
            [regelId]: { svar: svar, begrunnelse: nyBegrunnelse },
        });
    };

    return (
        <VStack gap="space-16">
            {aktiveVurderinger.get(RegelIdReiseTilSamling.HAR_UTGIFTER_TIL_REISEN) && (
                <EndreDelvilkår
                    label="Har bruker utgifter til reisen?"
                    hjelpetekstKort="Vurder om bruker faktisk har utgifter til reisen. Dersom reisen er gratis eller utgiftene dekkes fullt ut på annen måte, har ikke bruker utgifter som kan dekkes."
                    regelId={RegelIdReiseTilSamling.HAR_UTGIFTER_TIL_REISEN}
                    vurdering={vurderinger.HAR_UTGIFTER_TIL_REISEN}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.HAR_UTGIFTER_TIL_REISEN
                    )}
                    feilmeldinger={feilmeldinger}
                />
            )}
            {aktiveVurderinger.get(RegelIdReiseTilSamling.AVSTAND_OVER_TRETTI_KM) && (
                <EndreDelvilkår
                    label="Er reiseavstanden 30 km eller mer hver vei?"
                    hjelpetekstKort="Vurder reiseavstand én vei"
                    regelId={RegelIdReiseTilSamling.AVSTAND_OVER_TRETTI_KM}
                    vurdering={vurderinger.AVSTAND_OVER_TRETTI_KM}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.AVSTAND_OVER_TRETTI_KM
                    )}
                    feilmeldinger={feilmeldinger}
                    begrunnelseHjelpetekst="Oppgi antall kilometer én vei som er lagt til grunn for vurderingen"
                />
            )}
            {aktiveVurderinger.get(RegelIdReiseTilSamling.ER_SAMLING_OBLIGATORISK) && (
                <EndreDelvilkår
                    label="Er samlingen obligatorisk?"
                    regelId={RegelIdReiseTilSamling.ER_SAMLING_OBLIGATORISK}
                    vurdering={vurderinger.ER_SAMLING_OBLIGATORISK}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.ER_SAMLING_OBLIGATORISK
                    )}
                    feilmeldinger={feilmeldinger}
                    begrunnelseHjelpetekst="Skriv dato for mottatt dokumentasjon i begrunnelses feltet"
                />
            )}
            {aktiveVurderinger.get(RegelIdReiseTilSamling.KAN_REISE_MED_OFFENTLIG_TRANSPORT) && (
                <EndreDelvilkår
                    label={'Har bruker mulighet til å reise med offentlig transport?'}
                    regelId={RegelIdReiseTilSamling.KAN_REISE_MED_OFFENTLIG_TRANSPORT}
                    vurdering={vurderinger.KAN_REISE_MED_OFFENTLIG_TRANSPORT}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.KAN_REISE_MED_OFFENTLIG_TRANSPORT
                    )}
                    feilmeldinger={feilmeldinger}
                />
            )}
            {aktiveVurderinger.get(RegelIdReiseTilSamling.DOKUMENTERTE_UTGIFTER) && (
                <EndreDelvilkår
                    label="Har bruker dokumenterte utgifter til reisen?"
                    regelId={RegelIdReiseTilSamling.DOKUMENTERTE_UTGIFTER}
                    vurdering={vurderinger.DOKUMENTERTE_UTGIFTER}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.DOKUMENTERTE_UTGIFTER
                    )}
                    feilmeldinger={feilmeldinger}
                />
            )}
            {aktiveVurderinger.get(RegelIdReiseTilSamling.KAN_REISE_MED_EGEN_BIL) && (
                <EndreDelvilkår
                    label={'Kan bruker benytte seg av privat bil?'}
                    regelId={RegelIdReiseTilSamling.KAN_REISE_MED_EGEN_BIL}
                    vurdering={vurderinger.KAN_REISE_MED_EGEN_BIL}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.KAN_REISE_MED_EGEN_BIL
                    )}
                    feilmeldinger={feilmeldinger}
                />
            )}
            {aktiveVurderinger.get(RegelIdReiseTilSamling.KAN_REISE_MED_DROSJE) && (
                <EndreDelvilkår
                    label="Kan bruker benytte drosje?"
                    regelId={RegelIdReiseTilSamling.KAN_REISE_MED_DROSJE}
                    vurdering={vurderinger.KAN_REISE_MED_DROSJE}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.KAN_REISE_MED_DROSJE
                    )}
                    feilmeldinger={feilmeldinger}
                />
            )}
            {aktiveVurderinger.get(RegelIdReiseTilSamling.HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE) && (
                <EndreDelvilkår
                    label="Har bruker dokumenterte utgifter til drosje?"
                    regelId={RegelIdReiseTilSamling.HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE}
                    vurdering={vurderinger.HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE}
                    oppdaterVurdering={oppdaterVurdering}
                    oppdaterBegrunnelseIVurdering={oppdaterBegrunnelse}
                    svaralternativer={finnSvarMappingForRegel(
                        RegelIdReiseTilSamling.HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE
                    )}
                    feilmeldinger={feilmeldinger}
                />
            )}
        </VStack>
    );
};
