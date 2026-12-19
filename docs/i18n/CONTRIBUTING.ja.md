<div align="center">

# コントリビュートガイド

**ひとつのリアルなモデリング判断を、再現できるかたちで言葉にしよう**

[简体中文](../../CONTRIBUTING.md) &nbsp;·&nbsp; [English](CONTRIBUTING.en.md) &nbsp;·&nbsp; **日本語** &nbsp;·&nbsp; [Русский](CONTRIBUTING.ru.md) &nbsp;·&nbsp; [Français](CONTRIBUTING.fr.md)

</div>

---

最小の貢献は、たった 1 段落の修正から始められます。

たとえば誰かが「目元がしっくりこない」と言ったとき、眼球を固定して上まぶたの頂点だけ微調整したら解決した——そのときの観察アングル、動かした箇所、再確認の方法をはっきり書いておけば、次の創作者や Coding Agent がそのまま再現できます。実戦のあとに内蔵の [`ovm-contribute`](../../skills/ovm-contribute/SKILL.md) を使って匿名化した知見草案を書き出したり、うまくいかなかった反例や特定キャラ類型でのつまずきを [Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) で共有したり、多言語ドキュメントの表現を磨いたりするのも大歓迎です。

> [!TIP]
> **とくに価値の高い改訂とは？**
>
> > 半目にしたときまつ毛ラインが眼球に食い込む。まずまつ毛を非表示にし、側面から開眼・半目・閉眼を比較する。半程だけで眼球に食い込むなら両端点は固定したまま、眼球表面の弧に沿って中間位置を補い、まぶた内側の折り返し列も一緒に動かす。まつ毛を再表示して斜めからもう一度確認する。
>
> **「現象・切り分け操作・確認アングル」** がそろった記述がもっとも実戦に役立ちます。特定のキャラクター類型だけで検証した知見は前提条件を残し、未実測の推論には「試作 / 未実測」と誠実に明記してください。「ある手法がこのキャラ類型では破綻した」という反例の報告も大歓迎です。

---

## 1. どこを編集すればいい？ 19 スキル直交ディレクトリ早見表

本リポジトリは `npx skills` に対応した **19 のフラットな直交ワークフロースキル**（`skills/<name>/SKILL.md`）で構成されています。強化したい能力の軸に対応する場所を直接編集してください：

