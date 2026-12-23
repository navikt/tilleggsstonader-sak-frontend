import { BegrunnelseRegel, SvarId } from '../../../typer/regel';
import { Regelstruktur, regelstrukturEntries, Svaralternativ } from '../../../typer/regelstruktur';
import { Delvilkår } from '../vilkår';

interface SvarOgBegrunnelse {
    svar: SvarId;
    begrunnelse: string | undefined;
}

/**
 * Bygger svar per regel fra første delvilkårsett. Stønadene som bruker dette har kun ett delvilkårsett.
 */
export const initierSvarFraDelvilkår = <R extends string, S extends Partial<Record<R, unknown>>>(
    delvilkårsett: Delvilkår[] | undefined,
    tomtSvar: S
): S => {
    const delvilkår = delvilkårsett?.[0];
    if (!delvilkår) {
        return tomtSvar;
    }

    return delvilkår.vurderinger.reduce(
        (acc, vurdering) => {
            acc[vurdering.regelId as R] = vurdering.svar
                ? { svar: vurdering.svar, begrunnelse: vurdering.begrunnelse || '' }
                : undefined;
            return acc;
        },
        {} as Partial<Record<R, SvarOgBegrunnelse | undefined>>
    ) as S;
};

/**
 * Setter hvilke delvilkår som skal være aktive basert på eksisterende svar.
 *
 * Regler med svar aktiveres, og eventuelle nesteRegelId fra valgte svar aktiveres også.
 * Allerede aktiverte regler overskrives ikke.
 */
export const initierAktiveDelvilkår = <R extends string, F extends string>(
    svar: Partial<Record<R, { svar: SvarId } | undefined>>,
    regelstruktur: Partial<Regelstruktur<R, F>>
): Map<R, boolean> => {
    const regler = regelstrukturEntries(regelstruktur);
    const harEksisterendeSvar = Object.values(svar).some((svar) => svar !== undefined);

    if (!harEksisterendeSvar) {
        // Hvis ingen eksisterende svar, sett kun hovedregeler som aktive
        return new Map(regler.map(([regelId, regelInfo]) => [regelId, regelInfo.erHovedregel]));
    }

    const aktiveRegler = new Map<R, boolean>();

    regler.forEach(([regelId, regelInfo]) => {
        const eksisterendeSvar = svar[regelId]?.svar;
        const gjeldendeRegelErBesvart = eksisterendeSvar !== undefined;

        if (!aktiveRegler.has(regelId)) {
            aktiveRegler.set(regelId, gjeldendeRegelErBesvart);
        }

        // Sett etterfølgende regelId-er til aktive dersom regel er besvart
        if (gjeldendeRegelErBesvart) {
            const valgtAlternativ = regelInfo.svaralternativer.find(
                (svaralternativ) => svaralternativ.svarId === eksisterendeSvar
            );

            if (valgtAlternativ?.nesteRegelId) {
                aktiveRegler.set(valgtAlternativ.nesteRegelId, true);
            }
        }
    });

    return aktiveRegler;
};

export const finnBegrunnelsestypeForSvar = <R extends string, F extends string>(
    svaralternativer: Svaralternativ<R, F>[],
    valgtSvar?: SvarId
): BegrunnelseRegel => {
    if (!valgtSvar) return BegrunnelseRegel.UTEN;

    const valgtAlternativ = svaralternativer.find(
        (svaralternativ) => svaralternativ.svarId === valgtSvar
    );

    return valgtAlternativ ? valgtAlternativ.begrunnelseType : BegrunnelseRegel.UTEN;
};
