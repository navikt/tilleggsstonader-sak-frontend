import { PiggdekkavgiftVilkårSkjema } from './typer';
import { validerPeriode } from '../../../../../utils/periode';

const MAKS_PIGGDEKKAVGIFT = 1400;

export interface FeilmeldingerPiggdekkavgift {
    fom?: string;
    tom?: string;
    aktivitet?: string;
    harNødvendigeUtgifter?: string;
    begrunnelseNødvendigeUtgifter?: string;
    vurderingBilligsteOblat?: string;
    typeOblat?: string;
    beløp?: string;
}

export function validerPiggdekkavgift(
    vilkår: PiggdekkavgiftVilkårSkjema,
    harGyldigAktivitet: boolean
): FeilmeldingerPiggdekkavgift {
    const feil: FeilmeldingerPiggdekkavgift = {};
    const periodefeil = validerPeriode(vilkår.periode);

    if (periodefeil?.fom) {
        feil.fom = periodefeil.fom;
    }

    if (periodefeil?.tom) {
        feil.tom = periodefeil.tom;
    }

    if (!harGyldigAktivitet) {
        feil.aktivitet = 'Du må velge en aktivitet';
    }

    if (!vilkår.harNødvendigeUtgifter) {
        feil.harNødvendigeUtgifter = 'Du må velge om bruker har nødvendige utgifter';
    }

    if (!vilkår.begrunnelseNødvendigeUtgifter.trim()) {
        feil.begrunnelseNødvendigeUtgifter = 'Du må skrive en begrunnelse';
    }

    if (vilkår.harNødvendigeUtgifter !== 'JA') {
        return feil;
    }

    if (!vilkår.vurderingBilligsteOblat.trim()) {
        feil.vurderingBilligsteOblat = 'Du må beskrive vurderingen';
    }

    if (!vilkår.typeOblat) {
        feil.typeOblat = 'Du må velge type oblat';
    }

    if (vilkår.beløp === undefined) {
        feil.beløp = 'Du må fylle ut beløp';
        return feil;
    }

    if (!Number.isInteger(vilkår.beløp)) {
        feil.beløp = 'Beløpet må være et heltall';
        return feil;
    }

    if (vilkår.beløp <= 0) {
        feil.beløp = 'Beløpet må være større enn 0';
    }

    if (vilkår.beløp > MAKS_PIGGDEKKAVGIFT) {
        feil.beløp = `Beløpet kan ikke være høyere enn ${MAKS_PIGGDEKKAVGIFT} kr`;
    }

    return feil;
}

export function harFeil(feilmeldinger: FeilmeldingerPiggdekkavgift): boolean {
    return Object.keys(feilmeldinger).length > 0;
}
