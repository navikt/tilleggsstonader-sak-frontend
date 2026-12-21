import React, { useState } from 'react';

import { BodyShort, HStack, Textarea, TextField, VStack } from '@navikt/ds-react';

import { transportTekst } from './typer/faktaReiseArbeid';
import { Reise, Svar } from './typer/vilkårReiseArbeid';
import {
    adresseLabel,
    aktivGren,
    beløpsfelt,
    byggReisefakta,
    Tallfelt,
    tallverdi,
    tilVilkårBase,
    vurderinger,
} from './utils';
import { tallfeltFor, validerReiseArbeid } from './validering';
import { useVilkårReiseArbeid } from '../../../../context/VilkårReiseArbeidContext';
import { Feilmelding } from '../../../../komponenter/Feil/Feilmelding';
import SmallButton from '../../../../komponenter/Knapper/SmallButton';
import { ResultatOgStatusKort } from '../../../../komponenter/ResultatOgStatusKort/ResultatOgStatusKort';
import { Skillelinje } from '../../../../komponenter/Skillelinje';
import DateInputMedLeservisning from '../../../../komponenter/Skjema/DateInputMedLeservisning';
import { FeilmeldingMaksBredde } from '../../../../komponenter/Visningskomponenter/FeilmeldingFastBredde';
import { NødvendigUtgift } from '../../../../typer/nødvendigUtgift';
import SlettVilkårModal from '../../Vilkårvurdering/EndreVilkår/SlettVilkårModal';
import { FellesDelvilkår } from '../../Vilkårvurdering/FellesDelvilkår';
import { regelIdTilSpørsmål } from '../../Vilkårvurdering/tekster';
import { NødvendigUtgiftFelt } from '../Felles/EndreFakta/NødvendigUtgiftFelt';

interface Props {
    behandlingId: string;
    reise?: Reise;
    avbryt: () => void;
}

