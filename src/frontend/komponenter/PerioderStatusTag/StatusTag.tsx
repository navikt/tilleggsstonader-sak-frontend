import React from 'react';

import { Tag } from '@navikt/ds-react';

import styles from './StatusTag.module.css';
import { PeriodeStatus as InngangsvilkårPeriodeStatus } from '../../Sider/Behandling/Inngangsvilkår/typer/vilkårperiode/vilkårperiode';
import { PeriodeStatus } from '../../typer/behandling/periodeStatus';

export const StatusTag: React.FC<{
    status?: PeriodeStatus | InngangsvilkårPeriodeStatus;
    lesevisning: boolean;
}> = ({ status, lesevisning }) => {
    if (status === PeriodeStatus.UENDRET) {
        return (
            <Tag data-color="warning" size="small" variant="outline" className={styles.statusTag}>
                Fra tidligere vedtak
            </Tag>
        );
    }

    if (status === PeriodeStatus.ENDRET) {
        return (
            <Tag data-color="warning" size="small" variant="outline" className={styles.statusTag}>
                Endret
            </Tag>
        );
    }

    if (lesevisning && status === PeriodeStatus.NY) {
        return (
            <Tag data-color="success" size="small" variant="outline" className={styles.statusTag}>
                Ny
            </Tag>
        );
    }

    if (lesevisning && status === InngangsvilkårPeriodeStatus.SLETTET) {
        return (
            <Tag data-color="danger" size="small" variant="outline" className={styles.statusTag}>
                Slettet
            </Tag>
        );
    }

    return null;
};
