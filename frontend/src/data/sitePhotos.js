import heroDance from "../assets/photos/anf-hero-dance.webp";
import heroCulture from "../assets/photos/anf-hero-culture.webp";
import waterfall from "../assets/photos/anf-waterfall.webp";
import communityGathering from "../assets/photos/anf-community.webp";
import landscape from "../assets/photos/anf-landscape.webp";
import newHero from "../assets/photos/new-hero.webp";
import newWelcome from "../assets/photos/new-welcome.webp";
import newRiders from "../assets/photos/new-riders.webp";
import wowHero from "../assets/photos/wow-hero.webp";
import wowCommunity from "../assets/photos/wow-community.webp";
import wowCeremony from "../assets/photos/wow-ceremony.webp";
import lakshyaHero from "../assets/photos/lakshya-hero.webp";
import lakshyaGathering from "../assets/photos/lakshya-gathering.webp";
import lakshyaRecord from "../assets/photos/lakshya-record.webp";
import namasteArunachalPradesh from "../assets/photos/namaste-arunachal-pradesh.webp";
import namasteAssam from "../assets/photos/namaste-assam.webp";
import namasteManipur from "../assets/photos/namaste-manipur.webp";
import namasteMeghalaya from "../assets/photos/namaste-meghalaya.webp";
import namasteMizoram from "../assets/photos/namaste-mizoram.webp";
import namasteNagaland from "../assets/photos/namaste-nagaland.webp";
import namasteSikkim from "../assets/photos/namaste-sikkim.webp";
import namasteTripura from "../assets/photos/namaste-tripura.webp";

export const anfPhotos = {
  heroDance,
  heroCulture,
  heroLandscape: landscape,
  waterfall,
  communityDance: heroDance,
  communityCulture: heroCulture,
  communityGathering,
  landscape,
  sunset: landscape,
  attire: heroCulture,
  meal: communityGathering,
};

export const newPhotos = { hero: newHero, welcome: newWelcome, riders: newRiders };
export const wowPhotos = { hero: wowHero, community: wowCommunity, ceremony: wowCeremony };
export const lakshyaPhotos = { hero: lakshyaHero, gathering: lakshyaGathering, record: lakshyaRecord };

export const namastePhotos = {
  arunachalPradesh: namasteArunachalPradesh,
  assam: namasteAssam,
  manipur: namasteManipur,
  meghalaya: namasteMeghalaya,
  mizoram: namasteMizoram,
  nagaland: namasteNagaland,
  sikkim: namasteSikkim,
  tripura: namasteTripura,
};

export const initiativeHeroPhotos = {
  "namaste-samvaad": communityGathering,
  "namaste-awards": heroCulture,
};

export const initiativeGalleryPhotos = {
  "namaste-samvaad": [communityGathering, heroDance, heroCulture],
  "namaste-awards": [heroCulture, communityGathering, heroDance],
};
