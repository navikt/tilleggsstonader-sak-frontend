import { BegrunnelseRegel, SvarId } from '../../../../../typer/regel';

export interface RegelstrukturROAH {
    oppstart: Regelstruktur;
    avslutning: Regelstruktur;
    hjemreise: Regelstruktur;
    midlertidigBostedPeriode: Regelstruktur;
}

export enum RegelIdROAH {
    ROAH_HAR_UTGIFTER_TIL_REISEN = 'ROAH_HAR_UTGIFTER_TIL_REISEN',
    ROAH_KAN_REISE_MED_OFFENTLIG_TRANSPORT = 'ROAH_KAN_REISE_MED_OFFENTLIG_TRANSPORT',
    ROAH_HAR_DOKUMENTERTE_UTGIFTER_TIL_REISEN = 'ROAH_HAR_DOKUMENTERTE_UTGIFTER_TIL_REISEN',
    ROAH_KAN_BENYTTE_PRIVAT_BIL = 'ROAH_KAN_BENYTTE_PRIVAT_BIL',
    ROAH_BENYTTET_TAXI = 'ROAH_BENYTTET_TAXI',
    ROAH_HJEMREISE_HAR_REISER_IGJEN_AV_KVOTE = 'ROAH_HJEMREISE_HAR_REISER_IGJEN_AV_KVOTE',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_UTENFOR_KVOTE = 'ROAH_HJEMREISE_SÆRLIG_BEHOV_UTENFOR_KVOTE',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_UTENFOR_KVOTE = 'ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_UTENFOR_KVOTE',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_INNENFOR_KVOTE = 'ROAH_HJEMREISE_SÆRLIG_BEHOV_INNENFOR_KVOTE',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_INNENFOR_KVOTE = 'ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_INNENFOR_KVOTE',
    ROAH_MÅ_BO_MIDLERTIDIG_BORTE = 'ROAH_MÅ_BO_MIDLERTIDIG_BORTE',
    ROAH_HAR_BARN_UNDER_18_ÅR_SOM_FLYTTER_MED = 'ROAH_HAR_BARN_UNDER_18_ÅR_SOM_FLYTTER_MED',
    ROAH_HAR_BARN_IKKE_FULLFØRT_FJERDE_SKOLEÅR_HJEMME = 'ROAH_HAR_BARN_IKKE_FULLFØRT_FJERDE_SKOLEÅR_HJEMME',
    ROAH_HAR_DOKUMENTERTE_SÆRSKILTE_BEHOV_FLERE_HJEMREISER = 'ROAH_HAR_DOKUMENTERTE_SÆRSKILTE_BEHOV_FLERE_HJEMREISER',
}

export interface RegelInfo {
    erHovedregel: boolean;
    reglerSomMåNullstilles: RegelIdROAH[];
    svaralternativer: SvarAlternativ[];
}

export type Regelstruktur = Partial<Record<RegelIdROAH, RegelInfo>>;

export interface SvarAlternativ {
    svarId: SvarId;
    nesteRegelId: RegelIdROAH | undefined;
    begrunnelseType: BegrunnelseRegel;
    tilhørendeFaktaType: TypeVilkårFakta;
}

export type TypeVilkårFakta =
    | 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_OFFENTLIG_TRANSPORT'
    | 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_PRIVAT_BIL'
    | 'REISE_OPPSTART_AVSLUTNING_HJEMREISE_UBESTEMT';

export const regelIdTilSpørsmålROAH: Record<RegelIdROAH, string> = {
    ROAH_HAR_UTGIFTER_TIL_REISEN: 'Har bruker utgifter til reisen?',
    ROAH_KAN_REISE_MED_OFFENTLIG_TRANSPORT:
        'Har bruker mulighet til å reise med offentlig transport?',
    ROAH_HAR_DOKUMENTERTE_UTGIFTER_TIL_REISEN: 'Har bruker dokumenterte utgifter til reisen?',
    ROAH_KAN_BENYTTE_PRIVAT_BIL: 'Kan bruker benytte seg av privat bil?',
    ROAH_BENYTTET_TAXI: 'Benyttet bruker taxi?',
    ROAH_HJEMREISE_HAR_REISER_IGJEN_AV_KVOTE: 'Har bruker flere reiser igjen av ordinær kvote?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_UTENFOR_KVOTE:
        'Har brukeren et særlig behov for å gjennomføre denne hjemreisen?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_UTENFOR_KVOTE:
        'Er behovet tilfredsstillende dokumentert?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_INNENFOR_KVOTE:
        'Har brukeren et særlig behov for å gjennomføre denne hjemreisen?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_INNENFOR_KVOTE:
        'Er behovet tilfredsstillende dokumentert?',
    ROAH_MÅ_BO_MIDLERTIDIG_BORTE:
        'Må bruker midlertidig bo borte hjemmefra for å delta på aktiviteten?',
    ROAH_HAR_BARN_UNDER_18_ÅR_SOM_FLYTTER_MED: 'Har bruker barn under 18 år som flytter med?',
    ROAH_HAR_BARN_IKKE_FULLFØRT_FJERDE_SKOLEÅR_HJEMME:
        'Har bruker barn som ikke har fullført 4. skoleår, som bor hjemme?',
    ROAH_HAR_DOKUMENTERTE_SÆRSKILTE_BEHOV_FLERE_HJEMREISER:
        'Har bruker dokumentert andre varige særskilte behov som gir rett på flere hjemreiser?',
};

export const regelIdTilBeskrivelseROAH: Partial<Record<RegelIdROAH, string>> = {
    ROAH_HJEMREISE_HAR_REISER_IGJEN_AV_KVOTE: 'Ordinær kvote inkluderer ekstra reiser pga. barn',
};
