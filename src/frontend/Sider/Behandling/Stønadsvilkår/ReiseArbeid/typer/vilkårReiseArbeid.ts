import { ReiseArbeidFakta } from './faktaReiseArbeid';
import { PeriodeStatus } from '../../../Inngangsvilkår/typer/vilkårperiode/vilkårperiode';
import { Delvilkår, Vilkårsresultat } from '../../../vilkår';

export type Svar = { svar: string; begrunnelse?: string };

export type LagreReise = {
    reisedato: string;
    svar: Record<string, Svar>;
    fakta: ReiseArbeidFakta;
};

export interface Reise {
    id: string;
    reisedato: string;
    resultat: Vilkårsresultat;
    status: PeriodeStatus;
    delvilkårsett: Delvilkår[];
    fakta: ReiseArbeidFakta;
    kanSlettesPermanent: boolean;
    slettetKommentar: string | null;
}
