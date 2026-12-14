import styleCss from './style.css?inline';
import menStyleCss from './menStyle.css?inline';
import womenStyleCss from './womenStyle.css?inline';
import aboutPageCss from './aboutPage.css?inline';
import authPageCss from './authPage.css?inline';
import wishlistPageCss from './wishlistPage.css?inline';
import womenShowcasePageCss from './womenShowcasePage.css?inline';
import menShowcasePageCss from './menShowcasePage.css?inline';

export const MEN_SHOWCASE_FONTS = [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Montserrat:wght@300;400;500;600;700&display=swap',
  },
];

export const DETAIL_HERO_STYLES = {
  casual: '.hero-text { background: #f0e6d8; color: #3b2a1e; }',
  formal: '.hero-text { background: #1c2333; color: #e9dcc0; }',
  college: '.hero-text { background: #e4ecf1; color: #26333d; }',
  party: '.hero-text { background: #3a1620; color: #f3e3c8; }',
  streetwear: '.hero-text { background: #232323; color: #d7ff4e; }',
  traditional: '.hero-text { background: #4a1220; color: #f2d9a8; }',
  minimal: '.hero-text { background: #efe9dd; color: #4a4238; }',
  y2k: '.hero-text { background: #ffd9ec; color: #5a2340; }',
};

export const STYLE_SHEETS = {
  styleCss,
  menStyleCss,
  womenStyleCss,
  aboutPageCss,
  authPageCss,
  wishlistPageCss,
  womenShowcasePageCss,
  menShowcasePageCss,
};