| 軸 | 貢献したい内容 | 編集先 |
| :--- | :--- | :--- |
| **総括と採風** | 総括の「道」、着工前 Setup Chore、単一ライブ作業場、オープン視覚語彙、読図座標、環境／デュアル MCP、`scene_probe.py` | [`skills/ovm-core/`](../../skills/ovm-core/SKILL.md) |
| | オンライン視覚採風、スタイル対標キュレーション、推薦チェーン深掘り、階層別出力、動画／適応型図マトリクス一括読解 | [`skills/ovm-visual-research/`](../../skills/ovm-visual-research/SKILL.md) |
| **三大造形エンジン** | ラフ起形、ボリューム彫刻、OpenVDB／ボクセル／SDF／メタボール造形、前面 Sculpt 連携 | [`skills/ovm-blockout-sculpt/`](../../skills/ovm-blockout-sculpt/SKILL.md) |
| | 精密な頂点・辺・面とエッジフロー、ネイティブ四角面ケージ、`cage.py`／BMesh、偶奇辺合わせ、リトポと頂点順保持修正 | [`skills/ovm-poly-topology/`](../../skills/ovm-poly-topology/SKILL.md) |
| | ハードサーフェス装甲、フィット型曲面アーマー、武器、ブーリアン／ベベル、カーブ-SDF レリーフ、`build123d` CAD | [`skills/ovm-hardsurface/`](../../skills/ovm-hardsurface/SKILL.md) |
| **部位と表現** | 頭頸の比較解剖と Remix、写実頭頸図譜、頭蓋・顔面、目・口・鼻腔、短／長マズルと非人間器官、耳根、**立体髪束**、後頭部輪郭 | [`skills/ovm-head-face/`](../../skills/ovm-head-face/SKILL.md) |
| | 体幹・四肢の比較解剖と Remix、五大関節、ブリッジ接ぎ目、手足・獣爪・肉球・尻尾、レイヤー衣装の皺と接触クリアランス | [`skills/ovm-body-wardrobe/`](../../skills/ovm-body-wardrobe/SKILL.md) |
| | 分野横断マテリアル＆シェーディング、NPR×PBR 非線形融合、Live3D／2D 感、毛皮・肌の極端色、UV、スタジオ照明、Blender 4.2+/5.x レンダリング | [`skills/ovm-lookdev/`](../../skills/ovm-lookdev/SKILL.md) |
| **動的表現と製造** | 関節折りたたみ布線、ウェイト／PSD、補助ボーン、剛体拘束、布・髪・毛皮物理、表情演技、マルチエンジン引き渡し | [`skills/ovm-rig-perform/`](../../skills/ovm-rig-perform/SKILL.md) |
| | 実体 3D プリント（P3a/b/c ケモノヘッド／FDM／BJD 公差分割）と 3D→2D 縫製電子パターニング（P4） | [`skills/ovm-fabricate/`](../../skills/ovm-fabricate/SKILL.md) |
| **二軸独立検証** | 純視覚・非定量の審美レビュー、「検証 → 修正 → 再検証」収束ループ、無文脈サブエージェント査読、`view_studio.py` | [`skills/ovm-review-aesthetic/`](../../skills/ovm-review-aesthetic/SKILL.md) |
| | ドメイン別定量検査スクリプト（`check_quad_mesh.py`/`pose_audit.py`/`check_hardsurface.py`/`check_maps.py`/`check_print_mesh.py`/`check_pattern_mesh.py`/`rear_profile.py`）とマルチポーズ回帰検証 | [`skills/ovm-review-tech/`](../../skills/ovm-review-tech/SKILL.md) |
| **前工程と協働** | コールドスタート設定収束、仕様書、三面図補完、3D 白模先行ハイブリッド経路 | [`skills/ovm-refsheet/`](../../skills/ovm-refsheet/SKILL.md) |
| | GPT Image と Nano Banana 向け基盤プロンプトエンジニアリング（生成・部分編集） | [`skills/ovm-imgen/`](../../skills/ovm-imgen/SKILL.md) |
| | 既存構成互換・ゼロ依存ローカルホットリロード増分ビジュアルボード（`board.py` とフロントエンドモジュール） | [`skills/ovm-board/`](../../skills/ovm-board/SKILL.md) |
| | 上流への経験匿名化還元、過学習防止品質ゲート、コミュニティ Issue/PR 貢献プロトコル | [`skills/ovm-contribute/`](../../skills/ovm-contribute/SKILL.md) |
| | 手動モデリング＆キャラ設計メンター、安全な練習サンドボックスと学習テンプレート（`disable-model-invocation: true`） | [`skills/ovm-teach/`](../../skills/ovm-teach/SKILL.md) |
| **受動伴走スキル** | 非 Blender 系の伴走スキル（通常の Blender 作業では絶対に起動しない）：Live2D / Blockbench & YSM | [`skills/ovm-live2d/`](../../skills/ovm-live2d/SKILL.md) · [`skills/ovm-blockbench/`](../../skills/ovm-blockbench/SKILL.md) |
| **リポジトリ付帯** | 公開権限のある作例比較画像（WebP / SVG のみ許可、ラスターは WebP `q90` 推奨） | `examples/`（[CC BY-NC-SA 4.0](../../examples/LICENSE)）と [docs/lessons.md](../lessons.md) |
| | 外部参考チュートリアル・OSS プロジェクト・論文出典 | [docs/sources.md](../sources.md) |
| | README / コントリビュートガイド本文および多言語翻訳 | [README.md](../../README.md)・[CONTRIBUTING.md](../../CONTRIBUTING.md)・`docs/i18n/` |

---

## 2. 中核の執筆方法論：エージェントを縛らず、本来の力を引き出す

最新のマルチモーダル Coding Agent 向けに書く 3D 創作 Skill は、純粋なソフトウェア開発規約とは本質的に異なります。新規追加や改稿の際は、常に次の **6 つの方法論** に照らして点検してください：

1. **50% の「術」× 50% の「道」を二軸分離し、互いに代用しない**：
   - **「術」には硬派な精度を残す**：トポロジ算数（例：`6×6=24` の偶数差）、物理肉厚、オーバーハング角、歪み閾値、Blender 5.x API の実測罠、ドメイン別定量検査スクリプトなど——簡潔さを理由に地雷を避けられる定量的な工学知見を削り落としてはいけません。
   - **「道」は定量化と閉じたチェックリストを断固拒否する**：審美レビューに偽の点数や幾何学公式を書いてはいけません。人間の教本が暗黙に省略しがちな **「形・五官・シルエットそのものがまず見て心地よく成立しているか」** という土台を必ず補い、審美レビュー（`ovm-review-aesthetic`）と技術検査（`ovm-review-tech`）を完全に分離します。**エラーゼロ ＝ 審美面の証明力 `0%`** です。
