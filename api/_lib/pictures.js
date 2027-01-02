// The pictures of each mushroom: `card` on the home page, `page` at the top of its own
// page and in the guides. /api/fungi and scripts/prerender.mjs both read them here, so
// a new picture is on every page as soon as it is deployed.
// A changed picture needs a new file name: browsers keep /assets files for a week.
export const PICTURES = {
  reishi: { card: '/assets/reishi-v6.webp', page: '/assets/reishi_detail_v3.webp' },
  lions_mane: { card: '/assets/lions_mane-v7.webp', page: '/assets/lions_mane_detail_v3.webp' },
  cordyceps: { card: '/assets/cordyceps-v7.webp', page: '/assets/cordyceps_detail_v3.webp' },
  chaga: { card: '/assets/chaga-v5.webp', page: '/assets/chaga_detail_v3.webp' },
  turkey_tail: { card: '/assets/turkey_tail-v4.webp', page: '/assets/turkey_tail_detail_v3.webp' },
  tremella: { card: '/assets/tremella-v5.webp', page: '/assets/tremella_detail_v3.webp' },
  maitake: { card: '/assets/maitake-v4.webp', page: '/assets/maitake_detail_v3.webp' },
  shiitake: { card: '/assets/shiitake-v5.webp', page: '/assets/shiitake_detail_v3.webp' }
};
