import { RegelId, SvarId } from '../../../typer/regel';
import { StønadsvilkårType } from '../vilkår';

const svarteksterReiseArbeid = {
    JA_MANGLENDE_ORIENTERING_OM_REISESTØNAD:
        'Ja, bruker har ikke fått tilstrekkelig orientering fra Nav om muligheten til å få stønad til reisen',
    JA_FORMIDLET_FRA_UTLANDET_TIL_ARBEID_I_NORGE:
        'Ja, bruker er formidlet av Nav fra et annet land til arbeid i Norge og skal tiltre på et nytt arbeidssted',
    INNKALLING_TIL_NAV_FOR_OPPFØLGING: 'Innkalling til Nav for oppfølging for å komme i arbeid',
    JOBBINTERVJU_ANNET_STED_ENN_BOSTEDET: 'Jobbintervju et annet sted enn bostedet',
    TILTREDELSE_PÅ_NYTT_ARBEIDSSTED: 'Tiltredelse på nytt arbeidssted',
    ANNET_REISEFORMÅL: 'Annet',
};

export const svarIdTilTekst: Record<SvarId, string> = {
    ...svarteksterReiseArbeid,
    // Felles
    JA: 'Ja',
    NEI: 'Nei',

    // FLYTTING FELLES
    FLYTTEBYRÅ: 'Flyttebyrå',
    FLYTTER_SELV: 'Flytter selv',

    // FLYTTING TSO
    FLYTTING_VED_OPPSTART_ELLER_AVSLUTNING_AV_TILTAK_ELLER_UTDANNING:
        'Flytting ved oppstart eller avslutning av tiltak eller utdanning',
    FLYTTER_TIL_AKTIVITETSSTED: 'Ja, flytter til aktivitetssted',
    FLYTTER_TIL_HJEMSTED: 'Ja, flytter til hjemsted',
    ARBEID_ETTER_GJENNOMFØRT_AKTIVITET:
        'Flytting i forbindelse med arbeid etter gjennomført tiltak eller utdanning',
    ENSLIG_FORSØRGER_ELLER_GJENLEVENDE_STARTER_I_ARBEID:
        'Enslig mor eller far eller gjenlevende som flytter fra hjemstedet for å starte i arbeid',

    // FLYTTING TSR
    JA_IKKE_TILSTREKKELIG_ORIENTERING:
        'Ja, bruker har ikke fått tilstrekkelig orientering fra Nav om muligheten til å søke om flyttestønad og fristen for å fremsette krav',
    JA_FRA_ANNET_LAND_ARBEID_I_NORGE:
        'Ja, bruker er formidlet av Nav fra et annet land til arbeid i Norge, og har flyttet for å begynne i arbeidet',
    NEI_INGEN_UNNTAK: 'Nei, foreligger ingen unntak',

    // PASS_BARN
    TRENGER_MER_TILSYN_ENN_JEVNALDRENDE:
        'Ja, legeerklæring viser at barnet har behov for vesentlig mer pleie/tilsyn',
    FORSØRGER_HAR_LANGVARIG_ELLER_UREGELMESSIG_ARBEIDSTID:
        'Ja, tiltak/utdanningssted har dokumentert at søker er borte fra hjemmet utover vanlig arbeidstid',
};

