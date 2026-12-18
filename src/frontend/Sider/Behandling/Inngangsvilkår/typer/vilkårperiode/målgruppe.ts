import {
    SvarJaNei,
    VilkårPeriode,
    Vurdering,
    VurderingMedGammelManglerData,
} from './vilkårperiode';
import { SelectOption } from '../../../../../komponenter/Skjema/SelectMedOptions';
import { Stønadstype } from '../../../../../typer/behandling/behandlingTema';

export interface Målgruppe extends VilkårPeriode {
    type: MålgruppeType;
    faktaOgVurderinger: MålgruppeVurderinger;
}

export enum MålgruppeType {
    AAP = 'AAP',
    UFØRETRYGD = 'UFØRETRYGD',
    OMSTILLINGSSTØNAD = 'OMSTILLINGSSTØNAD',
    OPPHØRT_OMSTILLINGSSTØNAD = 'OPPHØRT_OMSTILLINGSSTØNAD',
    OVERGANGSSTØNAD = 'OVERGANGSSTØNAD',
    OPPHØRT_OVERGANGSSTØNAD = 'OPPHØRT_OVERGANGSSTØNAD',
    NEDSATT_ARBEIDSEVNE = 'NEDSATT_ARBEIDSEVNE',
    SYKEPENGER_100_PROSENT = 'SYKEPENGER_100_PROSENT',
    INGEN_MÅLGRUPPE = 'INGEN_MÅLGRUPPE',
    GJENLEVENDE_GAMMELT_REGELVERK = 'GJENLEVENDE_GAMMELT_REGELVERK', // Ikke støttet i backend, brukes kun for å vise feilmelding om manglende støtte ved valg av denne
    DAGPENGER = 'DAGPENGER',
    ARBEIDSSØKER = 'ARBEIDSSØKER',
    KVALIFISERINGSSTØNAD = 'KVALIFISERINGSSTØNAD',
    TILTAKSPENGER = 'TILTAKSPENGER',
    INNSATT_I_FENGSEL = 'INNSATT_I_FENGSEL',
    UNGDOMSPROGRAMMET = 'UNGDOMSPROGRAMMET',
    AKTIVITETSPENGER = 'AKTIVITETSPENGER',
}

export const erOpphørtStønadsMålgruppe = (type: string) =>
    type === MålgruppeType.OPPHØRT_OMSTILLINGSSTØNAD ||
    type === MålgruppeType.OPPHØRT_OVERGANGSSTØNAD;

export const MålgruppeTypeTilTekst: Record<MålgruppeType, string> = {
    AAP: 'AAP',
    UFØRETRYGD: 'Uføretrygd',
    OMSTILLINGSSTØNAD: 'Omstillingsstønad',
    OPPHØRT_OMSTILLINGSSTØNAD: 'Opphørt omstillingsstønad',
    OVERGANGSSTØNAD: 'Overgangsstønad - (tidl. kap. 15/overgangsregler)',
    OPPHØRT_OVERGANGSSTØNAD: 'Opphørt overgangsstønad',
    NEDSATT_ARBEIDSEVNE: 'Nedsatt arbeidsevne',
    SYKEPENGER_100_PROSENT: '100% sykepenger',
    INGEN_MÅLGRUPPE: 'Ingen målgruppe',
    GJENLEVENDE_GAMMELT_REGELVERK: 'Gjenlevende - gammelt regelverk',
    DAGPENGER: 'Dagpenger',
    ARBEIDSSØKER: 'Arbeidssøker',
    KVALIFISERINGSSTØNAD: 'Kvalifiseringsstønad',
    TILTAKSPENGER: 'Tiltakspenger',
    INNSATT_I_FENGSEL: 'Innsatt i fengsel',
    UNGDOMSPROGRAMMET: 'Ungdomsprogrammet',
    AKTIVITETSPENGER: 'Aktivitetspenger',
};

