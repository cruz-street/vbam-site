import data from './social-strip.json';

// Static, self-hosted images only. To rotate, drop a ~720px square file in
// public/images/social/ and edit the images list in social-strip.json.
export const SOCIAL_STRIP = data;
export type SocialStripImage = (typeof data.images)[number];
