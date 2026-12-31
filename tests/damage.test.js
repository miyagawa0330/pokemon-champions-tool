const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers.cjs');
const { api } = loadApp();
const attacker = {type1:'でんき', attack:50, sp_attack:50};
const defender = {type1:'でんき', hp:93, defense:50, sp_defense:50}; // 実数値 HP200、B/D102
const damage = (name, a = {}, d = {}) => api.calculateDamagePercent(
  {...attacker, ...a}, {...defender, ...d}, api.getMoveByExactName(name)
);

test('10まんボルトの乱数16通りとHP以上になる境界を検証', () => {
  // 特攻102、特防152、基礎28。最低乱数なら 28→23→34→136。
  const rolls = [136,144,144,144,144,148,148,148,156,156,156,156,160,160,160,168];
  for (let hp = 136; hp <= 169; hp++) {
    const result = damage('10まんボルト', {}, {type1:'みず', type2:'ひこう', hp:hp - 107, sp_defense:100});
    const count = rolls.filter(value => value >= hp).length;
    assert.equal(result.ohkoCount, count, 'HP' + hp);
    assert.equal(result.ohkoChance, count / 16 * 100, 'HP' + hp);
    assert.equal(result.min, 136 / hp * 100);
    assert.equal(result.max, 168 / hp * 100);
  }
});

test('フリーズドライはみずを弱点として複合相性を求め、通常のこおり技には影響しない', () => {
  assert.equal(damage('フリーズドライ', {}, {type1:'みず'}).typeMultiplier, 2);
  assert.equal(damage('フリーズドライ', {}, {type1:'じめん', type2:'みず'}).typeMultiplier, 4);
  assert.equal(damage('フリーズドライ', {}, {type1:'みず', type2:'はがね'}).typeMultiplier, 1);
  assert.equal(damage('れいとうビーム', {}, {type1:'みず'}).typeMultiplier, 0.5);
});

test('フライングプレスはかくとう・ひこうの両相性を使い、タイプ一致はかくとうのみ', () => {
  const grass = {type1:'くさ'};
  const flying = damage('フライングプレス', {type1:'ひこう'}, grass);
  const fighting = damage('フライングプレス', {type1:'かくとう', type2:'ひこう'}, grass);
  assert.equal(flying.typeMultiplier, 2);
  assert.equal(flying.max, 92 / 200 * 100);
  assert.equal(fighting.min, 116 / 200 * 100);
  assert.equal(fighting.max, 138 / 200 * 100);
  assert.equal(damage('フライングプレス', {}, {type1:'いわ', type2:'あく'}).typeMultiplier, 2);
  assert.equal(damage('フライングプレス', {}, {type1:'ゴースト'}).max, 0);
});

test('レイジングブルはケンタロスの4形態に合わせ、タイプ一致と相性の両方を切り替える', () => {
  const move = api.getMoveByExactName('レイジングブル');
  const target = {...defender, type1:'いわ', type2:'ほのお'};
  for (const [name, type, multiplier, max] of [
    ['ケンタロス', 'ノーマル', 0.5, 45],
    ['ケンタロス (パルデアのすがた単)', 'かくとう', 2, 192],
    ['ケンタロス (パルデアのすがた炎)', 'ほのお', 0.25, 24],
    ['ケンタロス (パルデアのすがた水)', 'みず', 4, 384]
  ]) {
    const bull = api.getPokemonByExactName(name);
    assert.equal(api.getDamageMoveType(bull, move), type);
    const result = api.calculateDamagePercent(bull, target, move);
    assert.equal(result.typeMultiplier, multiplier, name);
    assert.equal(result.max, max / 200 * 100, name);
  }
  assert.equal(move.type, 'ノーマル');
});

test('必ず急所に当たる3技だけ、乱数より前に1.5倍して切り捨てる', () => {
  for (const name of ['こおりのいぶき', 'やまあらし']) {
    const result = damage(name);
    assert.equal(result.min, 35 / 200 * 100);
    assert.equal(result.max, 42 / 200 * 100);
  }
  // 攻撃103、ぼうぎょ102。基礎33→急所49→最低乱数41。
  const flower = damage('トリックフラワー', {attack:51});
  assert.equal(flower.min, 41 / 200 * 100);
  assert.equal(flower.max, 49 / 200 * 100);
  assert.equal(damage('リーフブレード').max, 41 / 200 * 100);
});

test('相性が1/4でも最低1、無効なら0、必要な能力が欠けたら対象外', () => {
  const weak = {type1:'ほのお', attack:1};
  const target = {type1:'くさ', type2:'ドラゴン', defense:250};
  assert.equal(damage('ほっぺすりすり', weak, target).min, 1 / 200 * 100);
  assert.equal(damage('ほっぺすりすり', weak, {type1:'じめん'}).max, 0);
  assert.equal(damage('イカサマ', {}, {attack:null}), null);
  assert.equal(damage('ボディプレス', {defense:null}), null);
  assert.equal(damage('サイコショック', {}, {defense:null}), null);
});
