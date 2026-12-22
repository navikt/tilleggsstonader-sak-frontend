import React from 'react';

import {
    BriefcaseIcon,
    CalculatorIcon,
    CarIcon,
    DocPencilIcon,
    EnvelopeClosedIcon,
    HouseHeartIcon,
    PersonRectangleIcon,
} from '@navikt/aksel-icons';
import { BodyShort } from '@navikt/ds-react';

import { Brev } from './Brev/Brev';
import { UtenBrev } from './Fanemeny/UtenBrev';
import Inngangsvilkår from './Inngangsvilkår/Inngangsvilkår';
import { FullførKjørelisteFane } from './Kjøreliste/FullførKjørelisteFane';
import { KjørelisteFane } from './Kjøreliste/KjørelisteFane';
import { RegistrerKjørelisteFane } from './Kjøreliste/RegistrerKjørelisteManuelt/RegistrerKjørelisteFane';
import { Simulering } from './Simulering/Simulering';
import { StønadsvilkårDagligReise } from './Stønadsvilkår/DagligReise/StønadsvilkårDagligReise';
import { StønadsvilkårFlytting } from './Stønadsvilkår/Flytting/StønadsvilkårFlytting';
import { StønadsvilkårReiseArbeid } from './Stønadsvilkår/ReiseArbeid/StønadsvilkårReiseArbeid';
import { StønadsvilkårReiseTilSamling } from './Stønadsvilkår/ReiseTilSamling/StønadsvilkårReiseTilSamling';
import { StønadsvilkårROAH } from './Stønadsvilkår/ROAH/StønadsvilkårROAH';
import Stønadsvilkår from './Stønadsvilkår/Stønadsvilkår';
import { VedtakOgBeregningBoutgifter } from './VedtakOgBeregning/Boutgifter/VedtakOgBeregningBoutgifter';
import { BeregningFaneDagligReise } from './VedtakOgBeregning/DagligReise/BeregningFane/BeregningFaneDagligReise';
import { VedtakOgBeregningDagligReise } from './VedtakOgBeregning/DagligReise/VedtakOgBeregningDagligReise';
import { VedtakOgBeregningFlytting } from './VedtakOgBeregning/Flytting/VedtakOgBeregningFlytting';
import VedtakOgBeregningLæremidler from './VedtakOgBeregning/Læremidler/VedtakOgBeregningLæremidler';
import VedtakOgBeregningPassAvBarn from './VedtakOgBeregning/PassAvBarn/VedtakOgBeregningPassAvBarn';
import { VedtakOgBeregningReiseTilSamling } from './VedtakOgBeregning/ReiseTilSamling/VedtakOgBeregningReiseTilSamling';
import { VedtakOgBeregningROAH } from './VedtakOgBeregning/ROAH/VedtakOgBeregningROAH';
import { Behandling } from '../../typer/behandling/behandling';
import { BehandlingResultat } from '../../typer/behandling/behandlingResultat';
import { Stønadstype } from '../../typer/behandling/behandlingTema';
import { BehandlingType } from '../../typer/behandling/behandlingType';
import { BehandlingÅrsak } from '../../typer/behandling/behandlingÅrsak';
import { Steg, stegErLåstForBehandling } from '../../typer/behandling/steg';

export type FanerMedRouter = {
    navn: FaneNavn | StønadsvilkårFaneNavn;
    path: FanePath;
    komponent: (behandlingId: string) => React.ReactNode | undefined;
    ikon?: React.ReactNode;
    erLåst?: boolean;
};

export enum FaneNavn {
    INNGANGSVILKÅR = 'Inngangsvilkår',
    VEDTAK_OG_BEREGNING = 'Vedtak og beregning',
    SIMULERING = 'Simulering',
    BREV = 'Vedtaksbrev',
    UTEN_BREV = 'Uten brev',

    // Faner som tilhører daglig reise
    VEDTAK = 'Vedtak',
    KJØRELISTE = 'Vurder kjøreliste',
    REGISTRER_KJØRELISTE = 'Registrer kjøreliste',
    BEREGNING = 'Beregning',
    FULLFØR_KJØRELISTE = 'Brev',
}

