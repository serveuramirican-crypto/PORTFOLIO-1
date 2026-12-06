const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const PDP3_DIR = path.join(ROOT_DIR, 'components', 'PDP3');
const APP_DIR = path.join(ROOT_DIR, 'app');

const TARGET_PAGES = [6, 7, 8, 9, 10];

// Files in components/PDP3 to replicate
const FILES_TO_REPLICATE = [
  'CobraBundleOffer.tsx',
  'LovedByWomen3.tsx',
  'MetabolaeFaq3.tsx',
  'PoloBuyBox3.tsx',
  'PoloHero3.tsx',
  'ProductDetailView3.tsx',
  'RovenaReviewsSection.tsx',
  'SoComfortable3.tsx',
  'Top3Reasons3.tsx',
];

TARGET_PAGES.forEach((num) => {
  const targetComponentDir = path.join(ROOT_DIR, 'components', `PDP${num}`);
  if (!fs.existsSync(targetComponentDir)) {
    fs.mkdirSync(targetComponentDir, { recursive: true });
  }

  // 1. CobraBundleOffer
  let cobraContent = fs.readFileSync(path.join(PDP3_DIR, 'CobraBundleOffer.tsx'), 'utf-8');
  cobraContent = cobraContent.replace(/export const CobraBundleOffer:/g, `export const CobraBundleOffer${num}:`);
  cobraContent = cobraContent.replace(/id: `disvitas-\${selectedTier\.toLowerCase\(\)}`/g, `id: \`disvitas-pdp${num}-\${selectedTier.toLowerCase()}\``);
  fs.writeFileSync(path.join(targetComponentDir, `CobraBundleOffer${num}.tsx`), cobraContent, 'utf-8');

  // 2. LovedByWomen
  let lovedContent = fs.readFileSync(path.join(PDP3_DIR, 'LovedByWomen3.tsx'), 'utf-8');
  lovedContent = lovedContent.replace(/export const LovedByWomen3:/g, `export const LovedByWomen${num}:`);
  fs.writeFileSync(path.join(targetComponentDir, `LovedByWomen${num}.tsx`), lovedContent, 'utf-8');

  // 3. MetabolaeFaq
  let faqContent = fs.readFileSync(path.join(PDP3_DIR, 'MetabolaeFaq3.tsx'), 'utf-8');
  faqContent = faqContent.replace(/export const MetabolaeFaq3:/g, `export const MetabolaeFaq${num}:`);
  fs.writeFileSync(path.join(targetComponentDir, `MetabolaeFaq${num}.tsx`), faqContent, 'utf-8');

  // 4. PoloBuyBox
  let buyBoxContent = fs.readFileSync(path.join(PDP3_DIR, 'PoloBuyBox3.tsx'), 'utf-8');
  buyBoxContent = buyBoxContent.replace(/export const PoloBuyBox3:/g, `export const PoloBuyBox${num}:`);
  fs.writeFileSync(path.join(targetComponentDir, `PoloBuyBox${num}.tsx`), buyBoxContent, 'utf-8');

  // 5. PoloHero
  let heroContent = fs.readFileSync(path.join(PDP3_DIR, 'PoloHero3.tsx'), 'utf-8');
  heroContent = heroContent.replace(/export const PoloHero3:/g, `export const PoloHero${num}:`);
  heroContent = heroContent.replace(/import { PoloBuyBox3 } from "\.\/PoloBuyBox3";/g, `import { PoloBuyBox${num} } from "./PoloBuyBox${num}";`);
  heroContent = heroContent.replace(/import { CobraBundleOffer } from "\.\/CobraBundleOffer";/g, `import { CobraBundleOffer${num} } from "./CobraBundleOffer${num}";`);
  heroContent = heroContent.replace(/<PoloBuyBox3 \/>/g, `<PoloBuyBox${num} />`);
  heroContent = heroContent.replace(/<CobraBundleOffer \/>/g, `<CobraBundleOffer${num} />`);
  fs.writeFileSync(path.join(targetComponentDir, `PoloHero${num}.tsx`), heroContent, 'utf-8');

  // 6. RovenaReviewsSection
  let reviewsContent = fs.readFileSync(path.join(PDP3_DIR, 'RovenaReviewsSection.tsx'), 'utf-8');
  reviewsContent = reviewsContent.replace(/export const RovenaReviewsSection:/g, `export const RovenaReviewsSection${num}:`);
  fs.writeFileSync(path.join(targetComponentDir, `RovenaReviewsSection${num}.tsx`), reviewsContent, 'utf-8');

  // 7. SoComfortable
  let comfContent = fs.readFileSync(path.join(PDP3_DIR, 'SoComfortable3.tsx'), 'utf-8');
  comfContent = comfContent.replace(/export const SoComfortable3:/g, `export const SoComfortable${num}:`);
  fs.writeFileSync(path.join(targetComponentDir, `SoComfortable${num}.tsx`), comfContent, 'utf-8');

  // 8. Top3Reasons
  let top3Content = fs.readFileSync(path.join(PDP3_DIR, 'Top3Reasons3.tsx'), 'utf-8');
  top3Content = top3Content.replace(/export const Top3Reasons3:/g, `export const Top3Reasons${num}:`);
  fs.writeFileSync(path.join(targetComponentDir, `Top3Reasons${num}.tsx`), top3Content, 'utf-8');

  // 9. ProductDetailView
  let pdvContent = fs.readFileSync(path.join(PDP3_DIR, 'ProductDetailView3.tsx'), 'utf-8');
  pdvContent = pdvContent.replace(/export const ProductDetailView3:/g, `export const ProductDetailView${num}:`);
  pdvContent = pdvContent.replace(/import { PoloHero3 } from "\.\/PoloHero3";/g, `import { PoloHero${num} } from "./PoloHero${num}";`);
  pdvContent = pdvContent.replace(/import { Top3Reasons3 } from "\.\/Top3Reasons3";/g, `import { Top3Reasons${num} } from "./Top3Reasons${num}";`);
  pdvContent = pdvContent.replace(/import { RovenaReviewsSection } from "\.\/RovenaReviewsSection";/g, `import { RovenaReviewsSection${num} } from "./RovenaReviewsSection${num}";`);
  pdvContent = pdvContent.replace(/import { LovedByWomen3 } from "\.\/LovedByWomen3";/g, `import { LovedByWomen${num} } from "./LovedByWomen${num}";`);
  pdvContent = pdvContent.replace(/import { SoComfortable3 } from "\.\/SoComfortable3";/g, `import { SoComfortable${num} } from "./SoComfortable${num}";`);
  pdvContent = pdvContent.replace(/import { MetabolaeFaq3 } from "\.\/MetabolaeFaq3";/g, `import { MetabolaeFaq${num} } from "./MetabolaeFaq${num}";`);
  pdvContent = pdvContent.replace(/<PoloHero3 \/>/g, `<PoloHero${num} />`);
  pdvContent = pdvContent.replace(/<Top3Reasons3 \/>/g, `<Top3Reasons${num} />`);
  pdvContent = pdvContent.replace(/<RovenaReviewsSection \/>/g, `<RovenaReviewsSection${num} />`);
  pdvContent = pdvContent.replace(/<LovedByWomen3 \/>/g, `<LovedByWomen${num} />`);
  pdvContent = pdvContent.replace(/<SoComfortable3 \/>/g, `<SoComfortable${num} />`);
  pdvContent = pdvContent.replace(/<MetabolaeFaq3 \/>/g, `<MetabolaeFaq${num} />`);
  fs.writeFileSync(path.join(targetComponentDir, `ProductDetailView${num}.tsx`), pdvContent, 'utf-8');

  // 10. app/pdp-${num}/page.tsx
  const targetAppDir = path.join(APP_DIR, `pdp-${num}`);
  if (!fs.existsSync(targetAppDir)) {
    fs.mkdirSync(targetAppDir, { recursive: true });
  }

  const appPageContent = `import { ProductDetailView${num} } from "@/components/PDP${num}/ProductDetailView${num}";

export const metadata = {
  title: "Polo Club Ultralight Hooded Puffer Jacket",
  description: "Thermal insulation, wind resistant, ultralight hooded puffer jacket.",
};

export default function Pdp${num}Page() {
  return <ProductDetailView${num} />;
}
`;
  fs.writeFileSync(path.join(targetAppDir, 'page.tsx'), appPageContent, 'utf-8');

  console.log(`Created PDP${num} components and app/pdp-${num}/page.tsx`);
});
