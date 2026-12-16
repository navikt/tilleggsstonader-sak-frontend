import { SvarJaNei, VilkårPeriodeAktivitet, Vurdering } from './vilkårperiode';

export interface AktivitetROAHTso extends VilkårPeriodeAktivitet {
    kildeId?: string;
    faktaOgVurderinger: AktivitetROAHTsoFaktaOgVurderinger;
}

export interface AktivitetROAHTsoFaktaOgVurderinger {
    '@type': 'AKTIVITET_REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO';
    lønnet: Vurdering | undefined;
}

export interface AktivitetROAHTsoFaktaOgSvar {
    '@type': 'AKTIVITET_REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO';
    svarLønnet: SvarJaNei | undefined;
}

export interface AktivitetROAHTsr extends VilkårPeriodeAktivitet {
    kildeId?: string;
    faktaOgVurderinger: AktivitetROAHTsrFaktaOgVurderinger;
}

export interface AktivitetROAHTsrFaktaOgVurderinger {
    '@type': 'AKTIVITET_REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR';
}

export interface AktivitetROAHTsrFaktaOgSvar {
    '@type': 'AKTIVITET_REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR';
}
