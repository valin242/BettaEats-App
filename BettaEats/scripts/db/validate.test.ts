/**
 * Tests for the database validator. Each test starts from a small fixture that passes every
 * check, breaks one thing, and asserts the validator reports it.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import type { CollectionName, Collections } from '../../src/db/schema';
import { applyProfile, checkIntegrity, parseCollections, type Issue } from './validate';

const prov = (license = 'original') => ({
  source: 'curated',
  sourceId: 'test',
  license,
  retrievedAt: '2026-11-28',
});
const palette = { bg: '#ffffff', border: '#eeeeee', accent: '#000000' };

/** A minimal database that passes every check, with no warnings. Plain JSON, as read from data/. */
function fixture(): Record<CollectionName, Record<string, unknown>[]> {
  return {
    foodGroups: [{ id: 'leafy', name: 'Leafy greens', emoji: '🥬', palette, provenance: prov() }],
    foods: [{ id: 'spinach', name: 'Spinach', groupIds: ['leafy'], provenance: prov() }],
    compounds: [{ id: 'nitrates', name: 'Nitrates', kind: 'class', provenance: prov() }],
    constituents: [
      { id: 'spinach-nitrates', subject: { kind: 'food', id: 'spinach' }, compoundId: 'nitrates', provenance: prov() },
    ],
    systems: [{ id: 'heart', name: 'Heart', emoji: '❤️', palette, provenance: prov() }],
    indications: [
      { id: 'cvd', name: 'Cardiovascular disease', kind: 'condition', systemId: 'heart', provenance: prov() },
      { id: 'hypertension', name: 'Hypertension', kind: 'condition', systemId: 'heart', parentId: 'cvd', provenance: prov() },
    ],
    claims: [
      {
        id: 'nitrates-bp',
        status: 'verified',
        subjects: [{ kind: 'compound', id: 'nitrates' }],
        indicationId: 'hypertension',
        direction: 'protective',
        statement: 'Dietary nitrate lowers systolic blood pressure.',
        evidenceLevel: 'well-established',
        intent: 'alleviation',
        citationIds: ['siervo-2013'],
        provenance: prov(),
      },
    ],
    prepNotes: [
      { id: 'spinach-raw', status: 'unverified', subject: { kind: 'food', id: 'spinach' }, text: 'Eat raw.', provenance: prov() },
    ],
    citations: [
      {
        id: 'siervo-2013',
        title: 'Inorganic nitrate and beetroot juice supplementation reduces blood pressure in adults',
        authors: 'Siervo M, Lara J, Ogbonmwan I, Mathers JC',
        journal: 'J Nutr',
        year: 2013,
        pmid: '23596162',
        doi: '10.3945/jn.112.170233',
        studyType: 'meta-analysis',
        provenance: prov(),
      },
    ],
  };
}

type Raw = ReturnType<typeof fixture>;

/** Parse and integrity-check a raw fixture, as the CLI does. */
function run(raw: Raw) {
  const parsed = parseCollections(raw);
  const integrity = checkIntegrity(parsed.data);
  return { parseErrors: parsed.errors, ...integrity, data: parsed.data };
}

/** Assert exactly one issue matches, so a test can't pass on an unrelated failure. */
function expectIssue(issues: Issue[], where: string, message: RegExp) {
  const hits = issues.filter((i) => i.where.includes(where) && message.test(i.message));
  assert.equal(hits.length, 1, `expected one issue at "${where}" matching ${message}, got:\n${JSON.stringify(issues, null, 2)}`);
}

describe('the fixture', () => {
  test('passes with no errors or warnings', () => {
    const r = run(fixture());
    assert.deepEqual(r.parseErrors, []);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.warnings, []);
  });
});

describe('parseCollections', () => {
  test('a collection that is not an array is an error', () => {
    const raw = fixture() as Record<string, unknown>;
    raw.foods = { spinach: {} };
    const { errors } = parseCollections(raw);
    expectIssue(errors, 'data/foods.json', /JSON array/);
  });

  test('an unknown field is an error, so typos are not silently dropped', () => {
    const raw = fixture();
    const claim = raw.claims[0];
    claim.citationId = claim.citationIds;
    const { errors } = parseCollections(raw);
    expectIssue(errors, 'claims.json[0] (nitrates-bp)', /citationId/);
  });

  test('a verified claim needs at least one citation', () => {
    const raw = fixture();
    raw.claims[0].citationIds = [];
    expectIssue(parseCollections(raw).errors, 'nitrates-bp', /at least one citation/);
  });

  test('a verified claim needs an evidence level and an intent', () => {
    const raw = fixture();
    delete raw.claims[0].evidenceLevel;
    delete raw.claims[0].intent;
    const { errors } = parseCollections(raw);
    expectIssue(errors, '(nitrates-bp) → evidenceLevel', /./);
    expectIssue(errors, '(nitrates-bp) → intent', /./);
  });

  test('an unverified claim may not carry an evidence level', () => {
    const raw = fixture();
    raw.claims[0].status = 'unverified';
    const { errors } = parseCollections(raw);
    expectIssue(errors, 'nitrates-bp', /evidenceLevel/);
  });

  test('an unverified claim may list candidate citations', () => {
    const raw = fixture();
    raw.claims[0].status = 'unverified';
    delete raw.claims[0].evidenceLevel;
    assert.deepEqual(run(raw).parseErrors, []);
  });

  test('a citation needs a PMID or a DOI', () => {
    const raw = fixture();
    delete raw.citations[0].pmid;
    delete raw.citations[0].doi;
    expectIssue(parseCollections(raw).errors, 'siervo-2013', /PMID or a DOI/);
  });

  test('ids must be kebab-case', () => {
    const raw = fixture();
    raw.foods[0].id = 'Spinach_Raw';
    expectIssue(parseCollections(raw).errors, 'foods.json[0]', /kebab-case/);
  });

  test('every record needs provenance', () => {
    const raw = fixture();
    delete raw.compounds[0].provenance;
    expectIssue(parseCollections(raw).errors, '(nitrates) → provenance', /./);
  });
});

