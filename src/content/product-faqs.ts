import type { Faq } from '@/lib/faq'

// Hand-checked answers about each design, written only from that product's own description.
// "forText" is a fingerprint of the description they were written from: if the description is
// edited, these are skipped and the automatic questions in lib/faq.ts take over.
export const PRODUCT_FAQS: Record<string, { forText: string; faqs: Faq[] }> = {
  'wavy-sequin-border-fendy-satin-silk-saree-with-stitched-blouse': {
    forText: '93cfc1b9',
    faqs: [
      { q: 'What does the sequin border on this saree look like?', a: 'It is a single border made of three wavy sequin lines, running along the pallu and the hem. The rest of the saree is kept simple, with small star buttis spaced across the body.' },
      { q: 'Is this saree shiny or matte?', a: 'It has a shiny finish. Fendy satin silk catches the light on its own, and the sequin lines add sparkle along the border.' },
    ],
  },
  'silver-sequin-lines-soft-net-saree-with-pearl-tassel-edge-and-matching-blouse': {
    forText: '3321e3af',
    faqs: [
      { q: 'What work is done on this soft net saree?', a: 'Silver sequins run in vertical lines all over the saree, and the edge is finished with delicate pearl tassels.' },
      { q: 'Is the soft net fabric see-through?', a: 'Yes, soft net is a sheer fabric, so choose a petticoat close to the saree colour for an even look under the drape.' },
    ],
  },
  'tree-butti-sequin-border-fendy-satin-saree-with-heavy-embroidered-stitched-blouse': {
    forText: 'd72ae6c5',
    faqs: [
      { q: 'What are the tree buttis on this saree?', a: 'They are small tree-shaped motifs in gold tissue, placed across the body of the saree. A wide gold sequin border with a scalloped edge frames them.' },
      { q: 'Does the blouse match the saree colour?', a: 'No, it is a contrast blouse. It is heavily embroidered, so it stands out against the shiny satin saree.' },
    ],
  },
  'sequin-beads-swirl-work-soft-net-saree-with-matching-blouse': {
    forText: 'c9346ca6',
    faqs: [
      { q: 'How heavy is the work on this soft net saree?', a: 'The sequin and beads work covers the whole saree in a swirl pattern with leaf and floral detailing, and it ends in a scalloped border. It is a dressy, all-over design rather than a border-only one.' },
      { q: 'Is this saree suitable for a wedding guest?', a: 'Yes. The all-over sequin and beads work suits weddings and receptions, as well as parties and festive evenings.' },
    ],
  },
  'floral-print-georgette-saree-with-scalloped-gold-edge-and-contrast-blouse': {
    forText: 'deb727d2',
    faqs: [
      { q: 'Is the floral design printed or embroidered?', a: 'The flowers are printed on georgette. Sequin highlights and a scalloped gold edge add a little shine to the print.' },
      { q: 'Can I wear this printed saree during the day?', a: 'Yes. The floral print works for casual daytime wear, and the gold edge and contrast blouse make it dressy enough for a party or festival.' },
    ],
  },
  'sequin-wave-diamond-work-saree-with-stitched-blouse': {
    forText: '8d3987af',
    faqs: [
      { q: 'What pattern is on this saree?', a: 'Silver sequins form wavy lines and diamond motifs all over the saree, and the edge is finished with gold lace.' },
      { q: 'Does this saree have both silver and gold work?', a: 'Yes. The all-over sequin work is silver and the lace edge is gold, so jewellery in either tone goes with it.' },
    ],
  },
  'beads-work-floral-border-saree-with-matching-blouse': {
    forText: '3d0b5af5',
    faqs: [
      { q: 'What makes the border of this saree special?', a: 'It is a wide floral border worked in multicolour sequins and beads, with a scalloped edge.' },
      { q: 'Is the beads work on the border one colour?', a: 'No, the sequins and beads are multicolour, so the flowers stand out against the plain shine of the saree.' },
    ],
  },
  'hand-work-rose-butti-saree-with-scalloped-border-and-matching-blouse': {
    forText: '2e400336',
    faqs: [
      { q: 'What hand work is on this saree?', a: 'Small rose buttis are worked by hand and scattered across the body. A fine scalloped border in gold finishes the edge.' },
      { q: 'How does Crush Rangoli fabric drape?', a: 'It is soft and flowy, so the saree falls lightly and moves well.' },
    ],
  },
  'hand-work-lotus-motif-saree-with-scalloped-border-and-matching-blouse': {
    forText: '5c94783a',
    faqs: [
      { q: 'What motif is used on this saree?', a: 'Gold lotus motifs made with hand work are scattered across the body, with a delicate scalloped gold border along the edge.' },
      { q: 'Which jewellery goes with this lotus motif saree?', a: 'Gold-toned jewellery is the easiest match, because both the lotus motifs and the border are gold.' },
    ],
  },
  'narrow-border-embroidered-saree-with-contrast-heavy-embroidered-blouse': {
    forText: 'ab2a6746',
    faqs: [
      { q: 'What does the embroidered blouse fabric look like?', a: 'It is in a contrast colour and heavily embroidered with a peacock and floral jaal, which is a net-like all-over pattern. The saree is lighter, with gold floral buttis and a narrow border.' },
      { q: 'Is this a heavy saree design?', a: 'The saree itself is on the lighter side: scattered gold buttis and a narrow scalloped border with contrast piping. Most of the embroidery is on the blouse piece.' },
    ],
  },
  'heavy-gold-zari-embroidered-saree-with-contrast-embroidered-blouse': {
    forText: '934b8e5b',
    faqs: [
      { q: 'What kind of zari work is on this saree?', a: 'Heavy embroidery in antique gold zari. It has a wide scalloped border with floral medallions, and gold buttis scattered across the body.' },
      { q: 'Is this saree good for a wedding?', a: 'Yes. The antique gold zari and wide border give it a rich, traditional look for weddings and big festive celebrations.' },
    ],
  },
  'beads-work-jaal-saree-with-scalloped-border-and-matching-blouse': {
    forText: 'aa44c3e5',
    faqs: [
      { q: 'What does "jaal" mean on this saree?', a: 'Jaal is a net-like pattern that covers the whole fabric. Here it is a floral jaal in beads work, finished with a scalloped border.' },
      { q: 'Is there beads work on the blouse too?', a: 'Yes, the matching blouse piece has a round neckline decorated with beads.' },
    ],
  },
  'black-wavy-lines-beads-work-saree-with-zigzag-border-and-matching-blouse': {
    forText: '4f10f594',
    faqs: [
      { q: 'Where is the beads work on this black saree?', a: 'Wavy beaded lines run all over the saree, and a zigzag beads border follows the hem and pallu.' },
      { q: 'What can I wear with this black georgette saree?', a: 'It comes with a matching black blouse for a full black look. Silver or gold jewellery both work well against it.' },
    ],
  },
  'black-floral-butti-beads-work-saree-with-vine-border-and-matching-blouse': {
    forText: '81af3bdb',
    faqs: [
      { q: 'What design is on this black saree?', a: 'Small floral buttis in beads work are spread all over, and a beaded vine border runs along the hem and pallu.' },
      { q: 'Is this a simple or a heavy black saree?', a: 'It is a delicate design. The floral buttis are small and spaced across the georgette, with the vine border adding detail at the edges.' },
    ],
  },
  'black-leaf-beads-border-saree-with-matching-blouse': {
    forText: '4fc65698',
    faqs: [
      { q: 'What does the border of this black saree look like?', a: 'It is a scalloped border with leaf shapes in beads work, along the hem and pallu.' },
      { q: 'Is the body of this saree plain?', a: 'Almost. It has subtle shimmer lines, so the beaded leaf border stays the main feature. The matching blouse has a leaf bead edge too.' },
    ],
  },
  'diamond-jaal-beads-work-saree-with-zigzag-border-and-matching-blouse': {
    forText: 'feb3dbb1',
    faqs: [
      { q: 'What is the diamond jaal pattern on this saree?', a: 'It is a net-like pattern of wavy diamonds in beads work that covers the whole saree, with a zigzag sequin border along the hem and pallu.' },
      { q: 'Does this saree have beads or sequins?', a: 'Both. The all-over diamond pattern is beads work and the zigzag border is sequins.' },
    ],
  },
  'scallop-jaal-beads-work-saree-with-star-buttis-and-matching-blouse': {
    forText: '29fd96a5',
    faqs: [
      { q: 'What work is on this georgette saree?', a: 'A scallop-shaped jaal in beads work covers the saree, with star buttis in the pattern and a floral scalloped border along the hem and pallu.' },
      { q: 'Does the blouse have beads work?', a: 'Yes, the matching blouse has a floral bead edge that picks up the border of the saree.' },
    ],
  },
  'floral-beads-work-saree-with-wide-embroidered-border-and-matching-blouse': {
    forText: '54b372c6',
    faqs: [
      { q: 'Does this saree have work all over?', a: 'No, the body is plain. The detail is in the wide beads work border of roses and leaf vines along the hem and pallu.' },
      { q: 'What is on the matching blouse?', a: 'The blouse has floral beads work that goes with the rose and leaf border of the saree.' },
    ],
  },
  'black-wavy-beads-work-saree-with-scalloped-border-and-matching-blouse': {
    forText: 'd08ebe56',
    faqs: [
      { q: 'What colour is the beads work on this black saree?', a: 'The scalloped border is worked in black beads and sequins, so it gives a tone-on-tone look. Delicate wavy beaded lines cover the rest of the saree.' },
      { q: 'What detail does the blouse have?', a: 'The matching black blouse has scalloped bead lace on the edge of the sleeves.' },
    ],
  },
  'hand-work-branch-embroidery-saree-with-scalloped-border-and-matching-blouse': {
    forText: 'dde7f39a',
    faqs: [
      { q: 'What does the hand work on the pallu look like?', a: 'Fine gold stems with coloured leaf buds and small clusters of white pearl beads, arranged like branches.' },
      { q: 'What kind of border does this saree have?', a: 'A thin gold border with a scalloped cutwork edge. The matching blouse repeats it with a scalloped sleeve edge and a small hand work motif.' },
    ],
  },
  'paisley-floral-embroidered-saree-with-heavy-embroidered-blouse-and-pearl-tassels': {
    forText: '99059f85',
    faqs: [
      { q: 'What does the blouse of this saree look like?', a: 'It is densely embroidered with a gold paisley and floral jaal and finished with pearl tassel drops. In the photos it is styled with a square neckline and elbow sleeves.' },
      { q: 'What embroidery is on the saree?', a: 'Gold paisley and floral vine work on a wide scalloped border and the pallu, with small floral buttis across the body.' },
    ],
  },
  'floral-bird-embroidered-saree-with-contrast-rani-pink-blouse': {
    forText: 'a51376a3',
    faqs: [
      { q: 'What is embroidered on the border of this saree?', a: 'Pink roses, green-gold leaves, gold sequin work and small birds, on a very wide border with rani pink piping along the scalloped edge.' },
      { q: 'What does the rani pink blouse look like?', a: 'It has a large floral motif in the centre, small buttis around it, gold lace trim and an embroidered bird for each sleeve. In the photos it is styled with a round neckline and elbow sleeves.' },
    ],
  },
}