export const svarIdTilTekstKorversjon: Record<string, string> = {
    ...svarteksterReiseArbeid,
    // Felles
    JA: 'Ja',
    NEI: 'Nei',

    // FLYTTING FELLES
    FLYTTEBYRÅ: 'Flyttebyrå',
    FLYTTER_SELV: 'Flytter selv',

    // FLYTTING TSO
    FLYTTING_VED_OPPSTART_ELLER_AVSLUTNING_AV_TILTAK_ELLER_UTDANNING:
        'Flytting ved oppstart eller avslutning av tiltak eller utdanning',
    FLYTTER_TIL_AKTIVITETSSTED: 'Ja, flytter til aktivitetssted',
    FLYTTER_TIL_HJEMSTED: 'Ja, flytter til hjemsted',
    ARBEID_ETTER_GJENNOMFØRT_AKTIVITET:
        'Flytting i forbindelse med arbeid etter gjennomført tiltak eller utdanning',
    ENSLIG_FORSØRGER_ELLER_GJENLEVENDE_STARTER_I_ARBEID:
        'Enslig mor eller far eller gjenlevende som flytter fra hjemstedet for å starte i arbeid',

    // FLYTTING TSR
    JA_IKKE_TILSTREKKELIG_ORIENTERING:
        'Ja, bruker har ikke fått tilstrekkelig orientering fra Nav om muligheten til å søke om flyttestønad og fristen for å fremsette krav',
    JA_FRA_ANNET_LAND_ARBEID_I_NORGE:
        'Ja, bruker er formidlet av Nav fra et annet land til arbeid i Norge, og har flyttet for å begynne i arbeidet',
    NEI_INGEN_UNNTAK: 'Nei, foreligger ingen unntak',

    // PASS_BARN
    TRENGER_MER_TILSYN_ENN_JEVNALDRENDE:
        'Legeerklæring viser at barnet har behov for vesentlig mer pleie/tilsyn',
    FORSØRGER_HAR_LANGVARIG_ELLER_UREGELMESSIG_ARBEIDSTID:
        'Tiltak/utdanningssted har dokumentert at søker er borte fra hjemmet utover vanlig arbeidstid',
};

const spørsmålReiseArbeid = {
    SØKER_FØR_REISEN: 'Er søknaden fremmet før reisen finner sted?',
    FORELIGGER_DET_UNNTAK_FOR_REISEN:
        'Foreligger det unntak fra kravet om at søknaden må ha blitt fremmet før reisen fant sted?',
    FORMÅL_MED_REISE_ARBEID: 'Hvorfor må bruker reise?',
    FORMÅL_MED_REISE_VED_FORMIDLING_FRA_UTLANDET: 'Hvorfor må bruker reise?',
    REISEAVSTAND_MINST_50_KM_HVER_VEI: 'Er reiseavstanden 50 kilometer eller mer hver vei?',
};