describe('checkIntegrity', () => {
  test('a duplicate id is an error', () => {
    const raw = fixture();
    raw.foods.push({ ...raw.foods[0] });
    expectIssue(run(raw).errors, 'foods.json (spinach)', /duplicate id/);
  });

  test('a food in a missing group is an error', () => {
    const raw = fixture();
    raw.foods[0].groupIds = ['leafy', 'brassicas'];
    expectIssue(run(raw).errors, 'spinach', /food group "brassicas" does not exist/);
  });

  test('a food listing the same group twice is an error', () => {
    const raw = fixture();
    raw.foods[0].groupIds = ['leafy', 'leafy'];
    expectIssue(run(raw).errors, 'spinach', /twice/);
  });

  test('a claim about a missing subject is an error', () => {
    const raw = fixture();
    raw.claims[0].subjects = [{ kind: 'food', id: 'kale' }];
    expectIssue(run(raw).errors, 'nitrates-bp', /food "kale" does not exist/);
  });

  test('a claim citing a missing paper is an error', () => {
    const raw = fixture();
    raw.claims[0].citationIds = ['nobody-1999'];
    expectIssue(run(raw).errors, 'nitrates-bp', /citation "nobody-1999" does not exist/);
  });

  test('a claim under a missing indication is an error', () => {
    const raw = fixture();
    raw.claims[0].indicationId = 'gout';
    expectIssue(run(raw).errors, 'nitrates-bp', /indication "gout" does not exist/);
  });

  test('a prep note about a missing food is an error', () => {
    const raw = fixture();
    raw.prepNotes[0].subject = { kind: 'food', id: 'kale' };
    expectIssue(run(raw).errors, 'spinach-raw', /food "kale" does not exist/);
  });

  test('the same constituent recorded twice is an error', () => {
    const raw = fixture();
    raw.constituents.push({ ...raw.constituents[0], id: 'spinach-nitrates-again' });
    expectIssue(run(raw).errors, 'spinach-nitrates-again', /repeats/);
  });

  test('a parent loop between indications is an error', () => {
    const raw = fixture();
    raw.indications[0].parentId = 'hypertension';
    const { errors } = run(raw);
    expectIssue(errors, 'indications.json (cvd)', /loops/);
    expectIssue(errors, 'indications.json (hypertension)', /loops/);
  });

  test('the same paper entered twice is an error, matching DOIs case-insensitively', () => {
    const raw = fixture();
    raw.citations.push({ ...raw.citations[0], id: 'siervo-2013-dupe', pmid: undefined, doi: '10.3945/JN.112.170233' });
    expectIssue(run(raw).errors, 'siervo-2013-dupe', /DOI .* already entered as "siervo-2013"/);
  });

  test('warns about an uncited citation, an unused compound, and an indication with no claims', () => {
    const raw = fixture();
    raw.citations.push({ ...raw.citations[0], id: 'spare', pmid: '1', doi: undefined });
    raw.compounds.push({ id: 'lutein', name: 'Lutein', kind: 'compound', provenance: prov() });
    raw.indications.push({ id: 'gout', name: 'Gout', kind: 'condition', provenance: prov() });
    const { errors, warnings } = run(raw);
    assert.deepEqual(errors, []);
    expectIssue(warnings, 'spare', /not cited/);
    expectIssue(warnings, 'lutein', /no food contains it/);
    expectIssue(warnings, 'gout', /no claims/);
  });

  test('a parent indication counts as covered when a child has claims', () => {
    // `cvd` has no claims of its own; `hypertension`, its child, does.
    assert.ok(!run(fixture()).warnings.some((w) => w.where.includes('(cvd)')));
  });
});

describe('applyProfile', () => {
  const parse = (raw: Raw): Collections => parseCollections(raw).data;

  test('the research profile keeps everything', () => {
    const raw = fixture();
    raw.compounds[0].provenance = prov('cc-by-nc');
    const data = parse(raw);
    const result = applyProfile(data, 'research');
    assert.equal(result.data, data);
    assert.deepEqual(result.dropped, {});
  });

  test('the commercial profile drops non-commercial records and counts them', () => {
    const raw = fixture();
    raw.prepNotes[0].provenance = prov('nc-permission');
    const { data, dropped } = applyProfile(parse(raw), 'commercial');
    assert.equal(data.prepNotes.length, 0);
    assert.deepEqual(dropped, { prepNotes: 1 });
    assert.deepEqual(checkIntegrity(data).errors, []);
  });

  test('a kept record pointing at a dropped one fails integrity, so no dangling reference ships', () => {
    const raw = fixture();
    raw.compounds[0].provenance = prov('cc-by-nc');
    const { data } = applyProfile(parse(raw), 'commercial');
    const { errors } = checkIntegrity(data);
    expectIssue(errors, 'constituents.json (spinach-nitrates)', /compound "nitrates" does not exist/);
    expectIssue(errors, 'claims.json (nitrates-bp)', /compound "nitrates" does not exist/);
  });
});
