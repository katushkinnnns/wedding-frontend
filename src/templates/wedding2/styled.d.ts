import 'styled-components';
import type { MossTheme } from '@/templates/wedding2/theme';

declare module 'styled-components' {
  // Moss Atelier theme tokens for wedding_2 styled-components
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends MossTheme {}
}
