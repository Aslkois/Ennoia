/**
 * Code highlighting in the site palette: keywords and numbers in the brand
 * violet, comments and punctuation in secondary text, everything else in
 * primary text. Used as Shiki dual themes (DESIGN.md, section 8).
 */
import type { ThemeRegistration } from 'shiki';

function theme(name: string, type: 'light' | 'dark', c: { text: string; muted: string; brand: string; bg: string }): ThemeRegistration {
  return {
    name,
    type,
    colors: { 'editor.background': c.bg, 'editor.foreground': c.text },
    tokenColors: [
      { settings: { foreground: c.text } },
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.muted } },
      { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: c.muted } },
      {
        scope: ['keyword', 'storage', 'constant.numeric', 'constant.language', 'support.type.property-name', 'entity.name.tag', 'markup.heading'],
        settings: { foreground: c.brand },
      },
      { scope: ['string', 'string.quoted'], settings: { foreground: c.text } },
      { scope: ['entity.name.function', 'support.function'], settings: { foreground: c.text } },
    ],
  };
}

export const codeThemes = {
  light: theme('ennoia-light', 'light', { text: '#202020', muted: '#626268', brand: '#65508b', bg: '#f0f0f2' }),
  dark: theme('ennoia-dark', 'dark', { text: '#eeeeee', muted: '#a0a0a0', brand: '#a994cc', bg: '#1b1b1d' }),
};
