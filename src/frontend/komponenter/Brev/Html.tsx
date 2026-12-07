import React from 'react';

import { PortableText } from '@portabletext/react';
import { renderToStaticMarkup } from 'react-dom/server';

import { CustomComponents } from './Delmal';
import { FritekstAvsnitt, MalStruktur, Valg } from './typer';
import { NavIkon } from '../Ikoner/Brev/NavIkon';

export const lagHtmlStringAvBrev = (props: Props): string =>
    renderToStaticMarkup(<HtmlBrev {...props} />);

interface Props {
    navn: string;
    personIdent: string;
    saksnummer: string | undefined;
    mal: MalStruktur;
    inkluderteDelmaler: Record<string, boolean>;
    valgfelt: Partial<Record<string, Record<string, Valg>>>;
    variabler: Partial<Record<string, string>>;
    fritekst: Partial<Record<string, Record<string, FritekstAvsnitt[] | undefined>>>;
    inkluderBeslutterSignaturPlaceholder?: boolean;
    htmlVariabler: Record<string, string>;
}

const saksbehandlerSignaturPlaceholder = 'SAKSBEHANDLER_SIGNATUR';
const beslutterSignaturPlaceholder = 'BESLUTTER_SIGNATUR';
const brevdatoPlaceholder = 'BREVDATO_PLACEHOLDER';

const HtmlBrev: React.FC<Props> = ({
    navn,
    personIdent,
    saksnummer,
    valgfelt,
    variabler,
    fritekst,
    mal,
    inkluderteDelmaler,
    inkluderBeslutterSignaturPlaceholder = true,
    htmlVariabler,
}) => (
    <html lang={'nb'}>
        <head>
            <meta httpEquiv="content-type" content="text/html; charset=utf-8" />
            <title>{mal.brevtittel}</title>
            <style>{`
    @page {
        @bottom-right {
            content: 'Side ' counter(page) ' av ' counter(pages);
        }
    }

    .vedtakstabell-rad {
        page-break-inside: avoid;
        break-inside: avoid;
    }
`}</style>
        </head>
        <body
            style={{
                fontFamily: 'Source Sans Pro sans-serif',
                fontSize: '12pt',
                lineHeight: '1.4em',
                margin: 0,
                boxSizing: 'border-box',
            }}
        >
            <div>
                <div className={'header'}>
                    <div className="ikon-og-dato">
                        <NavIkon />
                        {/* placeholder i tilfelle brevet besluttes annen dag enn det lages */}
                        <p>{brevdatoPlaceholder}</p>
                    </div>
                    <div className={'tittel-og-personinfo'}>
                        <h2 className="tittel">{mal.brevtittel}</h2>
                        <div className="kolonner">
                            <div className="personinfo">
                                <div>Navn: {navn}</div>
                                <div>Fødselsnummer: {personIdent}</div>
                                {saksnummer && <div>Saksnummer: {saksnummer}</div>}
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    {mal.delmaler
                        .filter((delmal) => inkluderteDelmaler[delmal._id])
                        .map((delmal) => (
                            <PortableText
                                key={delmal._id}
                                value={delmal.blocks}
                                components={CustomComponents(
                                    valgfelt[delmal._id] || {},
                                    { ...variabler, ...htmlVariabler },
                                    fritekst[delmal._id] || {}
                                )}
                            />
                        ))}
                </div>
                <div style={{ marginRight: '20px' }}>
                    <span>{saksbehandlerSignaturPlaceholder}</span>
                    {inkluderBeslutterSignaturPlaceholder && (
                        <span style={{ marginLeft: '20px' }}>{beslutterSignaturPlaceholder}</span>
                    )}
                </div>
            </div>
        </body>
    </html>
);
