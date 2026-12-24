# Claim review — second pass (2026-12-22)

**Applied on 2026-12-22.** The owner approved the recommended proposals below, so all 29 claims and 5
prep notes are now `verified`. The grades rest on the abstracts described next. A later check against the
full papers is in [Full-text check](#full-text-check-2026-12-24). It changed 12 entries, so where it
differs from the wording under [Claims](#claims) and [Prep notes](#prep-notes), it is the current one.

**What was read on 2026-12-22.** The PubMed abstract of every one of the 47 cited papers, plus parts of the full
text of Wastyk 2021 (trial design and foods eaten). No other full texts. The abstract of Stoner 1995
is cut off by PubMed. A few searches turned up four more papers; one of them is now in `citations.json`
(see [Sources](#sources)). This replaces the first pass of 2026-11-28, which is in git history.

## Full-text check (2026-12-24)

**Applied on 2026-12-24.** The owner approved all 12 changes below.

**What was read.** The main results and discussion of 32 of the 42 cited papers, from PDFs the owner
supplied. Methods, tables and supplements were read only where a claim turned on them.

**Not available (10):** chang-2006, dehzad-2023, fang-2003, lorenz-2007, morvaridzadeh-2020,
munday-2001, ried-2013, stoner-1995, travica-2020, you-2006. None is free in PubMed Central. Five
entries therefore still rest on abstracts alone: `allium-quercetin-cyp1`, `heart-garlic-cholesterol`,
`spice-gingerols-cox-2`, `berry-ellagic-acid-carcinogens` and `tea-prep`.

### Main changes: the wording went further than the paper

#### 1. `leafy-lutein-neuroprotection` — reword, regrade emerging → mixed, add a source
- **Found:** In Lindbergh 2018 the word-learning result was not significant (group × time p = .119; 30
  on supplements, 14 on placebo). Only brain-scan activity differed. Johnson 2013 is a snapshot in
  time, and low lutein could be a result of poor cognition. A much larger trial, AREDS2 (Chew 2015,
  3,501 people tested, 5 years; abstract read), found lutein and zeaxanthin made no difference to
  cognitive decline (p = .66). Its participants were at risk of macular degeneration.
- **Statement:** Lutein is found in the brain, and in very old adults higher levels went with better
  cognition. Supplement trials have not shown a clear benefit: a large five-year trial found no effect
  on cognitive decline, and a 44-person trial found no significant gain in word learning.
- **Summary:** Lutein, a pigment in leafy greens, is linked to better thinking in old age. But a large
  trial of lutein pills found no effect on memory and thinking.
- **Add source:** chew-2015, PubMed [26305649](https://pubmed.ncbi.nlm.nih.gov/26305649/), DOI
  [10.1001/jama.2015.9677](https://doi.org/10.1001/jama.2015.9677)

#### 2. `leafy-chlorophyll-carcinogen-binding` — reword
- **Found:** Dashwood 1996 mostly tested chlorophyllin, a man-made relative of chlorophyll. Natural
  chlorophyll a was the weakest of the four compounds compared.
- **Statement:** In test-tube studies, chlorophyllin, a man-made form of chlorophyll, bound
  heterocyclic amines, mutagens found in some cooked foods. Natural chlorophyll was the weakest of the
  compounds compared. This has not been shown in the human gut.
- **Summary:** In test tubes, a man-made version of the green pigment in leaves stuck to some
  cancer-causing chemicals found in cooked food. The natural pigment worked less well. Not shown in
  people.

#### 3. `heart-mediterranean-olive-oil` — reword
- **Found:** The combined result holds (HR 0.69). Separately, strokes fell (HR 0.65, 0.44–0.95) but
  heart attacks did not significantly (HR 0.82, 0.52–1.30), nor did deaths from any cause (HR 0.90,
  0.69–1.18).
- **Statement:** In a large Spanish trial of people at high risk, a Mediterranean diet with
  extra-virgin olive oil led to fewer major cardiovascular events (heart attack, stroke or
  cardiovascular death, counted together) than advice to eat less fat. Taken separately, only strokes
  fell significantly. The trial had randomisation problems and was re-analysed.
- **Summary:** In people at high risk, a Mediterranean diet with extra-virgin olive oil led to fewer
  heart attacks, strokes and heart-related deaths, counted together. The clearest drop was in strokes.
  This tested the whole diet, not olive oil alone.

#### 4. `cruciferous-colorectal-cancer` — reword, change the headline number
- **Found:** The 18% figure is pulled down by case-control studies (RR 0.74), which are more prone to
  bias. The 11 prospective studies gave RR 0.93 (0.87–1.00).
- **Statement:** Higher intake of cruciferous vegetables is associated with lower colorectal cancer
  risk, but mostly in case-control studies, which are more prone to bias. In prospective studies the
  link was small and borderline.
- **Summary:** Some studies find that people who eat more cabbage-family vegetables get bowel cancer
  less often. The stronger studies found only a small, uncertain difference.
- **Effect:** RR 0.93 in prospective studies (95% CI 0.87 to 1.00)

#### 5. `cruciferous-nrf2-activation` — add the dose
- **Found:** The authors say the dose was about the most people could tolerate, and beyond what broccoli
  eaters usually get.
- **Statement:** In a 12-week randomised trial in China, a broccoli sprout drink increased how much of
  two air pollutants, benzene and acrolein, people excreted in detoxified form. The dose was higher
  than people normally get from broccoli. No disease outcome was measured.
- **Summary:** In one trial, a strong broccoli sprout drink helped the body get rid of some air
  pollutants. The dose was more than people normally get from food, and the trial did not test whether
  this prevents illness.

#### 6. `leafy-nitrates-blood-pressure` — add the 24-hour result
- **Found:** The 4.4 mmHg drop is for resting blood pressure. The three trials that measured it over 24
  hours did not confirm it.
- **Statement:** In short trials, dietary nitrate, taken as beetroot juice or nitrate supplements,
  lowered resting systolic blood pressure by about 4 mmHg. Three trials that measured blood pressure
  over 24 hours did not confirm the drop. Leafy greens are rich in nitrate but were not what was tested.
- **Summary:** Nitrate, found in leafy greens and beetroot, may lower blood pressure a little. The
  studies were short, used beetroot juice or supplements rather than greens, and did not all agree.
- **Effect:** −4.4 mmHg resting systolic (95% CI −5.9 to −2.8)

#### 7. `allium-prep` — reword
- **Found:** Song 2001 measured DNA damage from a carcinogen in rats, not cancer. Standing kept part of
  the effect: protection was about 30% less than with unheated garlic.
- **Text:** In rats, crushed garlic that was microwaved straight away lost its ability to reduce DNA
  damage from a carcinogen. Letting it stand 10 minutes first kept part of that ability.
- **Summary:** Crush garlic and let it sit 10 minutes before cooking. It may keep more of its active
  compounds. This advice comes from rat studies.

#### 8. `tea-type-2-diabetes` — add where the link was missing
- **Found:** The overall figure holds, but there was no link in the four results for men, the three from
  Asia or the two for green tea. Those groups are small.
- **Statement:** Each two cups of tea a day is associated with about 5% lower risk of type 2 diabetes
  (cohort studies). In smaller sub-analyses the link was not seen in men, in Asian studies or for green
  tea.
- **Summary:** no change

### Smaller changes: useful detail

| Entry | Found | Change |
| --- | --- | --- |
| `cruciferous-cyp1a2-inhibition` | Healthy volunteers only. Peterson 2009 fed people several hundred grams a day. | Statement: In healthy volunteers, diets rich in cruciferous vegetables raised the activity of the liver enzyme CYP1A2 by about 20–40%, which could change how some medicines are processed. In one of the trials, people ate several hundred grams a day. |
| `spice-cinnamon-blood-sugar` | The authors report likely publication bias for fasting glucose (Egger p = .004). | Statement, last sentence: Results varied widely, and the fasting glucose effect may be overstated. |
| `colon-butyrate` | O'Keefe 2016 describes a "butyrate paradox": low amounts can stimulate cell growth. | Statement, new last sentence: Low amounts may instead encourage cells to grow. |
| `spice-prep` | Eight men finished. Curcumin alone barely registered in blood, so "twenty-fold" starts from almost nothing. | Text: In a study of eight men, 20 mg of piperine taken with 2 g of curcumin raised curcumin absorption about twenty-fold, from a level that was barely detectable. The effect of black pepper in cooking was not tested. |

### No change needed

| Entry | What the full text adds |
| --- | --- |
| `cruciferous-gst-induction` | Mostly small trials, some with no effect. |
| `allium-phase-2-enzymes` | Yang 2001 agrees, but also reports that fresh garlic increased lung tumours in mice. Munday 2001 not read. |
| `allium-gastric-cancer` | Figures match. People in the trial were poorly nourished, so results may not carry over. |
| `berry-anthocyanins-memory` | Ahles 2021: memory improved in 5 of 7 powder studies. Its first author worked for an ingredient company. Travica 2020 not read. |
| `leafy-greens-cognitive-decline` | Figures match. Participants were mostly white and well educated. |
| `tea-egcg-lab` | Yang 2006 supports the dose warning: blood levels after tea are usually below those used on cells. Fang 2003 not read. |
| `tea-green-tea-cancer` | Figures match. Cochrane rates the evidence low certainty and calls the benefit unproven. |
| `coffee-type-2-diabetes` | Figures match. |
| `spice-curcumin-nf-kb` | Anand 2007 confirms poor absorption. Dehzad 2023, the source of the CRP figure, not read. |
| `olive-oil-oleocanthal` | Figures match. The authors estimate 50 g of oil a day gives about 10% of a pain-relief dose of ibuprofen. |
| `heart-oats-cholesterol` | Figures match. Trials lasted up to 12 weeks, and some authors had industry links. |
| `heart-pulses-cholesterol` | Figures match. Most trials were low quality, and other cholesterol measures did not change. |
| `brain-curcumin-amyloid` | Figures match. Curcumin was not detected in spinal fluid. |
| `colon-fibre-cancer` | Figures match. No significant link for fruit, vegetable or legume fibre. |
| `colon-microbiome-diversity` | Diversity did rise. The trial's main immune measure did not change, and the high-fibre group's diversity did not rise. |
| `cruciferous-prep` | 12 people; the rise ranged from 1.7 to 10-fold. |
| `berry-prep` | Figures match. Strawberries showed no link. |

McNulty 2001 also supports the earlier removal of the *H. pylori* claim: garlic oil did not suppress it
in any of the five patients.

## Summaries that went further than the sources (now replaced)

| Claim or note | Problem |
| --- | --- |
| `leafy-lutein-neuroprotection` | Says people who eat greens stay sharper. Neither source studied eating greens. |
| `berry-resveratrol-sirt1` | The finding was later shown not to hold up. |
| `allium-h-pylori` | No cited source measures the stomach germ. |
| `brain-amyloid-tau` | Green tea and rosemary have no source. |
| `berry-ellagic-acid-carcinogens` | "Stopped damaged cells from surviving" isn't in the abstract. |
| `heart-arterial-protection` | The trial counted heart attacks and strokes, not artery health. |
| `heart-cholesterol` | Barley has no source. |
| `tea-prep` | The source tested black tea with milk. Nothing about green tea, temperature or lemon. |
| `cruciferous-prep` | Raw sprouts and light steaming have no source. |

## Decisions

1. Cohort and case-control meta-analyses are graded `correlational`.
2. `berry-resveratrol-sirt1` is deleted.
3. `cruciferous-cyp1a2-inhibition` is now a medicine warning under the new indication
   "Medicine interactions".
4. `leafy-prep` is deleted.
5. Nitrate and blood pressure, and pulses and cholesterol, are `emerging`, not `well-established`,
   because the authors ask for longer or better trials.

## Claims

27 claims became 29: 1 deleted, 4 pairs merged, 4 split, 2 new. Grades: 1 well-established,
11 emerging, 4 mixed, 5 correlational, 8 preclinical (since 2026-12-24: 10 emerging, 5 mixed). All are `protective` unless stated.

### Cruciferous vegetables

#### `cruciferous-nrf2-activation` — rewrite
- **Found:** Egner 2014 (randomised, 291 adults, 12 weeks) showed a broccoli sprout drink raised
  urinary excretion of detoxified benzene by 61% and acrolein by 23%, not crotonaldehyde. It did not
  measure Nrf2 or "200+ proteins". Wu 2013 is about a different question (see the new claim below).
- **Statement:** In a 12-week randomised trial in China, a broccoli sprout drink increased how much
  of two air pollutants, benzene and acrolein, people excreted in detoxified form. No disease outcome
  was measured.
- **Summary:** In one trial, a broccoli sprout drink helped the body get rid of some air pollutants.
  It did not test whether this prevents illness.
- **Grade:** emerging · prevention · **Sources:** egner-2014 · **Subjects:** add `sulforaphane`

#### `cruciferous-cyp1a2-inhibition` — rewrite, direction `context-dependent`
- **Found:** **Contradicted.** A meta-analysis of human diet trials (Eagles 2020) found cruciferous
  vegetables *raise* CYP1A2 activity by 20–40%. Peterson 2009 (crossover, 73 people) found the same,
  rising with dose. The authors say the effect on medicines could matter but is unclear.
- **Statement:** Diets rich in cruciferous vegetables raise the activity of the liver enzyme CYP1A2
  by about 20–40%, which could change how some medicines are processed.
- **Summary:** Eating a lot of cabbage-family vegetables can speed up a liver enzyme that breaks down
  some medicines. How much this matters is unclear. If you take regular medicines, ask a pharmacist
  before changing your diet a lot.
- **Grade:** emerging · prevention (none of the three intents fits well) · **Sources:**
  eagles-2020, peterson-2009 · **Indication:** new `medicine-interactions`

#### `cruciferous-gst-induction` — rewrite, now has a source
- **Found:** The first pass found no human source, but Eagles 2020, already cited for the claim
  above, reports cruciferous diets raise GST-α activity by 15–35%.
- **Statement:** In diet trials, eating cruciferous vegetables raised the activity of glutathione
  S-transferase-alpha, an enzyme that helps clear reactive chemicals, by about 15–35%.
- **Summary:** Eating cabbage-family vegetables boosts one of the body's clean-up enzymes. Whether
  that prevents disease has not been shown.
- **Grade:** emerging · prevention · **Sources:** eagles-2020

#### `cruciferous-colorectal-cancer` — new
- **Found:** Wu 2013 pooled 24 case-control and 11 prospective studies: 18% lower risk (RR 0.82,
  0.75–0.90). The prospective studies alone were only borderline.
- **Statement:** Higher intake of cruciferous vegetables is associated with lower colorectal cancer
  risk. Much of the evidence is from case-control studies; prospective studies alone were borderline.
- **Summary:** People who eat more cabbage-family vegetables tend to get bowel cancer a little less
  often. That does not prove the vegetables are the reason.
- **Grade:** correlational · prevention · **Effect:** RR 0.82 (95% CI 0.75–0.90) · **Sources:** wu-2013

### Alliums

#### `allium-phase-2-enzymes` — edit
- **Found:** In rats, some garlic and onion sulfur compounds raised detox enzymes (Munday 2001). A
  review (Yang 2001) says diallyl sulfide's effects appear at doses much higher than people eat.
  Neither tested allicin, and the abstracts don't single out liver and colon.
- **Statement:** In rats, some sulfur compounds from garlic and onions increased the activity of the
  detox enzymes glutathione transferase and quinone reductase. For one of them, diallyl sulfide,
  effects were seen at doses far above normal human intake.
- **Summary:** In rat studies, some garlic and onion compounds boosted the body's clean-up enzymes.
  This has not been shown in people.
- **Grade:** preclinical · prevention · **Sources:** munday-2001, yang-2001 · **Subjects:** drop
  `allicin`

#### `allium-quercetin-cyp1` — edit
- **Found:** Quercetin inhibited human CYP1B1, CYP1A1 and CYP1A2 in the test tube (Chang 2006). The
  study was about *Ginkgo* extract, not onions, and the sugar-bound forms it tested had no effect.
  Weak support: dropping the claim is also reasonable.
- **Statement:** In test-tube studies, quercetin inhibited the human enzymes CYP1B1, CYP1A1 and
  CYP1A2, which can activate some carcinogens.
- **Summary:** In test tubes, a compound also found in onions slowed enzymes that activate some
  cancer-causing chemicals. Not shown in people.
- **Grade:** preclinical · prevention · **Sources:** chang-2006

#### `allium-h-pylori` → `allium-gastric-cancer` — rewrite
- **Found:** **Not supported.** Neither cited source measures *H. pylori* colonisation (a five-person
  pilot found garlic oil had no effect on it, McNulty 2001). On stomach cancer the evidence is split:
  high allium intake goes with lower risk overall (RR 0.78), mostly from case-control studies, while
  the four cohorts found nothing (RR 1.02). In the Shandong trial, garlic supplements did not reduce
  new cancers (OR 0.81, 0.57–1.13); deaths were lower at the edge of significance (HR 0.66,
  0.43–1.00). The same trial's earlier report found no benefit (You 2006).
- **Statement:** High allium intake is associated with lower stomach cancer risk, mainly in
  case-control studies; cohort studies found no link. In a randomised trial, seven years of garlic
  supplements did not significantly reduce new cases. Deaths from stomach cancer were lower after long
  follow-up, but that result was borderline.
- **Summary:** Studies disagree on whether garlic and onions protect against stomach cancer. A large
  trial of garlic pills did not lower the number of cases.
- **Grade:** mixed · prevention · **Sources:** turati-2015, li-2019, you-2006 (new)

### Berries

#### `berry-resveratrol-sirt1` — delete
- **Found:** Howitz 2003 reported it, in test tubes and yeast. Later work showed the effect came from
  the fluorescent tag used in the assay (Kaeberlein 2005, Pacholec 2010). The first pass couldn't
  find those papers; both are in PubMed.

#### `berry-anthocyanins-neuroinflammation` + `brain-neuroinflammation` → `berry-anthocyanins-memory` — merge
- **Found:** Two systematic reviews report some memory gains in trials (Ahles 2021; Travica 2020: 8
  of 12 studies), with very different designs. Krikorian 2010 had nine people and compared them with
  a placebo group from another trial, so it is not an RCT. Anthocyanins reaching the brain has only
  been shown in pigs. No human source measures neuroinflammation or free radicals.
- **Headline:** Memory
- **Statement:** Trials of blueberry and other berry anthocyanin products have improved some memory
  test scores, but they are small and vary widely. Whether they slow cognitive decline is unknown.
- **Summary:** Berries may improve some memory test scores. The studies are small, and nobody knows
  yet if berries prevent memory loss.
- **Grade:** emerging · prevention · **Sources:** ahles-2021, travica-2020 · **Subjects:** `berry`,
  `blueberries`, `anthocyanins`

#### `berry-ellagic-acid-carcinogens` — rewrite
- **Found:** Stoner 1995 (narrative review) says ellagic acid inhibited chemically caused cancers in
  rodents. The visible abstract says nothing about Phase I enzymes or apoptosis.
- **Statement:** In animal studies, ellagic acid, a compound in some berries, reduced cancers caused
  by chemicals.
- **Summary:** In animal studies, a compound in some berries reduced tumours caused by chemicals. Not
  shown in people.
- **Grade:** preclinical · prevention · **Sources:** stoner-1995

### Leafy greens

#### `leafy-chlorophyll-carcinogen-binding` + `colon-carcinogen-trapping` — merge
- **Found:** Dashwood 1996 shows chlorophyll and chlorophyllin bind heterocyclic amines in the test
  tube. It does not cover PAHs, the gut or colorectal cancer. Egner 2001 tested a supplement against
  a different toxin (aflatoxin, liver cancer), so it is dropped here.
- **Headline:** Carcinogen binding
- **Statement:** In test-tube studies, chlorophyll binds heterocyclic amines, mutagens found in some
  cooked foods. This has not been shown in the human gut.
- **Summary:** In test tubes, the green pigment in leaves stuck to some cancer-causing chemicals found
  in cooked food. Not shown in people.
- **Grade:** preclinical · prevention · **Sources:** dashwood-1996 · **Indication:** `cancer`, not
  `colorectal-cancer`

#### `leafy-nitrates-blood-pressure` + `heart-blood-pressure` — merge
- **Found:** Siervo 2013 (16 crossover trials, 254 people, 2 hours to 15 days) found nitrate or
  beetroot juice lowered systolic pressure by 4.4 mmHg; the diastolic change was not significant. No
  trial tested leafy greens. "5–10 mmHg" is too high.
- **Headline:** Blood pressure
- **Statement:** In short trials, dietary nitrate, taken as beetroot juice or nitrate supplements,
  lowered systolic blood pressure by about 4 mmHg. Leafy greens are rich in nitrate but were not what
  was tested.
- **Summary:** Nitrate, found in leafy greens and beetroot, may lower blood pressure a little. The
  studies were short and used beetroot juice or supplements, not greens.
- **Grade:** emerging · prevention · **Effect:** −4.4 mmHg systolic (95% CI −5.9 to −2.8) ·
  **Sources:** siervo-2013 · **Subjects:** `leafy`, `spinach`, `arugula`, `beets`, `nitrates`

#### `leafy-lutein-neuroprotection` — rewrite
- **Found:** In the oldest old, higher lutein in blood and brain went with better cognition (Johnson
  2013). In a 44-person trial, a year of lutein plus zeaxanthin supplements helped hold performance
  on a word-learning task (Lindbergh 2018). This overlaps `brain-cognitive-reserve`, but that one is
  about eating greens and this one about lutein, so both stay.
- **Statement:** Lutein is found in the brain, and in very old adults higher levels went with better
  cognition. In one small trial, a year of lutein and zeaxanthin supplements helped older adults hold
  their performance on a word-learning task.
- **Summary:** Lutein, a pigment in leafy greens, has been linked to better thinking in old age. The
  one trial here used supplements, not food.
- **Grade:** emerging · prevention · **Sources:** johnson-2013, lindbergh-2018

#### `brain-cognitive-reserve` → `leafy-greens-cognitive-decline` — edit
- **Found:** Morris 2018 (Rush Memory and Aging Project, 960 people, 4.7 years): those eating the
  most greens (median 1.3 servings a day) declined more slowly. The "11 years younger" figure is in
  the paper, but as an equivalence for the rate of decline, not "brains 11 years younger". Eggs were
  not studied.
- **Headline:** Slower decline
- **Statement:** In a study of 960 older adults, those who ate about a serving of green leafy
  vegetables a day had slower cognitive decline than those who ate the least.
- **Summary:** Older people who ate about one serving of leafy greens a day lost memory and thinking
  skills more slowly. This does not prove the greens are the reason.
- **Grade:** correlational · prevention · **Sources:** morris-2018 · **Subjects:** `leafy`, `kale`,
  `spinach` (drop `eggs`, `lutein`)

### Tea and coffee

#### `tea-egcg-multi-target` + `tea-dnmt-tumor-suppressors` → `tea-egcg-lab` — merge
- **Found:** EGCG blocks DNMT and switches silenced genes back on in cancer cell lines (Fang 2003). A
  review (Yang 2006) warns the high concentrations used may not be relevant, because little EGCG is
  absorbed. VEGF and NF-κB aren't in either abstract. The two claims show the same sentence today.
- **Statement:** In cancer cells grown in the lab, EGCG, the main catechin in green tea, inhibited
  DNMT and reactivated some silenced genes. The concentrations used may be far higher than the body
  reaches.
- **Summary:** In lab studies, a green tea compound acted on cancer cells, often at levels higher
  than the body likely reaches. Not shown in people.
- **Grade:** preclinical · prevention · **Sources:** fang-2003, yang-2006

#### `tea-green-tea-cancer` — new
- **Found:** The Cochrane review (Filippini 2020, 142 studies) found inconsistent results and limited
  evidence of benefit: no difference in cancer deaths (RR 0.99), a low-certainty, non-significant drop
  in cancer cases (RR 0.83, 0.65–1.07), and side effects from extracts including raised liver enzymes.
- **Statement:** A Cochrane review found inconsistent evidence that green tea prevents cancer. Cancer
  deaths did not differ by intake. Green tea extract supplements caused side effects, including raised
  liver enzymes.
- **Summary:** It is not clear that green tea prevents cancer. Green tea extract pills can cause side
  effects, including liver changes.
- **Grade:** mixed · prevention · **Sources:** filippini-2020

#### `tea-chlorogenic-acid-t2d` → `tea-type-2-diabetes` and `coffee-type-2-diabetes` — split
- **Found:** **Neither source is about chlorogenic acid**, and "25–30%" is the coffee figure at 3–5
  cups. Tea: 4.6% lower risk per 2 cups a day (Yang 2014). Coffee: about 9% lower per daily cup, 6%
  for decaf (Ding 2014).
- **Tea statement:** Each two cups of tea a day is associated with about 5% lower risk of type 2
  diabetes (cohort studies).
- **Tea summary:** People who drink more tea get type 2 diabetes slightly less often. That doesn't
  prove tea is the reason.
- **Tea grade:** correlational · prevention · **Effect:** 4.6% lower risk per 2 cups/day (95% CI
  0.9–8.1) · **Sources:** yang-2014 · **Subjects:** `tea`
- **Coffee statement:** Each daily cup of coffee is associated with lower risk of type 2 diabetes,
  about 9% for caffeinated and 6% for decaf (cohort studies).
- **Coffee summary:** People who drink coffee, including decaf, get type 2 diabetes less often. That
  doesn't prove coffee is the reason.
- **Coffee grade:** correlational · prevention · **Effect:** RR 0.91 per cup/day, caffeinated ·
  **Sources:** ding-2014 · **Subjects:** `coffee`

### Herbs and spices

#### `spice-curcumin-nf-kb` — edit
- **Found:** 66 trials: supplements lowered CRP, TNF-α and IL-6, not IL-1β (Dehzad 2023). Curcumin is
  poorly absorbed (Anand 2007). Nrf2 and NF-κB aren't supported by either abstract.
- **Statement:** In randomised trials, turmeric or curcumin supplements lowered some blood markers of
  inflammation, including C-reactive protein. The body absorbs little curcumin on its own.
- **Summary:** Turmeric supplements may lower signs of inflammation in the blood. The body absorbs
  little of its active compound.
- **Grade:** emerging · alleviation · **Effect:** CRP −0.58 mg/L (95% CI −0.74 to −0.41) ·
  **Sources:** dehzad-2023, anand-2007 · **Subjects:** add `turmeric`

#### `spice-gingerols-cox-2` — edit
- **Found:** 16 trials of ginger supplements: CRP and TNF-α fell, IL-6 did not, and results varied
  enormously between studies (I² about 90–98%). Gingerols, COX-2 and 5-LOX were not measured.
- **Statement:** In trials, ginger supplements lowered some blood markers of inflammation (CRP and
  TNF-α) but not IL-6. Results varied widely between studies.
- **Summary:** Ginger supplements may lower some signs of inflammation in the blood, but results vary
  a lot.
- **Grade:** emerging · alleviation · **Sources:** morvaridzadeh-2020 · **Subjects:** `spice`,
  `ginger`

#### `spice-cinnamaldehyde-ampk` → `spice-cinnamon-blood-sugar` — rewrite
- **Found:** 10 trials in type 2 diabetes: cinnamon lowered fasting glucose but not HbA1c, with high
  variation (Allen 2013). AMPK is from animal work on cinnamaldehyde (Zhu 2017).
- **Statement:** In trials in people with type 2 diabetes, cinnamon lowered fasting blood glucose but
  not HbA1c, the measure of longer-term control. Results varied widely.
- **Summary:** Cinnamon may lower morning blood sugar in type 2 diabetes, but not longer-term levels,
  and results are mixed.
- **Grade:** mixed · alleviation · **Effect:** fasting glucose −24.6 mg/dL; HbA1c −0.16% (not
  significant) · **Sources:** allen-2013 · **Subjects:** `spice`, `cinnamon`

### Heart

#### `heart-arterial-protection` → two claims — split
- **Found:** PREDIMED (Estruch 2018) compared a Mediterranean diet plus extra-virgin olive oil with
  lower-fat advice: fewer heart attacks, strokes and cardiovascular deaths (HR 0.69). It had
  randomisation problems and was republished. Oleocanthal inhibits COX enzymes in the test tube
  (Beauchamp 2005). Nothing supports resveratrol, grapes, berries or LDL oxidation.
- **`heart-mediterranean-olive-oil` statement:** In a large Spanish trial of people at high risk, a
  Mediterranean diet with extra-virgin olive oil led to fewer major cardiovascular events than advice
  to eat less fat. The trial had randomisation problems and was re-analysed.
- **Summary:** A Mediterranean diet with extra-virgin olive oil led to fewer heart attacks and strokes
  in people at high risk. This tested the whole diet, not olive oil alone.
- **Grade:** emerging · prevention · **Effect:** HR 0.69 (95% CI 0.53–0.91) · **Sources:**
  estruch-2018 · **Subjects:** `olive-oil`
- **`olive-oil-oleocanthal` statement:** In test-tube studies, oleocanthal from fresh extra-virgin
  olive oil inhibited the same COX enzymes as ibuprofen.
- **Summary:** In lab tests, a compound in fresh extra-virgin olive oil acted a bit like ibuprofen.
  This does not show olive oil relieves pain or inflammation in people.
- **Grade:** preclinical · prevention · **Sources:** beauchamp-2005 · **Indication:**
  `chronic-inflammation`

#### `heart-cholesterol` → three claims — split
- **`heart-oats-cholesterol`** (subjects `oats`; barley dropped): 28 trials, at least 3 g of oat
  β-glucan a day lowered LDL by 0.25 mmol/L (Whitehead 2014).
  - **Statement:** At least 3 g a day of oat β-glucan lowers LDL cholesterol.
  - **Summary:** Eating enough oats lowers "bad" cholesterol a little.
  - **Grade:** well-established · alleviation · **Effect:** LDL −0.25 mmol/L (95% CI 0.20–0.30 lower)
- **`heart-pulses-cholesterol`** (subjects `legume`): 26 trials, about one serving (130 g) a day
  lowered LDL by 0.17 mmol/L; the authors want longer, better trials (Ha 2014).
  - **Statement:** Diets with about a serving of pulses a day modestly lower LDL cholesterol.
  - **Summary:** A daily serving of beans, lentils, chickpeas or peas may lower "bad" cholesterol a
    little.
  - **Grade:** emerging · alleviation · **Effect:** LDL −0.17 mmol/L (95% CI 0.09–0.25 lower)
- **`heart-garlic-cholesterol`** (subjects `garlic`): 39 trials found lower cholesterol only in people
  with raised levels using garlic preparations for over two months (Ried 2013). Earlier
  meta-analyses conflicted. HMG-CoA reductase has no source.
  - **Statement:** Garlic preparations taken for more than two months lowered cholesterol in people
    whose levels were raised. Earlier analyses reached conflicting results.
  - **Summary:** Garlic supplements may lower cholesterol a little if yours is high. Not all studies
    agree.
  - **Grade:** mixed · alleviation · **Effect:** LDL about −9 mg/dL

### Brain

#### `brain-amyloid-tau` → `brain-curcumin-amyloid` — edit
- **Found:** Curcumin reduced amyloid clumping in test tubes and mice (Yang 2005). In 36 people with
  Alzheimer's, 24 weeks of curcumin showed no benefit on symptoms or markers (Ringman 2012). No
  source for EGCG, carnosic acid or tau. (Ringman could instead be its own `no-effect` claim.)
- **Headline:** Amyloid in lab studies
- **Statement:** Curcumin reduced amyloid-beta aggregation in test tubes and mice. In a small 24-week
  trial in people with Alzheimer's disease, curcumin supplements showed no benefit.
- **Summary:** In lab and mouse studies, a turmeric compound reduced protein clumps linked to
  Alzheimer's. A small trial in people with the disease found no benefit.
- **Grade:** preclinical · prevention · **Sources:** yang-2005, ringman-2012 · **Subjects:**
  `turmeric`, `curcumin`

### Gut

#### `colon-butyrate` → `colon-fibre-cancer` and `colon-butyrate` — split
- **Found:** Each 10 g of fibre a day goes with 10% lower colorectal cancer risk, clearest for cereal
  fibre and whole grains; legume fibre alone was not significant (Aune 2011). Butyrate's effects come
  from a review of mechanisms (O'Keefe 2016). Cooled rice has no source.
- **Fibre statement:** Each extra 10 g of dietary fibre a day is associated with about 10% lower
  colorectal cancer risk, with the clearest link for cereal fibre and whole grains.
- **Fibre summary:** People who eat more fibre, especially from whole grains, get bowel cancer less
  often. That does not prove fibre is the only reason.
- **Fibre grade:** correlational · prevention · **Effect:** RR 0.90 per 10 g/day (95% CI 0.86–0.94) ·
  **Sources:** aune-2011 · **Subjects:** `grain`, `oats`, `barley`
- **Butyrate statement:** Gut bacteria ferment fibre into butyrate, which fuels the cells lining the
  colon and has anti-inflammatory and anti-cancer actions in mechanistic studies.
- **Butyrate summary:** Gut bacteria turn fibre into a substance that feeds the bowel lining. Whether
  that substance prevents cancer in people has not been shown.
- **Butyrate grade:** preclinical · prevention · **Sources:** okeefe-2016 · **Subjects:** `oats`,
  `lentils`, `barley`

#### `colon-microbiome-diversity` — edit
- **Found:** Wastyk 2021: randomised, 18 per group, 10 weeks (4 building up, 6 at full intake, about
  6 servings a day); diversity rose and inflammatory markers fell. There was no untreated control.
  The foods included yogurt, kefir, kombucha, brine drinks and fermented vegetables such as kimchi.
  Le Chatelier 2013 links low bacterial richness with obesity and insulin resistance, not with
  colorectal cancer or IBD. "Variety beats quantity" has no source.
- **Headline:** Microbiome diversity
- **Statement:** In a 10-week randomised trial, adults who ate about six servings of fermented foods a
  day increased their gut microbiome diversity. The trial was small and had no untreated control group.
- **Summary:** Eating several servings of fermented foods a day increased the variety of gut bacteria
  in one small trial.
- **Grade:** emerging · prevention · **Sources:** wastyk-2021 · **Subjects:** `fermented`, `kimchi`,
  `sauerkraut`, `kefir` (drop `miso`)

## Prep notes

| Note | Found | Text | Summary | Grade |
| --- | --- | --- | --- | --- |
| `cruciferous-prep` | 12 people: 1 g mustard powder on 200 g cooked broccoli gave over 4× the sulforaphane (Okunade 2018). No source for sprouts or steaming. | Adding powdered brown mustard seed to cooked broccoli raised sulforaphane uptake more than four-fold in a small study. | Sprinkle a little mustard powder on cooked broccoli to get more of a useful compound. | emerging |
| `allium-prep` | A rat study: microwaving for 60 seconds blocked garlic's effect; a 10-minute stand after crushing prevented the total loss (Song & Milner 2001). | In rat experiments, letting crushed garlic stand 10 minutes before heating preserved some of its anticancer activity. | Crush garlic and let it sit 10 minutes before cooking. This advice comes from rat studies. | preclinical |
| `berry-prep` | Cohorts: blueberries and grapes go with less type 2 diabetes, strawberries don't, fruit juice goes with more (Muraki 2013). Nothing on freezing. | Whole fruit, blueberries and grapes in particular, is linked with lower type 2 diabetes risk; fruit juice is linked with higher risk. | Choose whole fruit, such as blueberries or grapes, over fruit juice. | correlational |
| `leafy-prep` | Test tube only (Dashwood 1996). | **Delete.** Or: In test tubes, chlorophyll binds some mutagens found in cooked food. Eating greens with grilled food has not been tested in people. | If reworded: Greens with grilled food might help, but this has only been seen in test tubes. | preclinical |
| `tea-prep` | 16 women: skimmed milk cancelled *black* tea's short-term improvement in blood vessel function (Lorenz 2007). Nothing on temperature or lemon. | In a small study, adding skimmed milk to black tea cancelled its short-term benefit for blood vessel function. | Milk may cancel one short-term benefit of black tea for your blood vessels. | emerging |
| `spice-prep` | 20 mg piperine with 2 g curcumin raised absorption 2000% in people, over about an hour (Shoba 1998). Supplement doses, not cooking. Piperine also slows how the body processes some substances. | In a small study, 20 mg of piperine taken with 2 g of curcumin raised curcumin absorption about twenty-fold. The effect of black pepper in cooking was not tested. | The compound in black pepper helps the body absorb turmeric's, at supplement doses. It may also affect how some medicines work. | emerging |

## Data clean-up

- Added citation `you-2006-shandong-lesions`.
- Removed citations that nothing used: howitz-2003, krikorian-2010, kalt-2008, egner-2001,
  le-chatelier-2013, zhu-2017.
- Added indication `medicine-interactions`.
- The split heart and gut claims got short headlines, to replace the ones on the claims they came from.

## Follow-ups outside the claim data

- Done 2026-12-22: "Claimed to be good for" (group page) and "Claimed to help" (Browse tiles) now
  list only indications with a `protective` claim, so a warning such as "Medicine interactions" no
  longer reads as a benefit.
- `eggs` belongs to no group and no claim names it any more, so no page shows it.
- `shoba-1998` is correctly labelled `rct`: the full paper describes a randomised crossover trial.
  `lorenz-2007` has the same label, but its abstract doesn't say it was randomised. The vocabulary (`src/db/vocab.ts`) has no "clinical trial" study type.
- `EVIDENCE_DESCRIPTIONS` in the same file should say how cohort meta-analyses are graded.

## Sources

Records from PubMed. Short names above are the first author and year.

| Paper | PubMed | DOI |
| --- | --- | --- |
| siervo-2013-nitrate-bp | [23596162](https://pubmed.ncbi.nlm.nih.gov/23596162/) | [10.3945/jn.112.170233](https://doi.org/10.3945/jn.112.170233) |
| whitehead-2014-oat-beta-glucan | [25411276](https://pubmed.ncbi.nlm.nih.gov/25411276/) | [10.3945/ajcn.114.086108](https://doi.org/10.3945/ajcn.114.086108) |
| ha-2014-pulses-lipids | [24710915](https://pubmed.ncbi.nlm.nih.gov/24710915/) | [10.1503/cmaj.131727](https://doi.org/10.1503/cmaj.131727) |
| ried-2013-garlic-lipids | [23590705](https://pubmed.ncbi.nlm.nih.gov/23590705/) | [10.1111/nure.12012](https://doi.org/10.1111/nure.12012) |
| estruch-2018-predimed | [29897866](https://pubmed.ncbi.nlm.nih.gov/29897866/) | [10.1056/NEJMoa1800389](https://doi.org/10.1056/NEJMoa1800389) |
| beauchamp-2005-oleocanthal | [16136122](https://pubmed.ncbi.nlm.nih.gov/16136122/) | [10.1038/437045a](https://doi.org/10.1038/437045a) |
| krikorian-2010-blueberry-memory (removed) | [20047325](https://pubmed.ncbi.nlm.nih.gov/20047325/) | [10.1021/jf9029332](https://doi.org/10.1021/jf9029332) |
| travica-2020-blueberry-cognition | [30999017](https://pubmed.ncbi.nlm.nih.gov/30999017/) | [10.1016/j.bbi.2019.04.001](https://doi.org/10.1016/j.bbi.2019.04.001) |
| ahles-2021-berry-anthocyanins | [34204250](https://pubmed.ncbi.nlm.nih.gov/34204250/) | [10.3390/ijms22126482](https://doi.org/10.3390/ijms22126482) |
| kalt-2008-anthocyanins-pig-brain (removed) | [18211026](https://pubmed.ncbi.nlm.nih.gov/18211026/) | [10.1021/jf071998l](https://doi.org/10.1021/jf071998l) |
| johnson-2013-carotenoids-centenarians | [23840953](https://pubmed.ncbi.nlm.nih.gov/23840953/) | [10.1155/2013/951786](https://doi.org/10.1155/2013/951786) |
| lindbergh-2018-lutein-brain | [28695791](https://pubmed.ncbi.nlm.nih.gov/28695791/) | [10.1017/S1355617717000534](https://doi.org/10.1017/S1355617717000534) |
| morris-2018-leafy-greens-cognition | [29263222](https://pubmed.ncbi.nlm.nih.gov/29263222/) | [10.1212/WNL.0000000000004815](https://doi.org/10.1212/WNL.0000000000004815) |
| aune-2011-fibre-crc | [22074852](https://pubmed.ncbi.nlm.nih.gov/22074852/) | [10.1136/bmj.d6617](https://doi.org/10.1136/bmj.d6617) |
| okeefe-2016-diet-microbes-colon-cancer | [27848961](https://pubmed.ncbi.nlm.nih.gov/27848961/) | [10.1038/nrgastro.2016.165](https://doi.org/10.1038/nrgastro.2016.165) |
| wastyk-2021-fermented-foods | [34256014](https://pubmed.ncbi.nlm.nih.gov/34256014/) | [10.1016/j.cell.2021.06.019](https://doi.org/10.1016/j.cell.2021.06.019) |
| le-chatelier-2013-microbiome-richness (removed) | [23985870](https://pubmed.ncbi.nlm.nih.gov/23985870/) | [10.1038/nature12506](https://doi.org/10.1038/nature12506) |
| egner-2001-chlorophyllin-aflatoxin (removed) | [11724948](https://pubmed.ncbi.nlm.nih.gov/11724948/) | [10.1073/pnas.251536898](https://doi.org/10.1073/pnas.251536898) |
| dashwood-1996-chlorophyll-haa | [8625957](https://pubmed.ncbi.nlm.nih.gov/8625957/) | [10.1002/(SICI)1098-2280(1996)27:3<211::AID-EM6>3.0.CO;2-H](https://doi.org/10.1002/%28SICI%291098-2280%281996%2927:3%3C211::AID-EM6%3E3.0.CO;2-H) |
| wu-2013-cruciferous-crc | [23211939](https://pubmed.ncbi.nlm.nih.gov/23211939/) | [10.1093/annonc/mds601](https://doi.org/10.1093/annonc/mds601) |
| egner-2014-broccoli-sprout-detox | [24913818](https://pubmed.ncbi.nlm.nih.gov/24913818/) | [10.1158/1940-6207.CAPR-14-0103](https://doi.org/10.1158/1940-6207.CAPR-14-0103) |
| eagles-2020-cruciferous-drug-metabolism | [32086800](https://pubmed.ncbi.nlm.nih.gov/32086800/) | [10.1002/cpt.1811](https://doi.org/10.1002/cpt.1811) |
| peterson-2009-cyp1a2-feeding-trial | [19843669](https://pubmed.ncbi.nlm.nih.gov/19843669/) | [10.1158/1055-9965.EPI-09-0589](https://doi.org/10.1158/1055-9965.EPI-09-0589) |
| yang-2001-diallyl-sulfide | [11238812](https://pubmed.ncbi.nlm.nih.gov/11238812/) | [10.1093/jn/131.3.1041S](https://doi.org/10.1093/jn/131.3.1041S) |
| munday-2001-allium-phase-2 | [11962257](https://pubmed.ncbi.nlm.nih.gov/11962257/) | [10.1207/S15327914NC402_18](https://doi.org/10.1207/S15327914NC402_18) |
| chang-2006-quercetin-cyp1b1 | [16226778](https://pubmed.ncbi.nlm.nih.gov/16226778/) | [10.1016/j.taap.2005.09.007](https://doi.org/10.1016/j.taap.2005.09.007) |
| li-2019-shandong-trial | [31511230](https://pubmed.ncbi.nlm.nih.gov/31511230/) | [10.1136/bmj.l5016](https://doi.org/10.1136/bmj.l5016) |
| turati-2015-allium-gastric-cancer | [25215621](https://pubmed.ncbi.nlm.nih.gov/25215621/) | [10.1002/mnfr.201400496](https://doi.org/10.1002/mnfr.201400496) |
| howitz-2003-sirtuin-activators (removed) | [12939617](https://pubmed.ncbi.nlm.nih.gov/12939617/) | [10.1038/nature01960](https://doi.org/10.1038/nature01960) |
| stoner-1995-polyphenol-chemoprevention | [8538195](https://pubmed.ncbi.nlm.nih.gov/8538195/) | [10.1002/jcb.240590822](https://doi.org/10.1002/jcb.240590822) |
| yang-2006-tea-polyphenol-targets | [16652355](https://pubmed.ncbi.nlm.nih.gov/16652355/) | [10.1002/mc.20228](https://doi.org/10.1002/mc.20228) |
| fang-2003-egcg-dnmt | [14633667](https://pubmed.ncbi.nlm.nih.gov/14633667/) | none |
| filippini-2020-green-tea-cancer | [32118296](https://pubmed.ncbi.nlm.nih.gov/32118296/) | [10.1002/14651858.CD005004.pub3](https://doi.org/10.1002/14651858.CD005004.pub3) |
| yang-2014-tea-t2d | [24331002](https://pubmed.ncbi.nlm.nih.gov/24331002/) | [10.1017/S0007114513003887](https://doi.org/10.1017/S0007114513003887) |
| ding-2014-coffee-t2d | [24459154](https://pubmed.ncbi.nlm.nih.gov/24459154/) | [10.2337/dc13-1203](https://doi.org/10.2337/dc13-1203) |
| dehzad-2023-curcumin-inflammation | [36804260](https://pubmed.ncbi.nlm.nih.gov/36804260/) | [10.1016/j.cyto.2023.156144](https://doi.org/10.1016/j.cyto.2023.156144) |
| anand-2007-curcumin-bioavailability | [17999464](https://pubmed.ncbi.nlm.nih.gov/17999464/) | [10.1021/mp700113r](https://doi.org/10.1021/mp700113r) |
| shoba-1998-piperine-curcumin | [9619120](https://pubmed.ncbi.nlm.nih.gov/9619120/) | [10.1055/s-2006-957450](https://doi.org/10.1055/s-2006-957450) |
| morvaridzadeh-2020-ginger-inflammation | [32763761](https://pubmed.ncbi.nlm.nih.gov/32763761/) | [10.1016/j.cyto.2020.155224](https://doi.org/10.1016/j.cyto.2020.155224) |
| allen-2013-cinnamon-t2d | [24019277](https://pubmed.ncbi.nlm.nih.gov/24019277/) | [10.1370/afm.1517](https://doi.org/10.1370/afm.1517) |
| zhu-2017-cinnamaldehyde-diabetes (removed) | [28559210](https://pubmed.ncbi.nlm.nih.gov/28559210/) | [10.1016/j.phrs.2017.05.019](https://doi.org/10.1016/j.phrs.2017.05.019) |
| yang-2005-curcumin-amyloid | [15590663](https://pubmed.ncbi.nlm.nih.gov/15590663/) | [10.1074/jbc.M404751200](https://doi.org/10.1074/jbc.M404751200) |
| ringman-2012-curcumin-alzheimers | [23107780](https://pubmed.ncbi.nlm.nih.gov/23107780/) | [10.1186/alzrt146](https://doi.org/10.1186/alzrt146) |
| okunade-2018-mustard-sulforaphane | [29806738](https://pubmed.ncbi.nlm.nih.gov/29806738/) | [10.1002/mnfr.201700980](https://doi.org/10.1002/mnfr.201700980) |
| song-2001-garlic-heating | [11238815](https://pubmed.ncbi.nlm.nih.gov/11238815/) | [10.1093/jn/131.3.1054S](https://doi.org/10.1093/jn/131.3.1054S) |
| muraki-2013-fruit-juice-t2d | [23990623](https://pubmed.ncbi.nlm.nih.gov/23990623/) | [10.1136/bmj.f5001](https://doi.org/10.1136/bmj.f5001) |
| lorenz-2007-tea-milk | [17213230](https://pubmed.ncbi.nlm.nih.gov/17213230/) | [10.1093/eurheartj/ehl442](https://doi.org/10.1093/eurheartj/ehl442) |
| chew-2015-lutein-cognition (added 2026-12-24) | [26305649](https://pubmed.ncbi.nlm.nih.gov/26305649/) | [10.1001/jama.2015.9677](https://doi.org/10.1001/jama.2015.9677) |
| you-2006-shandong-lesions (added) | [16849680](https://pubmed.ncbi.nlm.nih.gov/16849680/) | [10.1093/jnci/djj264](https://doi.org/10.1093/jnci/djj264) |
| McNulty 2001 (search only) | [11683929](https://pubmed.ncbi.nlm.nih.gov/11683929/) | [10.1046/j.1523-5378.2001.00036.x](https://doi.org/10.1046/j.1523-5378.2001.00036.x) |
| Kaeberlein 2005 (search only) | [15684413](https://pubmed.ncbi.nlm.nih.gov/15684413/) | [10.1074/jbc.M500655200](https://doi.org/10.1074/jbc.M500655200) |
| Pacholec 2010 (search only) | [20061378](https://pubmed.ncbi.nlm.nih.gov/20061378/) | [10.1074/jbc.M109.088682](https://doi.org/10.1074/jbc.M109.088682) |
