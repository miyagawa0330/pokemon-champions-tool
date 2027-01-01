# ポケモンチャンピオンズ検索ツール — レギュレーションM-D

**適用期間は日本時間の2026年12月2日11時から2027年3月3日10時59分まで**です。2027年1月1日に[公式告知](https://champions-news.pokemon-home.com/ja/page/878.html)・参加一覧・持ち物一覧を確認しました。シングル、ダブルともにM-Dです。期間外は「保存版」と表示します。次のルールには自動更新されません。

公式の参加一覧288枠を収録。検索ではイキリンコの色、メガシンカ、対戦中の姿を分けて383件を表示します。ポケモン名検索の「M-Dで覚える技」を開くと、その姿が覚えられる技がわかります。習得技520種と過去の参考技5種を区別しています。[調査記録](docs/CURRENT_ENVIRONMENT_RESEARCH.md)と[技の変更点](docs/MD_MOVES.md)もご覧ください。

## iPhoneで開く

Safariで[更新版を開く](https://miyagawa0330.github.io/pokemon-champions-tool/?v=md-20270101)と使えます。「共有」から「ホーム画面に追加」を選ぶと次回からアイコンで起動できます。画面下のリンクから[以前の公開版](https://miyagawa0330.github.io/pokemon-champions-tool/previous/)も開けます。

## Macで開く

1. [更新版のページ](https://github.com/miyagawa0330/pokemon-champions-tool/tree/pages-md-2027-01-01) を開きます。
2. ファイル一覧の上の「Code」→「Download ZIP」を選びます。
3. Finderの「ダウンロード」で取得したZIPをダブルクリックします。
4. 展開されたフォルダの `index.html` を右クリック→「このアプリケーションで開く」→「Safari」または「Google Chrome」を選びます。

追加ソフトは不要です。`index.html` だけを別の場所に移さず、フォルダ一式を一緒に置いてください。ネットへの接続なしでも使えます。

「めがひーどらん」と入力すると種族値・特性・必要な石が表示されます。「メガシャリタツ」では3つの姿を比較できます。比較や計算の入力時は候補から使う姿を選んでください。

## ダメージ計算について

結果は固定条件での**簡易計算の目安**です。特性・道具・天候などを反映した実戦の正確なダメージや勝敗確率とは表示していません。画面の「計算する条件・計算しない条件」で対応範囲を確認できます。

変化技、威力が未確認の技、資料で確認した未対応の変動威力・連続攻撃・固定ダメージ・一撃必殺技などは計算対象外にし、理由を表示します。特性「てきおうりょく」も、自動では適用しません。攻撃側が覚えない技には注意が出ます。参考技5種は計算対象外です。

## 元に戻す

元のv7は `originals/pokemon_champions_webapp_v7_regulation_mb.html` にそのまま残しています。この原本は単独で開けます。

今回の更新前の状態は [project-management-2026-10-13](https://github.com/miyagawa0330/pokemon-champions-tool/tree/project-management-2026-10-13) で確認できます。GitHubの `v7-foundation` ブランチに、今回の更新前の整備済み版も残っています。元の `main` は変更していません。変更履歴は [CHANGELOG.md](CHANGELOG.md) に記録しています。「前の状態に戻して」と依頼すれば、手元の変更を確認して復元できます。

## 今後更新する場所

| 場所 | 内容 |
| --- | --- |
| `data/pokemon.js` | ポケモンの名前・タイプ・種族値・特性 |
| `data/moves.js` | 技の名前・分類・威力・説明・別名 |
| `data/learnsets.js` | 公式参加枠ごとに照合した習得技 |
| `data/types.js` | タイプ相性表 |
| `data/settings.js` | 固定計算条件とv7原本の出典記載 |
| `data/review.js` | 資料の確認日・出典・未確認項目・現レギュレーション確認状況 |
| `js/` | 検索・計算・表示 |
| `css/style.css` / `index.html` | 見た目と画面の項目 |
| `tests/` | 更新後の動作確認 |

今後は変更したい内容を伝えてください。編集、出典の確認、検証、履歴の保存をこちらで進められます。[更新ガイド](docs/UPDATING.md) と [検証方法](docs/TESTING.md) も用意しています。

## Codex＋Gitで継続管理する

[管理の進め方と依頼文の例](docs/PROJECT_WORKFLOW.md) を用意しました。次回のCodexにも引き継ぐルールは `AGENTS.md`、未完了の作業は [作業一覧](docs/WORK_ITEMS.md) に記録しています。更新・機能追加・不具合修正は作業ブランチで行い、確認後に公開用の `main` にまとめる運用を推奨します。M-D公開用に `pages-md-2027-01-01` を作成し、Pagesが参照する `current-environment-2026-10-12` に同じ版を反映します。旧版の保管先は [archive-public-2026-10-12](https://github.com/miyagawa0330/pokemon-champions-tool/tree/archive-public-2026-10-12) です。
