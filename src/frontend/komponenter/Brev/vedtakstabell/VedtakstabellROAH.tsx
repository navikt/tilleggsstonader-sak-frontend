import React from 'react';

import { renderToStaticMarkup } from 'react-dom/server';

import { cellStyle, gråOverskrift } from './vedtakstabellReiseTilSamling/util';
import { typeReiseformålTilTekst } from '../../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';
import {
    BeregningsgrunnlagPrivatBilROAH,
    BeregningsresultatPeriodeMidlertidigBosted,
    BeregningsresultatReiseROAH,
    BeregningsresultatROAH,
} from '../../../typer/vedtak/vedtakReiseOppstartAvslutningHjemreise';
import { formaterIsoDato } from '../../../utils/dato';
import { formaterTallMedTusenSkille } from '../../../utils/fomatering';
import { kronerMedTusenSkilleEllerStrek as kroner } from '../../../utils/tekstformatering';

const celle: React.CSSProperties = { ...cellStyle, textAlign: 'left', verticalAlign: 'top' };
const datocelle: React.CSSProperties = { ...celle, width: '1%', whiteSpace: 'pre' };
const beløpscelle: React.CSSProperties = {
    ...celle,
    textAlign: 'right',
    whiteSpace: 'nowrap',
    fontVariantNumeric: 'tabular-nums',
};
const detaljcelle: React.CSSProperties = {
    border: 'none',
    padding: 0,
    textAlign: 'left',
    whiteSpace: 'nowrap',
};
const detaljverdi: React.CSSProperties = {
    ...detaljcelle,
    paddingLeft: 8,
    textAlign: 'right',
    fontVariantNumeric: 'tabular-nums',
};
const skillelinje: React.CSSProperties = { borderTop: '1px solid #949494', fontStyle: 'italic' };

const Bildetaljrad: React.FC<{ navn: string; verdi: string; medSkillelinje?: boolean }> = ({
    navn,
    verdi,
    medSkillelinje,
}) => (
    <tr>
        <td style={{ ...detaljcelle, ...(medSkillelinje && skillelinje) }}>{navn}</td>
        <td style={{ ...detaljverdi, ...(medSkillelinje && skillelinje) }}>{verdi}</td>
    </tr>
);

const Bildetaljer: React.FC<{ grunnlag: BeregningsgrunnlagPrivatBilROAH }> = ({ grunnlag }) => {
    const { sats, totalReiseavstand, ekstrakostnader } = grunnlag;
    const kostnader = [
        { navn: 'Bom', beløp: ekstrakostnader?.bompenger },
        { navn: 'Ferge', beløp: ekstrakostnader?.fergekostnad },
        { navn: 'Parkering', beløp: ekstrakostnader?.parkering },
        { navn: 'Piggdekk', beløp: ekstrakostnader?.piggdekkavgift },
    ].filter(({ beløp }) => (beløp ?? 0) > 0);
    const sum = kostnader.reduce((total, { beløp }) => total + (beløp ?? 0), 0);
    const kjøreutgift = Number((sats * totalReiseavstand).toFixed(2));

    return (
        <table
            role="presentation"
            style={{
                width: '100%',
                border: 'none',
                borderCollapse: 'collapse',
                fontSize: 'inherit',
            }}
        >
            <tbody>
                <Bildetaljrad
                    navn="Total reiseavstand"
                    verdi={
                        totalReiseavstand == null
                            ? '-'
                            : `${formaterTallMedTusenSkille(totalReiseavstand)} km`
                    }
                />
                <Bildetaljrad
                    navn="Kilometersats"
                    verdi={sats == null ? '-' : `${kroner(sats)}/km`}
                />
                <Bildetaljrad
                    navn="Kjøreutgift"
                    verdi={sats == null || totalReiseavstand == null ? '-' : kroner(kjøreutgift)}
                    medSkillelinje
                />
                <tr aria-hidden="true">
                    <td colSpan={2} style={{ ...detaljcelle, height: '0.75em' }} />
                </tr>
                {kostnader.map(({ navn, beløp }) => (
                    <Bildetaljrad key={navn} navn={navn} verdi={kroner(beløp ?? undefined)} />
                ))}
                <Bildetaljrad
                    navn="Sum ekstrakostnader"
                    verdi={kostnader.length ? kroner(sum) : '-'}
                    medSkillelinje
                />
            </tbody>
        </table>
    );
};

const Reiserad: React.FC<{ reise: BeregningsresultatReiseROAH }> = ({ reise }) => {
    const { grunnlag, beløp } = reise;
    const { fom, tom, typeReiseformål } = grunnlag;
    const dato =
        typeReiseformål === 'HJEMREISE'
            ? `${formaterIsoDato(fom)} -\n${formaterIsoDato(tom)}`
            : formaterIsoDato(fom);

    return (
        <tr style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}>
            <td style={celle}>{typeReiseformålTilTekst[typeReiseformål]}</td>
            <td style={datocelle}>{dato}</td>
            <td style={celle}>
                {grunnlag.transportmiddel === 'PRIVAT_BIL' ? 'Privat bil' : 'Offentlig transport'}
            </td>
            <td style={celle}>
                {grunnlag.transportmiddel === 'PRIVAT_BIL' ? (
                    <Bildetaljer grunnlag={grunnlag} />
                ) : (
                    kroner(grunnlag.utgifter)
                )}
            </td>
            <td style={beløpscelle}>{kroner(beløp)}</td>
        </tr>
    );
};

const Reisetabell: React.FC<{
    periodeMidlertidigBosted: BeregningsresultatPeriodeMidlertidigBosted;
}> = ({ periodeMidlertidigBosted }) => {
    const reiser = periodeMidlertidigBosted.reiser.toSorted(
        ({ grunnlag: a }, { grunnlag: b }) =>
            a.fom.localeCompare(b.fom) ||
            a.tom.localeCompare(b.tom) ||
            a.typeReiseformål.localeCompare(b.typeReiseformål)
    );

    return (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '100%' }}>
            <caption
                style={{
                    textAlign: 'left',
                    paddingBottom: 8,
                    breakAfter: 'avoid',
                    pageBreakAfter: 'avoid',
                }}
            >
                Reiser mellom {periodeMidlertidigBosted.adresseOriginaltBosted || '-'} og{' '}
                {periodeMidlertidigBosted.adresseMidlertidigBosted || '-'}
            </caption>
            <thead style={{ backgroundColor: gråOverskrift }}>
                <tr>
                    <th scope="col" style={celle}>
                        Reiseformål
                    </th>
                    <th scope="col" style={datocelle}>
                        Dato
                    </th>
                    <th scope="col" style={celle}>
                        Reisemåte
                    </th>
                    <th scope="col" style={celle}>
                        Reisedetaljer
                    </th>
                    <th scope="col" style={{ ...celle, textAlign: 'right' }}>
                        Stønadsbeløp
                    </th>
                </tr>
            </thead>
            <tbody>
                {reiser.map((reise) => (
                    <Reiserad key={reise.reiseId} reise={reise} />
                ))}
            </tbody>
        </table>
    );
};

export function lagVedtakstabellROAH(
    beregningsresultat: BeregningsresultatROAH | undefined
): string {
    return renderToStaticMarkup(
        <>
            {beregningsresultat?.perioder.map((periode, indeks) => (
                <div key={indeks} style={indeks > 0 ? { marginTop: 24 } : undefined}>
                    <Reisetabell periodeMidlertidigBosted={periode} />
                </div>
            ))}
        </>
    );
}
