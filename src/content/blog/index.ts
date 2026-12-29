import type { BlogPost } from './types'
import { firstSareeGuide } from './first-time-guide'
import { howToDrapeSareeStepByStepNiviBeginners } from './how-to-drape-saree-step-by-step-nivi-beginners'
import { buyingSareesOnlineFromUsa } from './buying-sarees-online-from-usa'
import { whatToWearIndianWeddingGuestSarees } from './what-to-wear-indian-wedding-guest-sarees'
import { georgetteSareesExplainedDrapeWeightCare } from './georgette-sarees-explained-drape-weight-care'
import { howToStoreSareesEmbroideryBeadsCare } from './how-to-store-sarees-embroidery-beads-care'
import { whatIsFendySatinSareeFabric } from './what-is-fendy-satin-saree-fabric'
import { sareeVsLehengaWeddingGuest } from './saree-vs-lehenga-wedding-guest'
import { howToStopSareeFromSlipping } from './how-to-stop-saree-from-slipping'
import { sareeLengthWidthBlousePieceExplained } from './saree-length-width-blouse-piece-explained'
import { canNonIndianWearSareeToIndianWedding } from './can-non-indian-wear-saree-to-indian-wedding'
import { howToWearNetSareeWithoutSeeThrough } from './how-to-wear-net-saree-without-see-through'
import { howToWashSareeAtHomeByFabric } from './how-to-wash-saree-at-home-by-fabric'
import { whatToWearUnderASaree } from './what-to-wear-under-a-saree'
import { georgetteVsChiffonVsOrganzaSaree } from './georgette-vs-chiffon-vs-organza-saree'
import { bestPartyWearSareesReceptionsSangeetsCocktail } from './best-party-wear-sarees-receptions-sangeets-cocktail'
import { stitchedBlouseVsBlousePieceHowToMeasure } from './stitched-blouse-vs-blouse-piece-how-to-measure'
import { printedVsEmbroideredSaree } from './printed-vs-embroidered-saree'
import { whichSareeSuitsYourBodyType } from './which-saree-suits-your-body-type'
import { removingStainsFromASaree } from './removing-stains-from-a-saree'
import { handWorkVsMachineEmbroiderySaree } from './hand-work-vs-machine-embroidery-saree'
import { bestSareesForMomMotherInLawGifting } from './best-sarees-for-mom-mother-in-law-gifting'
import { howToIronSteamSareeHeatSettingsByFabric } from './how-to-iron-steam-saree-heat-settings-by-fabric'
import { sareeDrapingStylesGujaratiBengaliLehenga } from './saree-draping-styles-gujarati-bengali-lehenga'
import { diwaliSareeGuide2027 } from './diwali-saree-guide-2027'
import { navratriSareeColours9Days } from './navratri-saree-colours-9-days'
import { karvaChauthSareeGuide } from './karva-chauth-saree-guide'

export type { BlogFacts, BlogPost } from './types'

// To add an article: create a file beside this one and list it here.
const ALL_POSTS: BlogPost[] = [
  firstSareeGuide,
  howToDrapeSareeStepByStepNiviBeginners,
  buyingSareesOnlineFromUsa,
  whatToWearIndianWeddingGuestSarees,
  georgetteSareesExplainedDrapeWeightCare,
  howToStoreSareesEmbroideryBeadsCare,
  whatIsFendySatinSareeFabric,
  sareeVsLehengaWeddingGuest,
  howToStopSareeFromSlipping,
  sareeLengthWidthBlousePieceExplained,
  canNonIndianWearSareeToIndianWedding,
  howToWearNetSareeWithoutSeeThrough,
  howToWashSareeAtHomeByFabric,
  whatToWearUnderASaree,
  georgetteVsChiffonVsOrganzaSaree,
  bestPartyWearSareesReceptionsSangeetsCocktail,
  stitchedBlouseVsBlousePieceHowToMeasure,
  printedVsEmbroideredSaree,
  whichSareeSuitsYourBodyType,
  removingStainsFromASaree,
  handWorkVsMachineEmbroiderySaree,
  bestSareesForMomMotherInLawGifting,
  howToIronSteamSareeHeatSettingsByFabric,
  sareeDrapingStylesGujaratiBengaliLehenga,
  diwaliSareeGuide2027,
  navratriSareeColours9Days,
  karvaChauthSareeGuide,
]

// Published articles, newest first. Set BLOG_SHOW_SCHEDULED=1 locally to preview the upcoming ones.
export function getPosts(): BlogPost[] {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
  const all = process.env.BLOG_SHOW_SCHEDULED === '1'
  return ALL_POSTS.filter((p) => all || p.published <= today).sort((a, b) => b.published.localeCompare(a.published))
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug)