2. **過学習（過適合）防止・閉じたメニューの排除・「Skill 誘発盲視」の予防**：
   - LLM はポストトレーニングによって指示追従へ強くアラインされているため、作例を硬直した論理対応（例：「フラットで明るい固有色 ⇒ 透明感のあるアニメ塗り」）や閉じた選択肢メニューとして書くと、モデル本来の推論力と審美眼が封じられ、目の前の参考画に背いてまで文書に従う現象が起きます。
   - 記述は **オープンな文脈の中間点** を狙います：弁別力の高い語彙・状況コンテキスト・代表的な流派の手がかりを示しつつ、**論理の固定結び付けは決して行わず**、要所で **「文書に挙げた例はあくまで例示であり、境界ではない」** と明記して、エージェント自身の世界知識で文書外の課題を発見させます。
3. **写実解剖プロトタイプと芸術的デフォルメの直交分離**：
   - **種族名 ≠ 解剖ベース** です（たとえばケモノ風のフクロウであっても、写実的な鳥類の長い首と硬質な鉤嘴ではなく、短マズル猫科ベース＋くちばしの色分けで組むケースは十分にあり得ます）。
   - 客観的な写実解剖図譜（例：`realistic-head-neck-anatomy.md`）と、スタイル横断の推論（`KEEP / SUBTRACT / REMIX` の差分）を分けて管理することで、写実表現には厳密な根拠を与えつつ、写実教条でスタイライズ創作を傷つけないようにします。
4. **単一ライブ前面作業場の作法（3D モデリング ≠ Git Worktree）**：
   - コード開発の「ブランチを切る／コピーを量産する／裏でゼロから作り直す」という慣性を 3D スキルに持ち込んではいけません。前面で開いている `.blend` が唯一のライブ作業場であり、`is_dirty == True` はライブ側が先へ進んだ合図です（最新のライブ状態を再観察してそのまま続きを行い、適宜そのまま上書き保存する）。実測確認済みの `ed.undo_push`（原子編集の末尾に 1 回だけ push、`SCULPT` モードからは先に `OBJECT` へ戻す）と Blender 標準の `.blend1` を安全網にします。バックグラウンドでの複数案並列探索は必ず単一のメインファイルへ収束させ、その間に前面が `is_dirty == True` になっていたら先にユーザーへ確認します。
5. **ドメイン別軽量スクリプトとスキャフォールディング思考（巨大単一スクリプトの拒否）**：
   - 納品パラダイム（四角面アニメーション網／ハードサーフェス／3D プリント／縫製型紙／UV テクスチャ／動的ポーズ）ごとに検収基準は大きく異なります。1 本の巨大スクリプトに何十個ものフラグを積むのではなく、ゼロ依存で責務の明快な小スクリプトへ分割してください。あわせて、プロジェクトの `work/` に再利用可能な足場スクリプト（スキャフォールディング）を蓄積し、高頻度操作を自動化する習慣を促します。
6. **マルチモーダル媒体と視覚コンテキストの効率化**：
   - 動的な内容（360° ターンアラウンド、表情遷移、モーション／物理挙動）は、**ネイティブ動画読解が可能なら動画をそのまま読み取ることを優先**し、非対応環境や複数視点の横並び比較では **適応型図マトリクス（`4×4` など固定サイズに縛らない）** に結合します。
   - 重い視覚採風や外部サンプル分解はサブエージェントへ委譲し、**L0 概要＋図マトリクス → L1 テーマ別文書＋テーマ別マトリクス → L2 高解像度原本** の順に階層別ディスク出力することで、情報の厚みとメインスレッドの Token 効率を両立します。

---

## 3. Skill の作成・編集におけるエンジニアリング規約

**原則として既存スキルまたは配下の `references/` に追記してください。** トリガー条件が本当に直交・独立しており、YAML `description` で単独ヒットさせる意義がある場合のみ `skills/ovm-<英小文字名>/SKILL.md` を新設します。

執筆時は以下の規約を守ってください（ローカル検証スクリプトが自動チェックします）：

