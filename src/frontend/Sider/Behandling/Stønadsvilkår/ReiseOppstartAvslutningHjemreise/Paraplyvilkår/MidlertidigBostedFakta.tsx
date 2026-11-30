import React from 'react';

import { ErrorMessage, HStack, Textarea, TextField, VStack } from '@navikt/ds-react';

import { erMidlertidigBostedOppfylt, MidlertidigBostedUtkast } from './typer';
import { Feilmelding } from '../../../../../komponenter/Feil/Feilmelding';
import { Feil } from '../../../../../komponenter/Feil/feilmeldingUtils';
import SmallButton from '../../../../../komponenter/Knapper/SmallButton';
import { Skillelinje } from '../../../../../komponenter/Skillelinje';
import DateInputMedLeservisning from '../../../../../komponenter/Skjema/DateInputMedLeservisning';
import { FeilmeldingMaksBredde } from '../../../../../komponenter/Visningskomponenter/FeilmeldingFastBredde';
import { SlettVilkårReiseOppstartAvslutningHjemreise } from '../EndreVilkår/SlettVilkårReiseOppstartAvslutningHjemreise';
import { FeilmeldingerMidlertidigBostedPeriode } from '../EndreVilkår/validering';
import { EndreVurderinger } from '../EndreVilkårsVurderinger/EndreVurderinger';
import { Regelstruktur } from '../typer/regelstrukturReiseOppstartAvslutningHjemreise';
import {
    ParaplyvilkårReiseOppstartAvslutningHjemreise,
    SlettVilkårFunksjon,
} from '../typer/vilkårReiseOppstartAvslutningHjemreise';

interface Props {
    utkast: MidlertidigBostedUtkast;
    endreUtkast: (endring: Partial<MidlertidigBostedUtkast>) => void;
    feil: FeilmeldingerMidlertidigBostedPeriode;
    feilVedLagring: Feil | undefined;
    laster: boolean;
    regelstruktur: Regelstruktur;
    lagre: () => void;
    avbryt: () => void;
    lagretVilkår: ParaplyvilkårReiseOppstartAvslutningHjemreise | undefined;
    avsluttRedigering: () => void;
    slett: SlettVilkårFunksjon;
}

export const MidlertidigBostedFakta: React.FC<Props> = ({
    utkast,
    endreUtkast,
    feil,
    feilVedLagring,
    laster,
    regelstruktur,
    lagre,
    avbryt,
    lagretVilkår,
    avsluttRedigering,
    slett,
}) => {
    const oppfylt = erMidlertidigBostedOppfylt(utkast.svar);

    return (
        <>
            <HStack gap="space-16" align="start">
                <FeilmeldingMaksBredde $maxWidth={152}>
                    <DateInputMedLeservisning
                        label="Fra"
                        value={utkast.fom}
                        onChange={(fom) => endreUtkast({ fom })}
                        size="small"
                        feil={feil.fom}
                    />
                </FeilmeldingMaksBredde>
                <FeilmeldingMaksBredde $maxWidth={152}>
                    <DateInputMedLeservisning
                        label="Til"
                        value={utkast.tom}
                        onChange={(tom) => endreUtkast({ tom })}
                        size="small"
                        feil={feil.tom}
                    />
                </FeilmeldingMaksBredde>
                <TextField
                    label="Fra adresse"
                    size="small"
                    value={utkast.fraAdresse}
                    onChange={(e) => endreUtkast({ fraAdresse: e.target.value })}
                    error={feil.fraAdresse}
                />
                <TextField
                    label="Til adresse"
                    size="small"
                    value={utkast.tilAdresse}
                    onChange={(e) => endreUtkast({ tilAdresse: e.target.value })}
                    error={feil.tilAdresse}
                />
            </HStack>
            <Skillelinje />
            <EndreVurderinger
                regelstruktur={regelstruktur}
                vurderinger={utkast.svar}
                oppdaterVurderinger={(svar) => endreUtkast({ svar })}
                oppdaterGjeldendeFaktaType={() => {}}
                feilmeldinger={{ begrunnelse: feil.begrunnelse }}
            />
            {feil.hovedspørsmål && <ErrorMessage size="small">{feil.hovedspørsmål}</ErrorMessage>}
            <Skillelinje />
            {oppfylt && (
                <>
                    <VStack gap="space-16">
                        <FeilmeldingMaksBredde $maxWidth={240}>
                            <TextField
                                label="Antall hjemreiser innenfor ordinær kvote"
                                size="small"
                                inputMode="numeric"
                                htmlSize={4}
                                autoComplete="off"
                                value={utkast.antallHjemreiserOrdinærKvote}
                                onChange={(e) =>
                                    endreUtkast({ antallHjemreiserOrdinærKvote: e.target.value })
                                }
                                error={feil.antallHjemreiserOrdinærKvote}
                            />
                        </FeilmeldingMaksBredde>
                        <Textarea
                            label="Begrunnelse for antall hjemreiser (obligatorisk)"
                            size="small"
                            minRows={2}
                            autoComplete="off"
                            value={utkast.begrunnelseAntallHjemreiser}
                            onChange={(e) =>
                                endreUtkast({ begrunnelseAntallHjemreiser: e.target.value })
                            }
                            error={feil.begrunnelseAntallHjemreiser}
                        />
                    </VStack>
                    <Skillelinje />
                </>
            )}
            <HStack justify="space-between">
                <HStack gap="space-16">
                    <SmallButton type="button" onClick={lagre} loading={laster}>
                        Lagre
                    </SmallButton>
                    <SmallButton type="button" variant="secondary" onClick={avbryt}>
                        Avbryt
                    </SmallButton>
                </HStack>
                {lagretVilkår && (
                    <SlettVilkårReiseOppstartAvslutningHjemreise
                        lagretVilkår={lagretVilkår}
                        avsluttRedigering={avsluttRedigering}
                        slett={slett}
                    />
                )}
            </HStack>
            <Feilmelding feil={feilVedLagring} />
        </>
    );
};
