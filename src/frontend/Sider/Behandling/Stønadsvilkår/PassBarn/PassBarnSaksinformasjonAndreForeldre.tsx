import React from 'react';

import { Alert, VStack } from '@navikt/ds-react';

import styles from './PassBarnSaksinformasjonAndreForeldre.module.css';
import {
    PeriodeBarnetilsynEF,
    SaksinformasjonAndreForeldre,
} from '../../../../typer/behandling/behandlingFakta/faktaBarn';
import {
    formaterIsoDato,
    formaterIsoDatoTidKort,
    formaterIsoPeriode,
} from '../../../../utils/dato';

const sjekketTidspunkt = (hentetTidspunkt: string) =>
    ` (sjekket ${formaterIsoDatoTidKort(hentetTidspunkt)})`;

export const PassBarnSaksinformasjonAndreForeldre = ({
    saksinformasjonAndreForeldre,
}: {
    saksinformasjonAndreForeldre: SaksinformasjonAndreForeldre | undefined;
}) => {
    // Tidligere behandlinger har ikke informasjonen
    if (!saksinformasjonAndreForeldre) {
        return null;
    }
    const { hentetTidspunkt, harBehandlingUnderArbeid } = saksinformasjonAndreForeldre;
    return (
        <VStack gap={'space-8'}>
            {harBehandlingUnderArbeid && (
                <Alert className={styles.maxWidth} variant={'warning'} size={'small'}>
                    Annen forelder har behandling under arbeid
                    {sjekketTidspunkt(hentetTidspunkt)}
                </Alert>
            )}
            <AlertStøtteperioder saksinformasjonAndreForeldre={saksinformasjonAndreForeldre} />
        </VStack>
    );
};

const AlertStøtteperioder = ({
    saksinformasjonAndreForeldre,
}: {
    saksinformasjonAndreForeldre: SaksinformasjonAndreForeldre;
}) => {
    const { hentetTidspunkt, vedtaksperioderBarn, barnetilsynEF } = saksinformasjonAndreForeldre;
    const harTSPerioder = vedtaksperioderBarn.length > 0;
    const harEFPerioder = barnetilsynEF && barnetilsynEF.perioder.length > 0;

    if (!harTSPerioder && !harEFPerioder) {
        return (
            <Alert className={styles.maxWidth} variant={'info'} size={'small'} inline>
                {barnetilsynEF
                    ? 'Det utbetales ikke støtte til pass av barn til annen forelder for dette barnet'
                    : 'Det utbetales ikke støtte fra tilleggsstønader til pass av barn til annen forelder for dette barnet'}
                {sjekketTidspunkt(hentetTidspunkt)}
            </Alert>
        );
    }
    return (
        <Alert
            className={styles.maxWidth}
            variant={'warning'}
            size={'small'}
            contentMaxWidth={false}
        >
            <VStack>
                {harTSPerioder && (
                    <>
                        <span>
                            Det utbetales pengestøtte fra tilleggsstønader til pass av barn til
                            annen forelder for dette barnet{' '}
                            {vedtaksperioderBarn.length === 1 &&
                                formaterIsoPeriode(
                                    vedtaksperioderBarn[0].fom,
                                    vedtaksperioderBarn[0].tom
                                )}
                            {sjekketTidspunkt(hentetTidspunkt)}
                        </span>
                        {vedtaksperioderBarn.length > 1 &&
                            vedtaksperioderBarn.map((periode, index) => (
                                <span key={index}>
                                    {formaterIsoPeriode(periode.fom, periode.tom)}
                                </span>
                            ))}
                    </>
                )}
                {harEFPerioder && (
                    <>
                        <span>
                            Det utbetales pengestøtte fra enslig forsørger til pass av barn til
                            annen forelder. Undersøk om støtten gjelder dette barnet.
                            {sjekketTidspunkt(hentetTidspunkt)}
                        </span>
                        {barnetilsynEF.perioder.map((periode, index) => (
                            <span key={index}>{formaterPeriodeBarnetilsynEF(periode)}</span>
                        ))}
                    </>
                )}
            </VStack>
        </Alert>
    );
};

function formaterPeriodeBarnetilsynEF(periode: PeriodeBarnetilsynEF): string {
    return periode.tom
        ? formaterIsoPeriode(periode.fom, periode.tom)
        : `fra ${formaterIsoDato(periode.fom)}`;
}