1. **フラットなディレクトリ構成を維持**：必ず `skills/ovm-<name>/SKILL.md` に配置し、`skills/` の下にカテゴリ階層を挟まないでください。`npx skills` でプロジェクト（`.agents/skills/`）やグローバル（`~/.agents/skills/`）へフラット導入しても、兄弟スキル間の `../<name>/SKILL.md` 相対リンクが 100% 通ります。
2. **妥当な 1 行 YAML フロントマター**：先頭に標準 frontmatter を置き（ユーザー明示呼び出し専用スキルでは任意で `disable-model-invocation: true` を宣言可）、ディレクトリ名と `name` を一致させます。`description` は 1 行・1024 文字以内で、半角 `: `・` #`・`<>` を含めないでください。多言語からの自動発火精度を高めるため、簡潔な英語キーワードを添えるのがおすすめです。
3. **1 ホップ到達リンクと完全オフライン**：同一スキルの詳細テーマは `references/`（同じスキル内の `references/` 同士で網目状に相互リンクせず、`SKILL.md` から 1 ホップで到達できる構造を保つ）、スクリプトは `scripts/` に配置し、そのスキルの `SKILL.md` と総括入口 [`ovm-core`](../../skills/ovm-core/SKILL.md) の両方から相対リンクで到達可能にします。`skills/` 内では**外部 `http://` / `https://` の Markdown リンクを禁止**し、外部出典はすべて [docs/sources.md](../sources.md) に集約してください。
4. **リポジトリ相対パスをハードコードしない**：ドキュメント内の Blender CLI 例は `--python <スキル名>/scripts/<スクリプト>.py`（例：`<ovm-review-tech>/scripts/check_quad_mesh.py`）に統一し、どのインストール先でもそのまま差し替えて実行できるようにします。
5. **画像と大型ファイルの管理**：リポジトリ内の画像（`examples/`・`proj/`・`skills/` など）は **`.webp` または `.svg` のみ許可**されます。ラスター画像は事前に WebP（`cwebp -q 90 -m 6` 推奨）へ変換して元画像を削除してください。他形式の画像、`.blend`・`.zip`・`dist/` 出力はコミット禁止です（`tools/check.py` で強制検査されます）。

**最小 Skill テンプレート：**

```markdown
---
name: ovm-example
description: 直交するトリガー条件と解決できる具体的なモデリング課題を 1 行で明記し、簡潔な英語キーワードを併記（Blender quad mesh）。
---

# このステップで解決する課題

まず中核の判断視点（「道」）と適用境界を明確にし、続けて再確認可能な操作と切り分け経路（「術」）を示します。挙げた事例はあくまで着想の例示であり境界ではない旨を注記し、どのキャラクター類型や Blender バージョンで実測検証したかを明記してください。
```

---

## 4. PR 作成とローカル検証

1. **Fork して新規ブランチを作成**：最新の `main` からブランチを切り、1 PR で 1 つの明確な課題に絞ってください。誤字修正や翻訳改善は GitHub の Web エディタから直接 PR を作成しても構いません。
2. **根拠レベルを明記**：PR 説明欄で「Blender 実機で検証済み」「汎用手法からの試作推論」「未確認の動作／キャラクター範囲」を区別して書いてください。
3. **ローカルチェックを実行**（リポジトリ直下で実行。Python 3.9+ 標準ライブラリのみ、GitHub Actions でも同一チェックが走ります）：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. **`npx skills` 認識チェック**（スキル構造や frontmatter を変更した場合は推奨）：

```sh
npx skills add . --list
```

5. **Blender 実機検証**（Python ジオメトリ処理や検査スクリプトを変更した場合）：ローカルの一時ディレクトリで対象手順を完走させ、Blender バージョン・検証対象・制約を明記してください。四角面検査スクリプトにはオフライン合成セルフテスト [test_quad_mesh.py](../../skills/ovm-review-tech/scripts/test_quad_mesh.py) が同梱されています（CI 上では Blender は実行されません）：

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review-tech/scripts/test_quad_mesh.py
```

6. **PR を提出**：`Somiona/OpenVibeModel:main` 宛てにテンプレートに沿って再現手順と検証範囲を記入して提出します（普段のモデリング終了後に [`ovm-contribute`](../../skills/ovm-contribute/SKILL.md) を使って匿名化済みの PR/Issue 草案を生成し、ご自身の目で確認してから提出することもできます）。

---

## 5. ライセンス・クレジット・創作者への責任

- **二層ライセンス規約**：
  - スキル文書、Python スクリプト、ツール一式はリポジトリ直下の [MIT License](../../LICENSE) の下で公開されます。
  - `examples/` 配下の全作例画像・展示資料は [CC BY-NC-SA 4.0](../../examples/LICENSE)（表示 - 非営利 - 継承）で共有されます。新しい作例ディレクトリを追加する場合は、該当 `README.md` と `examples/LICENSE` に著作権帰属とクレジットを明記してください。
- **公開権限のある素材のみを共有する**：他者の有料講座、無断使用の設定画、非公開 OC、クライアント案件ファイル、第三者の既成モデル、個人チャット履歴はアップロードしないでください。スクリーンショット・スクリプト・メタデータを提出する前に、個人のローカルパス・アカウント名・秘密情報を必ず取り除いてください。
- **安全性とオフライン透明性の堅持**：見知らぬリモートスクリプトのダウンロード、ユーザーの参考画像の外部アップロード、またはユーザー環境の無断変更を Coding Agent に指示する記述をスキルへ入れないでください。

クレジット漏れ、出典の誤り、または権利範囲の疑問を見つけた場合は、[Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) で該当ファイルをお知らせください。速やかに対応いたします。
