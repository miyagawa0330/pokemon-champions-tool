// M-Dの習得技と過去の参考技。変化技・通常威力を持たない技はpowerがnull。
window.PokemonAppData = window.PokemonAppData || {};
Object.assign(window.PokemonAppData, {
  "moves": [
    {
      "name": "アクセルロック",
      "type": "いわ",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。"
    },
    {
      "name": "アシッドボム",
      "type": "どく",
      "category": "special",
      "power": 40,
      "aliases": [],
      "effect": "命中時、相手のとくぼうを2段階下げる。"
    },
    {
      "name": "アクロバット",
      "type": "ひこう",
      "category": "physical",
      "power": 55,
      "aliases": [],
      "special_rule": "acrobatics",
      "effect": "持ち物を持っていない時、威力が2倍になる。"
    },
    {
      "name": "つばめがえし",
      "type": "ひこう",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "命中率・回避率の影響を受けず必ず命中する。"
    },
    {
      "name": "エアカッター",
      "type": "ひこう",
      "category": "special",
      "power": 60,
      "aliases": [],
      "effect": "急所に当たりやすい。相手全体攻撃。"
    },
    {
      "name": "エアスラッシュ",
      "type": "ひこう",
      "category": "special",
      "power": 75,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "みわくのボイス",
      "type": "フェアリー",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "そのターンに能力が上がった相手をこんらんにする。音技。"
    },
    {
      "name": "げんしのちから",
      "type": "いわ",
      "category": "special",
      "power": 60,
      "aliases": [],
      "effect": "一定確率で自分の全能力が上がる。"
    },
    {
      "name": "りんごさん",
      "type": "くさ",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "命中時、相手のとくぼうを下げる。"
    },
    {
      "name": "アクアジェット",
      "type": "みず",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。"
    },
    {
      "name": "アクアステップ",
      "type": "みず",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "命中後、自分のすばやさが1段階上がる。"
    },
    {
      "name": "アクアテール",
      "type": "みず",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "アーマーキャノン",
      "type": "ほのお",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "攻撃後、自分のぼうぎょ・とくぼうが下がる。"
    },
    {
      "name": "ダメおし",
      "type": "あく",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "そのターンに相手が既にダメージを受けていると威力が上がる。"
    },
    {
      "name": "はどうだん",
      "type": "かくとう",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "必中の波動技。"
    },
    {
      "name": "オーラぐるま",
      "type": "でんき",
      "category": "physical",
      "power": 110,
      "aliases": [],
      "effect": "攻撃後、自分のすばやさが上がる。モルペコの姿でタイプが変わる。"
    },
    {
      "name": "ゆきなだれ",
      "type": "こおり",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "後攻になりやすく、そのターンに攻撃を受けていると威力が2倍。"
    },
    {
      "name": "かかとおとし",
      "type": "かくとう",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "30%で相手をこんらんさせる。外すか防がれると自分の最大HPの半分を失う。"
    },
    {
      "name": "くちばしキャノン",
      "type": "ひこう",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "そのターンに接触してきた相手をやけどにする。"
    },
    {
      "name": "ゲップ",
      "type": "どく",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "きのみを食べた後に使える攻撃技。"
    },
    {
      "name": "しめつける",
      "type": "ノーマル",
      "category": "physical",
      "power": 15,
      "aliases": [],
      "effect": "数ターン拘束し、継続ダメージを与える。"
    },
    {
      "name": "かみつく",
      "type": "あく",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "むねんのつるぎ",
      "type": "ほのお",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "与えたダメージの半分を回復する。"
    },
    {
      "name": "うらみつらみ",
      "type": "ゴースト",
      "category": "special",
      "power": 75,
      "aliases": [],
      "effect": "命中時、相手のこうげきを下げる。"
    },
    {
      "name": "ブラストバーン",
      "type": "ほのお",
      "category": "special",
      "power": 150,
      "aliases": [],
      "effect": "高威力だが、次のターン動けない。"
    },
    {
      "name": "ブレイズキック",
      "type": "ほのお",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "急所に当たりやすく、一定確率でやけど。"
    },
    {
      "name": "ふぶき",
      "type": "こおり",
      "category": "special",
      "power": 110,
      "aliases": [],
      "effect": "一定確率でこおり。天候がゆきなら命中安定。"
    },
    {
      "name": "ブラッドムーン",
      "type": "ノーマル",
      "category": "special",
      "power": 130,
      "aliases": [],
      "effect": "連続使用できない高威力特殊技。"
    },
    {
      "name": "ボディプレス",
      "type": "かくとう",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "special_rule": "defense_attack",
      "effect": "自分のぼうぎょを攻撃側能力として計算する。"
    },
    {
      "name": "のしかかり",
      "type": "ノーマル",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "一定確率でまひ。"
    },
    {
      "name": "ボーンラッシュ",
      "type": "じめん",
      "category": "physical",
      "power": 30,
      "aliases": [],
      "effect": "2〜5回連続で攻撃する。"
    },
    {
      "name": "ばくおんぱ",
      "type": "ノーマル",
      "category": "special",
      "power": 140,
      "aliases": [],
      "effect": "高威力の音技。自分以外全体に当たる。"
    },
    {
      "name": "とびはねる",
      "type": "ひこう",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "1ターン目に空中へ、2ターン目に攻撃。一定確率でまひ。"
    },
    {
      "name": "ブレイブバード",
      "type": "ひこう",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "与えたダメージの一部を反動で受ける。"
    },
    {
      "name": "ワイドブレイカー",
      "type": "ドラゴン",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "相手のこうげきを下げる。相手全体攻撃。"
    },
    {
      "name": "かわらわり",
      "type": "かくとう",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "リフレクター・ひかりのかべ・オーロラベールを壊す。"
    },
    {
      "name": "ぶんまわす",
      "type": "あく",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "自分以外の全員を攻撃する。ダブルでは味方も巻き込む。"
    },
    {
      "name": "むしくい",
      "type": "むし",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "持ち物がきのみの相手から奪って食べる。"
    },
    {
      "name": "むしのさざめき",
      "type": "むし",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率で相手のとくぼうを下げる。音技。"
    },
    {
      "name": "じならし",
      "type": "じめん",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "命中時、相手のすばやさを下げる。全体攻撃。"
    },
    {
      "name": "バレットパンチ",
      "type": "はがね",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。パンチ技。"
    },
    {
      "name": "タネマシンガン",
      "type": "くさ",
      "category": "physical",
      "power": 25,
      "aliases": [],
      "effect": "2〜5回連続で攻撃する。"
    },
    {
      "name": "もえつきる",
      "type": "ほのお",
      "category": "special",
      "power": 130,
      "aliases": [],
      "effect": "ほのおタイプのときだけ使え、攻撃後にほのおタイプを失う。自分のこおり状態も治す。"
    },
    {
      "name": "しっとのほのお",
      "type": "ほのお",
      "category": "special",
      "power": 70,
      "aliases": [],
      "effect": "そのターンに能力が上がった相手をやけどにする。"
    },
    {
      "name": "ひけん・ちえなみ",
      "type": "あく",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "相手の場にまきびしを設置する。"
    },
    {
      "name": "チャージビーム",
      "type": "でんき",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "一定確率で自分のとくこうが上がる。"
    },
    {
      "name": "ひやみず",
      "type": "みず",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "命中時、相手のこうげきを下げる。"
    },
    {
      "name": "ともえなげ",
      "type": "かくとう",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "後攻になり、命中後に相手を交代させる。"
    },
    {
      "name": "スケイルノイズ",
      "type": "ドラゴン",
      "category": "special",
      "power": 110,
      "aliases": [],
      "effect": "攻撃後、自分のぼうぎょが下がる。音技。"
    },
    {
      "name": "クリアスモッグ",
      "type": "どく",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "相手の能力ランク変化をリセットする。"
    },
    {
      "name": "インファイト",
      "type": "かくとう",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "攻撃後、自分のぼうぎょ・とくぼうが下がる。"
    },
    {
      "name": "ほしがる",
      "type": "ノーマル",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "相手の持ち物を奪うことがある。"
    },
    {
      "name": "クラブハンマー",
      "type": "みず",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "急所に当たりやすい。"
    },
    {
      "name": "クロスチョップ",
      "type": "かくとう",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "急所に当たりやすい。"
    },
    {
      "name": "クロスポイズン",
      "type": "どく",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "急所に当たりやすく、一定確率でどく。"
    },
    {
      "name": "かみくだく",
      "type": "あく",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で相手のぼうぎょを下げる。"
    },
    {
      "name": "ブレイククロー",
      "type": "ノーマル",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "一定確率で相手のぼうぎょを下げる。"
    },
    {
      "name": "あくのはどう",
      "type": "あく",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "DDラリアット",
      "type": "あく",
      "category": "physical",
      "power": 85,
      "aliases": [
        "ddラリアット",
        "ＤＤラリアット"
      ],
      "effect": "相手の能力ランク変化を無視して攻撃する。"
    },
    {
      "name": "マジカルシャイン",
      "type": "フェアリー",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "相手全体にダメージを与える。"
    },
    {
      "name": "あなをほる",
      "type": "じめん",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "1ターン目に地中へ、2ターン目に攻撃。"
    },
    {
      "name": "フェイタルクロー",
      "type": "どく",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "30%でどく・まひ・ねむりのいずれかにする。"
    },
    {
      "name": "ほうでん",
      "type": "でんき",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "周囲全体攻撃。一定確率でまひ。"
    },
    {
      "name": "ダイビング",
      "type": "みず",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "1ターン目に水中へ、2ターン目に攻撃。"
    },
    {
      "name": "ダブルアタック",
      "type": "ノーマル",
      "category": "physical",
      "power": 35,
      "aliases": [],
      "effect": "2回連続で攻撃する。"
    },
    {
      "name": "すてみタックル",
      "type": "ノーマル",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "与えたダメージの一部を反動で受ける。"
    },
    {
      "name": "りゅうせいぐん",
      "type": "ドラゴン",
      "category": "special",
      "power": 130,
      "aliases": [],
      "effect": "攻撃後、自分のとくこうが大きく下がる。"
    },
    {
      "name": "ドラゴンクロー",
      "type": "ドラゴン",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "追加効果のない切り技。"
    },
    {
      "name": "ドラゴンアロー",
      "type": "ドラゴン",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "2回攻撃。ダブルでは相手2体に分散することがある。"
    },
    {
      "name": "りゅうのはどう",
      "type": "ドラゴン",
      "category": "special",
      "power": 85,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "ドラゴンダイブ",
      "type": "ドラゴン",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "ドラゴンテール",
      "type": "ドラゴン",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "後攻になり、命中後に相手を交代させる。"
    },
    {
      "name": "ドレインパンチ",
      "type": "かくとう",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "与えたダメージの半分を回復するパンチ技。"
    },
    {
      "name": "ドレインキッス",
      "type": "フェアリー",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "与えたダメージの3/4を回復する。"
    },
    {
      "name": "ドリルくちばし",
      "type": "ひこう",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "ドリルライナー",
      "type": "じめん",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "急所に当たりやすい。"
    },
    {
      "name": "ダブルウイング",
      "type": "ひこう",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "2回連続で攻撃する。"
    },
    {
      "name": "ばくれつパンチ",
      "type": "かくとう",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "命中時、相手をこんらんにする。パンチ技。"
    },
    {
      "name": "だいちのちから",
      "type": "じめん",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率で相手のとくぼうを下げる。"
    },
    {
      "name": "じしん",
      "type": "じめん",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "自分以外の全員を攻撃する。地中の相手には威力が2倍。グラスフィールド上では半減する。"
    },
    {
      "name": "ぶきみなじゅもん",
      "type": "エスパー",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "相手が最後に使った技のPPを3減らす音技。"
    },
    {
      "name": "エレクトロビーム",
      "type": "でんき",
      "category": "special",
      "power": 130,
      "aliases": [],
      "effect": "1ターン目にとくこうを上げ、2ターン目に攻撃。雨なら即攻撃。"
    },
    {
      "name": "エレキネット",
      "type": "でんき",
      "category": "special",
      "power": 55,
      "aliases": [],
      "effect": "相手全体のすばやさを下げる。"
    },
    {
      "name": "エナジーボール",
      "type": "くさ",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率で相手のとくぼうを下げる。"
    },
    {
      "name": "ふんか",
      "type": "ほのお",
      "category": "special",
      "power": 150,
      "aliases": [],
      "effect": "自分のHPが多いほど威力が高い。"
    },
    {
      "name": "ワイドフォース",
      "type": "エスパー",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "サイコフィールド下で威力が上がり相手全体攻撃になる。"
    },
    {
      "name": "だいばくはつ",
      "type": "ノーマル",
      "category": "physical",
      "power": 250,
      "aliases": [],
      "effect": "使用後、自分はひんしになる。高威力全体攻撃。"
    },
    {
      "name": "じんつうりき",
      "type": "エスパー",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "しんそく",
      "type": "ノーマル",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "高優先度の先制技。"
    },
    {
      "name": "からげんき",
      "type": "ノーマル",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "自分がどく・もうどく・まひ・やけどなら威力が2倍。やけどによる物理ダメージの半減も受けない。"
    },
    {
      "name": "ねこだまし",
      "type": "ノーマル",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "場に出た最初のターンのみ使える先制ひるみ技。"
    },
    {
      "name": "フェイント",
      "type": "ノーマル",
      "category": "physical",
      "power": 30,
      "aliases": [],
      "effect": "まもる系を崩して攻撃できる先制技。"
    },
    {
      "name": "とどめばり",
      "type": "むし",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "この技で相手を倒すと攻撃が3段階上がる。"
    },
    {
      "name": "きまぐレーザー",
      "type": "ドラゴン",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "30%で威力が2倍になる。"
    },
    {
      "name": "ほのおのまい",
      "type": "ほのお",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で自分のとくこうが上がる。"
    },
    {
      "name": "だいもんじ",
      "type": "ほのお",
      "category": "special",
      "power": 110,
      "aliases": [],
      "effect": "一定確率でやけど。"
    },
    {
      "name": "ほのおのキバ",
      "type": "ほのお",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "一定確率でやけど、またはひるみ。"
    },
    {
      "name": "ほのおのムチ",
      "type": "ほのお",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "命中時、相手のぼうぎょを下げる。"
    },
    {
      "name": "ほのおのパンチ",
      "type": "ほのお",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "一定確率でやけど。パンチ技。"
    },
    {
      "name": "ほのおのうず",
      "type": "ほのお",
      "category": "special",
      "power": 35,
      "aliases": [],
      "effect": "数ターン拘束し、継続ダメージを与える。"
    },
    {
      "name": "であいがしら",
      "type": "むし",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "場に出た最初のターンのみ使える高威力先制技。"
    },
    {
      "name": "ニトロチャージ",
      "type": "ほのお",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "命中後、自分のすばやさが上がる。"
    },
    {
      "name": "かえんほうしゃ",
      "type": "ほのお",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率でやけど。"
    },
    {
      "name": "フレアドライブ",
      "type": "ほのお",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "反動ダメージあり。一定確率でやけど。"
    },
    {
      "name": "ラスターカノン",
      "type": "はがね",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で相手のとくぼうを下げる。"
    },
    {
      "name": "クイックターン",
      "type": "みず",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "攻撃後、手持ちに戻る。"
    },
    {
      "name": "トリックフラワー",
      "type": "くさ",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "必中で、必ず急所に当たる。",
      "special_rule": "always_crit"
    },
    {
      "name": "そらをとぶ",
      "type": "ひこう",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "1ターン目に空中へ、2ターン目に攻撃。"
    },
    {
      "name": "フライングプレス",
      "type": "かくとう",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "かくとうとひこうの相性を掛け合わせる。ちいさくなるを使った相手には必中で威力が2倍。",
      "special_rule": "flying_press"
    },
    {
      "name": "きあいだま",
      "type": "かくとう",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "10%で相手の特防を1段階下げる。"
    },
    {
      "name": "きあいパンチ",
      "type": "かくとう",
      "category": "physical",
      "power": 150,
      "aliases": [],
      "effect": "後攻発動。攻撃前に被弾すると失敗する。パンチ技。"
    },
    {
      "name": "イカサマ",
      "type": "あく",
      "category": "physical",
      "power": 95,
      "aliases": [],
      "special_rule": "target_attack",
      "effect": "相手のこうげきを使ってダメージ計算する。"
    },
    {
      "name": "フリーズドライ",
      "type": "こおり",
      "category": "special",
      "power": 70,
      "aliases": [],
      "effect": "みずタイプにも効果抜群。",
      "special_rule": "freeze_dry"
    },
    {
      "name": "ハードプラント",
      "type": "くさ",
      "category": "special",
      "power": 150,
      "aliases": [],
      "effect": "高威力だが、次のターン動けない。"
    },
    {
      "name": "こおりのいぶき",
      "type": "こおり",
      "category": "special",
      "power": 60,
      "aliases": [],
      "effect": "命中率100%。必ず急所に当たる。",
      "special_rule": "always_crit",
      "accuracy": 100
    },
    {
      "name": "みらいよち",
      "type": "エスパー",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "2ターン後、指定した位置にいるポケモンを攻撃する。"
    },
    {
      "name": "ギガドレイン",
      "type": "くさ",
      "category": "special",
      "power": 75,
      "aliases": [],
      "effect": "与えたダメージの半分を回復する。"
    },
    {
      "name": "ギガインパクト",
      "type": "ノーマル",
      "category": "physical",
      "power": 150,
      "aliases": [],
      "effect": "高威力だが、次のターン動けない。"
    },
    {
      "name": "デカハンマー",
      "type": "はがね",
      "category": "physical",
      "power": 160,
      "aliases": [],
      "effect": "連続して使えない高威力技。"
    },
    {
      "name": "グラススライダー",
      "type": "くさ",
      "category": "physical",
      "power": 55,
      "aliases": [],
      "effect": "グラスフィールド下で先制しやすい。"
    },
    {
      "name": "Gのちから",
      "type": "くさ",
      "category": "physical",
      "power": 90,
      "aliases": [
        "gのちから",
        "Ｇのちから"
      ],
      "effect": "命中時、相手のぼうぎょを下げる。"
    },
    {
      "name": "ダストシュート",
      "type": "どく",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "一定確率でどく。"
    },
    {
      "name": "アームハンマー",
      "type": "かくとう",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "攻撃後、自分のすばやさが下がる。パンチ技。"
    },
    {
      "name": "もろはのずつき",
      "type": "いわ",
      "category": "physical",
      "power": 150,
      "aliases": [],
      "effect": "強い反動ダメージを受ける。"
    },
    {
      "name": "ぶちかまし",
      "type": "じめん",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "攻撃後、自分のぼうぎょ・とくぼうが下がる。"
    },
    {
      "name": "ねっぷう",
      "type": "ほのお",
      "category": "special",
      "power": 95,
      "aliases": [],
      "effect": "相手全体攻撃。一定確率でやけど。"
    },
    {
      "name": "10まんばりき",
      "type": "じめん",
      "category": "physical",
      "power": 95,
      "aliases": [
        "１０まんばりき"
      ],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "とびひざげり",
      "type": "かくとう",
      "category": "physical",
      "power": 130,
      "aliases": [],
      "effect": "外すか防がれると自分も大きな反動ダメージを受ける。"
    },
    {
      "name": "ウッドホーン",
      "type": "くさ",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "与えたダメージの半分を回復する。"
    },
    {
      "name": "ぼうふう",
      "type": "ひこう",
      "category": "special",
      "power": 110,
      "aliases": [],
      "effect": "一定確率でこんらん。雨で命中しやすく、晴れで命中しにくい。"
    },
    {
      "name": "ハイドロカノン",
      "type": "みず",
      "category": "special",
      "power": 150,
      "aliases": [],
      "effect": "高威力だが、次のターン動けない。"
    },
    {
      "name": "ハイドロポンプ",
      "type": "みず",
      "category": "special",
      "power": 110,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "はかいこうせん",
      "type": "ノーマル",
      "category": "special",
      "power": 150,
      "aliases": [],
      "effect": "高威力だが、次のターン動けない。"
    },
    {
      "name": "ハイパーボイス",
      "type": "ノーマル",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "相手全体を音で攻撃する。みがわりを無視する。"
    },
    {
      "name": "れいとうビーム",
      "type": "こおり",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率でこおり。"
    },
    {
      "name": "こおりのキバ",
      "type": "こおり",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "一定確率でこおり、またはひるみ。"
    },
    {
      "name": "アイスハンマー",
      "type": "こおり",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "攻撃後、自分のすばやさが下がる。パンチ技。"
    },
    {
      "name": "れいとうパンチ",
      "type": "こおり",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "一定確率でこおり。パンチ技。"
    },
    {
      "name": "こおりのつぶて",
      "type": "こおり",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。"
    },
    {
      "name": "アイススピナー",
      "type": "こおり",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "フィールド状態を解除する。"
    },
    {
      "name": "つららおとし",
      "type": "こおり",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "つららばり",
      "type": "こおり",
      "category": "physical",
      "power": 25,
      "aliases": [],
      "effect": "2〜5回連続で攻撃する。"
    },
    {
      "name": "こごえるかぜ",
      "type": "こおり",
      "category": "special",
      "power": 55,
      "aliases": [],
      "effect": "相手全体のすばやさを下げる。"
    },
    {
      "name": "ひゃっきやこう",
      "type": "ゴースト",
      "category": "special",
      "power": 65,
      "aliases": [],
      "effect": "状態異常の相手には威力が2倍。30%で相手をやけどにする。"
    },
    {
      "name": "れんごく",
      "type": "ほのお",
      "category": "special",
      "power": 100,
      "aliases": [],
      "effect": "命中時、相手をやけどにする。"
    },
    {
      "name": "まとわりつく",
      "type": "むし",
      "category": "special",
      "power": 20,
      "aliases": [],
      "effect": "数ターン拘束し、継続ダメージを与える。"
    },
    {
      "name": "アイアンヘッド",
      "type": "はがね",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "アイアンテール",
      "type": "はがね",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "一定確率で相手のぼうぎょを下げる。"
    },
    {
      "name": "ツタこんぼう",
      "type": "くさ",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "急所に当たりやすい。オーガポンの姿でタイプが変わる。"
    },
    {
      "name": "ジェットパンチ",
      "type": "みず",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。パンチ技。"
    },
    {
      "name": "はたきおとす",
      "type": "あく",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "相手が落とせる持ち物を持っていれば威力が1.5倍になり、その持ち物を落とす。"
    },
    {
      "name": "ドゲザン",
      "type": "あく",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "必中扱いの攻撃。"
    },
    {
      "name": "うっぷんばらし",
      "type": "あく",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "そのターンに能力を下げられていると威力が2倍。"
    },
    {
      "name": "とっておき",
      "type": "ノーマル",
      "category": "physical",
      "power": 140,
      "aliases": [],
      "effect": "他の技をすべて使ってからでないと成功しない。"
    },
    {
      "name": "おはかまいり",
      "type": "ゴースト",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "それまでに味方がひんしになった回数×50を威力に加える。"
    },
    {
      "name": "ふんえん",
      "type": "ほのお",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "周囲全体攻撃。一定確率でやけど。"
    },
    {
      "name": "リーフブレード",
      "type": "くさ",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "急所に当たりやすい。"
    },
    {
      "name": "リーフストーム",
      "type": "くさ",
      "category": "special",
      "power": 130,
      "aliases": [],
      "effect": "攻撃後、自分のとくこうが大きく下がる。"
    },
    {
      "name": "きゅうけつ",
      "type": "むし",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "与えたダメージの半分を回復する。"
    },
    {
      "name": "はめつのひかり",
      "type": "フェアリー",
      "category": "special",
      "power": 140,
      "aliases": [],
      "effect": "与えたダメージの半分を反動で受ける。"
    },
    {
      "name": "アクアブレイク",
      "type": "みず",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "一定確率で相手のぼうぎょを下げる。"
    },
    {
      "name": "ローキック",
      "type": "かくとう",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "命中時、相手のすばやさを下げる。"
    },
    {
      "name": "ルミナコリジョン",
      "type": "エスパー",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "相手の特防を2段階下げる。"
    },
    {
      "name": "とびかかる",
      "type": "むし",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "命中時、相手のこうげきを下げる。"
    },
    {
      "name": "マッハパンチ",
      "type": "かくとう",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。パンチ技。"
    },
    {
      "name": "シャカシャカほう",
      "type": "くさ",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "相手全体を攻撃し、与えたダメージの半分を回復する。20%で相手をやけどにする。"
    },
    {
      "name": "メガトンキック",
      "type": "ノーマル",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "通常攻撃。命中は不安定。"
    },
    {
      "name": "メガホーン",
      "type": "むし",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "通常攻撃。高威力のむし物理技。"
    },
    {
      "name": "メテオビーム",
      "type": "いわ",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "1ターン目にとくこうを上げ、2ターン目に攻撃。"
    },
    {
      "name": "コメットパンチ",
      "type": "はがね",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "一定確率で自分のこうげきが上がる。パンチ技。"
    },
    {
      "name": "ミストバースト",
      "type": "フェアリー",
      "category": "special",
      "power": 100,
      "aliases": [],
      "effect": "使用後、自分はひんし。ミストフィールド下で威力上昇。"
    },
    {
      "name": "ムーンフォース",
      "type": "フェアリー",
      "category": "special",
      "power": 95,
      "aliases": [],
      "effect": "一定確率で相手のとくこうを下げる。"
    },
    {
      "name": "キラースピン",
      "type": "どく",
      "category": "physical",
      "power": 30,
      "aliases": [],
      "effect": "相手全体をどくにする。自分の拘束ややどりぎのタネ、味方の場の設置技も解除する。"
    },
    {
      "name": "ひょうざんおろし",
      "type": "こおり",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "マッドショット",
      "type": "じめん",
      "category": "special",
      "power": 55,
      "aliases": [],
      "effect": "命中時、相手のすばやさを下げる。"
    },
    {
      "name": "どろかけ",
      "type": "じめん",
      "category": "special",
      "power": 20,
      "aliases": [],
      "effect": "命中時、相手の命中率を下げる。"
    },
    {
      "name": "だくりゅう",
      "type": "みず",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "相手全体攻撃。一定確率で命中率を下げる。"
    },
    {
      "name": "マジカルフレイム",
      "type": "ほのお",
      "category": "special",
      "power": 75,
      "aliases": [],
      "effect": "命中時、相手のとくこうを下げる。"
    },
    {
      "name": "ナイトバースト",
      "type": "あく",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率で相手の命中率を下げる。"
    },
    {
      "name": "ほっぺすりすり",
      "type": "でんき",
      "category": "physical",
      "power": 20,
      "aliases": [],
      "effect": "命中時、相手をまひにする。"
    },
    {
      "name": "げきりん",
      "type": "ドラゴン",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "2〜3ターン連続攻撃後、こんらんする。"
    },
    {
      "name": "オーバーヒート",
      "type": "ほのお",
      "category": "special",
      "power": 130,
      "aliases": [],
      "effect": "攻撃後、自分のとくこうが大きく下がる。"
    },
    {
      "name": "パラボラチャージ",
      "type": "でんき",
      "category": "special",
      "power": 65,
      "aliases": [],
      "effect": "自分以外の全員を攻撃し、与えたダメージの半分を回復する。"
    },
    {
      "name": "しっぺがえし",
      "type": "あく",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "後攻で攻撃すると威力が上がる。"
    },
    {
      "name": "はなふぶき",
      "type": "くさ",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "自分以外の全員を攻撃する。ダブルでは味方も巻き込む。"
    },
    {
      "name": "はなびらのまい",
      "type": "くさ",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "2〜3ターン連続攻撃後、こんらんする。"
    },
    {
      "name": "ゴーストダイブ",
      "type": "ゴースト",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "1ターン目に消え、2ターン目に攻撃。まもる系を一部貫通。"
    },
    {
      "name": "ミサイルばり",
      "type": "むし",
      "category": "physical",
      "power": 25,
      "aliases": [],
      "effect": "2〜5回連続で攻撃する。"
    },
    {
      "name": "じゃれつく",
      "type": "フェアリー",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "一定確率で相手のこうげきを下げる。"
    },
    {
      "name": "ついばむ",
      "type": "ひこう",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "相手のきのみを奪い、その場で食べる。"
    },
    {
      "name": "どくどくのキバ",
      "type": "どく",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "一定確率で相手をもうどくにする。"
    },
    {
      "name": "どくづき",
      "type": "どく",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "一定確率でどく。"
    },
    {
      "name": "かふんだんご",
      "type": "むし",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "相手なら攻撃し、味方なら最大HPの半分を回復させる。"
    },
    {
      "name": "ポルターガイスト",
      "type": "ゴースト",
      "category": "physical",
      "power": 110,
      "aliases": [],
      "effect": "相手が持ち物を持っている時に成功する。"
    },
    {
      "name": "ネズミざん",
      "type": "ノーマル",
      "category": "physical",
      "power": 20,
      "aliases": [],
      "effect": "最大10回まで連続攻撃する。"
    },
    {
      "name": "とびつく",
      "type": "むし",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "命中時、相手のすばやさを下げる。"
    },
    {
      "name": "はたく",
      "type": "ノーマル",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": ""
    },
    {
      "name": "パワージェム",
      "type": "いわ",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "つけあがる",
      "type": "あく",
      "category": "physical",
      "power": 20,
      "aliases": [],
      "effect": "自分の能力上昇が多いほど威力が上がる。"
    },
    {
      "name": "パワーウィップ",
      "type": "くさ",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "サイコキネシス",
      "type": "エスパー",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率で相手のとくぼうを下げる。"
    },
    {
      "name": "サイコファング",
      "type": "エスパー",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "リフレクター・ひかりのかべ・オーロラベールを壊す。"
    },
    {
      "name": "サイコノイズ",
      "type": "エスパー",
      "category": "special",
      "power": 75,
      "aliases": [],
      "effect": "相手を数ターン回復できない状態にする。音技。"
    },
    {
      "name": "サイコカッター",
      "type": "エスパー",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "急所に当たりやすい。"
    },
    {
      "name": "バリアーラッシュ",
      "type": "エスパー",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "命中後、自分のぼうぎょが上がる。"
    },
    {
      "name": "サイコショック",
      "type": "エスパー",
      "category": "special",
      "power": 80,
      "aliases": [],
      "special_rule": "physical_defense",
      "effect": "相手のぼうぎょでダメージ計算する特殊技。"
    },
    {
      "name": "でんこうせっか",
      "type": "ノーマル",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。"
    },
    {
      "name": "レイジングブル",
      "type": "ノーマル",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "壁技を破壊する。ケンタロスの姿でタイプが変わる。"
    },
    {
      "name": "だいふんげき",
      "type": "ほのお",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "2〜3ターン連続攻撃後、こんらんする。"
    },
    {
      "name": "こうそくスピン",
      "type": "ノーマル",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "拘束技・設置技を解除し、自分のすばやさが上がる。"
    },
    {
      "name": "シェルブレード",
      "type": "みず",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "一定確率で相手のぼうぎょを下げる。"
    },
    {
      "name": "ライジングボルト",
      "type": "でんき",
      "category": "special",
      "power": 70,
      "aliases": [],
      "effect": "相手がエレキフィールド上にいると威力が2倍。"
    },
    {
      "name": "ロックブラスト",
      "type": "いわ",
      "category": "physical",
      "power": 25,
      "aliases": [],
      "effect": "2〜5回連続で攻撃する。"
    },
    {
      "name": "いわなだれ",
      "type": "いわ",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "命中率95%。相手全体を攻撃し、20%でひるませる。",
      "accuracy": 95
    },
    {
      "name": "がんせきふうじ",
      "type": "いわ",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "命中時、相手のすばやさを下げる。"
    },
    {
      "name": "がんせきほう",
      "type": "いわ",
      "category": "physical",
      "power": 150,
      "aliases": [],
      "effect": "高威力だが、次のターン動けない。"
    },
    {
      "name": "りんしょう",
      "type": "ノーマル",
      "category": "special",
      "power": 60,
      "aliases": [],
      "effect": "同じターンに続けて使うと、後続は素早さに関係なく直後に攻撃し、威力も2倍になる。音技。"
    },
    {
      "name": "せいなるつるぎ",
      "type": "かくとう",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "相手の能力ランク変化を無視して攻撃する。"
    },
    {
      "name": "しおづけ",
      "type": "いわ",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "毎ターン相手の最大HPの1/16を削る。みず・はがねタイプには1/8。"
    },
    {
      "name": "すなじごく",
      "type": "じめん",
      "category": "physical",
      "power": 35,
      "aliases": [],
      "effect": "数ターン拘束し、継続ダメージを与える。"
    },
    {
      "name": "ねっとう",
      "type": "みず",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "30%で相手をやけどにする。自分と相手のこおり状態を治す。"
    },
    {
      "name": "スケイルショット",
      "type": "ドラゴン",
      "category": "physical",
      "power": 25,
      "aliases": [],
      "effect": "2〜5回攻撃後、すばやさが上がりぼうぎょが下がる。"
    },
    {
      "name": "ねっさのだいち",
      "type": "じめん",
      "category": "special",
      "power": 70,
      "aliases": [],
      "effect": "30%で相手をやけどにする。自分のこおり状態を治す。"
    },
    {
      "name": "タネばくだん",
      "type": "くさ",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "じばく",
      "type": "ノーマル",
      "category": "physical",
      "power": 200,
      "aliases": [],
      "effect": "使用後、自分はひんしになる。高威力全体攻撃。"
    },
    {
      "name": "シャドーボール",
      "type": "ゴースト",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で相手のとくぼうを下げる。"
    },
    {
      "name": "シャドークロー",
      "type": "ゴースト",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "急所に当たりやすい切り技。"
    },
    {
      "name": "シャドーパンチ",
      "type": "ゴースト",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "必中のパンチ技。"
    },
    {
      "name": "かげうち",
      "type": "ゴースト",
      "category": "physical",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい。"
    },
    {
      "name": "シェルアームズ",
      "type": "どく",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "物理・特殊のうち通りやすい側で攻撃することがある。一定確率でどく。"
    },
    {
      "name": "はいよるいちげき",
      "type": "むし",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "命中時、相手のとくこうを下げる。"
    },
    {
      "name": "ゴッドバード",
      "type": "ひこう",
      "category": "physical",
      "power": 140,
      "aliases": [],
      "effect": "1ターン目にため、2ターン目に攻撃。急所・ひるみ要素あり。"
    },
    {
      "name": "ヘドロばくだん",
      "type": "どく",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "一定確率でどく。"
    },
    {
      "name": "ヘドロウェーブ",
      "type": "どく",
      "category": "special",
      "power": 95,
      "aliases": [],
      "effect": "周囲全体攻撃。一定確率でどく。"
    },
    {
      "name": "うちおとす",
      "type": "いわ",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "ひこう・ふゆう等を地面に落とし、じめん技を当てやすくする。"
    },
    {
      "name": "スマートホーン",
      "type": "はがね",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "必中技。"
    },
    {
      "name": "トラバサミ",
      "type": "はがね",
      "category": "physical",
      "power": 35,
      "aliases": [],
      "effect": "数ターン拘束し、継続ダメージを与える。"
    },
    {
      "name": "バークアウト",
      "type": "あく",
      "category": "special",
      "power": 55,
      "aliases": [],
      "effect": "相手全体のとくこうを下げる。音技。"
    },
    {
      "name": "いびき",
      "type": "ノーマル",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "眠っているときだけ使える音技。30%で相手をひるませる。"
    },
    {
      "name": "ソーラービーム",
      "type": "くさ",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "通常は1ターンためる。晴れなら即攻撃。"
    },
    {
      "name": "ソーラーブレード",
      "type": "くさ",
      "category": "physical",
      "power": 125,
      "aliases": [],
      "effect": "通常は1ターンためる。晴れなら即攻撃。"
    },
    {
      "name": "うたかたのアリア",
      "type": "みず",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "音技。対象のやけどを治す。"
    },
    {
      "name": "かげぬい",
      "type": "ゴースト",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "自分が場にいる間、相手は交代できない。ゴーストタイプは拘束されない。"
    },
    {
      "name": "てっていこうせん",
      "type": "はがね",
      "category": "special",
      "power": 140,
      "aliases": [],
      "effect": "自分のHPを大きく削る高威力技。"
    },
    {
      "name": "アイアンローラー",
      "type": "はがね",
      "category": "physical",
      "power": 130,
      "aliases": [],
      "effect": "フィールドを解除する。フィールドがないと失敗。"
    },
    {
      "name": "はがねのつばさ",
      "type": "はがね",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "命中率100%。10%で自分の防御が1段階上がる。",
      "accuracy": 100
    },
    {
      "name": "じだんだ",
      "type": "じめん",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "直前の技が失敗していると威力が2倍。"
    },
    {
      "name": "がんせきアックス",
      "type": "いわ",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "相手の場にステルスロックを設置する。"
    },
    {
      "name": "ストーンエッジ",
      "type": "いわ",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "急所に当たりやすい。"
    },
    {
      "name": "アシストパワー",
      "type": "エスパー",
      "category": "special",
      "power": 20,
      "aliases": [],
      "effect": "自分の能力上昇が多いほど威力が上がる。"
    },
    {
      "name": "やまあらし",
      "type": "かくとう",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "必ず急所に当たる。",
      "special_rule": "always_crit"
    },
    {
      "name": "むしのていこう",
      "type": "むし",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "相手全体のとくこうを下げる。"
    },
    {
      "name": "ふいうち",
      "type": "あく",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "相手が攻撃技を選んだ時に先制して成功する。"
    },
    {
      "name": "サンダーダイブ",
      "type": "でんき",
      "category": "physical",
      "power": 100,
      "aliases": [],
      "effect": "外すか防がれると最大HPの半分を失う。ちいさくなるを使った相手には必中で威力が2倍。"
    },
    {
      "name": "ばかぢから",
      "type": "かくとう",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "攻撃後、自分のこうげき・ぼうぎょが下がる。"
    },
    {
      "name": "なみのり",
      "type": "みず",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "自分以外の全員を攻撃する。ダブルでは味方も巻き込む。水中の相手には威力が2倍。"
    },
    {
      "name": "みずあめボム",
      "type": "くさ",
      "category": "special",
      "power": 60,
      "aliases": [],
      "effect": "3ターン、ターンの終わりに相手の素早さを1段階ずつ下げる。"
    },
    {
      "name": "タキオンカッター",
      "type": "はがね",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "2回攻撃。必中扱い。"
    },
    {
      "name": "スイープビンタ",
      "type": "ノーマル",
      "category": "physical",
      "power": 25,
      "aliases": [],
      "effect": "2〜5回連続で攻撃する。"
    },
    {
      "name": "やけっぱち",
      "type": "ほのお",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "前のターンに行動できなかったり、技が外れたり失敗したりすると威力が2倍。"
    },
    {
      "name": "テラクラスター",
      "type": "ノーマル",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "テラスタル時にタイプが変わり、攻撃・特攻の高い方で計算。"
    },
    {
      "name": "だいちのはどう",
      "type": "ノーマル",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "フィールドに応じてタイプと威力が変わる。"
    },
    {
      "name": "どろぼう",
      "type": "あく",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "相手の持ち物を奪うことがある。"
    },
    {
      "name": "あばれる",
      "type": "ノーマル",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "2〜3ターン連続攻撃後、こんらんする。"
    },
    {
      "name": "じごくづき",
      "type": "あく",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "相手の音技を2ターン封じる。"
    },
    {
      "name": "かみなり",
      "type": "でんき",
      "category": "special",
      "power": 110,
      "aliases": [],
      "effect": "一定確率でまひ。雨で命中しやすく、晴れで命中しにくい。"
    },
    {
      "name": "かみなりのキバ",
      "type": "でんき",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "一定確率でまひ、またはひるみ。"
    },
    {
      "name": "かみなりパンチ",
      "type": "でんき",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "一定確率でまひ。パンチ技。"
    },
    {
      "name": "10まんボルト",
      "type": "でんき",
      "category": "special",
      "power": 90,
      "aliases": [
        "１０まんボルト"
      ],
      "effect": "一定確率でまひ。"
    },
    {
      "name": "フレアソング",
      "type": "ほのお",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "攻撃後、自分のとくこうが上がる。音技。"
    },
    {
      "name": "くさわけ",
      "type": "くさ",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "攻撃後、自分のすばやさが上がる。"
    },
    {
      "name": "トライアタック",
      "type": "ノーマル",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "一定確率でまひ・やけど・こおりのいずれかにする。"
    },
    {
      "name": "3ぼんのや",
      "type": "かくとう",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "急所に当たりやすく、50%で防御を1段階下げ、30%でひるませる。"
    },
    {
      "name": "トリプルアクセル",
      "type": "こおり",
      "category": "physical",
      "power": 20,
      "aliases": [],
      "effect": "最大3回連続で攻撃し、当たるたび威力が上がる。"
    },
    {
      "name": "トロピカルキック",
      "type": "くさ",
      "category": "physical",
      "power": 85,
      "aliases": [],
      "effect": "命中時、相手のこうげきを下げる。"
    },
    {
      "name": "ツインビーム",
      "type": "エスパー",
      "category": "special",
      "power": 40,
      "aliases": [],
      "effect": "2回連続で攻撃する。"
    },
    {
      "name": "とんぼがえり",
      "type": "むし",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "攻撃後、手持ちに戻る。"
    },
    {
      "name": "はやてがえし",
      "type": "かくとう",
      "category": "physical",
      "power": 65,
      "aliases": [],
      "effect": "優先度+3。先制技を出そうとする相手を攻撃し、ひるませる。それ以外は失敗する。"
    },
    {
      "name": "さわぐ",
      "type": "ノーマル",
      "category": "special",
      "power": 90,
      "aliases": [],
      "effect": "3ターン攻撃を続ける音技。この間、場のポケモンは眠れない。"
    },
    {
      "name": "しんくうは",
      "type": "かくとう",
      "category": "special",
      "power": 40,
      "aliases": [],
      "effect": "優先度+1で先制しやすい特殊技。"
    },
    {
      "name": "ベノムショック",
      "type": "どく",
      "category": "special",
      "power": 65,
      "aliases": [],
      "effect": "相手がどく状態なら威力が2倍。"
    },
    {
      "name": "ボルトチェンジ",
      "type": "でんき",
      "category": "special",
      "power": 70,
      "aliases": [],
      "effect": "攻撃後、手持ちに戻る。"
    },
    {
      "name": "ボルテッカー",
      "type": "でんき",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "反動ダメージあり。一定確率でまひ。"
    },
    {
      "name": "みずのはどう",
      "type": "みず",
      "category": "special",
      "power": 60,
      "aliases": [],
      "effect": "一定確率でこんらん。波動技。"
    },
    {
      "name": "みずしゅりけん",
      "type": "みず",
      "category": "special",
      "power": 15,
      "aliases": [],
      "effect": "優先度+1。2〜5回連続で攻撃する。"
    },
    {
      "name": "しおふき",
      "type": "みず",
      "category": "special",
      "power": 150,
      "aliases": [],
      "effect": "自分のHPが多いほど威力が高い。"
    },
    {
      "name": "たきのぼり",
      "type": "みず",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "一定確率で相手をひるませる。"
    },
    {
      "name": "ウェーブタックル",
      "type": "みず",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "与えたダメージの一部を反動で受ける。"
    },
    {
      "name": "ウェザーボール",
      "type": "ノーマル",
      "category": "special",
      "power": 50,
      "aliases": [],
      "effect": "天気でタイプが変わり、天気下で威力が上がる。"
    },
    {
      "name": "うずしお",
      "type": "みず",
      "category": "special",
      "power": 35,
      "aliases": [],
      "effect": "数ターン拘束し、継続ダメージを与える。"
    },
    {
      "name": "ワイルドボルト",
      "type": "でんき",
      "category": "physical",
      "power": 90,
      "aliases": [],
      "effect": "与えたダメージの一部を反動で受ける。"
    },
    {
      "name": "ウッドハンマー",
      "type": "くさ",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "与えたダメージの一部を反動で受ける。"
    },
    {
      "name": "まきつく",
      "type": "ノーマル",
      "category": "physical",
      "power": 15,
      "aliases": [],
      "effect": "数ターン拘束し、継続ダメージを与える。"
    },
    {
      "name": "シザークロス",
      "type": "むし",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "追加効果のない攻撃技。"
    },
    {
      "name": "でんじほう",
      "type": "でんき",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "命中時、相手をまひにする。"
    },
    {
      "name": "しねんのずつき",
      "type": "エスパー",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "20%で相手をひるませる。"
    },
    {
      "name": "アクアリング",
      "type": "みず",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "毎ターン、自分の最大HPの1/16を回復する。"
    },
    {
      "name": "あくび",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手が交代せずにいると、次のターンの終わりに眠る。"
    },
    {
      "name": "あさのひざし",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの1/2を回復する。晴れでは2/3、他の天候では1/4。"
    },
    {
      "name": "あまいかおり",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手全体の回避率を2段階下げる。"
    },
    {
      "name": "あまえる",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の攻撃を2段階下げる。"
    },
    {
      "name": "あまごい",
      "type": "みず",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、天気を雨にする。"
    },
    {
      "name": "あやしいひかり",
      "type": "ゴースト",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手をこんらんさせる。"
    },
    {
      "name": "アロマミスト",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "味方の特防を1段階上げる。"
    },
    {
      "name": "アンコール",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "3ターン、対象が直前に使った技を繰り返させる。PPが尽きると解除される。"
    },
    {
      "name": "いえき",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の特性の働きを抑える。"
    },
    {
      "name": "いかりのこな",
      "type": "むし",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "優先度+2。相手の単体技を自分に引きつける。くさタイプなど粉が効かない相手には無効。"
    },
    {
      "name": "いたみわけ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と相手の残りHPを平均する。"
    },
    {
      "name": "いちゃもん",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "同じ技を連続では使えないようにする。"
    },
    {
      "name": "いとをはく",
      "type": "むし",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手全体の素早さを2段階下げる。"
    },
    {
      "name": "いのちのしずく",
      "type": "みず",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と味方がそれぞれ最大HPの1/4を回復する。"
    },
    {
      "name": "いばる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の攻撃を2段階上げ、こんらんさせる。"
    },
    {
      "name": "いやしのすず",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "控えを含め、自分のチーム全員の状態異常を治す音技。"
    },
    {
      "name": "いやしのねがい",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分がひんしになる代わりに、後続の味方のHPと状態異常を全回復する。"
    },
    {
      "name": "いやしのはどう",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の最大HPの半分を回復させる。"
    },
    {
      "name": "いやなおと",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": 100,
      "pp": null,
      "effect": "命中率100%。音で相手の防御を2段階下げる。"
    },
    {
      "name": "うそなき",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の特防を2段階下げる。"
    },
    {
      "name": "うたう",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "音で相手を眠らせる。"
    },
    {
      "name": "うらみ",
      "type": "ゴースト",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手が直前に使った技のPPを4減らす。"
    },
    {
      "name": "エレキフィールド",
      "type": "でんき",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、地面にいるポケモンは眠らなくなり、でんき技の威力も1.3倍になる。"
    },
    {
      "name": "おいかぜ",
      "type": "ひこう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "4ターン、自分と味方の素早さを2倍にする。"
    },
    {
      "name": "おかたづけ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "両陣の設置技やみがわりを取り除き、自分の攻撃・素早さを1段階ずつ上げる。"
    },
    {
      "name": "おきみやげ",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分をひんしにして、相手の攻撃・特攻を2段階ずつ下げる。"
    },
    {
      "name": "おさきにどうぞ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の行動順を自分のすぐ後にする。"
    },
    {
      "name": "おたけび",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "音で相手の攻撃・特攻を1段階ずつ下げる。"
    },
    {
      "name": "おだてる",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の特攻を1段階上げ、こんらんさせる。"
    },
    {
      "name": "おちゃかい",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "場にいる全員に、持っているきのみを食べさせる。"
    },
    {
      "name": "おにび",
      "type": "ほのお",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手をやけどにする。"
    },
    {
      "name": "オーロラベール",
      "type": "こおり",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "雪のときに使える。5ターン、味方が受ける物理・特殊の両方のダメージを軽減する。"
    },
    {
      "name": "かいでんぱ",
      "type": "でんき",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の特攻を2段階下げる。"
    },
    {
      "name": "かげぶんしん",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の回避率が1段階上がる。"
    },
    {
      "name": "かなしばり",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "4ターン、相手が直前に使った技を封じる。"
    },
    {
      "name": "からをやぶる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の防御・特防を1段階ずつ下げ、攻撃・特攻・素早さを2段階ずつ上げる。"
    },
    {
      "name": "ガードシェア",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の防御・特防の値をそれぞれ平均する。"
    },
    {
      "name": "ガードスワップ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の防御・特防のランク変化を交換する。"
    },
    {
      "name": "きあいだめ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の急所ランクを2段階上げる。"
    },
    {
      "name": "きりばらい",
      "type": "ひこう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の回避率を1段階下げ、壁や設置技、フィールドなどを取り除く。"
    },
    {
      "name": "キングシールド",
      "type": "はがね",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "攻撃技を防ぎ、接触した相手の攻撃を1段階下げる。ギルガルドはシールドフォルムになる。"
    },
    {
      "name": "きんぞくおん",
      "type": "はがね",
      "category": "status",
      "power": null,
      "accuracy": 100,
      "pp": null,
      "effect": "命中率100%。音で相手の特防を2段階下げる。"
    },
    {
      "name": "くすぐる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の攻撃・防御を1段階ずつ下げる。"
    },
    {
      "name": "グラスフィールド",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、地面にいるポケモンは毎ターン最大HPの1/16を回復し、くさ技の威力が1.3倍になる。じしんなども軽減する。"
    },
    {
      "name": "くろいきり",
      "type": "こおり",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "場にいる全員の能力ランクを元に戻す。"
    },
    {
      "name": "くろいまなざし",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の交代を封じる。ゴーストタイプには無効。"
    },
    {
      "name": "こうごうせい",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの1/2を回復する。晴れでは2/3、他の天候では1/4。"
    },
    {
      "name": "こうそくいどう",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の素早さが2段階上がる。"
    },
    {
      "name": "コスモパワー",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の防御・特防が1段階ずつ上がる。"
    },
    {
      "name": "コットンガード",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の防御が3段階上がる。"
    },
    {
      "name": "このゆびとまれ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "優先度+2。そのターン、相手の単体技を自分に引きつける。"
    },
    {
      "name": "こらえる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "このターン、攻撃で倒される場合もHPが1残る。連続使用で成功しにくくなる。"
    },
    {
      "name": "こわいかお",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の素早さを2段階下げる。"
    },
    {
      "name": "コーチング",
      "type": "かくとう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分以外の味方の攻撃・防御を1段階ずつ上げる。"
    },
    {
      "name": "サイコフィールド",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、地面にいるポケモンは相手の先制技を受けず、エスパー技の威力が1.3倍になる。"
    },
    {
      "name": "サイドチェンジ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "優先度+2。味方と立ち位置を交換する。連続使用で成功しにくくなる。"
    },
    {
      "name": "さいはい",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象が最後に使った技をもう一度使わせる。"
    },
    {
      "name": "さいみんじゅつ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手を眠らせる。"
    },
    {
      "name": "さきおくり",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の行動をそのターンの最後に回す。"
    },
    {
      "name": "さむいギャグ",
      "type": "こおり",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン天気を雪にし、控えと交代する。"
    },
    {
      "name": "じこあんじ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の能力ランクの変化を自分にコピーする。"
    },
    {
      "name": "じこさいせい",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの半分を回復する。"
    },
    {
      "name": "しっぽきり",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの半分を使ってみがわりを出し、それを残して味方と交代する。"
    },
    {
      "name": "じばそうさ",
      "type": "でんき",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "特性がプラスまたはマイナスの自分や味方の防御・特防が1段階ずつ上がる。"
    },
    {
      "name": "しびれごな",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "粉で相手をまひさせる。でんき・くさタイプなどには無効。"
    },
    {
      "name": "じゅうでん",
      "type": "でんき",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "特防が1段階上がり、次に使うでんき技の威力が2倍になる。"
    },
    {
      "name": "じゅうりょく",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、技が当たりやすくなり、浮いている相手にもじめん技が届く。"
    },
    {
      "name": "しんぴのまもり",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、自分と味方を状態異常から守る。"
    },
    {
      "name": "シンプルビーム",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の特性を「たんじゅん」に変える。"
    },
    {
      "name": "スキルスワップ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の特性を交換する。"
    },
    {
      "name": "すてゼリフ",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の攻撃・特攻を1段階ずつ下げて交代する音技。"
    },
    {
      "name": "ステルスロック",
      "type": "いわ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の場に岩を設置する。交代で出てくるたびに、いわタイプとの相性に応じたダメージを与える。"
    },
    {
      "name": "すなあらし",
      "type": "いわ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、天気を砂嵐にする。"
    },
    {
      "name": "スピードスワップ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の素早さの値を交換する。"
    },
    {
      "name": "すりかえ",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の持ち物を交換する。"
    },
    {
      "name": "せいちょう",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の攻撃・特攻が1段階ずつ上がる。晴れのときは2段階ずつ上がる。"
    },
    {
      "name": "そうでん",
      "type": "でんき",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象がこのターンに出す技をでんきタイプに変える。行動前に当てる必要がある。"
    },
    {
      "name": "ソウルビート",
      "type": "ドラゴン",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの1/3を使い、攻撃・防御・特攻・特防・素早さを1段階ずつ上げる。"
    },
    {
      "name": "たくわえる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "防御・特防を1段階ずつ上げ、「はきだす」「のみこむ」のために蓄える。3回まで。"
    },
    {
      "name": "たてこもる",
      "type": "はがね",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の防御が2段階上がる。"
    },
    {
      "name": "ちいさくなる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "回避率が2段階上がる。一部の技にはかえって弱くなる。"
    },
    {
      "name": "ちからをすいとる",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の攻撃の値だけ自分のHPを回復し、対象の攻撃を1段階下げる。"
    },
    {
      "name": "ちょうのまい",
      "type": "むし",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の特攻・特防・素早さが1段階ずつ上がる。"
    },
    {
      "name": "ちょうはつ",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "3ターン、相手の変化技を封じる。"
    },
    {
      "name": "つきのひかり",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの1/2を回復する。晴れでは2/3、他の天候では1/4。"
    },
    {
      "name": "つぶらなひとみ",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "優先度+1。相手の攻撃を1段階下げる。"
    },
    {
      "name": "つぼをつく",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分か味方の能力をランダムに1つ選び、2段階上げる。命中率・回避率も対象。"
    },
    {
      "name": "つるぎのまい",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の攻撃が2段階上がる。"
    },
    {
      "name": "てだすけ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "優先度+5。このターンの味方の技の威力を1.5倍にする。"
    },
    {
      "name": "てっぺき",
      "type": "はがね",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の防御が2段階上がる。"
    },
    {
      "name": "てんしのキッス",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手をこんらんさせる。"
    },
    {
      "name": "とおせんぼう",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の交代を封じる。ゴーストタイプには無効。"
    },
    {
      "name": "とおぼえ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と味方の攻撃を1段階上げる音技。"
    },
    {
      "name": "とぐろをまく",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の攻撃・防御・命中率が1段階ずつ上がる。"
    },
    {
      "name": "とける",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の防御が2段階上がる。"
    },
    {
      "name": "デコレーション",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の攻撃・特攻を2段階ずつ上げる。"
    },
    {
      "name": "トリック",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の持ち物を交換する。"
    },
    {
      "name": "トリックルーム",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、同じ優先度では素早さの低い順に行動する。再使用で解除する。"
    },
    {
      "name": "でんじは",
      "type": "でんき",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手をまひさせる。じめんタイプには無効。"
    },
    {
      "name": "でんじふゆう",
      "type": "でんき",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、空中に浮いてじめん技などを避ける。"
    },
    {
      "name": "トーチカ",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の技を防ぎ、接触した相手をどくにする。連続使用で成功しにくくなる。"
    },
    {
      "name": "なかまづくり",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と同じ特性を対象に与える。"
    },
    {
      "name": "どくどく",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手をもうどくにする。どくタイプが使うと必中。"
    },
    {
      "name": "どくのいと",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手をどくにし、素早さを2段階下げる。"
    },
    {
      "name": "どくのこな",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "粉で相手をどくにする。くさタイプなどには無効。"
    },
    {
      "name": "どくびし",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の場に設置し、交代で出た地上のポケモンをどくにする。2回仕掛けるともうどくになる。"
    },
    {
      "name": "なまける",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの半分を回復する。"
    },
    {
      "name": "なみだめ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "まもるなどを無視し、対象の攻撃・特攻を1段階ずつ下げる。"
    },
    {
      "name": "なやみのタネ",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の特性を「ふみん」に変える。"
    },
    {
      "name": "ドラゴンエール",
      "type": "ドラゴン",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "味方の急所ランクを1段階上げる。ドラゴンタイプなら2段階上げる。"
    },
    {
      "name": "なりきり",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の特性を自分にコピーする。"
    },
    {
      "name": "ドわすれ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の特防が2段階上がる。"
    },
    {
      "name": "にほんばれ",
      "type": "ほのお",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、天気を晴れにする。"
    },
    {
      "name": "ニードルガード",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の技を防ぎ、接触した相手に最大HPの1/8のダメージを与える。連続使用で成功しにくくなる。"
    },
    {
      "name": "ねがいごと",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "次のターンの終わりに、自分と同じ位置にいるポケモンのHPを使用者の最大HPの半分だけ回復する。"
    },
    {
      "name": "ねごと",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "眠っている間に、自分の他の技をランダムに1つ使う。"
    },
    {
      "name": "ねばねばネット",
      "type": "むし",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の場に設置し、交代で出た地上のポケモンの素早さを1段階下げる。"
    },
    {
      "name": "のみこむ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "「たくわえる」1回で最大HPの1/4、2回で1/2、3回で全回復。蓄えがないと失敗する。"
    },
    {
      "name": "ねむりごな",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "粉で相手を眠らせる。くさタイプなどには無効。"
    },
    {
      "name": "ねむる",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "2ターン眠る代わりに、HPと状態異常を全回復する。"
    },
    {
      "name": "のろい",
      "type": "ゴースト",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "ゴーストタイプなら最大HPの半分を使い、毎ターン相手の最大HPの1/4を削る。それ以外なら素早さを1段階下げ、攻撃・防御を1段階ずつ上げる。"
    },
    {
      "name": "ねをはる",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "地面に根を張り、毎ターン最大HPの1/16を回復する。交代できなくなる。"
    },
    {
      "name": "バトンタッチ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "能力ランクやみがわりなどを控えに引き継いで交代する。"
    },
    {
      "name": "はねやすめ",
      "type": "ひこう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの半分を回復する。このターンはひこうタイプを失う。"
    },
    {
      "name": "ハバネロエキス",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の防御を2段階下げ、攻撃を2段階上げる。"
    },
    {
      "name": "はらだいこ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの半分を使い、攻撃ランクを最大まで上げる。"
    },
    {
      "name": "ハロウィン",
      "type": "ゴースト",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象にゴーストタイプを追加する。"
    },
    {
      "name": "パワーシェア",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の攻撃・特攻の値をそれぞれ平均する。"
    },
    {
      "name": "パワースワップ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分と対象の攻撃・特攻のランク変化を交換する。"
    },
    {
      "name": "パワートリック",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の攻撃と防御の値を入れ替える。"
    },
    {
      "name": "ひかりのかべ",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、自分と味方の受ける特殊ダメージを軽減する。"
    },
    {
      "name": "ビルドアップ",
      "type": "かくとう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の攻撃・防御が1段階ずつ上がる。"
    },
    {
      "name": "ファストガード",
      "type": "かくとう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "このターン、自分と味方を先制技から守る。"
    },
    {
      "name": "ふういん",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分が覚えている技を相手が使えなくなる。"
    },
    {
      "name": "フェアリーロック",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "次のターンの終わりまで、ゴーストタイプ以外の交代を封じる。"
    },
    {
      "name": "フェザーダンス",
      "type": "ひこう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の攻撃を2段階下げる。"
    },
    {
      "name": "ふきとばし",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手を控えのポケモンとランダムに交代させる。"
    },
    {
      "name": "ふしょくガス",
      "type": "どく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "場にいる自分以外のポケモンの道具を使えなくする。"
    },
    {
      "name": "フラフラダンス",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "場にいる自分以外のポケモンをこんらんさせる。"
    },
    {
      "name": "へびにらみ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手をまひさせる。"
    },
    {
      "name": "へんしん",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象の姿に変身し、HP以外の能力や技もコピーする。"
    },
    {
      "name": "ほえる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手を控えのポケモンとランダムに交代させる。"
    },
    {
      "name": "ほおばる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "持っているきのみを食べ、自分の防御を2段階上げる。"
    },
    {
      "name": "ほろびのうた",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "聞いたポケモンは3ターン後にひんしになる。交代すると効果が消える。"
    },
    {
      "name": "まきびし",
      "type": "じめん",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手の場に設置し、交代で出た地上のポケモンにダメージを与える。3回まで重ねられる。"
    },
    {
      "name": "マジックルーム",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、道具の効果をなくす。再使用で解除する。"
    },
    {
      "name": "まねっこ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "直前に場で使われた技を自分も使う。"
    },
    {
      "name": "まほうのこな",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象をエスパータイプに変える粉技。"
    },
    {
      "name": "まもる",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "優先度+4。このターン、相手の技から身を守る。連続使用で成功しにくくなる。"
    },
    {
      "name": "みがわり",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最大HPの1/4を使い、自分の代わりに技を受けるみがわりを出す。"
    },
    {
      "name": "みきり",
      "type": "かくとう",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "優先度+4。このターン、相手の技から身を守る。連続使用で成功しにくくなる。"
    },
    {
      "name": "ミストフィールド",
      "type": "フェアリー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、地面にいるポケモンは状態異常にならず、ドラゴン技のダメージも半減する。"
    },
    {
      "name": "みずびたし",
      "type": "みず",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象をみずタイプに変える。"
    },
    {
      "name": "みちづれ",
      "type": "ゴースト",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "次に自分が行動するまでに相手の攻撃で倒れると、その相手もひんしになる。連続では使えない。"
    },
    {
      "name": "ミラータイプ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分のタイプを対象と同じにする。"
    },
    {
      "name": "めいそう",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の特攻・特防が1段階ずつ上がる。"
    },
    {
      "name": "メロメロ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "異性の相手をメロメロにし、行動を妨げる。"
    },
    {
      "name": "もりののろい",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "対象にくさタイプを追加する。"
    },
    {
      "name": "やどりぎのタネ",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "毎ターン相手の最大HPの1/8を吸収する。くさタイプには無効。"
    },
    {
      "name": "ゆきげしき",
      "type": "こおり",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、天気を雪にする。"
    },
    {
      "name": "リサイクル",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "最後に消費した持ち物を取り戻す。"
    },
    {
      "name": "リフレクター",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、自分と味方の受ける物理ダメージを軽減する。"
    },
    {
      "name": "りゅうのまい",
      "type": "ドラゴン",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の攻撃・素早さが1段階ずつ上がる。"
    },
    {
      "name": "ロックオン",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "次の攻撃が対象に必ず当たるようにする。"
    },
    {
      "name": "ロックカット",
      "type": "いわ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の素早さが2段階上がる。"
    },
    {
      "name": "ワイドガード",
      "type": "いわ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "このターン、自分と味方を複数対象の攻撃から守る。"
    },
    {
      "name": "わたほうし",
      "type": "くさ",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "相手全体の素早さを2段階下げる粉技。"
    },
    {
      "name": "わるだくみ",
      "type": "あく",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "自分の特攻が2段階上がる。"
    },
    {
      "name": "ワンダールーム",
      "type": "エスパー",
      "category": "status",
      "power": null,
      "accuracy": null,
      "pp": null,
      "effect": "5ターン、全員の防御と特防を入れ替える。再使用で解除する。"
    },
    {
      "name": "ハサミギロチン",
      "type": "ノーマル",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "命中すると一撃で相手を倒す。命中率30%。"
    },
    {
      "name": "つのドリル",
      "type": "ノーマル",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "命中すると一撃で相手を倒す。命中率30%。"
    },
    {
      "name": "けたぐり",
      "type": "かくとう",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "相手の体重に応じて威力が20〜120に変化。重いほど強い。"
    },
    {
      "name": "カウンター",
      "type": "かくとう",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "このターンに受けた物理ダメージの2倍を返す。"
    },
    {
      "name": "ちきゅうなげ",
      "type": "かくとう",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "自分のレベル分の固定ダメージ。ゴーストタイプには無効。"
    },
    {
      "name": "じわれ",
      "type": "じめん",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "命中すると一撃で相手を倒す。命中率30%。"
    },
    {
      "name": "ナイトヘッド",
      "type": "ゴースト",
      "category": "special",
      "power": null,
      "aliases": [],
      "effect": "自分のレベル分の固定ダメージ。ノーマルタイプには無効。"
    },
    {
      "name": "いかりのまえば",
      "type": "ノーマル",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "相手の残りHPの半分を削る。最低1ダメージ。"
    },
    {
      "name": "きりさく",
      "type": "ノーマル",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "急所に当たりやすい切り技。"
    },
    {
      "name": "じたばた",
      "type": "ノーマル",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "自分の残りHPの割合が低いほど強い。威力20〜200。"
    },
    {
      "name": "きしかいせい",
      "type": "かくとう",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "自分の残りHPの割合が低いほど強い。威力20〜200。"
    },
    {
      "name": "ミルクのみ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "自分または味方1体を対象に、最大HPの半分を回復する。"
    },
    {
      "name": "ミラーコート",
      "type": "エスパー",
      "category": "special",
      "power": null,
      "aliases": [],
      "effect": "このターンに受けた特殊ダメージの2倍を返す。"
    },
    {
      "name": "ふくろだたき",
      "type": "あく",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "ひんし・状態異常を除いた手持ちの数だけ攻撃する。威力は各ポケモンの攻撃に依存する。"
    },
    {
      "name": "はきだす",
      "type": "ノーマル",
      "category": "special",
      "power": null,
      "aliases": [],
      "effect": "「たくわえる」の回数×100の威力で攻撃する。蓄えがないと失敗する。"
    },
    {
      "name": "がむしゃら",
      "type": "ノーマル",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "相手の残りHPを自分と同じ値まで減らす。自分のHPが相手以上なら失敗する。"
    },
    {
      "name": "ぜったいれいど",
      "type": "こおり",
      "category": "special",
      "power": null,
      "aliases": [],
      "effect": "一撃必殺。こおりタイプには無効。使い手がこおりタイプなら命中率30%、それ以外は20%。"
    },
    {
      "name": "ジャイロボール",
      "type": "はがね",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "相手に比べて自分の素早さが低いほど強い。威力1〜150。"
    },
    {
      "name": "メタルバースト",
      "type": "はがね",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "このターンに受けた攻撃のダメージを1.5倍にして返す。"
    },
    {
      "name": "なげつける",
      "type": "あく",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "持ち物を消費して攻撃する。道具によって威力や追加効果が変わる。"
    },
    {
      "name": "つじぎり",
      "type": "あく",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "急所に当たりやすい切り技。"
    },
    {
      "name": "くさむすび",
      "type": "くさ",
      "category": "special",
      "power": null,
      "aliases": [],
      "effect": "相手の体重に応じて威力が20〜120に変化。重いほど強い。"
    },
    {
      "name": "ヘビーボンバー",
      "type": "はがね",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "自分に比べて相手が軽いほど強い。威力40〜120。ちいさくなるを使った相手には必中で威力が2倍。"
    },
    {
      "name": "エレキボール",
      "type": "でんき",
      "category": "special",
      "power": null,
      "aliases": [],
      "effect": "相手に比べて自分の素早さが高いほど強い。威力40〜150。"
    },
    {
      "name": "たたりめ",
      "type": "ゴースト",
      "category": "special",
      "power": 65,
      "aliases": [],
      "effect": "状態異常の相手には威力が2倍。"
    },
    {
      "name": "ギアチェンジ",
      "type": "はがね",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "自分の攻撃が1段階、素早さが2段階上がる。"
    },
    {
      "name": "いのちがけ",
      "type": "かくとう",
      "category": "special",
      "power": null,
      "aliases": [],
      "effect": "自分の残りHPと同じダメージを与え、自分はひんしになる。"
    },
    {
      "name": "ヒートスタンプ",
      "type": "ほのお",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "自分に比べて相手が軽いほど強い。威力40〜120。ちいさくなるを使った相手には必中で威力が2倍。"
    },
    {
      "name": "ひっくりかえす",
      "type": "あく",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "対象の能力ランクのプラスとマイナスを反転する。"
    },
    {
      "name": "びりびりちくちく",
      "type": "でんき",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "30%で相手をひるませる。"
    },
    {
      "name": "ねらいうち",
      "type": "みず",
      "category": "special",
      "power": 85,
      "aliases": [],
      "effect": "急所に当たりやすく、攻撃を引き寄せる技・特性を無視する。"
    },
    {
      "name": "くらいつく",
      "type": "あく",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "お互いに交代できなくなる。どちらかがゴーストタイプなら拘束しない。"
    },
    {
      "name": "はいすいのじん",
      "type": "かくとう",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "攻撃・防御・特攻・特防・素早さが1段階ずつ上がり、交代できなくなる。場に出るごとに1回まで。"
    },
    {
      "name": "たこがため",
      "type": "かくとう",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "相手の防御・特防を毎ターン1段階ずつ下げる。ゴーストタイプ以外は交代もできなくなる。"
    },
    {
      "name": "コートチェンジ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "双方の場の壁や設置技などを、残りターン数ごと入れ替える。"
    },
    {
      "name": "ドラムアタック",
      "type": "くさ",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "相手の素早さを1段階下げる。"
    },
    {
      "name": "かえんボール",
      "type": "ほのお",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "10%で相手をやけどにする。自分のこおり状態も治る。"
    },
    {
      "name": "オーバードライブ",
      "type": "でんき",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "相手全体を音で攻撃する。みがわりを無視する。"
    },
    {
      "name": "ソウルクラッシュ",
      "type": "フェアリー",
      "category": "physical",
      "power": 75,
      "aliases": [],
      "effect": "相手の特攻を1段階下げる。"
    },
    {
      "name": "スターアサルト",
      "type": "かくとう",
      "category": "physical",
      "power": 170,
      "aliases": [],
      "effect": "攻撃後、次のターンは動けない。"
    },
    {
      "name": "どくばりセンボン",
      "type": "どく",
      "category": "physical",
      "power": 60,
      "aliases": [],
      "effect": "50%で相手をどくにする。すでにどく・もうどくなら威力が2倍。"
    },
    {
      "name": "きょけんとつげき",
      "type": "ドラゴン",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "次の自分の行動まで、受ける攻撃が必中になり、被ダメージも2倍になる。"
    },
    {
      "name": "さいきのいのり",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "ひんしの味方1体を最大HPの半分で復活させる。"
    },
    {
      "name": "ゴールドラッシュ",
      "type": "はがね",
      "category": "special",
      "power": 120,
      "aliases": [],
      "effect": "相手全体を攻撃し、自分の特攻が2段階下がる。"
    },
    {
      "name": "ふんどのこぶし",
      "type": "ゴースト",
      "category": "physical",
      "power": 50,
      "aliases": [],
      "effect": "攻撃を受けるごとに威力が50ずつ上がる。上限350。交代すると元に戻る。"
    },
    {
      "name": "でんこうそうげき",
      "type": "でんき",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "攻撃後、自分のでんきタイプを失う。でんきタイプ以外が使うと失敗する。"
    },
    {
      "name": "ほうふく",
      "type": "あく",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "このターンに受けた攻撃のダメージを1.5倍にして返す。"
    },
    {
      "name": "アクアカッター",
      "type": "みず",
      "category": "physical",
      "power": 70,
      "aliases": [],
      "effect": "急所に当たりやすい切り技。"
    },
    {
      "name": "ハードプレス",
      "type": "はがね",
      "category": "physical",
      "power": null,
      "aliases": [],
      "effect": "相手の残りHPの割合が高いほど強い。威力1〜100。"
    },
    {
      "name": "いっちょうあがり",
      "type": "ドラゴン",
      "category": "physical",
      "power": 80,
      "aliases": [],
      "effect": "合体中のシャリタツが「そったすがた」なら攻撃、「たれたすがた」なら防御、「のびたすがた」なら素早さが1段階上がる。"
    },
    {
      "name": "うつしえ",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "対象の特性を自分と味方にコピーする。"
    },
    {
      "name": "サンダープリズン",
      "type": "でんき",
      "category": "special",
      "power": 80,
      "aliases": [],
      "effect": "4〜5ターン相手を拘束し、毎ターン最大HPの1/8のダメージ。ゴーストタイプは交代できる。"
    },
    {
      "name": "テクスチャー",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "技欄の一番上にある技と同じタイプに変わる。"
    },
    {
      "name": "テクスチャー2",
      "type": "ノーマル",
      "category": "status",
      "power": null,
      "aliases": [],
      "effect": "相手が最後に使った技を半減または無効にできるタイプの中から、ランダムに自分のタイプを変える。"
    },
    {
      "name": "ドラゴンエナジー",
      "type": "ドラゴン",
      "category": "special",
      "power": 150,
      "aliases": [],
      "effect": "相手全体を攻撃。自分のHPが満タンなら威力150で、残りHPの割合に応じて最低1まで下がる。"
    },
    {
      "name": "にぎりつぶす",
      "type": "ノーマル",
      "category": "physical",
      "power": 120,
      "aliases": [],
      "effect": "相手のHPが満タンなら威力120。相手の残りHPの割合に応じて最低1まで下がる。"
    },
    {
      "name": "マグマストーム",
      "type": "ほのお",
      "category": "special",
      "power": 100,
      "aliases": [],
      "effect": "4〜5ターン相手を拘束し、毎ターン最大HPの1/8のダメージ。ゴーストタイプは交代できる。"
    },
    {
      "name": "ミストボール",
      "type": "エスパー",
      "category": "special",
      "power": 95,
      "aliases": [],
      "effect": "50%で相手の特攻が1段階下がる。"
    },
    {
      "name": "ラスターパージ",
      "type": "エスパー",
      "category": "special",
      "power": 95,
      "aliases": [],
      "effect": "50%で相手の特防が1段階下がる。"
    }
  ],
  "moveAliases": {
    "アクセルロック": "アクセルロック",
    "アシッドボム": "アシッドボム",
    "アクロバット": "アクロバット",
    "つばめがえし": "つばめがえし",
    "エアカッター": "エアカッター",
    "エアスラッシュ": "エアスラッシュ",
    "みわくのボイス": "みわくのボイス",
    "げんしのちから": "げんしのちから",
    "りんごさん": "りんごさん",
    "アクアジェット": "アクアジェット",
    "アクアステップ": "アクアステップ",
    "アクアテール": "アクアテール",
    "アーマーキャノン": "アーマーキャノン",
    "ダメおし": "ダメおし",
    "はどうだん": "はどうだん",
    "オーラぐるま": "オーラぐるま",
    "ゆきなだれ": "ゆきなだれ",
    "かかとおとし": "かかとおとし",
    "くちばしキャノン": "くちばしキャノン",
    "ゲップ": "ゲップ",
    "しめつける": "しめつける",
    "かみつく": "かみつく",
    "むねんのつるぎ": "むねんのつるぎ",
    "うらみつらみ": "うらみつらみ",
    "ブラストバーン": "ブラストバーン",
    "ブレイズキック": "ブレイズキック",
    "ふぶき": "ふぶき",
    "ブラッドムーン": "ブラッドムーン",
    "ボディプレス": "ボディプレス",
    "のしかかり": "のしかかり",
    "ボーンラッシュ": "ボーンラッシュ",
    "ばくおんぱ": "ばくおんぱ",
    "とびはねる": "とびはねる",
    "ブレイブバード": "ブレイブバード",
    "ワイドブレイカー": "ワイドブレイカー",
    "かわらわり": "かわらわり",
    "ぶんまわす": "ぶんまわす",
    "むしくい": "むしくい",
    "むしのさざめき": "むしのさざめき",
    "じならし": "じならし",
    "バレットパンチ": "バレットパンチ",
    "タネマシンガン": "タネマシンガン",
    "もえつきる": "もえつきる",
    "しっとのほのお": "しっとのほのお",
    "ひけん・ちえなみ": "ひけん・ちえなみ",
    "チャージビーム": "チャージビーム",
    "ひやみず": "ひやみず",
    "ともえなげ": "ともえなげ",
    "スケイルノイズ": "スケイルノイズ",
    "クリアスモッグ": "クリアスモッグ",
    "インファイト": "インファイト",
    "ほしがる": "ほしがる",
    "クラブハンマー": "クラブハンマー",
    "クロスチョップ": "クロスチョップ",
    "クロスポイズン": "クロスポイズン",
    "かみくだく": "かみくだく",
    "ブレイククロー": "ブレイククロー",
    "あくのはどう": "あくのはどう",
    "ddラリアット": "DDラリアット",
    "ｄｄラリアット": "DDラリアット",
    "マジカルシャイン": "マジカルシャイン",
    "あなをほる": "あなをほる",
    "フェイタルクロー": "フェイタルクロー",
    "ほうでん": "ほうでん",
    "ダイビング": "ダイビング",
    "ダブルアタック": "ダブルアタック",
    "すてみタックル": "すてみタックル",
    "りゅうせいぐん": "りゅうせいぐん",
    "ドラゴンクロー": "ドラゴンクロー",
    "ドラゴンアロー": "ドラゴンアロー",
    "りゅうのはどう": "りゅうのはどう",
    "ドラゴンダイブ": "ドラゴンダイブ",
    "ドラゴンテール": "ドラゴンテール",
    "ドレインパンチ": "ドレインパンチ",
    "ドレインキッス": "ドレインキッス",
    "ドリルくちばし": "ドリルくちばし",
    "ドリルライナー": "ドリルライナー",
    "ダブルウイング": "ダブルウイング",
    "ばくれつパンチ": "ばくれつパンチ",
    "だいちのちから": "だいちのちから",
    "じしん": "じしん",
    "ぶきみなじゅもん": "ぶきみなじゅもん",
    "エレクトロビーム": "エレクトロビーム",
    "エレキネット": "エレキネット",
    "エナジーボール": "エナジーボール",
    "ふんか": "ふんか",
    "ワイドフォース": "ワイドフォース",
    "だいばくはつ": "だいばくはつ",
    "じんつうりき": "じんつうりき",
    "しんそく": "しんそく",
    "からげんき": "からげんき",
    "ねこだまし": "ねこだまし",
    "フェイント": "フェイント",
    "とどめばり": "とどめばり",
    "きまぐレーザー": "きまぐレーザー",
    "ほのおのまい": "ほのおのまい",
    "だいもんじ": "だいもんじ",
    "ほのおのキバ": "ほのおのキバ",
    "ほのおのムチ": "ほのおのムチ",
    "ほのおのパンチ": "ほのおのパンチ",
    "ほのおのうず": "ほのおのうず",
    "であいがしら": "であいがしら",
    "ニトロチャージ": "ニトロチャージ",
    "かえんほうしゃ": "かえんほうしゃ",
    "フレアドライブ": "フレアドライブ",
    "ラスターカノン": "ラスターカノン",
    "クイックターン": "クイックターン",
    "トリックフラワー": "トリックフラワー",
    "そらをとぶ": "そらをとぶ",
    "フライングプレス": "フライングプレス",
    "きあいだま": "きあいだま",
    "きあいパンチ": "きあいパンチ",
    "イカサマ": "イカサマ",
    "フリーズドライ": "フリーズドライ",
    "ハードプラント": "ハードプラント",
    "こおりのいぶき": "こおりのいぶき",
    "みらいよち": "みらいよち",
    "ギガドレイン": "ギガドレイン",
    "ギガインパクト": "ギガインパクト",
    "デカハンマー": "デカハンマー",
    "グラススライダー": "グラススライダー",
    "gのちから": "Gのちから",
    "ｇのちから": "Gのちから",
    "ダストシュート": "ダストシュート",
    "アームハンマー": "アームハンマー",
    "もろはのずつき": "もろはのずつき",
    "ぶちかまし": "ぶちかまし",
    "ねっぷう": "ねっぷう",
    "10まんばりき": "10まんばりき",
    "１０まんばりき": "10まんばりき",
    "とびひざげり": "とびひざげり",
    "ウッドホーン": "ウッドホーン",
    "ぼうふう": "ぼうふう",
    "ハイドロカノン": "ハイドロカノン",
    "ハイドロポンプ": "ハイドロポンプ",
    "はかいこうせん": "はかいこうせん",
    "ハイパーボイス": "ハイパーボイス",
    "れいとうビーム": "れいとうビーム",
    "こおりのキバ": "こおりのキバ",
    "アイスハンマー": "アイスハンマー",
    "れいとうパンチ": "れいとうパンチ",
    "こおりのつぶて": "こおりのつぶて",
    "アイススピナー": "アイススピナー",
    "つららおとし": "つららおとし",
    "つららばり": "つららばり",
    "こごえるかぜ": "こごえるかぜ",
    "ひゃっきやこう": "ひゃっきやこう",
    "れんごく": "れんごく",
    "まとわりつく": "まとわりつく",
    "アイアンヘッド": "アイアンヘッド",
    "アイアンテール": "アイアンテール",
    "ツタこんぼう": "ツタこんぼう",
    "ジェットパンチ": "ジェットパンチ",
    "はたきおとす": "はたきおとす",
    "ドゲザン": "ドゲザン",
    "うっぷんばらし": "うっぷんばらし",
    "とっておき": "とっておき",
    "おはかまいり": "おはかまいり",
    "ふんえん": "ふんえん",
    "リーフブレード": "リーフブレード",
    "リーフストーム": "リーフストーム",
    "きゅうけつ": "きゅうけつ",
    "はめつのひかり": "はめつのひかり",
    "アクアブレイク": "アクアブレイク",
    "ローキック": "ローキック",
    "ルミナコリジョン": "ルミナコリジョン",
    "とびかかる": "とびかかる",
    "マッハパンチ": "マッハパンチ",
    "シャカシャカほう": "シャカシャカほう",
    "メガトンキック": "メガトンキック",
    "メガホーン": "メガホーン",
    "メテオビーム": "メテオビーム",
    "コメットパンチ": "コメットパンチ",
    "ミストバースト": "ミストバースト",
    "ムーンフォース": "ムーンフォース",
    "キラースピン": "キラースピン",
    "ひょうざんおろし": "ひょうざんおろし",
    "マッドショット": "マッドショット",
    "どろかけ": "どろかけ",
    "だくりゅう": "だくりゅう",
    "マジカルフレイム": "マジカルフレイム",
    "ナイトバースト": "ナイトバースト",
    "ほっぺすりすり": "ほっぺすりすり",
    "げきりん": "げきりん",
    "オーバーヒート": "オーバーヒート",
    "パラボラチャージ": "パラボラチャージ",
    "しっぺがえし": "しっぺがえし",
    "はなふぶき": "はなふぶき",
    "はなびらのまい": "はなびらのまい",
    "ゴーストダイブ": "ゴーストダイブ",
    "ミサイルばり": "ミサイルばり",
    "じゃれつく": "じゃれつく",
    "ついばむ": "ついばむ",
    "どくどくのキバ": "どくどくのキバ",
    "どくづき": "どくづき",
    "かふんだんご": "かふんだんご",
    "ポルターガイスト": "ポルターガイスト",
    "ネズミざん": "ネズミざん",
    "とびつく": "とびつく",
    "はたく": "はたく",
    "パワージェム": "パワージェム",
    "つけあがる": "つけあがる",
    "パワーウィップ": "パワーウィップ",
    "サイコキネシス": "サイコキネシス",
    "サイコファング": "サイコファング",
    "サイコノイズ": "サイコノイズ",
    "サイコカッター": "サイコカッター",
    "バリアーラッシュ": "バリアーラッシュ",
    "サイコショック": "サイコショック",
    "でんこうせっか": "でんこうせっか",
    "レイジングブル": "レイジングブル",
    "だいふんげき": "だいふんげき",
    "こうそくスピン": "こうそくスピン",
    "シェルブレード": "シェルブレード",
    "ライジングボルト": "ライジングボルト",
    "ロックブラスト": "ロックブラスト",
    "いわなだれ": "いわなだれ",
    "がんせきふうじ": "がんせきふうじ",
    "がんせきほう": "がんせきほう",
    "りんしょう": "りんしょう",
    "せいなるつるぎ": "せいなるつるぎ",
    "しおづけ": "しおづけ",
    "すなじごく": "すなじごく",
    "ねっとう": "ねっとう",
    "スケイルショット": "スケイルショット",
    "ねっさのだいち": "ねっさのだいち",
    "タネばくだん": "タネばくだん",
    "じばく": "じばく",
    "シャドーボール": "シャドーボール",
    "シャドークロー": "シャドークロー",
    "シャドーパンチ": "シャドーパンチ",
    "かげうち": "かげうち",
    "シェルアームズ": "シェルアームズ",
    "はいよるいちげき": "はいよるいちげき",
    "ゴッドバード": "ゴッドバード",
    "ヘドロばくだん": "ヘドロばくだん",
    "ヘドロウェーブ": "ヘドロウェーブ",
    "うちおとす": "うちおとす",
    "スマートホーン": "スマートホーン",
    "トラバサミ": "トラバサミ",
    "バークアウト": "バークアウト",
    "いびき": "いびき",
    "ソーラービーム": "ソーラービーム",
    "ソーラーブレード": "ソーラーブレード",
    "うたかたのアリア": "うたかたのアリア",
    "かげぬい": "かげぬい",
    "てっていこうせん": "てっていこうせん",
    "アイアンローラー": "アイアンローラー",
    "はがねのつばさ": "はがねのつばさ",
    "じだんだ": "じだんだ",
    "がんせきアックス": "がんせきアックス",
    "ストーンエッジ": "ストーンエッジ",
    "アシストパワー": "アシストパワー",
    "やまあらし": "やまあらし",
    "むしのていこう": "むしのていこう",
    "ふいうち": "ふいうち",
    "サンダーダイブ": "サンダーダイブ",
    "ばかぢから": "ばかぢから",
    "なみのり": "なみのり",
    "みずあめボム": "みずあめボム",
    "タキオンカッター": "タキオンカッター",
    "スイープビンタ": "スイープビンタ",
    "やけっぱち": "やけっぱち",
    "テラクラスター": "テラクラスター",
    "だいちのはどう": "だいちのはどう",
    "どろぼう": "どろぼう",
    "あばれる": "あばれる",
    "じごくづき": "じごくづき",
    "かみなり": "かみなり",
    "かみなりのキバ": "かみなりのキバ",
    "かみなりパンチ": "かみなりパンチ",
    "10まんボルト": "10まんボルト",
    "１０まんボルト": "10まんボルト",
    "フレアソング": "フレアソング",
    "くさわけ": "くさわけ",
    "トライアタック": "トライアタック",
    "3ぼんのや": "3ぼんのや",
    "トリプルアクセル": "トリプルアクセル",
    "トロピカルキック": "トロピカルキック",
    "ツインビーム": "ツインビーム",
    "とんぼがえり": "とんぼがえり",
    "はやてがえし": "はやてがえし",
    "さわぐ": "さわぐ",
    "しんくうは": "しんくうは",
    "ベノムショック": "ベノムショック",
    "ボルトチェンジ": "ボルトチェンジ",
    "ボルテッカー": "ボルテッカー",
    "みずのはどう": "みずのはどう",
    "みずしゅりけん": "みずしゅりけん",
    "しおふき": "しおふき",
    "たきのぼり": "たきのぼり",
    "ウェーブタックル": "ウェーブタックル",
    "ウェザーボール": "ウェザーボール",
    "うずしお": "うずしお",
    "ワイルドボルト": "ワイルドボルト",
    "ウッドハンマー": "ウッドハンマー",
    "まきつく": "まきつく",
    "シザークロス": "シザークロス",
    "でんじほう": "でんじほう",
    "しねんのずつき": "しねんのずつき"
  }
});
