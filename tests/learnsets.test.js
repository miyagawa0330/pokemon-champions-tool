const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers.cjs');
const { data } = loadApp();
const learnsets = data.learnsets;
const forName = name => learnsets[data.review.pokemon[name].official_id];

test('M-Dの参加288枠と全表示形態から習得技を引け、520技すべてが登録名で一致する', () => {
  const ids = Object.keys(learnsets);
  assert.equal(ids.length, 288);
  assert.deepEqual(new Set(data.pokemon.map(p => data.review.pokemon[p.name].official_id)), new Set(ids));
  const seen = new Set();
  let count = 0;
  for (const [id, names] of Object.entries(learnsets)) {
    assert.match(id, /^\d{4}-\d{3}$/);
    assert.ok(Array.isArray(names) && names.length, id);
    assert.equal(names.length, new Set(names).size, id);
    for (const name of names) seen.add(name);
    count += names.length;
  }
  assert.equal(count, 17488);
  assert.equal(seen.size, 520);
  const byStatus = status => data.moves
    .filter(m => data.review.moves[m.name].current_eligibility === status)
    .map(m => m.name);
  assert.deepEqual(seen, new Set(byStatus('learnable')));
  const reference = byStatus('reference');
  assert.equal(reference.length, 5);
  for (const name of reference) assert.ok(!seen.has(name), name);
});

test('12月2日の公式更新で追加された6技の対象を全件確認する', () => {
  const changes = {
    じこあんじ: [
      'フーディン', 'スターミー', 'バリヤード', 'クチート', 'チルタリス', 'ポワルン', 'アブソル',
      'ロズレイド', 'マニューラ', 'レパルダス', 'ムシャーナ', 'タブンネ', 'デスカーン',
      'ペロリーム', 'ジジーロン', 'コノヨザル',
    ],
    なまける: ['エンブオー'],
    はねやすめ: ['スピアー', 'サザンドラ'],
    おいかぜ: ['エモンガ'],
    ワンダールーム: ['ブラッキー'],
    じゃれつく: ['シャワーズ', 'サンダース', 'ブースター', 'エーフィ', 'ブラッキー', 'リーフィア', 'グレイシア'],
  };
  for (const [move, names] of Object.entries(changes)) {
    for (const name of names) assert.ok(forName(name).includes(move), name + ' ' + move);
  }
  // ロトムは6形態とも追加対象。各形態の専用技は混ぜない。
  const formMoves = ['オーバーヒート', 'ハイドロポンプ', 'ふぶき', 'エアスラッシュ', 'リーフストーム'];
  for (let i = 0; i <= 5; i++) {
    const list = learnsets['0479-00' + i];
    assert.ok(list.includes('じこあんじ'));
    assert.deepEqual(formMoves.filter(move => list.includes(move)), i ? [formMoves[i - 1]] : []);
  }
});

test('9月9日の使用禁止・解禁を引き継ぎ、他のポケモンの習得技は保持する', () => {
  assert.ok(!forName('ニョロトノ').includes('はたく'));
  assert.ok(!forName('ブリジュラス').includes('ミラーコート'));
  assert.ok(!forName('ブリジュラス').includes('メタルバースト'));
  assert.ok(forName('カメックス').includes('ミラーコート'));
  assert.ok(forName('レジスチル').includes('メタルバースト'));
  assert.ok(forName('リザードン').includes('きりさく'));
});

test('新規の固有技、メガシンカ前後の共有、姿別の習得差を区別する', () => {
  assert.ok(forName('レジドラゴ').includes('ドラゴンエナジー'));
  assert.ok(forName('ヘイラッシャ').includes('いっちょうあがり'));
  assert.ok(forName('メガヒードラン').includes('マグマストーム'));
  assert.equal(forName('ヒードラン'), forName('メガヒードラン'));
  assert.deepEqual(learnsets['0978-000'], learnsets['0978-001']);
  assert.deepEqual(learnsets['0978-000'], learnsets['0978-002']);
  assert.ok(!learnsets['0876-000'].includes('このゆびとまれ'));
  assert.ok(learnsets['0876-001'].includes('このゆびとまれ'));
});