export const regelIdTilSpørsmål: Record<RegelId, string> = {
    ...spørsmålReiseArbeid,

    ROAH_KAN_REISE_MED_OFFENTLIG_TRANSPORT:
        'Har bruker mulighet til å reise med offentlig transport?',
    ROAH_HAR_DOKUMENTERTE_UTGIFTER_TIL_REISEN: 'Har bruker dokumenterte utgifter til reisen?',
    ROAH_KAN_BENYTTE_PRIVAT_BIL: 'Kan bruker benytte seg av privat bil?',
    ROAH_BENYTTET_TAXI: 'Benyttet bruker taxi?',
    // PASS_BARN
    ANNEN_FORELDER_MOTTAR_STØTTE: 'Mottar den andre forelderen støtte til pass av barnet?',
    UTGIFTER_DOKUMENTERT: 'Har bruker dokumenterte utgifter til pass?',
    HAR_FULLFØRT_FJERDEKLASSE: 'Er barnet ferdig med 4. skoleår?',
    UNNTAK_ALDER:
        'Har barnet behov for pass utover 4. skoleår, og er behovet tilfredsstillende dokumentert?',

    // BOUTGIFTER
    NØDVENDIGE_MERUTGIFTER: 'Har søker nødvendige merutgifter til overnatting?',
    DOKUMENTERT_UTGIFTER_OVERNATTING: `Har søker dokumentert utgifter til overnatting tilfredsstillende?`,
    HØYERE_BOUTGIFTER_SAMMENLIGNET_MED_TIDLIGERE:
        'Har søker dokumentert høyere boutgifter på aktivitetssted sammenlignet med tidligere bolig?',
    NØDVENDIG_Å_BO_NÆRMERE_AKTIVITET: 'Er det nødvendig for søker å bo nærmere aktivitetsstedet?',
    RETT_TIL_BOSTØTTE: 'Har søker rett til bostøtte for boligen de søker om støtte til?',
    HØYERE_UTGIFTER_HELSEMESSIG_ÅRSAKER: 'Har søker høyere utgifter grunnet helsemessige årsaker?',
    DOKUMENTERT_UTGIFTER_BOLIG: 'Har søker dokumentert utgifter til bolig tilfredsstillende?',
    DOKUMENTERT_DELTAKELSE: `Har søker dokumentert at de har samling/eksamen/opptaksprøve/kurs på datoene for overnatting?`,

    // DAGLIG_REISE
    AVSTAND_OVER_SEKS_KM: 'Er reiseavstanden 6 km eller mer?',
    KAN_REISE_MED_OFFENTLIG_TRANSPORT: 'Kan bruker benytte offentlig transport?',
    KAN_KJØRE_MED_EGEN_BIL: 'Kan bruker kjøre selv?',
    KAN_REISE_MED_TAXI: 'Kan bruker reise med taxi?',

    // REISE_TIL_SAMLING
    HAR_UTGIFTER_TIL_REISEN: 'Har bruker utgifter til reisen?',
    AVSTAND_OVER_TRETTI_KM: 'Er reiseavstanden 30 km eller mer hver vei?',
    ER_SAMLING_OBLIGATORISK: 'Er samlingen obligatorisk?',
    KAN_REISE_MED_EGEN_BIL: 'Kan bruker benytte seg av privat bil?',
    DOKUMENTERTE_UTGIFTER: 'Har bruker dokumenterte utgifter til reisen?',

    // FLYTTING FELLES
    HAR_UTGIFTER_TIL_FLYTTING: 'Har bruker utgifter til flyttingen?',
    HVORDAN_SKAL_BRUKER_FLYTTE: 'Skal bruker benytte seg av flyttebyrå, eller flytter bruker selv?',

    // FLYTTING TSO
    HVILKEN_FORBINDELSE_FLYTTER_BRUKER: 'I hvilken forbindelse flytter bruker?',
    MÅ_FLYTTE_FOR_Å_GJENNOMFØRE_AKTIVITET: 'Må bruker flytte fra/til hjemsted?',
    FLYTTER_IFBM_ARBEID_ETTER_AKTIVITET:
        'Må bruker flytte i forbindelse med arbeid etter gjennomført tiltak eller utdanning?',
    MÅ_FLYTTE_FOR_Å_STARTE_I_ARBEID:
        'Må bruker flytte fra hjemstedet for å starte i arbeid på et annet sted?',

    // FLYTTING TSR
    SØKER_FØR_FLYTTING_ER_GJENNOMFØRT: 'Er søknaden fremmet før flyttingen finner sted?',
    MÅ_FLYTTE_FOR_Å_STARTE_I_ARBEID_OPPFYLT:
        'Må bruker flytte fra hjemstedet for å starte i arbeid på et annet sted?',
    MÅ_FLYTTE_FOR_Å_STARTE_I_ARBEID_IKKE_OPPFYLT:
        'Må bruker flytte fra hjemstedet for å starte i arbeid på et annet sted?',
    FORELIGGER_DET_UNNTAK:
        'Foreligger det unntak fra kravet om at søknaden må ha blitt fremmet før flyttingen fant sted?',
};

