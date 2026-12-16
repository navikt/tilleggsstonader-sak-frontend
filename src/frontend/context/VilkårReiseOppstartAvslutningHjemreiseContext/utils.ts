import {
    AktivitetMedVilkårMidlertidigBosted,
    VilkårMidlertidigBosted,
} from '../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';

export const byttUtParaplyvilkår = (
    paraplyvilkårListe: VilkårMidlertidigBosted[],
    oppdatertParaplyvilkår: VilkårMidlertidigBosted
): VilkårMidlertidigBosted[] => {
    const finnesFraFør = paraplyvilkårListe.some(
        (paraplyvilkår) => paraplyvilkår.id === oppdatertParaplyvilkår.id
    );

    return finnesFraFør
        ? paraplyvilkårListe.map((paraplyvilkår) =>
              paraplyvilkår.id === oppdatertParaplyvilkår.id
                  ? oppdatertParaplyvilkår
                  : paraplyvilkår
          )
        : [...paraplyvilkårListe, oppdatertParaplyvilkår];
};

export const fjernParaplyvilkår = (
    paraplyvilkårListe: VilkårMidlertidigBosted[],
    slettetParaplyvilkårId: string
): VilkårMidlertidigBosted[] =>
    paraplyvilkårListe.filter((paraplyvilkår) => paraplyvilkår.id !== slettetParaplyvilkårId);

export const paraplyvilkårFraAktiviteter = (
    aktiviteter: AktivitetMedVilkårMidlertidigBosted[]
): VilkårMidlertidigBosted[] => aktiviteter.flatMap((aktivitet) => aktivitet.paraplyvilkår);
