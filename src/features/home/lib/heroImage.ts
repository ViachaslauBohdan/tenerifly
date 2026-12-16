/** Home hero background: the home page's LCP element on mobile. */
const CLOUDINARY_HERO_BASE =
  "https://res.cloudinary.com/dlnvckilf/image/upload";
const CLOUDINARY_HERO_ID = "v1745023888/532825115_v6u0nl.jpg";

export const HOME_HERO_IMAGE = `${CLOUDINARY_HERO_BASE}/f_auto,q_auto:good,w_1280,c_limit/${CLOUDINARY_HERO_ID}`;

export const HOME_HERO_IMAGE_SRCSET = [
  `${CLOUDINARY_HERO_BASE}/f_auto,q_auto:good,w_800,c_limit/${CLOUDINARY_HERO_ID} 800w`,
  `${CLOUDINARY_HERO_BASE}/f_auto,q_auto:good,w_1280,c_limit/${CLOUDINARY_HERO_ID} 1280w`,
  `${CLOUDINARY_HERO_BASE}/f_auto,q_auto:good,w_1600,c_limit/${CLOUDINARY_HERO_ID} 1600w`,
].join(", ");

export const HOME_HERO_IMAGE_SIZES = "100vw";