export const regelIdTilSpørsmålKortversjon: Record<RegelId, string> = {
    ...spørsmålReiseArbeid,
    // PASS_BARN
    ANNEN_FORELDER_MOTTAR_STØTTE: 'Mottar annen forelder støtte?',
    UTGIFTER_DOKUMENTERT: 'Dokumentert utgifter?',
    HAR_FULLFØRT_FJERDEKLASSE: 'Ferdig med 4. skoleår?',
    UNNTAK_ALDER: 'Unntak fra aldersregelen?',

    // BOUTGIFTER
    NØDVENDIGE_MERUTGIFTER: 'Har nødvendige merutgifter?',
    DOKUMENTERT_UTGIFTER_OVERNATTING: `Dokumentert utgift tilfredsstillende?`,
    HØYERE_BOUTGIFTER_SAMMENLIGNET_MED_TIDLIGERE: 'Høyere utgift på aktivitetssted?',
    NØDVENDIG_Å_BO_NÆRMERE_AKTIVITET: 'Nødvendig å bo nærmere aktivitetssted?',
    RETT_TIL_BOSTØTTE: 'Rett til bostøtte?',
    HØYERE_UTGIFTER_HELSEMESSIG_ÅRSAKER: 'Høyere utgift av helsemessige årsak?',
    DOKUMENTERT_UTGIFTER_BOLIG: 'Dokumentert utgift tilfredsstillende?',
    DOKUMENTERT_DELTAKELSE: `Dokumentert samling e.l.?`,

    // DAGLIG_REISE
    AVSTAND_OVER_SEKS_KM: 'Reiseavstand 6 km eller mer?',
    UNNTAK_SEKS_KM: 'Unntak fra seks kilometers regelen?',
    KAN_REISE_MED_OFFENTLIG_TRANSPORT: 'Kan benytte offentlig transport?',
    KAN_KJØRE_MED_EGEN_BIL: 'Kan bruker kjøre selv?',
    KAN_REISE_MED_TAXI: 'Kan bruker reise med taxi?',

    // REISE_TIL_SAMLING
    HAR_UTGIFTER_TIL_REISEN: 'Har utgifter til reisen?',
    AVSTAND_OVER_TRETTI_KM: 'Reiseavstand 30 km eller mer?',
    ER_SAMLING_OBLIGATORISK: 'Er samlingen obligatorisk?',
    KAN_REISE_MED_EGEN_BIL: 'Kan benytte privat bil?',
    DOKUMENTERTE_UTGIFTER: 'Dokumenterte utgifter til reisen?',
    KAN_REISE_MED_DROSJE: 'Kan reise med drosje?',
    HAR_DOKUMENTERTE_UTGIFTER_TIL_DROSJE: 'Dokumenterte utgifter til drosje?',

    // FLYTTING FELLES
    HAR_UTGIFTER_TIL_FLYTTING: 'Har bruker utgifter til flyttingen?',
    HVORDAN_SKAL_BRUKER_FLYTTE: 'Skal bruker benytte seg av flyttebyrå, eller flytter bruker selv?',

    // FLYTTING TSO
    HVILKEN_FORBINDELSE_FLYTTER_BRUKER: 'I hvilken forbindelse flytter bruker?',
    MÅ_FLYTTE_FOR_Å_GJENNOMFØRE_AKTIVITET: 'Må bruker flytte fra/til hjemsted?',
    FLYTTER_IFBM_ARBEID_ETTER_AKTIVITET:
        'Må bruker flytte i forbindelse med arbeid etter gjennomført tiltak eller utdanning?',
    MÅ_FLYTTE_FOR_Å_STARTE_I_ARBEID:
        'Må bruker flytte fra hjemstedet for å starte i arbeid på et annet sted?',

    // FLYTTING TSR
    SØKER_FØR_FLYTTING_ER_GJENNOMFØRT: 'Er søknaden fremmet før flyttingen finner sted?',
    MÅ_FLYTTE_FOR_Å_STARTE_I_ARBEID_OPPFYLT:
        'Må bruker flytte fra hjemstedet for å starte i arbeid på et annet sted?',
    MÅ_FLYTTE_FOR_Å_STARTE_I_ARBEID_IKKE_OPPFYLT:
        'Må bruker flytte fra hjemstedet for å starte i arbeid på et annet sted?',
    FORELIGGER_DET_UNNTAK:
        'Foreligger det unntak fra kravet om at søknaden må ha blitt fremmet før flyttingen fant sted?',

    // REISE_OPPSTART_AVSLUTNING_HJEMREISE
    ROAH_HAR_UTGIFTER_TIL_REISEN: 'Har utgifter til reisen?',
    ROAH_KAN_REISE_MED_OFFENTLIG_TRANSPORT: 'Kan benytte offentlig transport?',
    ROAH_HAR_DOKUMENTERTE_UTGIFTER_TIL_REISEN: 'Dokumenterte utgifter til reisen?',
    ROAH_KAN_BENYTTE_PRIVAT_BIL: 'Kan benytte privat bil?',
    ROAH_BENYTTET_TAXI: 'Benyttet taxi?',
    ROAH_HJEMREISE_HAR_REISER_IGJEN_AV_KVOTE: 'Reiser igjen av ordinær kvote?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_UTENFOR_KVOTE: 'Særlig behov for hjemreisen?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_UTENFOR_KVOTE: 'Særlig behov dokumentert?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_INNENFOR_KVOTE: 'Særlig behov for hjemreisen?',
    ROAH_HJEMREISE_SÆRLIG_BEHOV_DOKUMENTERT_INNENFOR_KVOTE: 'Særlig behov dokumentert?',
};