export enum StønadsvilkårFaneNavn {
    PASS_BARN = 'Pass barn',
    VILKÅR = 'Bolig/overnatting',
    DAGLIG_REISE = 'Daglige reiser',
    REISE_TIL_SAMLING = 'Samling',
    FLYTTING = 'Flytting',
    REISE_ARBEID = 'Reiser',
    OPPSTART_AVSLUTNING_HJEMREISE = 'Oppstart, avslutning og hjemreiser',
}

export const faneNavnStønadsvilkår: Record<
    Exclude<Stønadstype, Stønadstype.LÆREMIDLER>,
    StønadsvilkårFaneNavn
> = {
    BARNETILSYN: StønadsvilkårFaneNavn.PASS_BARN,
    BOUTGIFTER: StønadsvilkårFaneNavn.VILKÅR,
    DAGLIG_REISE_TSO: StønadsvilkårFaneNavn.DAGLIG_REISE,
    DAGLIG_REISE_TSR: StønadsvilkårFaneNavn.DAGLIG_REISE,
    REISE_TIL_SAMLING_TSO: StønadsvilkårFaneNavn.REISE_TIL_SAMLING,
    REISE_TIL_SAMLING_TSR: StønadsvilkårFaneNavn.REISE_TIL_SAMLING,
    FLYTTING_TSO: StønadsvilkårFaneNavn.FLYTTING,
    FLYTTING_TSR: StønadsvilkårFaneNavn.FLYTTING,
    REISE_ARBEID: StønadsvilkårFaneNavn.REISE_ARBEID,
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO: StønadsvilkårFaneNavn.OPPSTART_AVSLUTNING_HJEMREISE,
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR: StønadsvilkårFaneNavn.OPPSTART_AVSLUTNING_HJEMREISE,
};

export enum FanePath {
    INNGANGSVILKÅR = 'inngangsvilkar',
    STØNADSVILKÅR = 'stonadsvilkar',
    VEDTAK_OG_BEREGNING = 'vedtak-og-beregning',
    SIMULERING = 'simulering',
    BREV = 'brev',

    // Faner som tilhører daglig reise
    KJØRELISTE = 'kjoreliste',
    REGISTRER_KJØRELISTE = 'registrer-kjoreliste',
    BEREGNING = 'beregning',
    FULLFØR_KJØRELISTE = 'fullfor-kjoreliste',
}

export const faneTilSteg: Record<FanePath, Steg> = {
    inngangsvilkar: Steg.INNGANGSVILKÅR,
    stonadsvilkar: Steg.VILKÅR,
    'vedtak-og-beregning': Steg.BEREGNE_YTELSE,
    simulering: Steg.SIMULERING,
    brev: Steg.SEND_TIL_BESLUTTER,
    kjoreliste: Steg.KJØRELISTE,
    'registrer-kjoreliste': Steg.REGISTRER_KJØRELISTE,
    beregning: Steg.BEREGNING,
    'fullfor-kjoreliste': Steg.FULLFØR_KJØRELISTE,
};

export const stegTilFaneForBehandling = (behandling: Behandling): FanePath => {
    if (behandling.type === BehandlingType.KJØRELISTE) {
        return stegTilFaneForKjørelistebehandling(behandling.steg, behandling.behandlingsårsak);
    }

    if (behandling.kanViseKjøreliste === true) {
        return stegTilFaneForDagligReiseMedRammevedtak(behandling.steg);
    }

    return stegTilFaneStandard(behandling.steg);
};

const stegTilFaneStandard = (steg: Steg): FanePath => {
    switch (steg) {
        case Steg.INNGANGSVILKÅR:
            return FanePath.INNGANGSVILKÅR;
        case Steg.VILKÅR:
            return FanePath.STØNADSVILKÅR;
        case Steg.BEREGNE_YTELSE:
            return FanePath.VEDTAK_OG_BEREGNING;
        case Steg.SIMULERING:
            return FanePath.SIMULERING;
        case Steg.SEND_TIL_BESLUTTER:
            return FanePath.BREV;
        default:
            return FanePath.INNGANGSVILKÅR;
    }
};

