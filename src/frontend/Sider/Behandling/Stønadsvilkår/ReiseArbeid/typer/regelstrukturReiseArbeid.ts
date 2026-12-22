import { ReiseArbeidFaktatype } from './faktaReiseArbeid';
import { BegrunnelseRegel } from '../../../../../typer/regel';

export interface Regel {
    erHovedregel: boolean;
    reglerSomMåNullstilles: string[];
    svaralternativer: Svaralternativ[];
}

export interface Svaralternativ {
    svarId: string;
    nesteRegelId: string | null;
    begrunnelseType: BegrunnelseRegel;
    tilhørendeFaktaType: ReiseArbeidFaktatype | null;
}

export type RegelstrukturReiseArbeid = Record<string, Regel>;
