# Claim review — first pass (2026-11-28)

Every claim and prep note now lists **candidate sources** in `citationIds`, and every one is still
`unverified`. Nothing here has been graded in the data: the schema forbids a grade on an unverified
claim, so the suggested grades live only in this sheet.

**How these were found.** PubMed searches through NCBI's E-utilities API. Every citation's title,
authors, journal, year, PMID, and DOI were copied from PubMed's own record by PMID, so each one
resolves. Papers were matched on their PubMed record (title, publication type, journal). **I did not
read the abstracts or full texts.** Numbers quoted from memory are marked **check**.

**To verify a claim:** read its sources, edit the statement if needed, then set `"status": "verified"`,
`evidenceLevel`, and `intent`, and run `npm run db:build`.

## Decide first: grading cohort meta-analyses

The vocabulary defines *well-established* as "meta-analyses or multiple RCTs pointing the same way"
and *correlational* as "observational only". A meta-analysis of cohort studies is both. Several
claims below hang on this, such as fibre and colorectal cancer, cruciferous vegetables and colorectal
cancer, and tea and type 2 diabetes. I've graded those **correlational** throughout, the stricter
reading. If you agree, consider adding a line to `EVIDENCE_DESCRIPTIONS` saying so.

## Other things worth knowing

- **All 27 claims are `protective`.** At least two of the sources point the other way. The green tea
  Cochrane review (Filippini 2020) and the curcumin Alzheimer's trial (Ringman 2012) are good
  candidates for `no-effect` or `mixed` claims, which would make the database read as balanced
  rather than promotional.
- **Duplicate claims.** Three pairs say the same thing. Merging each pair would stop a reader from
  seeing one finding counted twice:
  - `leafy-nitrates-blood-pressure` and `heart-blood-pressure`
  - `berry-anthocyanins-neuroinflammation` and `brain-neuroinflammation`
  - `leafy-chlorophyll-carcinogen-binding` and `colon-carcinogen-trapping`
- **Study types to confirm.** `shoba-1998-piperine-curcumin` and `lorenz-2007-tea-milk` are labelled
  `rct`, but they may be non-randomised or crossover studies. The vocabulary has no "clinical trial
  (non-randomised)" type, so you may want to add one.
- **PREDIMED.** Cite the 2018 republication (`estruch-2018-predimed`). The 2013 original was
  retracted, and PubMed lists it as a Retracted Publication.
- **Couldn't cite.** The resveratrol–SIRT1 activation finding has been disputed as an artefact of the
  assay. I couldn't find that paper through PubMed, so it isn't cited.

---

## A. Close to verifiable, with edits

