import {
  STYLE_SHEETS,
  MEN_SHOWCASE_FONTS,
  DETAIL_HERO_STYLES,
} from './routeStyleConfig';
import { OUTFIT_PAGES } from '../data/outfitPages';

const STATIC_ROUTES = {
  '/': {
    title: 'Elossence | Premium Fashion Showcase',
    styles: [STYLE_SHEETS.styleCss],
    fonts: [],
    header: {
      clickableLogo: false,
      activeNav: 'none',
      recentlyViewedHref: '#recently-viewed',
      recentlyViewedHasClass: true,
      wishlistSolid: false,
    },
    footer: { variant: 'index' },
  },
  '/about.html': {
    title: 'About Us | Elossence',
    styles: [STYLE_SHEETS.styleCss, STYLE_SHEETS.aboutPageCss],
    fonts: [],
    header: {
      clickableLogo: true,
      activeNav: 'about',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: { variant: 'about' },
  },
  '/contact.html': {
    title: 'Contact Us | Elossence Luxury Fashion Atelier',
    styles: [STYLE_SHEETS.styleCss],
    fonts: [],
    header: {
      clickableLogo: true,
      activeNav: 'contact',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: { variant: 'contact' },
  },
  '/login.html': {
    title: 'Login | Elossence',
    styles: [STYLE_SHEETS.styleCss, STYLE_SHEETS.authPageCss],
    fonts: [],
    header: {
      clickableLogo: true,
      activeNav: 'none',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: null,
  },
  '/signup.html': {
    title: 'Sign Up | Elossence',
    styles: [STYLE_SHEETS.styleCss, STYLE_SHEETS.authPageCss],
    fonts: [],
    header: {
      clickableLogo: true,
      activeNav: 'none',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: null,
  },
  '/thankyou.html': {
    title: 'Welcome to the Inner Circle | Elossence',
    styles: [STYLE_SHEETS.styleCss],
    fonts: [],
    header: {
      clickableLogo: true,
      activeNav: 'none',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: { variant: 'thankyou' },
  },
  '/wishlist.html': {
    title: 'My Wishlist | Elossence',
    styles: [STYLE_SHEETS.styleCss, STYLE_SHEETS.wishlistPageCss],
    fonts: [],
    header: {
      clickableLogo: true,
      activeNav: 'wishlist',
      recentlyViewedHref: '#recently-viewed',
      recentlyViewedHasClass: true,
      wishlistSolid: true,
    },
    footer: { variant: 'about' },
  },
  '/men.html': {
    title: "Elossence | The Men's Edit",
    styles: [STYLE_SHEETS.menShowcasePageCss],
    fonts: MEN_SHOWCASE_FONTS,
    header: null,
    footer: null,
  },
  '/women.html': {
    title: "Elossence | The Women's Edit",
    styles: [STYLE_SHEETS.styleCss, STYLE_SHEETS.womenShowcasePageCss],
    fonts: [],
    header: {
      clickableLogo: false,
      activeNav: 'women',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: { variant: 'womenShowcase' },
  },
  '/men/men.html': {
    title: 'Outfit Ideas',
    styles: [STYLE_SHEETS.menStyleCss, STYLE_SHEETS.styleCss],
    fonts: [],
    header: {
      clickableLogo: false,
      activeNav: 'men',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: { variant: 'index' },
  },
  '/women/index.html': {
    title: 'Outfit Ideas',
    styles: [STYLE_SHEETS.styleCss, STYLE_SHEETS.womenStyleCss],
    fonts: [],
    header: {
      clickableLogo: false,
      activeNav: 'women',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: { variant: 'index' },
  },
};

export function getRouteMeta(pathname) {
  if (STATIC_ROUTES[pathname]) {
    return STATIC_ROUTES[pathname];
  }

  const detailMatch = pathname.match(/^\/(men|women)\/([a-z0-9]+)\.html$/);
  if (detailMatch) {
    const [, folder, slug] = detailMatch;
    const key = `${folder}/${slug}`;
    const pageData = OUTFIT_PAGES[key];
    if (pageData) {
      const baseCss =
        folder === 'men' ? STYLE_SHEETS.menStyleCss : STYLE_SHEETS.womenStyleCss;
      const heroThemeCss = DETAIL_HERO_STYLES[slug] || '';
      return {
        title: pageData.title,
        styles: [baseCss, heroThemeCss],
        fonts: [],
        header: null,
        footer: null,
      };
    }
  }

  return {
    title: 'Page Not Found | Elossence',
    styles: [STYLE_SHEETS.styleCss],
    fonts: [],
    header: {
      clickableLogo: true,
      activeNav: 'none',
      recentlyViewedHref: '/#recently-viewed',
      recentlyViewedHasClass: false,
      wishlistSolid: false,
    },
    footer: { variant: 'index' },
  };
}
