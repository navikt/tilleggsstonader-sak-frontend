import React, { useState } from 'react';

import { useFlag } from '@unleash/proxy-client-react';

import { BodyShort, Button, HStack } from '@navikt/ds-react';

import styles from './EndreMålgruppe.module.css';
import MålgruppeDelvilkår from './MålgruppeDelvilkår';
import {
    finnBegrunnelseGrunnerMålgruppe,
    mapEksisterendeMålgruppe,
    mapFaktaOgSvarTilRequest,
    nyMålgruppe,
    resettMålgruppe,
} from './utils';
import { MålgruppeValidering, validerMålgruppe } from './valideringMålgruppe';
import { VarselOvergangsstønad } from './VarselOvergangsstønad';
import { useBehandling } from '../../../../context/BehandlingContext';
import { useInngangsvilkår } from '../../../../context/InngangsvilkårContext';
import { FormErrors, isValid } from '../../../../hooks/felles/useFormState';
import { useLagreVilkårperiode } from '../../../../hooks/useLagreVilkårperiode';
import { Feilmelding } from '../../../../komponenter/Feil/Feilmelding';
import { Feil, feiletRessursTilFeilmelding } from '../../../../komponenter/Feil/feilmeldingUtils';
import { ResultatOgStatusKort } from '../../../../komponenter/ResultatOgStatusKort/ResultatOgStatusKort';
import { SelectOption } from '../../../../komponenter/Skjema/SelectMedOptions';
import { Stønadstype } from '../../../../typer/behandling/behandlingTema';
import { RessursStatus } from '../../../../typer/ressurs';
import { Periode } from '../../../../utils/periode';
import { Toggle } from '../../../../utils/toggles';
import { BekreftEndringPåPeriodeSomPåvirkerTidligereVedtakModal } from '../../Felles/BekreftEndretDatoetFørTidligereVedtak/BekreftEndringPåPeriodeSomPåvirkerTidligereVedtakModal';
import { useHarEndretDatoerFørTidligereVedtak } from '../../Felles/BekreftEndretDatoetFørTidligereVedtak/useHarEndretDatoerFørTidligereVedtak';
import {
    Målgruppe,
    MålgruppeType,
    målgruppeTypeOptionsForStønad,
    SvarMålgruppe,
} from '../typer/vilkårperiode/målgruppe';
import { SvarJaNei, YtelseGrunnlagPeriode } from '../typer/vilkårperiode/vilkårperiode';
import Begrunnelse from '../Vilkårperioder/Begrunnelse/Begrunnelse';
import { EndreTypeOgDatoer } from '../Vilkårperioder/EndreTypeOgDatoer';
import SlettVilkårperiode from '../Vilkårperioder/SlettVilkårperiodeModal';

export interface EndreMålgruppeForm extends Periode {
    type: MålgruppeType | '';
    begrunnelse?: string;
    vurderinger: SvarMålgruppe;
}

const initaliserForm = (
    stønadstype: Stønadstype,
    eksisterendeMålgruppe?: Målgruppe,
    registrertYtelsePeriode?: YtelseGrunnlagPeriode
): EndreMålgruppeForm => {
    return eksisterendeMålgruppe === undefined
        ? nyMålgruppe(stønadstype, registrertYtelsePeriode)
        : mapEksisterendeMålgruppe(eksisterendeMålgruppe);
};

const HjelpeTekstValgtYtelse: React.FC<{
    målgruppeType: MålgruppeType;
    stønadstype: Stønadstype;
}> = ({ målgruppeType, stønadstype }) => {
    const hentHjelptekstForYtelse = () => {
        if (målgruppeType === MålgruppeType.OPPHØRT_OMSTILLINGSSTØNAD)
            return 'Gjelder kun for gjenlevende.';

        if (målgruppeType === MålgruppeType.OPPHØRT_OVERGANGSSTØNAD)
            return 'Gjelder kun for enslig mor eller far.';

        if (
            målgruppeType === MålgruppeType.ARBEIDSSØKER &&
            [Stønadstype.FLYTTING_TSO, Stønadstype.FLYTTING_TSR].includes(stønadstype)
        )
            return 'Dersom det ikke fremkommer åpenbar sluttdato for registrert arbeidssøker kan flyttedato benyttes.';

        return null;
    };

    const hjelpeTekst = hentHjelptekstForYtelse();

    if (hjelpeTekst === null) return null;

    return <BodyShort size="small">{hjelpeTekst}</BodyShort>;
};