const målgrupper: Record<Stønadstype, Record<MålgruppeType, boolean>> = {
    [Stønadstype.BARNETILSYN]: {
        AAP: true,
        UFØRETRYGD: true,
        OMSTILLINGSSTØNAD: true,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: true,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: true,
        SYKEPENGER_100_PROSENT: false,
        INGEN_MÅLGRUPPE: true,
        GJENLEVENDE_GAMMELT_REGELVERK: true,
        DAGPENGER: false,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: true,
    },
    [Stønadstype.LÆREMIDLER]: {
        AAP: true,
        UFØRETRYGD: true,
        OMSTILLINGSSTØNAD: true,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: true,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: true,
        SYKEPENGER_100_PROSENT: false,
        INGEN_MÅLGRUPPE: true,
        GJENLEVENDE_GAMMELT_REGELVERK: true,
        DAGPENGER: false,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: true,
    },
    [Stønadstype.BOUTGIFTER]: {
        AAP: true,
        UFØRETRYGD: true,
        OMSTILLINGSSTØNAD: true,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: true,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: true,
        SYKEPENGER_100_PROSENT: false,
        INGEN_MÅLGRUPPE: true,
        GJENLEVENDE_GAMMELT_REGELVERK: true,
        DAGPENGER: false,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: true,
    },
    [Stønadstype.DAGLIG_REISE_TSO]: {
        AAP: true,
        UFØRETRYGD: true,
        OMSTILLINGSSTØNAD: true,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: true,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: true,
        INGEN_MÅLGRUPPE: true,
        GJENLEVENDE_GAMMELT_REGELVERK: true,
        SYKEPENGER_100_PROSENT: false,
        DAGPENGER: false,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: true,
    },

    [Stønadstype.DAGLIG_REISE_TSR]: {
        DAGPENGER: true,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: true,
        TILTAKSPENGER: true,
        INNSATT_I_FENGSEL: true,
        INGEN_MÅLGRUPPE: true,
        AAP: false,
        UFØRETRYGD: false,
        OMSTILLINGSSTØNAD: false,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: false,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: false,
        SYKEPENGER_100_PROSENT: false,
        GJENLEVENDE_GAMMELT_REGELVERK: false,
        UNGDOMSPROGRAMMET: true,
        AKTIVITETSPENGER: false,
    },

    [Stønadstype.REISE_TIL_SAMLING_TSO]: {
        AAP: true,
        UFØRETRYGD: true,
        OMSTILLINGSSTØNAD: true,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: true,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: true,
        INGEN_MÅLGRUPPE: true,
        GJENLEVENDE_GAMMELT_REGELVERK: true,
        SYKEPENGER_100_PROSENT: false,
        DAGPENGER: false,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: true,
    },
    [Stønadstype.REISE_TIL_SAMLING_TSR]: {
        DAGPENGER: true,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: true,
        TILTAKSPENGER: true,
        INNSATT_I_FENGSEL: true,
        INGEN_MÅLGRUPPE: true,
        AAP: false,
        UFØRETRYGD: false,
        OMSTILLINGSSTØNAD: false,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: false,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: false,
        SYKEPENGER_100_PROSENT: false,
        GJENLEVENDE_GAMMELT_REGELVERK: false,
        UNGDOMSPROGRAMMET: true,
        AKTIVITETSPENGER: false,
    },

    [Stønadstype.FLYTTING_TSO]: {
        AAP: true,
        UFØRETRYGD: true,
        OMSTILLINGSSTØNAD: true,
        OPPHØRT_OMSTILLINGSSTØNAD: true,
        OVERGANGSSTØNAD: true,
        OPPHØRT_OVERGANGSSTØNAD: true,
        NEDSATT_ARBEIDSEVNE: true,
        INGEN_MÅLGRUPPE: true,
        GJENLEVENDE_GAMMELT_REGELVERK: true,
        SYKEPENGER_100_PROSENT: false,
        DAGPENGER: false,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: true,
    },

    [Stønadstype.FLYTTING_TSR]: {
        DAGPENGER: false,
        ARBEIDSSØKER: true,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        INGEN_MÅLGRUPPE: true,
        AAP: false,
        UFØRETRYGD: false,
        OMSTILLINGSSTØNAD: false,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: false,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: false,
        SYKEPENGER_100_PROSENT: false,
        GJENLEVENDE_GAMMELT_REGELVERK: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: false,
    },
    [Stønadstype.REISE_ARBEID]: {
        DAGPENGER: false,
        ARBEIDSSØKER: true,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        INGEN_MÅLGRUPPE: true,
        AAP: false,
        UFØRETRYGD: false,
        OMSTILLINGSSTØNAD: false,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: false,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: false,
        SYKEPENGER_100_PROSENT: false,
        GJENLEVENDE_GAMMELT_REGELVERK: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: false,
    },
    // TODO: avklar målgrupper for REISE_OPPSTART_AVSLUTNING_HJEMREISE
    [Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO]: {
        AAP: true,
        UFØRETRYGD: true,
        OMSTILLINGSSTØNAD: true,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: true,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: true,
        INGEN_MÅLGRUPPE: true,
        GJENLEVENDE_GAMMELT_REGELVERK: true,
        SYKEPENGER_100_PROSENT: false,
        DAGPENGER: false,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: false,
        TILTAKSPENGER: false,
        INNSATT_I_FENGSEL: false,
        UNGDOMSPROGRAMMET: false,
        AKTIVITETSPENGER: true,
    },
    [Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR]: {
        DAGPENGER: true,
        ARBEIDSSØKER: false,
        KVALIFISERINGSSTØNAD: true,
        TILTAKSPENGER: true,
        INNSATT_I_FENGSEL: true,
        INGEN_MÅLGRUPPE: true,
        AAP: false,
        UFØRETRYGD: false,
        OMSTILLINGSSTØNAD: false,
        OPPHØRT_OMSTILLINGSSTØNAD: false,
        OVERGANGSSTØNAD: false,
        OPPHØRT_OVERGANGSSTØNAD: false,
        NEDSATT_ARBEIDSEVNE: false,
        SYKEPENGER_100_PROSENT: false,
        GJENLEVENDE_GAMMELT_REGELVERK: false,
        UNGDOMSPROGRAMMET: true,
        AKTIVITETSPENGER: false,
    },
};

