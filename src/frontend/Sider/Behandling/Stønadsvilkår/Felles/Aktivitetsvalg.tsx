import React, { FC } from 'react';

import { Select } from '@navikt/ds-react';

import { FeilmeldingMaksBredde } from '../../../../komponenter/Visningskomponenter/FeilmeldingFastBredde';
import { formaterIsoPeriode, perioderOverlapper } from '../../../../utils/dato';
import { Periode } from '../../../../utils/periode';
import {
    Aktivitet,
    AktivitetTypeTilTekst,
} from '../../Inngangsvilkår/typer/vilkårperiode/aktivitet';
import { VilkårPeriodeResultat } from '../../Inngangsvilkår/typer/vilkårperiode/vilkårperiode';

export function finnOppfylteAktiviteter(aktiviteter: Aktivitet[], periode: Periode): Aktivitet[] {
    return aktiviteter.filter(
        (aktivitet) =>
            aktivitet.resultat === VilkårPeriodeResultat.OPPFYLT &&
            (!periode.fom || !periode.tom || perioderOverlapper(aktivitet, periode))
    );
}

interface Props {
    aktiviteter: Aktivitet[];
    aktivitetId: string | undefined;
    velgAktivitet: (aktivitetId: string) => void;
    feil?: string;
}

export const Aktivitetsvalg: FC<Props> = ({ aktiviteter, aktivitetId, velgAktivitet, feil }) => (
    <FeilmeldingMaksBredde $maxWidth={300}>
        <Select
            label="Aktivitet"
            size="small"
            error={feil}
            value={aktivitetId || ''}
            onChange={(e) => velgAktivitet(e.target.value)}
        >
            <option value="">Velg aktivitet</option>
            {aktiviteter.map((aktivitet) => (
                <option key={aktivitet.globalId} value={aktivitet.globalId}>
                    {AktivitetTypeTilTekst[aktivitet.type]} (
                    {formaterIsoPeriode(aktivitet.fom, aktivitet.tom)})
                </option>
            ))}
        </Select>
    </FeilmeldingMaksBredde>
);
