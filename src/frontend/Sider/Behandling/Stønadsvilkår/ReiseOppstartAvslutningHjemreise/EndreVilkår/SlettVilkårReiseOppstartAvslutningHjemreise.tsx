import React, { FC } from 'react';

import SlettVilkårModal from '../../../Vilkårvurdering/EndreVilkår/SlettVilkårModal';
import {
    erReisevilkår,
    SlettVilkårFunksjon,
    ParaplyvilkårReiseOppstartAvslutningHjemreise,
    VilkårReiseOppstartAvslutningHjemreise,
} from '../typer/vilkårReiseOppstartAvslutningHjemreise';

type EndreVilkårProps = {
    lagretVilkår:
        | VilkårReiseOppstartAvslutningHjemreise
        | ParaplyvilkårReiseOppstartAvslutningHjemreise
        | undefined;
    avsluttRedigering: () => void;
    slett: SlettVilkårFunksjon | undefined;
};

export const SlettVilkårReiseOppstartAvslutningHjemreise: FC<EndreVilkårProps> = ({
    lagretVilkår,
    avsluttRedigering,
    slett,
}) => {
    if (!lagretVilkår || !slett) {
        return null;
    }

    const slettLagretVilkår = (slettetBegrunnelse: string | undefined) =>
        slett(lagretVilkår.id, slettetBegrunnelse);

    return (
        <div className={'right'}>
            <SlettVilkårModal
                vilkår={lagretVilkår}
                avsluttRedigering={avsluttRedigering}
                kanSlettesPermanent={lagretVilkår?.status === 'NY'}
                slettVilkår={slettLagretVilkår}
                metadataLabel={erReisevilkår(lagretVilkår) ? 'Reiseformål' : 'Vilkår'}
                metadata={
                    erReisevilkår(lagretVilkår)
                        ? (lagretVilkår.fakta.typeReiseformål ?? '-')
                        : 'Midlertidig bosted'
                }
            />
        </div>
    );
};
