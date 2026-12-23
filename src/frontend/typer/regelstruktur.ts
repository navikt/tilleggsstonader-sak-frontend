import { BegrunnelseRegel, SvarId } from './regel';

/**
 * Felles form på regelstrukturen backend sender for stønadsvilkår (RegelstrukturDto i sak).
 * Hver stønad har egne regel-ID-er (R) og faktatyper (F), som sendes inn som typeparametere.
 *
 * Backend sender `null` når et svar ikke har neste regel eller faktatype.
 */
export interface Svaralternativ<R extends string, F extends string> {
    svarId: SvarId;
    nesteRegelId: R | null;
    begrunnelseType: BegrunnelseRegel;
    tilhørendeFaktaType: F | null;
}

export interface RegelInfo<R extends string, F extends string> {
    erHovedregel: boolean;
    reglerSomMåNullstilles: R[];
    svaralternativer: Svaralternativ<R, F>[];
}

export type Regelstruktur<R extends string, F extends string> = Record<R, RegelInfo<R, F>>;

export const regelstrukturEntries = <R extends string, F extends string>(
    regelstruktur: Partial<Regelstruktur<R, F>>
): [R, RegelInfo<R, F>][] =>
    (Object.entries(regelstruktur) as [R, RegelInfo<R, F> | undefined][]).filter(
        (entry): entry is [R, RegelInfo<R, F>] => entry[1] !== undefined
    );
