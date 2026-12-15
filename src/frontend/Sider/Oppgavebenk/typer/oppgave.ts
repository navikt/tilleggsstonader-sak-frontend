import { Enheter, FortroligEnhet, IkkeFortroligEnhet } from './enhet';
import { Oppgavetype, Prioritet } from './oppgavetema';
import { ÅrsakSettPåVent } from '../../../komponenter/SettPåVent/typer';

export interface OppgaveRequest {
    behandlingstema?: Behandlingstema;
    behandlingstype?: OppgaveBehandlingstype;
    oppgavetype?: Oppgavetype;
    enhet?: FortroligEnhet | IkkeFortroligEnhet;
    oppgaverPåVent: boolean;
    saksbehandler?: string;
    journalpostId?: string;
    tilordnetRessurs?: string;
    tildeltRessurs?: boolean;
    opprettetFom?: string;
    opprettetTom?: string;
    fristFom?: string;
    fristTom?: string;
    ident?: string;

    limit: number;
    offset: number;
    orderBy: OppgaveOrderBy;
    order: OppgaveOrder;
}

export type OppgaveOrderBy = 'OPPRETTET_TIDSPUNKT' | 'AKTIV_DATO' | 'FRIST' | 'ENDRET_TIDSPUNKT';
export type OppgaveOrder = 'ASC' | 'DESC';

export interface OppgaverResponse {
    antallTreffTotalt: number;
    oppgaver: Oppgave[];
}

export interface OppgaveBruker {
    ident?: string;
    type?: OppgaveBrukerType;
}

export interface Oppgave {
    id: number;
    versjon: number;

    bruker?: OppgaveBruker;
    tildeltEnhetsnr?: string;
    tema?: string;
    oppgavetype?: Oppgavetype;
    aktivDato?: string;
    prioritet?: Prioritet;
    status?: string;

    endretAvEnhetsnr?: string;
    eksisterendeOppgaveId?: string;
    opprettetAvEnhetsnr?: string;
    journalpostId?: string;
    journalpostkilde?: string;
    behandlesAvApplikasjon: string;
    saksreferanse?: string;
    bnr?: string;
    samhandlernr?: string;
    aktoerId?: string;
    orgnr?: string;
    tilordnetRessurs?: string;
    beskrivelse?: string;
    temagruppe?: string;
    behandlingstema?: Behandlingstema;
    behandlingstype?: OppgaveBehandlingstype;
    mappeId?: number;
    fristFerdigstillelse?: string;
    opprettetTidspunkt?: string;
    opprettetAv?: string;
    endretAv?: string;
    ferdigstiltTidspunkt?: string;
    endretTidspunkt?: string;

    /*
    Ekstra felter som er lagt til i backend
     */
    navn?: string;
    behandlingId?: string;
    sendtTilTotrinnskontrollAv?: string;
    erOpphør: boolean;
    erKjøreliste: boolean;
    venterPå?: ÅrsakSettPåVent[];
    sattPåVentAv?: string;
    sattPåventKommentar?: string;
}

export interface IOppgaveIdent {
    ident: string;
    gruppe: IdentGruppe;
}

export enum IdentGruppe {
    AKTOERID = 'AKTOERID',
    FOLKEREGISTERIDENT = 'FOLKEREGISTERIDENT',
    NPID = 'NPID',
    ORGNR = 'ORGNR',
    SAMHANDLERNR = 'SAMHANDLERNR',
}

export enum OppgaveBrukerType {
    PERSON = 'PERSON',
    ARBEIDSGIVER = 'ARBEIDSGIVER',
    SAMHANDLER = 'SAMHANDLER',
}

export enum Behandlingstema {
    PASS_AV_BARN = 'ab0300',
    LÆREMIDLER = 'ab0292',
    BOUTGIFTER = 'ab0286',
    DAGLIG_REISE_TSR = 'ab0287',
    DAGLIG_REISE_TSO = 'ab0288',
    REISE_TIL_SAMLING_TSO = 'ab0294',
    REISE_TIL_SAMLING_TSR = 'ab0293',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO = 'ab0296',
    REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR = 'ab0295',
    FLYTTING_TSO = 'ab0290',
    FLYTTING_TSR = 'ab0289',
    REISE_ARBEID = 'ab0297',
}

