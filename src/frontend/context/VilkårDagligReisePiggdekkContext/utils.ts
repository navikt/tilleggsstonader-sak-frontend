import { VilkårDagligReisePiggdekk } from '../../Sider/Behandling/Stønadsvilkår/DagligReise/Piggdekkavgift/typer';

export const oppdaterVilkårIListe = (
    eksisterendeVilkår: VilkårDagligReisePiggdekk[],
    oppdatertVilkår: VilkårDagligReisePiggdekk
): VilkårDagligReisePiggdekk[] =>
    eksisterendeVilkår.map((vilkår) =>
        vilkår.id === oppdatertVilkår.id ? oppdatertVilkår : vilkår
    );

export const fjernVilkårFraListe = (
    eksisterendeVilkår: VilkårDagligReisePiggdekk[],
    slettetVilkårId: string
): VilkårDagligReisePiggdekk[] =>
    eksisterendeVilkår.filter((vilkår) => vilkår.id !== slettetVilkårId);