const stegTilFaneForKjørelistebehandling = (steg: Steg, årsak: BehandlingÅrsak): FanePath => {
    switch (steg) {
        case Steg.REGISTRER_KJØRELISTE:
            return FanePath.REGISTRER_KJØRELISTE;
        case Steg.KJØRELISTE:
            return FanePath.KJØRELISTE;
        case Steg.BEREGNING:
            return FanePath.BEREGNING;
        case Steg.SIMULERING:
            return FanePath.SIMULERING;
        case Steg.BESLUTTE_VEDTAK:
            return årsak === BehandlingÅrsak.REGISTRER_KJØRELISTE_FOR_BRUKER
                ? FanePath.REGISTRER_KJØRELISTE
                : FanePath.KJØRELISTE;
        case Steg.SEND_TIL_BESLUTTER:
        case Steg.FULLFØR_KJØRELISTE:
            return FanePath.FULLFØR_KJØRELISTE;
        default:
            return FanePath.KJØRELISTE;
    }
};

const stegTilFaneForDagligReiseMedRammevedtak = (steg: Steg): FanePath => {
    switch (steg) {
        case Steg.INNGANGSVILKÅR:
            return FanePath.INNGANGSVILKÅR;
        case Steg.VILKÅR:
            return FanePath.STØNADSVILKÅR;
        case Steg.BEREGNE_YTELSE:
            return FanePath.VEDTAK_OG_BEREGNING;
        case Steg.KJØRELISTE:
            return FanePath.KJØRELISTE;
        case Steg.BEREGNING:
            return FanePath.BEREGNING;
        case Steg.SIMULERING:
            return FanePath.SIMULERING;
        case Steg.SEND_TIL_BESLUTTER:
            return FanePath.BREV;
        default:
            return FanePath.INNGANGSVILKÅR;
    }
};

export const isFanePath = (path: string): path is FanePath => {
    switch (path) {
        case FanePath.INNGANGSVILKÅR:
        case FanePath.STØNADSVILKÅR:
        case FanePath.VEDTAK_OG_BEREGNING:
        case FanePath.SIMULERING:
        case FanePath.BREV:
        case FanePath.REGISTRER_KJØRELISTE:
        case FanePath.KJØRELISTE:
        case FanePath.BEREGNING:
        case FanePath.FULLFØR_KJØRELISTE:
            return true;
        default:
            return false;
    }
};

export const faneErLåst = (behandling: Behandling, fanePath: FanePath) => {
    return stegErLåstForBehandling(behandling, faneTilSteg[fanePath]);
};

const årsakUtenBrev = (behandling: Behandling) =>
    behandling.behandlingsårsak === BehandlingÅrsak.KORRIGERING_UTEN_BREV ||
    behandling.behandlingsårsak === BehandlingÅrsak.MANUELT_OPPRETTET_UTEN_BREV;

const brevfane = (behandling: Behandling): FanerMedRouter[] => {
    if (behandling.resultat !== BehandlingResultat.HENLAGT && !årsakUtenBrev(behandling)) {
        return [
            {
                navn: FaneNavn.BREV,
                path: FanePath.BREV,
                komponent: () => <Brev />,
                ikon: <EnvelopeClosedIcon />,
                erLåst: faneErLåst(behandling, FanePath.BREV),
            },
        ];
    } else {
        return [];
    }
};

const sendTilBeslutterUtenBrev = (behandling: Behandling): FanerMedRouter[] => {
    if (årsakUtenBrev(behandling)) {
        return [
            {
                navn: FaneNavn.UTEN_BREV,
                path: FanePath.BREV,
                komponent: () => <UtenBrev />,
                ikon: <EnvelopeClosedIcon />,
                erLåst: faneErLåst(behandling, FanePath.BREV),
            },
        ];
    } else {
        return [];
    }
};