export const ReiseArbeidSkjema: React.FC<Props> = ({ behandlingId, reise, avbryt }) => {
    const { regelstruktur, lagre, slett, venter, feil, kanEndre } = useVilkårReiseArbeid();
    const [dato, settDato] = useState(reise?.reisedato ?? '');
    const [adresse, settAdresse] = useState(reise?.fakta.adresse ?? '');
    const [svar, settSvar] = useState<Record<string, Svar>>(() =>
        Object.fromEntries(
            vurderinger(reise).flatMap(({ regelId, svar, begrunnelse }) =>
                svar ? [[regelId, { svar, begrunnelse: begrunnelse ?? undefined }]] : []
            )
        )
    );
    const [tallfelter, settTallfelter] = useState<Partial<Record<Tallfelt, string>>>(() =>
        Object.fromEntries(
            Object.keys(beløpsfelt).map((felt) => [
                felt,
                tallverdi(reise?.fakta, felt as Tallfelt)?.toString(),
            ])
        )
    );
    const [spesifikasjon, settSpesifikasjon] = useState(
        reise?.fakta?.type === 'REISE_ARBEID_TAXI' ? reise.fakta.begrunnelse : ''
    );
    const [nødvendigUtgift, settNødvendigUtgift] = useState<NødvendigUtgift | undefined>(
        reise && reise.fakta.type !== 'REISE_ARBEID_UBESTEMT'
            ? reise.fakta.nødvendigUtgift
            : undefined
    );
    const [forsøktLagring, settForsøktLagring] = useState(false);
    const vilkår = reise ? tilVilkårBase(reise, behandlingId) : undefined;
    const gren = aktivGren(regelstruktur, svar);
    const sisteSvar = gren.at(-1)?.valgt;
    const faktatype = sisteSvar?.tilhørendeFaktaType;
    const feltForTransport = tallfeltFor(faktatype ?? undefined);
    const validering = validerReiseArbeid(
        dato,
        adresse,
        gren,
        svar,
        tallfelter,
        nødvendigUtgift,
        spesifikasjon
    );
    const feltfeil = forsøktLagring ? validering.feil : undefined;

    const send = async (event: React.FormEvent) => {
        event.preventDefault();
        settForsøktLagring(true);
        if (!validering.kanLagres) return;

        const fakta = byggReisefakta({
            faktatype: faktatype ?? undefined,
            adresse,
            tallverdier: validering.tallverdier,
            nødvendigUtgift,
            spesifikasjon,
        });
        if (!fakta) return;
        if (await lagre({ reisedato: dato, svar, fakta }, reise?.id)) avbryt();
    };

    return (
        <form autoComplete="off" onSubmit={send} noValidate>
            <ResultatOgStatusKort periode={vilkår} redigeres>
                <HStack gap="space-16" align="start">
                    <FeilmeldingMaksBredde $maxWidth={152}>
                        <DateInputMedLeservisning
                            size="small"
                            label="Reisedato"
                            value={dato}
                            feil={feltfeil?.dato}
                            onChange={(dato) => settDato(dato ?? '')}
                        />
                    </FeilmeldingMaksBredde>
                    <FeilmeldingMaksBredde $maxWidth={380}>
                        <TextField
                            size="small"
                            label={adresseLabel}
                            value={adresse}
                            onChange={(event) => settAdresse(event.target.value)}
                            autoComplete="off"
                            required
                            error={feltfeil?.adresse}
                        />
                    </FeilmeldingMaksBredde>
                </HStack>
                <Skillelinje />
                {gren.map(({ regelId, regel, valgt }) => (
                    <FellesDelvilkår
                        key={regelId}
                        regelId={regelId}
                        label={regelIdTilSpørsmål[regelId] || regelId}
                        svaralternativer={regel.svaralternativer}
                        svar={valgt?.svarId}
                        begrunnelse={svar[regelId]?.begrunnelse}
                        feilmeldingSvar={feltfeil?.delvilkår[regelId]?.svar}
                        feilmeldingBegrunnelse={feltfeil?.delvilkår[regelId]?.begrunnelse}
                        oppdaterSvar={(nyttSvar) => {
                            settSvar((forrige) => ({
                                ...Object.fromEntries(
                                    Object.entries(forrige).filter(
                                        ([id]) => !regel.reglerSomMåNullstilles.includes(id)
                                    )
                                ),
                                [regelId]: { svar: nyttSvar },
                            }));
                            settTallfelter({});
                            settSpesifikasjon('');
                            settNødvendigUtgift(undefined);
                        }}
                        oppdaterBegrunnelse={(begrunnelse) => {
                            if (valgt)
                                settSvar((forrige) => ({
                                    ...forrige,
                                    [regelId]: { svar: valgt.svarId, begrunnelse },
                                }));
                        }}
                    />
                ))}
                {faktatype && (
                    <VStack gap="space-12">
                        <BodyShort weight="semibold">{transportTekst[faktatype]}</BodyShort>
                        <HStack gap="space-16" align="start">
                            {feltForTransport.map((felt, indeks) => (
                                <FeilmeldingMaksBredde key={felt} $maxWidth={160}>
                                    <TextField
                                        autoComplete="off"
                                        size="small"
                                        label={`${beløpsfelt[felt]}${indeks === 0 ? '' : ' (valgfritt)'}`}
                                        inputMode="decimal"
                                        value={tallfelter[felt] ?? ''}
                                        error={feltfeil?.tallfelter[felt]}
                                        onChange={(e) =>
                                            settTallfelter({
                                                ...tallfelter,
                                                [felt]: e.target.value,
                                            })
                                        }
                                    />
                                </FeilmeldingMaksBredde>
                            ))}
                        </HStack>
                        {faktatype === 'REISE_ARBEID_TAXI' && (
                            <Textarea
                                autoComplete="off"
                                size="small"
                                label="Spesifiser utgiften til taxi"
                                value={spesifikasjon}
                                error={feltfeil?.spesifikasjon}
                                onChange={(e) => settSpesifikasjon(e.target.value)}
                            />
                        )}
                        <NødvendigUtgiftFelt
                            nødvendigUtgift={nødvendigUtgift}
                            feilNødvendigUtgift={feltfeil?.nødvendigUtgift}
                            feilBegrunnelse={feltfeil?.begrunnelseNødvendigUtgift}
                            beskrivelse="Vurder om hele utgiften til reisen var nødvendig."
                            begrunnelseBeskrivelse="Forklar hvorfor hele eller deler av utgiften ikke var nødvendig."
                            oppdaterFakta={settNødvendigUtgift}
                        />
                    </VStack>
                )}
                <Skillelinje />
                <HStack gap="space-8" justify="space-between">
                    <HStack gap="space-8">
                        <SmallButton type="submit" loading={venter} disabled={!kanEndre}>
                            Lagre
                        </SmallButton>
                        <SmallButton
                            type="button"
                            size="small"
                            variant="secondary"
                            onClick={avbryt}
                            disabled={venter}
                        >
                            Avbryt
                        </SmallButton>
                    </HStack>
                    {reise && vilkår && (
                        <SlettVilkårModal
                            vilkår={vilkår}
                            avsluttRedigering={avbryt}
                            kanSlettesPermanent={reise.kanSlettesPermanent}
                            slettVilkår={(kommentar) => slett(reise, kommentar)}
                            metadataLabel="Transportmåte"
                            metadata={
                                reise.fakta.type === 'REISE_ARBEID_UBESTEMT'
                                    ? 'Ikke valgt'
                                    : transportTekst[reise.fakta.type]
                            }
                            disabled={venter || !kanEndre}
                        />
                    )}
                </HStack>
                <Feilmelding feil={feil} />
            </ResultatOgStatusKort>
        </form>
    );
};