export const målgrupperForStønad: Record<Stønadstype, MålgruppeType[]> = Object.entries(
    målgrupper
).reduce(
    (prev, [stønadstype, målgruppe]) => {
        prev[stønadstype as Stønadstype] = Object.entries(målgruppe)
            .filter(([, skalMed]) => skalMed)
            .map(([målgruppe]) => målgruppe) as MålgruppeType[];
        return prev;
    },
    {} as Record<Stønadstype, MålgruppeType[]>
);

export const målgruppeTilYtelsestypeTekst = (type: MålgruppeType) => {
    switch (type) {
        case MålgruppeType.NEDSATT_ARBEIDSEVNE:
        case MålgruppeType.INGEN_MÅLGRUPPE:
            return undefined;
        default:
            return MålgruppeTypeTilTekst[type];
    }
};

export const målgruppeTypeTilTekst = (type: MålgruppeType | '') => {
    if (type === '') return type;

    return MålgruppeTypeTilTekst[type];
};

export const målgruppeTypeOptionsForStønad = (stønadstype: Stønadstype): SelectOption[] => {
    return målgrupperForStønad[stønadstype].map((type) => ({
        value: type,
        label: målgruppeTypeTilTekst(type),
    }));
};
export const målgruppeTypeOptions: SelectOption[] = Object.entries(MålgruppeTypeTilTekst).map(
    ([value, label]) => ({
        value: value,
        label: label,
    })
);

export const målgruppeTypeOptionsForVedtaksperiode = målgruppeTypeOptions.filter(
    (option) =>
        option.value !== MålgruppeType.INGEN_MÅLGRUPPE &&
        option.value !== MålgruppeType.SYKEPENGER_100_PROSENT
);

export interface MålgruppeVurderinger {
    medlemskap: Vurdering | undefined;
    utgifterDekketAvAnnetRegelverk: Vurdering | undefined;
    mottarSykepengerForFulltidsstilling: VurderingMedGammelManglerData | undefined;
    aldersvilkår: Vurdering | undefined;
    lønnet?: Vurdering;
}

export interface SvarMålgruppe {
    svarMedlemskap: SvarJaNei | undefined;
    svarUtgifterDekketAvAnnetRegelverk: SvarJaNei | undefined;
    svarMottarSykepengerForFulltidsstilling: SvarJaNei | undefined | 'GAMMEL_MANGLER_DATA';
    svarLønnet: SvarJaNei | undefined;
}

export interface MålgruppeFaktaOgSvar extends SvarMålgruppe {
    '@type': 'MÅLGRUPPE';
}
