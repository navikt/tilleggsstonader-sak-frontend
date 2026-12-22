import React, { FC, ReactNode } from 'react';

import { BodyShort, HStack, VStack } from '@navikt/ds-react';

import begrunnelseStyles from '../../../../../komponenter/Begrunnelse.module.css';
import { formaterTallMedTusenSkilleEllerStrek } from '../../../../../utils/fomatering';

type Faktaverdi =
    | { type: 'tekst'; verdi: string | null | undefined }
    | { type: 'tall' | 'kroner' | 'kilometer'; verdi: number | null | undefined };

const formaterFaktaverdi = ({ type, verdi }: Faktaverdi): string => {
    if (verdi === null || verdi === undefined || verdi === '') {
        return '-';
    }
    switch (type) {
        case 'tekst':
            return verdi;
        case 'tall':
            return formaterTallMedTusenSkilleEllerStrek(verdi);
        case 'kroner':
            return `${formaterTallMedTusenSkilleEllerStrek(verdi)} kr`;
        case 'kilometer':
            return `${formaterTallMedTusenSkilleEllerStrek(verdi)} km`;
    }
};

export const Faktaliste: FC<{ children: ReactNode }> = ({ children }) => (
    <VStack gap="space-8">{children}</VStack>
);

/**
 * Én rad med fakta: label til venstre, formatert verdi til høyre. Tomme verdier vises som «-».
 */
export const Faktarad: FC<{ label: string } & Faktaverdi> = ({ label, ...faktaverdi }) => (
    <HStack justify="space-between" gap="space-12" wrap={false}>
        <BodyShort size="small" weight="semibold">
            {label}
        </BodyShort>
        <BodyShort size="small">{formaterFaktaverdi(faktaverdi)}</BodyShort>
    </HStack>
);

/**
 * Label med fritekst under, for eksempel spesifikasjon av utgift. Bevarer linjeskift.
 */
export const Fritekstfelt: FC<{ label: string; tekst: string | null | undefined }> = ({
    label,
    tekst,
}) => (
    <VStack gap="space-2">
        <BodyShort size="small" weight="semibold">
            {label}
        </BodyShort>
        <BodyShort size="small" className={begrunnelseStyles.bevarLinjeskift}>
            {tekst || '-'}
        </BodyShort>
    </VStack>
);