export const behandlingstemaTilTekst: Record<Behandlingstema, string> = {
    ab0300: 'Pass av barn',
    ab0292: 'Læremidler',
    ab0286: 'Bolig/overnatting',
    ab0288: 'Daglige reiser - Nay',
    ab0287: 'Daglige reiser - Tiltaksenheten',
    ab0294: 'Reise til samling - Nay',
    ab0293: 'Reise til samling - Tiltaksenheten',
    ab0296: 'Reise oppstart avslutning hjemreise - Nay',
    ab0295: 'Reise oppstart avslutning hjemreise - Tiltaksenheten',
    ab0290: 'Flytting - Nay',
    ab0289: 'Flytting - Tiltaksenheten',
    ab0297: 'Reise for å komme i arbeid',
};

export enum OppgaveBehandlingstype {
    Anke = 'ae0046',
    Klage = 'ae0058',
    Utland = 'ae0106',
    TidligereHjemsendtsak = 'ae0114',
    HjemsendtTilNyBehandling = 'ae0115',
    AktivitetspengerKlage = 'ae0297',
    Aktivitetspenger = 'ae0298',
}

export const erAktivitetspengerBehandlingstype = (behandlingstype?: OppgaveBehandlingstype) =>
    behandlingstype === OppgaveBehandlingstype.Aktivitetspenger ||
    behandlingstype === OppgaveBehandlingstype.AktivitetspengerKlage;

export const erKlageBehandlingstype = (behandlingstype?: OppgaveBehandlingstype) =>
    behandlingstype === OppgaveBehandlingstype.Klage ||
    behandlingstype === OppgaveBehandlingstype.AktivitetspengerKlage;
export const oppgaveBehandlingstypeTilTekst: Record<OppgaveBehandlingstype, string> = {
    [OppgaveBehandlingstype.Klage]: 'Klage',
    [OppgaveBehandlingstype.Anke]: 'Anke',
    [OppgaveBehandlingstype.Utland]: 'Utland',
    [OppgaveBehandlingstype.TidligereHjemsendtsak]: 'Tidligere hjemsendt sak',
    [OppgaveBehandlingstype.Aktivitetspenger]: 'Aktivitetspenger',
    [OppgaveBehandlingstype.AktivitetspengerKlage]: 'Aktivitetspenger klage',
    [OppgaveBehandlingstype.HjemsendtTilNyBehandling]: 'Hjemsendt til ny behandling',
};

export interface Mappe {
    id: number;
    navn: string;
    enhetsnr: string;
    tema: string;
}

export const erGyldigBehandlingstemaForEnhet = (
    behandlingstema: Behandlingstema,
    valgtEnhet: Enheter | undefined,
    visReiseArbeid: boolean
): boolean => {
    if (behandlingstema === Behandlingstema.REISE_ARBEID && !visReiseArbeid) {
        return false;
    }

    switch (valgtEnhet) {
        case undefined:
            return false;
        case IkkeFortroligEnhet.NAY:
        case IkkeFortroligEnhet.NAY_EGNE_ANSATTE:
            return (
                behandlingstema !== Behandlingstema.DAGLIG_REISE_TSR &&
                behandlingstema !== Behandlingstema.REISE_TIL_SAMLING_TSR &&
                behandlingstema !== Behandlingstema.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR &&
                behandlingstema !== Behandlingstema.FLYTTING_TSR &&
                behandlingstema !== Behandlingstema.REISE_ARBEID
            );
        case IkkeFortroligEnhet.TILTAK_OSLO:
        case IkkeFortroligEnhet.NAV_EGNE_ANSATTE_OSLO:
            return (
                behandlingstema === Behandlingstema.DAGLIG_REISE_TSR ||
                behandlingstema === Behandlingstema.REISE_TIL_SAMLING_TSR ||
                behandlingstema === Behandlingstema.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR ||
                behandlingstema === Behandlingstema.FLYTTING_TSR ||
                behandlingstema === Behandlingstema.REISE_ARBEID
            );
        case IkkeFortroligEnhet.NAY_ROMERIKE:
        case FortroligEnhet.VIKAFOSSEN:
            return true;
    }
};
