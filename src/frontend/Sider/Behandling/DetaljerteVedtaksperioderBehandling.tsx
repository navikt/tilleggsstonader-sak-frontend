import React, { JSX } from 'react';

import styles from './DetaljerteVedtaksperioderBehandling.module.css';
import { DetaljerteVedtaksperioder } from '../../hooks/useHentFullstendigVedtaksOversikt';
import { Stønadstype } from '../../typer/behandling/behandlingTema';
import {
    DetaljertVedtaksperiodeBoutgifter,
    DetaljertVedtaksperiodeDagligReise,
    DetaljertVedtaksperiodeFlytting,
    DetaljertVedtaksperiodeLæremidler,
    DetaljertVedtaksperiodeReiseTilSamling,
    DetaljertVedtaksperiodePassAvBarn,
} from '../../typer/vedtak/vedtaksperiodeOppsummering';
import { VedtaksperioderOversiktBoutgifter } from '../Personoversikt/Vedtaksperioderoversikt/Boutgifter/VedtaksperioderOversiktBoutgifter';
import { VedtaksperioderOversiktFlytting } from '../Personoversikt/Vedtaksperioderoversikt/Flytting/VedtaksperioderOversiktFlytting';
import { VedtaksperioderOversiktDagligReise } from '../Personoversikt/Vedtaksperioderoversikt/VedtaksperioderOversiktDagligReise';
import { VedtaksperioderOversiktLæremidler } from '../Personoversikt/Vedtaksperioderoversikt/VedtaksperioderOversiktLæremidler';
import { VedtaksperioderOversiktPassAvBarn } from '../Personoversikt/Vedtaksperioderoversikt/VedtaksperioderOversiktPassAvBarn';
import { VedtaksperioderOversiktReiseTilSamling } from '../Personoversikt/Vedtaksperioderoversikt/VedtaksperioderOversiktReiseTilSamling';

type Props = {
    stønadstype: Stønadstype;
    vedtaksperioderOversiktForStønad: DetaljerteVedtaksperioder;
};

export function DetaljerteVedtaksperioderBehandling({
    stønadstype,
    vedtaksperioderOversiktForStønad,
}: Props) {
    const stønadstypeTilVedtaksperiodeOversikt: Record<
        Stønadstype,
        (data: DetaljerteVedtaksperioder) => JSX.Element
    > = {
        [Stønadstype.LÆREMIDLER]: (vedtaksperioder) => (
            <VedtaksperioderOversiktLæremidler
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeLæremidler[]}
            />
        ),
        [Stønadstype.BARNETILSYN]: (vedtaksperioder) => (
            <VedtaksperioderOversiktPassAvBarn
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodePassAvBarn[]}
            />
        ),
        [Stønadstype.BOUTGIFTER]: (vedtaksperioder) => (
            <VedtaksperioderOversiktBoutgifter
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeBoutgifter[]}
            />
        ),
        [Stønadstype.DAGLIG_REISE_TSO]: (vedtaksperioder) => (
            <VedtaksperioderOversiktDagligReise
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeDagligReise[]}
            />
        ),
        [Stønadstype.DAGLIG_REISE_TSR]: (vedtaksperioder) => (
            <VedtaksperioderOversiktDagligReise
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeDagligReise[]}
            />
        ),
        [Stønadstype.REISE_TIL_SAMLING_TSO]: (vedtaksperioder) => (
            <VedtaksperioderOversiktReiseTilSamling
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeReiseTilSamling[]}
            />
        ),
        [Stønadstype.REISE_TIL_SAMLING_TSR]: (vedtaksperioder) => (
            <VedtaksperioderOversiktReiseTilSamling
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeReiseTilSamling[]}
            />
        ),
        [Stønadstype.FLYTTING_TSO]: (vedtaksperioder) => (
            <VedtaksperioderOversiktFlytting
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeFlytting[]}
            />
        ),
        [Stønadstype.FLYTTING_TSR]: (vedtaksperioder) => (
            <VedtaksperioderOversiktFlytting
                border={true}
                vedtaksperioder={vedtaksperioder as DetaljertVedtaksperiodeFlytting[]}
            />
        ),
        [Stønadstype.REISE_ARBEID]: () => (
            <div>Detaljerte vedtaksperioder er ikke tilgjengelige for denne stønadstypen.</div>
        ),
        // TODO: Implementer VedtaksperioderOversiktReiseOppstartAvslutningHjemreise
        [Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO]: () => (
            <div>Detaljerte vedtaksperioder er ikke implementert for denne stønadstypen ennå.</div>
        ),
        [Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR]: () => (
            <div>Detaljerte vedtaksperioder er ikke implementert for denne stønadstypen ennå.</div>
        ),
    };

    return (
        <div className={styles.tableContainer}>
            {stønadstypeTilVedtaksperiodeOversikt[stønadstype](vedtaksperioderOversiktForStønad)}
        </div>
    );
}
