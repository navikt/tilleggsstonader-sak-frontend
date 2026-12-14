import { BehandlingResultat } from './behandlingResultat';
import { BehandlingStatus } from './behandlingStatus';
import { Stønadstype } from './behandlingTema';
import { BehandlingType } from './behandlingType';
import { BehandlingÅrsak, HenlagtÅrsak } from './behandlingÅrsak';
import { Steg } from './steg';

export interface Behandlingsoversikt {
    fagsakPersonId: string;
    // Bør være passAvBarn, men sendes fra backend
    tilsynBarn?: FagsakMedBehandlinger;
    læremidler?: FagsakMedBehandlinger;
    boutgifter?: FagsakMedBehandlinger;
    dagligReiseTso?: FagsakMedBehandlinger;
    dagligReiseTsr?: FagsakMedBehandlinger;
    reiseTilSamlingTso?: FagsakMedBehandlinger;
    reiseTilSamlingTsr?: FagsakMedBehandlinger;
    reiseOppstartAvslutningHjemreiseTso?: FagsakMedBehandlinger;
    reiseOppstartAvslutningHjemreiseTsr?: FagsakMedBehandlinger;
    flyttingTso?: FagsakMedBehandlinger;
    flyttingTsr?: FagsakMedBehandlinger;
}

export interface FagsakMedBehandlinger {
    fagsakId: string;
    eksternFagsakId: number;
    stønadstype: Stønadstype;
    erLøpende: boolean;
    behandlinger: BehandlingDetaljer[];
}

export interface BehandlingDetaljer {
    id: string;
    forrigeIverksatteBehandlingId?: string;
    fagsakId: string;
    steg: Steg;
    type: BehandlingType;
    status: BehandlingStatus;
    sistEndret: string;
    resultat: BehandlingResultat;
    opprettet: string;
    opprettetAv: string;
    behandlingsårsak: BehandlingÅrsak;
    vedtaksdato?: string;
    henlagtÅrsak?: HenlagtÅrsak;
    henlagtBegrunnelse?: string;
    vedtaksperiode?: Vedtaksperiode;
    opphørsdato?: string;
    ukenummerNyeKjørelister: string[];
}

export interface Vedtaksperiode {
    fom?: string;
    tom?: string;
}