export const vedtakForBehandling = (behandling: Behandling): React.ReactNode => {
    switch (behandling.stønadstype) {
        case Stønadstype.REISE_ARBEID:
            return <BodyShort>Beregning for reise til arbeid er ikke tilgjengelig ennå.</BodyShort>;
        case Stønadstype.BARNETILSYN:
            return <VedtakOgBeregningPassAvBarn />;
        case Stønadstype.LÆREMIDLER:
            return <VedtakOgBeregningLæremidler />;
        case Stønadstype.BOUTGIFTER:
            return <VedtakOgBeregningBoutgifter />;
        case Stønadstype.DAGLIG_REISE_TSO:
            return <VedtakOgBeregningDagligReise />;
        case Stønadstype.DAGLIG_REISE_TSR:
            return <VedtakOgBeregningDagligReise />;
        case Stønadstype.REISE_TIL_SAMLING_TSO:
        case Stønadstype.REISE_TIL_SAMLING_TSR:
            return <VedtakOgBeregningReiseTilSamling />;
        case Stønadstype.FLYTTING_TSO:
        case Stønadstype.FLYTTING_TSR:
            return <VedtakOgBeregningFlytting />;
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO:
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR:
            return <VedtakOgBeregningROAH />;
    }
};

const stønadsvilkårFane = (behandling: Behandling): FanerMedRouter[] => {
    switch (behandling.stønadstype) {
        case Stønadstype.REISE_ARBEID:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: (behandlingId) => <StønadsvilkårReiseArbeid key={behandlingId} />,
                    ikon: <BriefcaseIcon />,
                },
            ];
        case Stønadstype.BARNETILSYN:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: () => <Stønadsvilkår stønadstype={Stønadstype.BARNETILSYN} />,
                    ikon: <HouseHeartIcon />,
                },
            ];
        case Stønadstype.BOUTGIFTER:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: () => <Stønadsvilkår stønadstype={Stønadstype.BOUTGIFTER} />,
                    ikon: <HouseHeartIcon />,
                },
            ];
        case Stønadstype.LÆREMIDLER:
            return [];
        case Stønadstype.DAGLIG_REISE_TSO:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: () => <StønadsvilkårDagligReise />,
                    ikon: <BriefcaseIcon />,
                },
            ];
        case Stønadstype.DAGLIG_REISE_TSR:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: () => <StønadsvilkårDagligReise />,
                    ikon: <BriefcaseIcon />,
                },
            ];
        case Stønadstype.REISE_TIL_SAMLING_TSO:
        case Stønadstype.REISE_TIL_SAMLING_TSR:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: () => <StønadsvilkårReiseTilSamling />,
                    ikon: <BriefcaseIcon />,
                },
            ];
        case Stønadstype.FLYTTING_TSO:
        case Stønadstype.FLYTTING_TSR:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: () => <StønadsvilkårFlytting />,
                    ikon: <BriefcaseIcon />,
                },
            ];
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO:
        case Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR:
            return [
                {
                    navn: faneNavnStønadsvilkår[behandling.stønadstype],
                    path: FanePath.STØNADSVILKÅR,
                    komponent: () => <StønadsvilkårROAH />,
                    ikon: <BriefcaseIcon />,
                },
            ];
    }
};

export const hentBehandlingfaner = (behandling: Behandling): FanerMedRouter[] => {
    if (behandling.type === BehandlingType.KJØRELISTE) {
        return kjørelistebehandlingFaner(behandling);
    }

    if (behandling.kanViseKjøreliste === true) {
        return dagligReisePrivatBilRevurderingFaner(behandling);
    }

    return [
        {
            navn: FaneNavn.INNGANGSVILKÅR,
            path: FanePath.INNGANGSVILKÅR,
            komponent: () => <Inngangsvilkår />,
            ikon: <PersonRectangleIcon />,
        },
        ...stønadsvilkårFane(behandling),
        {
            navn: FaneNavn.VEDTAK_OG_BEREGNING,
            path: FanePath.VEDTAK_OG_BEREGNING,
            komponent: () => vedtakForBehandling(behandling),
            ikon: <CalculatorIcon />,
            erLåst: faneErLåst(behandling, FanePath.VEDTAK_OG_BEREGNING),
        },
        {
            navn: FaneNavn.SIMULERING,
            path: FanePath.SIMULERING,
            komponent: () => <Simulering />,
            erLåst: faneErLåst(behandling, FanePath.SIMULERING),
        },
        ...brevfane(behandling),
        ...sendTilBeslutterUtenBrev(behandling),
    ];
};

