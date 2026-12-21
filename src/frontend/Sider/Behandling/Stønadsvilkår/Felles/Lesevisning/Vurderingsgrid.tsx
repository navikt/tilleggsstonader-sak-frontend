import React, { Children, FC, Fragment, ReactNode } from 'react';

import { BodyShort, HGrid, VStack } from '@navikt/ds-react';

import begrunnelseStyles from '../../../../../komponenter/Begrunnelse.module.css';
import { Skillelinje } from '../../../../../komponenter/Skillelinje';

/**
 * Rutenett for lesevisning av vurderinger: spørsmål og svar i venstre kolonne, begrunnelse i høyre.
 * Barna skal være VurderingRad-er.
 */
export const Vurderingsgrid: FC<{
    children: ReactNode;
    skalViseSkillelinje?: boolean;
}> = ({ children, skalViseSkillelinje = false }) => {
    const rader = Children.toArray(children);

    return (
        <HGrid
            gap="space-16 space-24"
            columns="minmax(100px, max-content) 1fr"
            height="fit-content"
        >
            {rader.map((rad, index) => (
                <Fragment key={index}>
                    {rad}
                    {skalViseSkillelinje && index < rader.length - 1 && (
                        <div style={{ gridColumn: '1 / -1' }}>
                            <Skillelinje utenMargin />
                        </div>
                    )}
                </Fragment>
            ))}
        </HGrid>
    );
};

export const VurderingRad: FC<{
    spørsmål: ReactNode;
    svar: ReactNode;
    begrunnelse?: string | null;
}> = ({ spørsmål, svar, begrunnelse }) => (
    <>
        <VStack gap="space-2">
            <BodyShort size="small" weight="semibold">
                {spørsmål}
            </BodyShort>
            <BodyShort size="small">{svar}</BodyShort>
        </VStack>
        <BodyShort size="small" className={begrunnelseStyles.bevarLinjeskift}>
            {begrunnelse}
        </BodyShort>
    </>
);