| Claim | Candidate sources | Suggested grade · intent | What to change |
| --- | --- | --- | --- |
| `leafy-nitrates-blood-pressure` | siervo-2013-nitrate-bp (meta-analysis) | well-established · alleviation | The trials are mostly beetroot juice or nitrate supplements, not leafy greens. Say "dietary nitrate". Add `effectSize` from the paper (**check**: about −4.4 mmHg systolic). |
| `heart-blood-pressure` | siervo-2013-nitrate-bp | — | **"5–10 mmHg" is higher than the meta-analysis figure.** Merge into the claim above. |
| `heart-cholesterol` | whitehead-2014-oat-beta-glucan, ha-2014-pulses-lipids, ried-2013-garlic-lipids (all meta-analyses of RCTs) | split into three | **Split.** Oat β-glucan lowers LDL: well-established. Pulses lower LDL: well-established. Garlic lowers cholesterol: mixed or emerging. Drop "inhibits HMG-CoA reductase", which is a mechanism with no human source here. |
| `heart-arterial-protection` | estruch-2018-predimed (RCT), beauchamp-2005-oleocanthal (in vitro) | split | **Split.** A Mediterranean diet with extra-virgin olive oil reduces cardiovascular events: one large RCT, so emerging or well-established is your call. Oleocanthal inhibits COX: preclinical. Drop the resveratrol and LDL-oxidation part, which has no source. |
| `brain-cognitive-reserve` | morris-2018-leafy-greens-cognition (cohort) | correlational · prevention | The study is about green leafy vegetables, not lutein alone. Remove `eggs` from the subjects, since the study isn't about eggs. The study is the "Rush Memory and Aging Project". **Check** the "11 years younger" figure against the paper. |
| `colon-butyrate` | aune-2011-fibre-crc (meta-analysis of cohorts), okeefe-2016-diet-microbes-colon-cancer (review) | split | **Split.** Fibre and lower colorectal cancer risk: correlational. Butyrate as an HDAC inhibitor that triggers apoptosis: preclinical. |
| `colon-microbiome-diversity` | wastyk-2021-fermented-foods (RCT), le-chatelier-2013-microbiome-richness (cross-sectional) | emerging · prevention | Restate it as "a high-fermented-food diet increased gut microbiome diversity in a 10-week trial" (**check** the duration). "Variety beats quantity" has no source, so drop it. |
| `allium-h-pylori` | li-2019-shandong-trial (RCT), turati-2015-allium-gastric-cancer (meta-analysis) | emerging or mixed · prevention | The trial tested garlic *supplements* on gastric cancer, not H. pylori colonisation. Reword around what the trial found, and **check** the garlic arm's results for incidence versus mortality. |
| `leafy-lutein-neuroprotection` | lindbergh-2018-lutein-brain (RCT), johnson-2013-carotenoids-centenarians (cross-sectional) | emerging · prevention | Lindbergh tested supplements. Say "lutein is found in brain tissue and has been linked to cognition" rather than "provides neuroprotection". |
| `brain-neuroinflammation` | krikorian-2010-blueberry-memory (RCT), travica-2020-blueberry-cognition (systematic review) | emerging or mixed · prevention | Krikorian is a small pilot study. "Quenching ROS in neural tissue" and "crossing the blood-brain barrier" are only shown in animals, so drop them. Merge in `berry-anthocyanins-neuroinflammation`. |
| `spice-curcumin-nf-kb` | dehzad-2023-curcumin-inflammation (meta-analysis of RCTs), anand-2007-curcumin-bioavailability (review) | emerging · alleviation | Restate the outcome as "curcumin supplements lower inflammatory markers such as CRP". Say these are supplement doses, not cooking amounts. Keep the bioavailability caveat. |
| `spice-gingerols-cox-2` | morvaridzadeh-2020-ginger-inflammation (meta-analysis of RCTs) | emerging · alleviation | Restate as "ginger supplementation lowered inflammatory markers". 5-LOX and COX-2 inhibition is a mechanism with no human source here. |
| `spice-cinnamaldehyde-ampk` | allen-2013-cinnamon-t2d (meta-analysis), zhu-2017-cinnamaldehyde-diabetes (review) | mixed · alleviation | Restate around cinnamon and blood sugar. **Check**: I recall it lowered fasting glucose but not HbA1c. AMPK activation is preclinical. |
| `tea-chlorogenic-acid-t2d` | yang-2014-tea-t2d (meta-analysis of cohorts), ding-2014-coffee-t2d (meta-analysis of cohorts) | correlational · prevention | **The 25–30% figure looks like it comes from coffee studies (Ding 2014), and chlorogenic acid is mainly a coffee compound.** Either restate it with tea's own figure from Yang 2014 and drop chlorogenic acid as a subject, or move it to coffee, which isn't in the database yet. |

## B. Mechanism only: grade preclinical, or drop

These describe how a compound might work, mostly in cells or animals. If you keep them, they are
**preclinical**, and the statement should say "in lab studies" so it doesn't read like a human health
outcome.

