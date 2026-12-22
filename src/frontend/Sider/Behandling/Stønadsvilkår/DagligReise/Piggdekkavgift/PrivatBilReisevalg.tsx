import React, { FC } from 'react';

import { Select } from '@navikt/ds-react';

import { FeilmeldingMaksBredde } from '../../../../../komponenter/Visningskomponenter/FeilmeldingFastBredde';
import { formaterIsoPeriode } from '../../../../../utils/dato';
import { PeriodeStatus } from '../../../Inngangsvilkår/typer/vilkårperiode/vilkårperiode';
import { erFaktaPrivatBil } from '../typer/faktaDagligReise';
import { VilkårDagligReise } from '../typer/vilkårDagligReise';

export type PrivatBilReise = VilkårDagligReise & { globalId: string };

export function finnPrivatBilReiser(vilkårsett: VilkårDagligReise[]): PrivatBilReise[] {
    return vilkårsett.filter(
        (vilkår): vilkår is PrivatBilReise =>
            vilkår.globalId !== undefined &&
            vilkår.status !== PeriodeStatus.SLETTET &&
            erFaktaPrivatBil(vilkår.fakta)
    );
}

export function beskrivReise(reise: VilkårDagligReise): string {
    const adresse = reise.adresse || 'Reise med privat bil';
    if (!reise.fom || !reise.tom) {
        return adresse;
    }
    return `${adresse} (${formaterIsoPeriode(reise.fom, reise.tom)})`;
}

interface Props {
    reiser: PrivatBilReise[];
    valgtReise: string | undefined;
    velgReise: (globalId: string | undefined) => void;
    feil?: string;
}

export const PrivatBilReisevalg: FC<Props> = ({ reiser, valgtReise, velgReise, feil }) => (
    <FeilmeldingMaksBredde $maxWidth={400}>
        <Select
            label="Reise med privat bil"
            size="small"
            error={feil}
            value={valgtReise || ''}
            onChange={(e) => velgReise(e.target.value || undefined)}
        >
            <option value="">Velg reise</option>
            {reiser.map((reise) => (
                <option key={reise.globalId} value={reise.globalId}>
                    {beskrivReise(reise)}
                </option>
            ))}
        </Select>
    </FeilmeldingMaksBredde>
);