const dagligReisePrivatBilRevurderingFaner = (behandling: Behandling): FanerMedRouter[] => [
    {
        navn: FaneNavn.INNGANGSVILKÅR,
        path: FanePath.INNGANGSVILKÅR,
        komponent: () => <Inngangsvilkår />,
        ikon: <PersonRectangleIcon />,
    },
    ...stønadsvilkårFane(behandling),
    {
        navn: FaneNavn.VEDTAK_OG_BEREGNING,
        path: FanePath.VEDTAK_OG_BEREGNING,
        komponent: () => vedtakForBehandling(behandling),
        ikon: <CalculatorIcon />,
        erLåst: faneErLåst(behandling, FanePath.VEDTAK_OG_BEREGNING),
    },
    {
        navn: FaneNavn.KJØRELISTE,
        path: FanePath.KJØRELISTE,
        komponent: () => <KjørelisteFane />,
        ikon: <CarIcon />,
        erLåst: faneErLåst(behandling, FanePath.KJØRELISTE),
    },
    {
        navn: FaneNavn.BEREGNING,
        path: FanePath.BEREGNING,
        komponent: () => <BeregningFaneDagligReise />,
        ikon: <CalculatorIcon />,
        erLåst: faneErLåst(behandling, FanePath.BEREGNING),
    },
    {
        navn: FaneNavn.SIMULERING,
        path: FanePath.SIMULERING,
        komponent: () => <Simulering />,
        erLåst: faneErLåst(behandling, FanePath.SIMULERING),
    },
    ...brevfane(behandling),
    ...sendTilBeslutterUtenBrev(behandling),
];

const kjørelistebehandlingFaner = (behandling: Behandling): FanerMedRouter[] => {
    const harRegistrerKjørelisteSteg =
        behandling.behandlingsårsak === BehandlingÅrsak.REGISTRER_KJØRELISTE_FOR_BRUKER;

    return [
        ...(harRegistrerKjørelisteSteg
            ? [
                  {
                      navn: FaneNavn.REGISTRER_KJØRELISTE,
                      path: FanePath.REGISTRER_KJØRELISTE,
                      komponent: () => <RegistrerKjørelisteFane />,
                      ikon: <DocPencilIcon />,
                  },
              ]
            : []),
        {
            navn: FaneNavn.KJØRELISTE,
            path: FanePath.KJØRELISTE,
            komponent: () => <KjørelisteFane />,
            ikon: <CarIcon />,
            erLåst: faneErLåst(behandling, FanePath.KJØRELISTE),
        },
        {
            navn: FaneNavn.BEREGNING,
            path: FanePath.BEREGNING,
            komponent: () => <BeregningFaneDagligReise />,
            ikon: <CalculatorIcon />,
            erLåst: faneErLåst(behandling, FanePath.BEREGNING),
        },
        {
            navn: FaneNavn.SIMULERING,
            path: FanePath.SIMULERING,
            komponent: () => <Simulering />,
            erLåst: faneErLåst(behandling, FanePath.SIMULERING),
        },
        {
            navn: FaneNavn.FULLFØR_KJØRELISTE,
            path: FanePath.FULLFØR_KJØRELISTE,
            komponent: () => <FullførKjørelisteFane />,
            ikon: <EnvelopeClosedIcon />,
            erLåst: faneErLåst(behandling, FanePath.FULLFØR_KJØRELISTE),
        },
    ];
};