| Claim | Candidate sources | Notes |
| --- | --- | --- |
| `cruciferous-nrf2-activation` | egner-2014-broccoli-sprout-detox (RCT), wu-2013-cruciferous-crc (meta-analysis) | Egner shows a human detox effect of broccoli sprout drinks, so that part is emerging. "200+ protective proteins" has no source. Wu 2013 supports a separate **new outcome claim**: cruciferous vegetables and colorectal cancer, correlational. |
| `cruciferous-gst-induction` | — | No good human source found. Merge into the new colorectal cancer outcome claim, or drop. |
| `allium-phase-2-enzymes` | yang-2001-diallyl-sulfide (review), munday-2001-allium-phase-2 (animal) | Preclinical. |
| `allium-quercetin-cyp1` | chang-2006-quercetin-cyp1b1 (in vitro) | Preclinical. The paper tests Ginkgo flavonoids, quercetin among them, on human CYP1 enzymes in vitro. |
| `berry-resveratrol-sirt1` | howitz-2003-sirtuin-activators (in vitro, yeast) | Preclinical and disputed. Berries contain very little resveratrol. **Recommend dropping.** |
| `berry-ellagic-acid-carcinogens` | stoner-1995-polyphenol-chemoprevention (review) | Preclinical. The only source is a 1995 narrative review. Drop it, or find a better source. |
| `tea-egcg-multi-target` | yang-2006-tea-polyphenol-targets (review), filippini-2020-green-tea-cancer (Cochrane review) | Preclinical. The Cochrane review covers what was found in humans. Consider a separate `mixed` claim about green tea and cancer based on it. |
| `tea-dnmt-tumor-suppressors` | fang-2003-egcg-dnmt (in vitro) | Preclinical (cancer cell lines). |
| `brain-amyloid-tau` | yang-2005-curcumin-amyloid (animal), ringman-2012-curcumin-alzheimers (RCT) | Already says "preclinical models". Grade it preclinical. Ringman is a human trial (**check** the result; I believe it found no benefit), which could support a `no-effect` claim. |
| `leafy-chlorophyll-carcinogen-binding`, `colon-carcinogen-trapping` | dashwood-1996-chlorophyll-haa (in vitro), egner-2001-chlorophyllin-aflatoxin (RCT, first claim only) | Merge them. Binding of the carcinogens found in grilled meat is shown in vitro only, so preclinical. The human trial used *chlorophyllin*, a supplement, against *aflatoxin*, not dietary chlorophyll against grilled-meat carcinogens. Don't let it stand in for this claim. |

## C. Contradicted by the sources

| Claim | Candidate sources | Notes |
| --- | --- | --- |
| `cruciferous-cyp1a2-inhibition` | eagles-2020-cruciferous-drug-metabolism (meta-analysis of human diet trials), peterson-2009-cyp1a2-feeding-trial (RCT) | **The human feeding trials show cruciferous diets *increase* CYP1A2 activity; the claim says they inhibit it** (**check** both papers). Either drop it, or restate it as a `context-dependent` claim about drug metabolism, which is also a real safety point for people on CYP1A2-metabolised drugs. |

## D. Prep notes

| Prep note | Candidate sources | Suggested grade | Notes |
| --- | --- | --- | --- |
| `cruciferous-prep` | okunade-2018-mustard-sulforaphane (RCT) | emerging | Supports adding mustard seed to cooked broccoli. "Steam 3–4 minutes" has no source. |
| `allium-prep` | song-2001-garlic-heating (review) | preclinical | The 10-minute wait comes from animal and lab work. |
| `berry-prep` | muraki-2013-fruit-juice-t2d (cohort) | correlational | Supports whole fruit over juice for diabetes risk. "Freezing preserves polyphenols" has no source. |
| `leafy-prep` | dashwood-1996-chlorophyll-haa (in vitro) | preclinical | "Traps carcinogens in real time" overstates an in-vitro result. Reword. |
| `tea-prep` | lorenz-2007-tea-milk (small human study) | emerging or mixed | Supports "milk may blunt tea's vascular effect". The temperature and lemon advice have no source. |
| `spice-prep` | shoba-1998-piperine-curcumin (human volunteers) | emerging | "Up to 2000%" matches what I recall of this paper (**check**). It used about 2 g curcumin with 20 mg piperine, far above cooking amounts, so say so. |
