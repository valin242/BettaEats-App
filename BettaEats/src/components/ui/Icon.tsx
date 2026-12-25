import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import { Colors } from '@/constants/tokens';

type SymbolName = Exclude<SymbolViewProps['name'], string>;

/** The one-colour line icons used for controls: SF Symbols on iOS, Material Symbols elsewhere. */
const ICONS = {
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  browse: { ios: 'square.grid.2x2', android: 'grid_view', web: 'grid_view' },
  saved: { ios: 'bookmark', android: 'bookmark', web: 'bookmark' },
  about: { ios: 'info.circle', android: 'info', web: 'info' },
  back: { ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' },
  forward: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  expand: { ios: 'chevron.down', android: 'expand_more', web: 'expand_more' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  warning: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  evidence: { ios: 'chart.bar', android: 'bar_chart', web: 'bar_chart' },
  external: { ios: 'arrow.up.right.square', android: 'open_in_new', web: 'open_in_new' },
} satisfies Record<string, SymbolName>;

export type IconName = keyof typeof ICONS;

interface Props {
  name: IconName;
  size?: number;
  color?: string;
}

export default function Icon({ name, size = 22, color = Colors.fg1 }: Props) {
  return <SymbolView name={ICONS[name]} size={size} tintColor={color} />;
}
