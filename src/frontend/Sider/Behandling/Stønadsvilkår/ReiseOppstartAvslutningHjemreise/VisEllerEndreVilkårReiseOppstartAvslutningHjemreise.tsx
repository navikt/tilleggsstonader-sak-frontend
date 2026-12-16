import React, { FC, useRef, useState } from 'react';

import { PencilIcon } from '@navikt/aksel-icons';
import { Button, ErrorMessage, Popover, Table, VStack } from '@navikt/ds-react';

import { EndreVilkårReiseOppstartAvslutningHjemreise } from './EndreVilkår/EndreVilkårReiseOppstartAvslutningHjemreise';
import { LesevisningVilkårReiseOppstartAvslutningHjemreise } from './Lesevisning/LesevisningVilkårReiseOppstartAvslutningHjemreise';
import {
    LagreVilkårFunksjon,
    SlettVilkårFunksjon,
    typeReiseformålTilTekst,
    typeReiseOppstartAvslutningHjemreiseTilTekst,
    VilkårReiseOppstartAvslutningHjemreise,
} from './typer/vilkårReiseOppstartAvslutningHjemreise';
import { useSteg } from '../../../../context/StegContext';
import { FargetVilkårsresultatIkon } from '../../../../komponenter/Ikoner/Vurderingsresultat/VilkårsresultatIkon';
import { StatusTag } from '../../../../komponenter/PerioderStatusTag/StatusTag';
import { formaterNullableIsoDato, formaterNullablePeriode } from '../../../../utils/dato';
import { PeriodeStatus } from '../../Inngangsvilkår/typer/vilkårperiode/vilkårperiode';

interface Props {
    vilkår: VilkårReiseOppstartAvslutningHjemreise;
    redigerer: boolean;
    startRedigering: () => boolean;
    avsluttRedigering: () => void;
    lagre: LagreVilkårFunksjon;
    slett: SlettVilkårFunksjon;
}

export const VisEllerEndreVilkårReiseOppstartAvslutningHjemreise: FC<Props> = ({
    vilkår,
    redigerer,
    startRedigering,
    avsluttRedigering,
    lagre,
    slett,
}) => {
    const { erStegRedigerbart } = useSteg();
    const [visDetaljer, settVisDetaljer] = useState<boolean>(
        vilkår.status === PeriodeStatus.NY || vilkår.status === PeriodeStatus.ENDRET
    );
    const [visRedigeringsfeil, settVisRedigeringsfeil] = useState(false);
    const redigerKnappRef = useRef<HTMLButtonElement>(null);

    const handleStartRedigering = () => {
        settVisRedigeringsfeil(!startRedigering());
    };

    const { fakta, fom, tom, resultat, status } = vilkår;
    const { typeReiseformål } = fakta;
    const dato =
        typeReiseformål === 'HJEMREISE' && (fom || tom)
            ? formaterNullablePeriode(fom, tom)
            : formaterNullableIsoDato(fom);

    const redigererReisen = !!erStegRedigerbart && redigerer;
    const visHandlinger = erStegRedigerbart && !redigererReisen && status !== PeriodeStatus.SLETTET;

    return (
        <Table.ExpandableRow
            togglePlacement="right"
            open={redigererReisen || visDetaljer}
            onOpenChange={settVisDetaljer}
            expansionDisabled={redigererReisen}
            colSpan={7}
            contentGutter="none"
            content={
                redigererReisen ? (
                    <EndreVilkårReiseOppstartAvslutningHjemreise
                        vilkår={vilkår}
                        lagre={lagre}
                        slett={slett}
                        avsluttRedigering={avsluttRedigering}
                    />
                ) : (
                    <LesevisningVilkårReiseOppstartAvslutningHjemreise vilkår={vilkår} />
                )
            }
        >
            <Table.DataCell align="center">
                <VStack align="center">
                    <FargetVilkårsresultatIkon vilkårsresultat={resultat} />
                </VStack>
            </Table.DataCell>
            <Table.HeaderCell scope="row" style={{ fontWeight: 'normal' }}>
                {dato}
            </Table.HeaderCell>
            <Table.DataCell>
                {typeReiseformål ? typeReiseformålTilTekst[typeReiseformål] : '-'}
            </Table.DataCell>
            <Table.DataCell>
                {fakta.type === 'UBESTEMT'
                    ? '-'
                    : typeReiseOppstartAvslutningHjemreiseTilTekst[fakta.type]}
            </Table.DataCell>
            <Table.DataCell>
                {status && <StatusTag status={status} lesevisning={true} />}
            </Table.DataCell>
            <Table.DataCell>
                {visHandlinger && (
                    <>
                        <Button
                            ref={redigerKnappRef}
                            type="button"
                            variant="tertiary"
                            size="small"
                            icon={<PencilIcon title="Rediger reise" />}
                            onClick={handleStartRedigering}
                        />
                        <Popover
                            anchorEl={redigerKnappRef.current}
                            open={visRedigeringsfeil}
                            onClose={() => settVisRedigeringsfeil(false)}
                            placement="top"
                        >
                            <Popover.Content>
                                <ErrorMessage size="small">
                                    Ferdigstill redigeringen før du redigerer en annen reise.
                                </ErrorMessage>
                            </Popover.Content>
                        </Popover>
                    </>
                )}
            </Table.DataCell>
        </Table.ExpandableRow>
    );
};
