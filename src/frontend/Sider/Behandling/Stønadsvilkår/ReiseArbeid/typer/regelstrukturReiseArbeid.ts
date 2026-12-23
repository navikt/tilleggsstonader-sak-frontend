import { ReiseArbeidFaktatype } from './faktaReiseArbeid';
import {
    RegelInfo,
    Regelstruktur,
    Svaralternativ as FellesSvaralternativ,
} from '../../../../../typer/regelstruktur';

// ReiseArbeid har ennå ikke egne regel-ID-er, så regel-ID er string.
export type Regel = RegelInfo<string, ReiseArbeidFaktatype>;

export type Svaralternativ = FellesSvaralternativ<string, ReiseArbeidFaktatype>;

export type RegelstrukturReiseArbeid = Regelstruktur<string, ReiseArbeidFaktatype>;
