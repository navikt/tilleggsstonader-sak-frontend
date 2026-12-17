import { Stønadstype } from '../../../../typer/behandling/behandlingTema';

export const stønadstypeTilVedtakUrl: Record<Stønadstype, string> = {
    [Stønadstype.BARNETILSYN]: 'tilsyn-barn',
    [Stønadstype.LÆREMIDLER]: 'laremidler',
    [Stønadstype.BOUTGIFTER]: 'boutgifter',
    [Stønadstype.DAGLIG_REISE_TSR]: 'daglig-reise',
    [Stønadstype.DAGLIG_REISE_TSO]: 'daglig-reise',
    [Stønadstype.REISE_TIL_SAMLING_TSO]: 'reise-til-samling',
    [Stønadstype.REISE_TIL_SAMLING_TSR]: 'reise-til-samling',
    [Stønadstype.FLYTTING_TSO]: 'flytting',
    [Stønadstype.FLYTTING_TSR]: 'flytting',
    [Stønadstype.REISE_ARBEID]: 'reise-arbeid',
    [Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSO]: 'reise-oppstart-avslutning-hjemreise',
    [Stønadstype.REISE_OPPSTART_AVSLUTNING_HJEMREISE_TSR]: 'reise-oppstart-avslutning-hjemreise',
};
