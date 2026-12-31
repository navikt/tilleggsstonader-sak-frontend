import React, { FC, useState } from 'react';

import {
    Box,
    HStack,
    Radio,
    RadioGroup,
    Select,
    Textarea,
    TextField,
    VStack,
} from '@navikt/ds-react';

import styles from './Piggdekkavgift.module.css';
import { finnPrivatBilReiser, PrivatBilReisevalg } from './PrivatBilReisevalg';
import {
    mapTilSkjemaVilkår,
    oblatTypeTilTekst,
    OblatType,
    PiggdekkavgiftVilkårSkjema,
    VilkårDagligReisePiggdekk,
} from './typer';
import { harFeil, FeilmeldingerPiggdekkavgift, validerPiggdekkavgift } from './validering';
import { useVilkårDagligReise } from '../../../../../context/VilkårDagligReiseContext/VilkårDagligReiseContext';
import { Feilmelding } from '../../../../../komponenter/Feil/Feilmelding';
import {
    Feil,
    feiletRessursTilFeilmelding,
} from '../../../../../komponenter/Feil/feilmeldingUtils';
import SmallButton from '../../../../../komponenter/Knapper/SmallButton';
import { ResultatOgStatusKort } from '../../../../../komponenter/ResultatOgStatusKort/ResultatOgStatusKort';
import { Skillelinje } from '../../../../../komponenter/Skillelinje';
import DateInputMedLeservisning from '../../../../../komponenter/Skjema/DateInputMedLeservisning';
import { FeilmeldingMaksBredde } from '../../../../../komponenter/Visningskomponenter/FeilmeldingFastBredde';
import { RessursFeilet, RessursStatus, RessursSuksess } from '../../../../../typer/ressurs';
import { Periode } from '../../../../../utils/periode';
import { harTallverdi, tilHeltall } from '../../../../../utils/tall';
import { fjernSpaces } from '../../../../../utils/utils';
import SlettVilkårModal from '../../../Vilkårvurdering/EndreVilkår/SlettVilkårModal';
import { ingenFeil } from '../../../Vilkårvurdering/validering';

interface Props {
    vilkår?: VilkårDagligReisePiggdekk;
    lagre: (
        vilkår: PiggdekkavgiftVilkårSkjema
    ) => Promise<RessursSuksess<VilkårDagligReisePiggdekk> | RessursFeilet>;
    avsluttRedigering: () => void;
    slettVilkår?: (
        slettetBegrunnelse: string | undefined
    ) => Promise<RessursSuksess<unknown> | RessursFeilet>;
}

