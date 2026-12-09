import {
    AktivitetMedParaplyvilkår,
    ParaplyvilkårReiseOppstartAvslutningHjemreise,
} from '../../Sider/Behandling/Stønadsvilkår/ReiseOppstartAvslutningHjemreise/typer/vilkårReiseOppstartAvslutningHjemreise';

export const byttUtParaplyvilkår = (
    paraplyvilkårListe: ParaplyvilkårReiseOppstartAvslutningHjemreise[],
    oppdatertParaplyvilkår: ParaplyvilkårReiseOppstartAvslutningHjemreise
): ParaplyvilkårReiseOppstartAvslutningHjemreise[] => {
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
    paraplyvilkårListe: ParaplyvilkårReiseOppstartAvslutningHjemreise[],
    slettetParaplyvilkårId: string
): ParaplyvilkårReiseOppstartAvslutningHjemreise[] =>
    paraplyvilkårListe.filter((paraplyvilkår) => paraplyvilkår.id !== slettetParaplyvilkårId);

export const paraplyvilkårFraAktiviteter = (
    aktiviteter: AktivitetMedParaplyvilkår[]
): ParaplyvilkårReiseOppstartAvslutningHjemreise[] =>
    aktiviteter.flatMap((aktivitet) => aktivitet.paraplyvilkår);