const EndreMålgruppe: React.FC<{
    målgruppe?: Målgruppe;
    registerYtelsePeriode?: YtelseGrunnlagPeriode;
    avbrytRedigering: () => void;
}> = ({ målgruppe, avbrytRedigering, registerYtelsePeriode }) => {
    const { behandling, behandlingFakta } = useBehandling();
    const {
        oppdaterMålgruppe,
        leggTilMålgruppe,
        målgrupper: lagredeMålgrupper,
    } = useInngangsvilkår();
    const { lagreVilkårperiode } = useLagreVilkårperiode();
    const kanBrukeUngdomsprogrammet = useFlag(Toggle.KAN_BRUKE_MÅLGRUPPE_UNGDOMSPROGRAMMET);
    const kanBrukeAktivitetspenger = useFlag(Toggle.KAN_BRUKE_MÅLGRUPPE_AKTIVITETSPENGER);

    const [form, settForm] = useState<EndreMålgruppeForm>(
        initaliserForm(behandling.stønadstype, målgruppe, registerYtelsePeriode)
    );
    const [laster, settLaster] = useState<boolean>(false);
    const [feilmelding, settFeilmelding] = useState<Feil>();
    const [vilkårsperiodeFeil, settVilkårsperiodeFeil] =
        useState<FormErrors<MålgruppeValidering>>();
    const { visBekreftModal, settVisBekreftModal, burdeViseModal } =
        useHarEndretDatoerFørTidligereVedtak({
            tidligere: målgruppe,
            ny: form,
        });

    const begrunnelseGrunner = finnBegrunnelseGrunnerMålgruppe(
        form.type,
        form.vurderinger,
        registerYtelsePeriode
    );
    const kanEndreType = målgruppe === undefined && registerYtelsePeriode === undefined;

    const validerForm = (): boolean => {
        const vilkårsperiodeFeil = validerMålgruppe(
            form,
            målgruppe,
            lagredeMålgrupper,
            behandling.stønadstype,
            registerYtelsePeriode
        );
        settVilkårsperiodeFeil(vilkårsperiodeFeil);

        return isValid(vilkårsperiodeFeil);
    };

    const lagre = () => {
        if (laster) return;
        if (!validerForm()) {
            return;
        }
        settFeilmelding(undefined);
        if (burdeViseModal) {
            settVisBekreftModal(true);
            return;
        }
        bekreftLagre();
    };

    const bekreftLagre = () => {
        settLaster(true);

        const erNyPeriode = målgruppe === undefined;

        const response = lagreVilkårperiode<Målgruppe>(
            behandling.id,
            form,
            mapFaktaOgSvarTilRequest(form),
            målgruppe?.id
        );
        return response
            .then((res) => {
                if (res.status === RessursStatus.SUKSESS) {
                    if (erNyPeriode) {
                        leggTilMålgruppe(res.data.periode);
                    } else {
                        oppdaterMålgruppe(res.data.periode);
                    }
                    avbrytRedigering();
                } else {
                    settFeilmelding(feiletRessursTilFeilmelding(res, 'Feilet legg til periode'));
                }
            })
            .finally(() => settLaster(false));
    };

    const oppdaterForm = (key: keyof Målgruppe, nyVerdi: string) => {
        settForm((prevState) => ({ ...prevState, [key]: nyVerdi }));
    };

    const oppdaterType = (type: MålgruppeType) => {
        settForm((prevState) =>
            resettMålgruppe(
                behandling.stønadstype,
                type,
                prevState,
                behandlingFakta.søknadMottattTidspunkt
            )
        );
    };

    const målgruppeTyperForStønadstype = (stønadstype: Stønadstype): SelectOption[] =>
        [
            Stønadstype.BARNETILSYN,
            Stønadstype.LÆREMIDLER,
            Stønadstype.BOUTGIFTER,
            Stønadstype.DAGLIG_REISE_TSO,
            Stønadstype.DAGLIG_REISE_TSR,
            Stønadstype.REISE_TIL_SAMLING_TSO,
            Stønadstype.REISE_TIL_SAMLING_TSR,
            Stønadstype.FLYTTING_TSO,
            Stønadstype.FLYTTING_TSR,
            Stønadstype.REISE_ARBEID,
            Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO,
            Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR,
        ].includes(stønadstype)
            ? målgruppeTypeOptionsForStønad(stønadstype).filter(({ value }) => {
                  if (value === MålgruppeType.UNGDOMSPROGRAMMET) {
                      return kanBrukeUngdomsprogrammet;
                  }
                  if (value === MålgruppeType.AKTIVITETSPENGER) {
                      return kanBrukeAktivitetspenger;
                  }
                  return true;
              })
            : [];

    const erMålgruppeSomStøttes = form.type !== MålgruppeType.GJENLEVENDE_GAMMELT_REGELVERK;

    const skalViseAdvarselOmRegelendringer =
        form.type === MålgruppeType.OVERGANGSSTØNAD ||
        form.type === MålgruppeType.OPPHØRT_OVERGANGSSTØNAD;

    return (
        <ResultatOgStatusKort periode={målgruppe} redigeres>
            <div className={styles.feltContainer}>
                <EndreTypeOgDatoer
                    form={form}
                    oppdaterTypeIForm={oppdaterType}
                    oppdaterPeriode={oppdaterForm}
                    typeOptions={målgruppeTyperForStønadstype(behandling.stønadstype)}
                    formFeil={vilkårsperiodeFeil}
                    kanEndreType={kanEndreType}
                    erStøttetType={erMålgruppeSomStøttes}
                />
            </div>

            {form.type && (
                <HjelpeTekstValgtYtelse
                    målgruppeType={form.type}
                    stønadstype={behandling.stønadstype}
                />
            )}

            <MålgruppeDelvilkår
                målgruppeForm={form}
                oppdaterVurderinger={(key: keyof SvarMålgruppe, nyttSvar: SvarJaNei) =>
                    settForm((prevState) => ({
                        ...prevState,
                        vurderinger: { ...prevState.vurderinger, [key]: nyttSvar },
                    }))
                }
                stønadstype={behandling.stønadstype}
            />
            {erMålgruppeSomStøttes && (
                <Begrunnelse
                    begrunnelse={form?.begrunnelse || ''}
                    oppdaterBegrunnelse={(nyBegrunnelse) =>
                        oppdaterForm('begrunnelse', nyBegrunnelse)
                    }
                    begrunnelseGrunner={begrunnelseGrunner}
                    feil={vilkårsperiodeFeil?.begrunnelse}
                />
            )}
            {skalViseAdvarselOmRegelendringer && <VarselOvergangsstønad />}
            <HStack gap="space-16">
                {erMålgruppeSomStøttes && (
                    <Button size="xsmall" onClick={lagre}>
                        Lagre
                    </Button>
                )}

                <Button onClick={avbrytRedigering} variant="secondary" size="xsmall">
                    Avbryt
                </Button>
                {målgruppe !== undefined && (
                    <SlettVilkårperiode
                        avbrytRedigering={avbrytRedigering}
                        vilkårperiode={målgruppe}
                    />
                )}
            </HStack>
            <Feilmelding feil={feilmelding} />
            <BekreftEndringPåPeriodeSomPåvirkerTidligereVedtakModal
                visBekreftModal={visBekreftModal}
                settVisBekreftModal={settVisBekreftModal}
                bekreftLagre={bekreftLagre}
                laster={laster}
            />
        </ResultatOgStatusKort>
    );
};

export default EndreMålgruppe;