export const EndrePiggdekkavgift: FC<Props> = ({
    vilkår,
    lagre,
    avsluttRedigering,
    slettVilkår,
}) => {
    const { vilkårsett: dagligeReiser } = useVilkårDagligReise();
    const [skjemaVilkår, settSkjemaVilkår] = useState<PiggdekkavgiftVilkårSkjema>(() =>
        mapTilSkjemaVilkår(vilkår)
    );
    const [feilmeldinger, settFeilmeldinger] = useState<FeilmeldingerPiggdekkavgift>(ingenFeil);
    const [laster, settLaster] = useState<boolean>(false);
    const [feilmeldingVedLagring, settFeilmeldingVedLagring] = useState<Feil | undefined>(
        undefined
    );
    const skalViseVidereFelter = skjemaVilkår.harNødvendigeUtgifter === 'JA';
    const privatBilReiser = finnPrivatBilReiser(dagligeReiser);
    const valgtReise = privatBilReiser.find(
        (reise) => reise.globalId === skjemaVilkår.privatBilVilkårGlobalId
    );

    const nullstillFeilmeldingerFor = (feltListe: Array<keyof FeilmeldingerPiggdekkavgift>) => {
        settFeilmeldinger((forrige) => {
            const oppdatert = { ...forrige };
            feltListe.forEach((felt) => delete oppdatert[felt]);
            return oppdatert;
        });
    };

    const oppdaterVilkår = <Felt extends keyof PiggdekkavgiftVilkårSkjema>(
        felt: Felt,
        verdi: PiggdekkavgiftVilkårSkjema[Felt]
    ) => {
        settSkjemaVilkår((forrige) => ({ ...forrige, [felt]: verdi }));
        nullstillFeilmeldingerFor([felt as keyof FeilmeldingerPiggdekkavgift]);
    };

    const velgReise = (globalId: string | undefined) => {
        const reise = privatBilReiser.find((r) => r.globalId === globalId);
        settSkjemaVilkår((forrige) => {
            const periodeErTom = !forrige.periode.fom && !forrige.periode.tom;
            return {
                ...forrige,
                privatBilVilkårGlobalId: globalId,
                periode:
                    periodeErTom && reise?.fom && reise?.tom
                        ? { fom: reise.fom, tom: reise.tom }
                        : forrige.periode,
            };
        });
        nullstillFeilmeldingerFor(['reise', 'fom', 'tom']);
    };

    const oppdaterPeriode = (felt: keyof Periode, dato: string | undefined) => {
        settSkjemaVilkår((forrige) => ({
            ...forrige,
            periode: { ...forrige.periode, [felt]: dato || '' },
        }));
        nullstillFeilmeldingerFor(['fom', 'tom']);
    };

    const oppdaterNødvendigeUtgifter = (svar: 'JA' | 'NEI') => {
        settSkjemaVilkår((forrige) => ({
            ...forrige,
            harNødvendigeUtgifter: svar,
            ...(svar === 'NEI'
                ? {
                      vurderingBilligsteOblat: '',
                      typeOblat: undefined,
                      beløp: undefined,
                  }
                : {}),
        }));

        nullstillFeilmeldingerFor([
            'harNødvendigeUtgifter',
            'begrunnelseNødvendigeUtgifter',
            'vurderingBilligsteOblat',
            'typeOblat',
            'beløp',
        ]);
    };

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (laster) {
            return;
        }

        const valideringsfeil = validerPiggdekkavgift(skjemaVilkår, valgtReise !== undefined);
        settFeilmeldinger(valideringsfeil);

        if (harFeil(valideringsfeil)) {
            return;
        }

        settLaster(true);
        const respons = await lagre(skjemaVilkår);

        if (respons.status === RessursStatus.SUKSESS) {
            settFeilmeldingVedLagring(undefined);
        } else {
            settFeilmeldingVedLagring(feiletRessursTilFeilmelding(respons));
        }
        settLaster(false);
    };

    return (
        <form autoComplete="off" onSubmit={onSubmit}>
            <ResultatOgStatusKort periode={vilkår} redigeres>
                <VStack gap="space-8">
                    <PrivatBilReisevalg
                        reiser={privatBilReiser}
                        valgtReise={valgtReise?.globalId}
                        velgReise={velgReise}
                        feil={feilmeldinger.reise}
                    />
                    <HStack gap="space-16" align="start">
                        <FeilmeldingMaksBredde $maxWidth={152}>
                            <DateInputMedLeservisning
                                label="Fra"
                                value={skjemaVilkår.periode.fom}
                                onChange={(dato) => oppdaterPeriode('fom', dato)}
                                size="small"
                                feil={feilmeldinger.fom}
                            />
                        </FeilmeldingMaksBredde>
                        <FeilmeldingMaksBredde $maxWidth={152}>
                            <DateInputMedLeservisning
                                label="Til"
                                value={skjemaVilkår.periode.tom}
                                onChange={(dato) => oppdaterPeriode('tom', dato)}
                                size="small"
                                feil={feilmeldinger.tom}
                            />
                        </FeilmeldingMaksBredde>
                    </HStack>

                    <Skillelinje />

                    <div className={styles.sporsmalOgBegrunnelse}>
                        <RadioGroup
                            legend="Har bruker utgifter til piggdekkavgift?"
                            value={skjemaVilkår.harNødvendigeUtgifter}
                            error={feilmeldinger.harNødvendigeUtgifter}
                            onChange={(svar) => oppdaterNødvendigeUtgifter(svar as 'JA' | 'NEI')}
                            size="small"
                        >
                            <Radio value="JA">Ja</Radio>
                            <Radio value="NEI">Nei</Radio>
                        </RadioGroup>

                        <Textarea
                            autoComplete="off"
                            label="Begrunnelse (obligatorisk)"
                            description="Det må foreligge dokumentasjon på at bruker har kjøretøy med piggdekk. Saksbehandler må i tillegg vurdere om reisen går inn i eller gjennom en gebyrsone. Begge vilkårene må være oppfylt for at bruker skal anses å ha utgifter til piggdekkavgift."
                            value={skjemaVilkår.begrunnelseNødvendigeUtgifter}
                            onChange={(event) =>
                                oppdaterVilkår('begrunnelseNødvendigeUtgifter', event.target.value)
                            }
                            error={feilmeldinger.begrunnelseNødvendigeUtgifter}
                            minRows={3}
                            size="small"
                        />
                    </div>

                    {skalViseVidereFelter && (
                        <>
                            <Skillelinje />

                            <VStack gap="space-16">
                                <Box maxWidth="480px">
                                    <Textarea
                                        autoComplete="off"
                                        label="Vurder det billigste oblatalternativet som dekker brukerens behov"
                                        description="Vurder hvilket betalingsalternativ (dagsoblat, månedsoblat eller sesongoblat) som gir lavest samlet kostnad og dekker brukerens godkjente reisebehov i aktivitetsperioden. Vurderingen avgjør hvilket beløp som skal dekkes."
                                        value={skjemaVilkår.vurderingBilligsteOblat}
                                        onChange={(event) =>
                                            oppdaterVilkår(
                                                'vurderingBilligsteOblat',
                                                event.target.value
                                            )
                                        }
                                        error={feilmeldinger.vurderingBilligsteOblat}
                                        minRows={4}
                                        size="small"
                                    />
                                </Box>

                                <Box maxWidth="240px">
                                    <Select
                                        label="Type oblat"
                                        size="small"
                                        value={skjemaVilkår.typeOblat || ''}
                                        error={feilmeldinger.typeOblat}
                                        onChange={(event) => {
                                            const typeOblat = event.target.value;
                                            oppdaterVilkår(
                                                'typeOblat',
                                                typeOblat === ''
                                                    ? undefined
                                                    : (typeOblat as OblatType)
                                            );
                                        }}
                                    >
                                        <option value="">Velg type oblat</option>
                                        {Object.entries(oblatTypeTilTekst).map(([type, tekst]) => (
                                            <option key={type} value={type}>
                                                {tekst}
                                            </option>
                                        ))}
                                    </Select>
                                </Box>

                                <HStack gap="space-16" align="start">
                                    <Box width="240px">
                                        <TextField
                                            autoComplete="off"
                                            label="Beløp til utbetaling"
                                            description="Hele beløpet utbetales én gang."
                                            size="small"
                                            inputMode="numeric"
                                            error={feilmeldinger.beløp}
                                            value={
                                                harTallverdi(skjemaVilkår.beløp)
                                                    ? skjemaVilkår.beløp
                                                    : ''
                                            }
                                            onChange={(event) =>
                                                oppdaterVilkår(
                                                    'beløp',
                                                    tilHeltall(fjernSpaces(event.target.value))
                                                )
                                            }
                                        />
                                    </Box>
                                </HStack>
                            </VStack>
                        </>
                    )}

                    <HStack justify="space-between">
                        <HStack gap="space-16">
                            <SmallButton>Lagre</SmallButton>
                            <SmallButton
                                variant="secondary"
                                type="button"
                                onClick={avsluttRedigering}
                            >
                                Avbryt
                            </SmallButton>
                        </HStack>
                        {vilkår && slettVilkår && (
                            <SlettVilkårModal
                                vilkår={vilkår}
                                avsluttRedigering={avsluttRedigering}
                                kanSlettesPermanent={vilkår.status === 'NY'}
                                slettVilkår={slettVilkår}
                                metadataLabel="Type oblat"
                                metadata={
                                    vilkår.fakta ? oblatTypeTilTekst[vilkår.fakta.typeOblat] : '-'
                                }
                            />
                        )}
                    </HStack>
                    {feilmeldingVedLagring && <Feilmelding feil={feilmeldingVedLagring} />}
                </VStack>
            </ResultatOgStatusKort>
        </form>
    );
};