export const hjelpetekster: Record<RegelId, string[]> = {
    UTGIFTER_DOKUMENTERT: [
        'Hvis dokumentasjon mangler eller er mangelfull sender du mangelbrev før du gjør vurderingen. Sett saken på vent. Frist er 14 dager frem  i tid.',
        'Faktura fra SFO/AKS må inneholde barnets navn, gjelde for perioden som bruker har fått stønad for og inneholde summen bruker har betalt for pass og hva som er utgifter til kost.',
        'Faktura fra barnehage må i tillegg inneholde eventuelle kostnader til bleier, så det er mulig å trekke dette fra.',
        'Ved privat pass så skal det vurderes om det er sannsynlig at søker har hatt utgifter til barnepass i perioden det søkes for. Avtale mellom barnepasser og søker eller A-melding kan være eksempler på dokumentasjon som godtas. Skjermbilde av betalinger via vipps eller bankutskrift godkjennes ikke. ',
    ],
    NØDVENDIGE_MERUTGIFTER: [
        'Det må vurderes om aktivitetsstedet er i naturlig pendleravstand fra bostedet. Ved vurdering av naturlig pendleravstand skal det blant annet legges vekt på avstanden mellom hjem og aktivitetssted, tilgjengelig transportmidler, reisetid, kostnader og ev. andre forhold knyttet til søker.',
    ],
    NØDVENDIG_Å_BO_NÆRMERE_AKTIVITET: [
        'Det må vurderes om aktivitetsstedet er i naturlig pendleravstand fra bostedet. Ved vurdering av naturlig pendleravstand skal det blant annet legges vekt på avstanden mellom hjem og aktivitetssted, tilgjengelig transportmidler, reisetid, kostnader og ev. andre forhold knyttet til søker.',
    ],
};

export const vilkårTypeTilUtgiftTekst: Record<StønadsvilkårType, string> = {
    PASS_BARN: 'Månedlig utgift',
    UTGIFTER_OVERNATTING: 'Utgift',
    LØPENDE_UTGIFTER_EN_BOLIG: 'Merutgifter per måned',
    LØPENDE_UTGIFTER_TO_BOLIGER: 'Merutgifter per måned',
    DAGLIG_REISE: '',
    DAGLIG_REISE_PIGGDEKK: 'Beløp per måned',
    REISE_TIL_SAMLING: '',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE: '',
    FLYTTING_TSO: '',
    FLYTTING_TSR: '',
    REISE_ARBEID: '',
};

export const vilkårTypeTilUtgiftHjelpeTekst: Record<StønadsvilkårType, string | undefined> = {
    PASS_BARN: undefined,
    UTGIFTER_OVERNATTING: undefined,
    LØPENDE_UTGIFTER_EN_BOLIG:
        'Merutgift utgjør differansen mellom boutgift på aktivitetsstedet og boutgift på tidligere hjemsted. Eventuelle inntekter for utleie av bolig skal ikke være med i beregningen.',
    LØPENDE_UTGIFTER_TO_BOLIGER:
        'Merutgiften tilsvarer utgiften til boligen på aktivitetsstedet, som kommer i tillegg til utgifter til bolig på hjemstedet. Eventuelle inntekter for utleie av bolig skal ikke være med i beregningen.',
    DAGLIG_REISE: undefined,
    DAGLIG_REISE_PIGGDEKK: undefined,
    REISE_TIL_SAMLING: undefined,
    REISE_OPPSTART_AVSLUTNING_HJEMREISE: undefined,
    FLYTTING_TSO: undefined,
    FLYTTING_TSR: undefined,
    REISE_ARBEID: undefined,
};

export const vilkårTypeTilTekst: Record<StønadsvilkårType, string> = {
    PASS_BARN: 'Pass av barn',
    UTGIFTER_OVERNATTING: 'Utgifter til overnatting',
    LØPENDE_UTGIFTER_EN_BOLIG: 'Løpende utgifter til en bolig',
    LØPENDE_UTGIFTER_TO_BOLIGER: 'Løpende utgifter til to boliger',
    DAGLIG_REISE: 'Daglige reiser',
    DAGLIG_REISE_PIGGDEKK: 'Piggdekkavgift',
    REISE_TIL_SAMLING: 'Samlinger',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE: 'Oppstart, avslutning og hjemreiser',
    FLYTTING_TSO: 'Flytting',
    FLYTTING_TSR: 'Flytting',
    REISE_ARBEID: 'Reise til arbeid',
};
