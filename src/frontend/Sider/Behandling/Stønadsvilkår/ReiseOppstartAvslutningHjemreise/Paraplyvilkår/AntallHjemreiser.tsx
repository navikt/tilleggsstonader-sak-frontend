import React from 'react';

import { BodyShort, HStack, Label } from '@navikt/ds-react';

import { useVilkårReiseOppstartAvslutningHjemreise } from '../../../../../context/VilkårReiseOppstartAvslutningHjemreiseContext/VilkårReiseOppstartAvslutningHjemreiseContext';
import { PeriodeStatus } from '../../../Inngangsvilkår/typer/vilkårperiode/vilkårperiode';
import { Vilkårsresultat } from '../../../vilkår';
import { RegelIdROAH } from '../typer/regelstrukturReiseOppstartAvslutningHjemreise';
import {
    ParaplyvilkårReiseOppstartAvslutningHjemreise,
    VilkårReiseOppstartAvslutningHjemreise,
} from '../typer/vilkårReiseOppstartAvslutningHjemreise';

const reglerForSærligBehov: string[] = [
    RegelIdROAH.ROAH_HJEMREISE_SÆRLIG_BEHOV_UTENFOR_KVOTE,
    RegelIdROAH.ROAH_HJEMREISE_SÆRLIG_BEHOV_INNENFOR_KVOTE,
];

const erPgaSærligBehov = (reise: VilkårReiseOppstartAvslutningHjemreise) =>
    reise.delvilkårsett.some((delvilkår) =>
        delvilkår.vurderinger.some(
            (vurdering) =>
                reglerForSærligBehov.includes(vurdering.regelId) && vurdering.svar === 'JA'
        )
    );

export const AntallHjemreiser: React.FC<{
    paraplyvilkår: ParaplyvilkårReiseOppstartAvslutningHjemreise;
}> = ({ paraplyvilkår }) => {
    const { reiser } = useVilkårReiseOppstartAvslutningHjemreise();

    if (!paraplyvilkår.globalId) return null;

    const hjemreiser = reiser.filter(
        (reise) =>
            reise.parentVilkår === paraplyvilkår.globalId &&
            reise.fakta.typeReiseformål === 'HJEMREISE' &&
            reise.resultat === Vilkårsresultat.OPPFYLT &&
            (reise.status as string) !== PeriodeStatus.SLETTET
    );
    // Samme telling som backend: bare oppfylte hjemreiser, og samme fom og tom regnes som én hjemreise
    const hjemreiserPerPeriode = Map.groupBy(hjemreiser, (reise) => `${reise.fom}_${reise.tom}`);
    const antallSærligBehov = [...hjemreiserPerPeriode.values()].filter((reiserIPeriode) =>
        reiserIPeriode.some(erPgaSærligBehov)
    ).length;
    const antallOrdinærKvote = hjemreiserPerPeriode.size - antallSærligBehov;

    return (
        <HStack gap="space-32">
            <div>
                <BodyShort size="small">Hjemreise ordinær kvote</BodyShort>
                <Label size="small">
                    {paraplyvilkår.fakta.antallHjemreiserOrdinærKvote != null
                        ? `${antallOrdinærKvote} av ${paraplyvilkår.fakta.antallHjemreiserOrdinærKvote}`
                        : antallOrdinærKvote}
                </Label>
            </div>
            <div>
                <BodyShort size="small">Hjemreise særlige behov</BodyShort>
                <Label size="small">{antallSærligBehov}</Label>
            </div>
        </HStack>
    );
};
