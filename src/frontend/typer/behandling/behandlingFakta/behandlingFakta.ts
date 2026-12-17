import { FaktaAdresse } from './faktaAdresse';
import {
    FaktaAktivitet,
    FaktaAktivitetDagligReise,
    FaktaAktivitetReiseTilSamling,
} from './faktaAktivitet';
import { FaktaArena } from './faktaArena';
import { FaktaBarn } from './faktaBarn';
import { FaktaBoligEllerOvernatting } from './faktaBoligEllerOvernattig';
import { FaktaDokumentasjon } from './faktaDokumentasjon';
import { FaktaFlyttingDetaljer } from './faktaFlytting';
import { FaktaHovedytelse } from './faktaHovedytelse';
import { FaktaPersonopplysninger } from './faktaPersonopplysninger';
import { FaktaReise } from './faktaReise';
import { FaktaROAHAdresser, FaktaROAHBarnOgSærligeBehov, FaktaROAHReise } from './faktaROAH';
import { FaktaUtdanning } from './faktaUtdanning';
import { Stønadstype } from '../behandlingTema';
import { FaktaSamling } from './faktaSamlinger';
import { JaNei } from '../../common';

interface BehandlingFaktaInterface {
    søknadMottattTidspunkt?: string;
    hovedytelse: FaktaHovedytelse;
    arena?: FaktaArena;
    dokumentasjon?: FaktaDokumentasjon;
    '@type': Stønadstype;
}
export interface BehandlingFaktaPassAvBarn extends BehandlingFaktaInterface {
    aktivitet: FaktaAktivitet;
    barn: FaktaBarn[];
    '@type': Stønadstype.BARNETILSYN;
}

export interface BehandlingFaktaLæremidler extends BehandlingFaktaInterface {
    utdanning: FaktaUtdanning;
    alder?: number;
    '@type': Stønadstype.LÆREMIDLER;
}

export interface BehandlingFaktaBoutgifter extends BehandlingFaktaInterface {
    '@type': Stønadstype.BOUTGIFTER;
    aktiviteter: FaktaAktivitet;
    boligEllerOvernatting: FaktaBoligEllerOvernatting;
    personopplysninger: FaktaPersonopplysninger;
}
export interface BehandlingFaktaDagligReise extends BehandlingFaktaInterface {
    '@type': Stønadstype.DAGLIG_REISE_TSO | Stønadstype.DAGLIG_REISE_TSR;
    aktiviteter: FaktaAktivitetDagligReise;
    personopplysninger: FaktaPersonopplysninger;
    reiser: FaktaReise[];
}

export interface BehandlingFaktaReiseTilSamling extends BehandlingFaktaInterface {
    '@type': Stønadstype.REISE_TIL_SAMLING_TSO | Stønadstype.REISE_TIL_SAMLING_TSR;
    aktiviteter: FaktaAktivitetReiseTilSamling;
    samlinger: FaktaSamling[];
    avreiseadresse?: FaktaAvreiseadresse;
}

export interface FaktaAvreiseadresse {
    skalReiseFraFolkeregistrertAdresse?: JaNei;
    adresseDetSkalReisesFra?: FaktaAdresse;
}

export interface BehandlingFaktaFlytting extends BehandlingFaktaInterface {
    '@type': Stønadstype.FLYTTING_TSO | Stønadstype.FLYTTING_TSR;
    flyttingDetaljer?: FaktaFlyttingDetaljer;
    erRegistrertSomArbeidssøker?: JaNei;
}

export interface BehandlingFaktaReiseOppstartAvslutningHjemreise extends BehandlingFaktaInterface {
    '@type':
        | Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO
        | Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR;
    aktivitet?: FaktaAktivitet;
    adresser?: FaktaROAHAdresser;
    barnOgSærligeBehov?: FaktaROAHBarnOgSærligeBehov;
    reiser: FaktaROAHReise[];
}

export interface BehandlingFaktaReiseArbeid {
    '@type': Stønadstype.REISE_ARBEID;
    søknadMottattTidspunkt?: string;
    hovedytelse?: FaktaHovedytelse;
    dokumentasjon?: FaktaDokumentasjon;
    arena: FaktaArena | null;
}

export type BehandlingFakta =
    | BehandlingFaktaPassAvBarn
    | BehandlingFaktaLæremidler
    | BehandlingFaktaBoutgifter
    | BehandlingFaktaDagligReise
    | BehandlingFaktaReiseTilSamling
    | BehandlingFaktaFlytting
    | BehandlingFaktaReiseOppstartAvslutningHjemreise
    | BehandlingFaktaReiseArbeid;
