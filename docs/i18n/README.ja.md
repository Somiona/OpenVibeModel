<div align="center">

# OpenVibeModel

**AI Coding Agent と Blender でネイティブかつ制御可能なワークフローを組み、本当に編集できて美しい 3D モデルを共創する**

<sub>責務ごとに直交分割された 19 のワークフロースキル · 単一ライブ前面共創 · 審美と技術の二軸検証 · Claude Code / Codex / Cursor / Antigravity / Astra 6.3 対応 · <code>npx skills</code> 一括導入</sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-19%20skills-10b981?style=flat-square)](#クイックスタート)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; [English](README.en.md) &nbsp;·&nbsp; **日本語** &nbsp;·&nbsp; [Русский](README.ru.md) &nbsp;·&nbsp; [Français](README.fr.md)

<br />

[クイックスタート](#クイックスタート) &nbsp;·&nbsp; [ワークフローとスキル](#19-のワークフロースキル) &nbsp;·&nbsp; [おすすめアドオン](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Snow サンプル](../../examples/snow/README.md) &nbsp;·&nbsp; [Snow の誕生日記](#snow-の誕生日記) &nbsp;·&nbsp; [振り返り](../lessons.md) &nbsp;·&nbsp; [コントリビュート](CONTRIBUTING.ja.md)

</div>

<br />

<table>
  <tr>
    <td width="47%" align="center">
      <a href="../../examples/snow/input/concept.webp"><img src="../../examples/snow/input/concept.webp" alt="Snow キャラクター設定表" width="100%" /></a><br />
      <sub><b>入力</b> · 2D キャラクター設定画</sub>
    </td>
    <td width="23%" align="center">
      <a href="../../examples/snow/output/Full.webp"><img src="../../examples/snow/output/Full.webp" alt="Blender ポケットに手を入れた全身メッシュ" width="100%" /></a><br />
      <sub><b>出力</b> · ネイティブ全身メッシュ</sub>
    </td>
    <td width="30%" align="center">
      <a href="../../examples/snow/output/Portrait.webp"><img src="../../examples/snow/output/Portrait.webp" alt="Blender 顔アップ" width="100%" /></a><br />
      <sub><b>出力</b> · 視線と短マズルのアップ</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center">
      <a href="../../examples/snow/output/Topology.webp"><img src="../../examples/snow/output/Topology.webp" alt="Snow 頭部の四角面トポロジ。上段は正面・斜め・側面、下段は耳根・まぶた・口周りの拡大" width="100%" /></a><br />
      <sub><b>ネイティブ四角面・頭部トポロジ</b> · 青線はまぶたと眼窩、橙線は唇縁とマズル。下段は耳根・まぶた・口周りの拡大 · <a href="../../examples/snow/output/Topology.webp">高解像度で開く</a></sub>
    </td>
  </tr>
</table>

<p align="center">
  <sub>作例「<b>Snow</b>」は <b>Astra 6.3</b> と複数回の手動フィードバックで制作されました（© Gelercatty · <a href="../../examples/LICENSE">CC BY-NC-SA 4.0</a>）。手法の解説用であり、新規キャラの素体には流用しません。</sub>
</p>

<details>
<summary><b>さらに詳しく見る：髪を外した素体三面図 &amp; 表情バリエーション</b></summary>
<br />

| 髪あり／素体ヘッド比較（正面 / 斜め / 側面） |
| :---: |
| [![髪ありと素体ヘッドの比較](../../examples/snow/output/Face.webp)](../../examples/snow/output/Face.webp) |

| 視線・首の傾き・口元の表情範囲 |
| :---: |
| [![表情バリエーション](../../examples/snow/output/Expressions.webp)](../../examples/snow/output/Expressions.webp) |

詳細な解説は [Snow ケーススタディ](../../examples/snow/README.md) と [振り返り](../lessons.md) をご覧ください。

</details>

## Snow の誕生日記！

Snow はどうやって設定画の中から飛び出してきたのか？ 日々手を入れた細部、試してボツにした案、そしてモデリングの決め手になった数枚の画像を、ここに記録しています。

**[2026-12-19 · Snow、ギターをもう少し引き寄せて](../../proj/snow/2026-12-19/README.md)**

手首を下げて肘を上げると、肩が落ちてしまう。横から見ると、ギターとパーカーのポケットの間にも 2 センチ近い隙間がありました。

[12-18 · パーカーの試着](../../proj/snow/2026-12-18/README.md) · [一本の弦をたどって作るギター](../../proj/snow/2026-12-18/README.md#顺着一根弦做一把琴) · [立ち姿から演奏まで](../../docs/lessons.md#从站姿到演奏)

[すべての日記を読む →](../../proj/snow/README.md)

<br />

> [!IMPORTANT]
> **🤖 Coding Agent（Claude Code / Codex / Cursor / Antigravity / Astra 6.3 など）の方へ — まずここを読んでください**
>
> ユーザーから 3D モデリング、スタイル改変、局所修整、リギング・マテリアル、またはメッシュ検査の依頼を受けたら、次の 4 ステップで進めてください：
>
> 1. **スキルを導入するか総括ハブを直読する**：`npx skills add Somiona/OpenVibeModel` で 19 のフラットなワークフロースキルを導入します。すでに本リポジトリ内にいる場合は [`AGENTS.md`](../../AGENTS.md) と [`skills/ovm-core/SKILL.md`](../../skills/ovm-core/SKILL.md) を最初に読んでください（残りのスキルは意図に応じて動的に組み合わせて読み込みます。手動伴走メンターの [`ovm-teach`](../../skills/ovm-teach/SKILL.md) はユーザーが学習を明示したときのみ切替）。
> 2. **モデルに触る前に着工前 Setup Chore を済ませる**：まず既存プロジェクト構造を走査して最小限のプロジェクトマップを登録し（無断でフォルダを再配置しない）、`blender --version` を確認（5.1+ 推奨）。[`environment-and-mcp.md`](../../skills/ovm-core/references/environment-and-mcp.md) に沿ってユーザーへ確認のうえデュアル MCP（**公式 `9876` / `blender-official`** ＋ **コミュニティ `9877` / `blender-community`**）の導入を支援し、`ovm-core` のアドオン対応表から今回の作業に役立つ無料オープンソース・アドオン一式を提案します（導入済みアドオンで簡潔・綺麗に処理できる作業は生 `bpy` 手打ちよりアドオンを優先活用）。確認なしにバックグラウンドスクリプトへ黙って退行してはいけません。参考画像をすべて目視確認し、必要に応じて [`ovm-board`](../../skills/ovm-board/SKILL.md) を起動します（ローカル URL を会話に出力するだけで、ブラウザを自動で勝手に開かないこと）。
> 3. **単一ライブ前面キャンバスで共創し、ネイティブ制御の原則を厳守する**：3D モデリングは Git worktree ではありません。ユーザーが前面で開いている `.blend` を唯一のライブ作業現場とし、MCP ＋ `bpy`/`bmesh` と `ed.undo_push` を組み合わせてネイティブに Undo 可能なリアルタイム編集を行います。`is_dirty == True` を見ても別名コピーを量産する口実にせず、ユーザーの最新ベースとしてそのまま引き継ぎます（バックグラウンド実行は読み取り専用監査・レンダリング、または複数案の並列探索後に単一ファイルへ明示収束する場合のみ）。造形目的に応じてスカルプト／ボクセル起形・ネイティブ四角面・ハードサーフェス／CAD を自在に併用し、既成の第三者モデル読込、ワンクリック AI 3D 生成の呼び出し、ボクセルリメッシュや小物による隙間の隠蔽は**禁止**です。
> 4. **審美と技術の二軸クローズドループ検証を行う**：造形と見栄えは [`ovm-review-aesthetic`](../../skills/ovm-review-aesthetic/SKILL.md) の多角度実写レンダリングで検証し（制作文脈を持たない独立サブエージェントによる辛口レビューと継続的な「検証 → 修正 → 再検証」収束ループに対応。動的チェックはネイティブ動画優先、不可なら適応型コンタクトシートを作成）、トポロジと変形は [`ovm-review-tech`](../../skills/ovm-review-tech/SKILL.md) のドメイン別スクリプト（[`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py)・[`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py) など）で実測します。「スクリプトにエラーが出ないこと」を「人の目で見て美しいこと」の代わりにしてはいけません。

---

## クイックスタート

ローカルに **Blender**（**5.1+** 推奨。コマンドラインから `blender` を呼べるか、インストール先をエージェントへ伝える）を用意した状態で、1 コマンドで全スキルを導入できます：

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1 では既定の実行ポリシーが npx.ps1 をブロックするため、次を使用：
npx.cmd skills add Somiona/OpenVibeModel
```

これにより、**責務ごとに直交分割された 19 のフラットなスキル** が導入されます。各スキルには「道」（判断基準）と境界だけを厳選して収めており、明快な YAML `description` によって現在の意図に合わせて必要なスキルだけを自在に組み合わせて読み込みます——スタイルリサーチ、三面図補完、ゼロからの起形、顔・口腔・髪型・衣装の精修、ハードサーフェス／CAD、NPR／Live3D レンダリング、リギングと表情演出、3D プリント・縫製型紙、さらには Live2D／Blockbench（YSM）伴走パイプラインや独立した審美・技術二軸検証まで、リファレンス全文をコンテキストに押し込むことはありません。

<details>
<summary><b>おすすめ連携：Blender デュアル MCP 設定（公式 <code>9876</code> + コミュニティ <code>9877</code>、単一ライブ前面キャンバスでリアルタイム共創）</b></summary>
<br />

Blender 側で 2 つのアドオンをポートを分けて同時起動しておくと、前面で開いている `.blend` ウィンドウへエージェントが直接接続し、MCP ＋ `bpy` / `bmesh` によるネイティブ Undo 対応のリアルタイム編集、Blender Python API ドキュメント検索、多角度キャプチャを行えます（詳細な導入手順・Undo 規約・Claude Code / Codex 設定は [environment-and-mcp.md](../../skills/ovm-core/references/environment-and-mcp.md) を参照）：

- **公式 MCP（Blender 5.1+）**：Blender Lab 公式の `MCP` 拡張を導入し、ポートを **`9876`**、MCP 設定名を **`blender-official`** に設定。
- **コミュニティ MCP（Blender 3.0+）**：`uvx mcp-for-blender install-addon` で導入し、3D ビューポートの `N` パネルでポートを **`9877`** に変更、MCP 設定名を **`blender-community`** に設定。

```json
{
  "mcpServers": {
    "blender-official": {
      "command": "uvx",
      "args": ["--from", "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp", "blender-mcp"],
      "env": { "BLENDER_MCP_HOST": "localhost", "BLENDER_MCP_PORT": "9876" }
    },
    "blender-community": {
      "command": "uvx",
      "args": ["mcp-for-blender", "--port", "9877"],
      "env": { "BLENDER_HOST": "localhost", "BLENDER_PORT": "9877" }
    }
  }
}
```

> エージェントへそのまま「OpenVibeModel の `environment-and-mcp.md` に沿って `blender-official`（9876）と `blender-community`（9877）を設定して」と頼むこともできます。

</details>

<details>
<summary>その他の導入方法（単体導入 / <code>git clone</code> / オフライン書き出し）</summary>
<br />

```sh
# 審美レビューと技術検査スキルだけを導入（汎用 Blender モデルの二軸 QA ツールとして活用）
npx skills add Somiona/OpenVibeModel --skill ovm-review-aesthetic --skill ovm-review-tech

# npx を使わずにリポジトリを直接クローンし、パスをエージェントへ伝える
git clone https://github.com/Somiona/OpenVibeModel.git

# クリーンな 19 スキルフォルダを書き出す（Python 3.9+ 標準ライブラリのみ、外部依存ゼロ。Windows は py -3 または python）
python3 tools/export.py dist/
# Windows PowerShell:
py -3 tools/export.py dist/
```

</details>

### そのまま送れるプロンプト例（参考画像や既存プロジェクトを添付）

**ゼロからキャラクター／頭部をモデリング**

```text
添付の参考画像を見て、OpenVibeModel の ovm-core ワークフローに沿って、まず環境と Blender デュアル MCP を確認してから、前面の Blender で編集可能な頭部モデル（全身なら「全身モデル」）を作成してください。最初に設定画の表情の雰囲気とシルエットを確立し、見えない背面は後から直せる仮設として書き出してください。審美・技術の二軸検証を通して比較画像を見せてください。
```

**クロススタイル改変やリサーチによる方向性合わせ**

```text
現在の character.blend を透明感のあるアニメ調ゲーム寄りの質感へ変えつつ、元キャラの雰囲気は残したままケモ耳＋短マズル造形にアレンジしたいのですが、具体的な方向性がまだ言葉にできません。まず ovm-visual-research で参考になるベンチマーク事例を何組か並べて方向を揃えてから、前面の Blender で直接イテレーションしてください。
```

**既存 `.blend` のピンポイント精修**

```text
前面で開いている character.blend に接続し、添付の参考画像と赤入れメモをもとに、目・口・視線はロックしたまま耳根の繋ぎ目と後頭部のシルエットだけ直してください。毎操作でネイティブ Undo ポイントを残し、完了後に同カメラ比較と品質検査レポートを出してください。
```

**既存モデルの二軸検査のみ（審美＋技術）**

```text
model.blend に対して審美レビュー（ovm-review-aesthetic）と技術検査（ovm-review-tech）を別々に実施してください。まず多角度のクレイ表示・シェーディング画像から視覚的に違和感がある点を洗い出し、続いて開いた辺・非多様体・法線反転・ウェイト・サブディビジョン評価差を一覧化してください。
```

**自分で手動モデリングやキャラ設計を学びたい（メンター伴走モード）**

```text
眼窩ループの通し方と耳根の繋ぎ方を自分の手で学びたいので、メインのプロジェクトは直接いじらないでください。ovm-teach で現在の character.blend から安全な練習用コピーを作って 15 分の小課題を出してもらい、私が手で直した後に添削してほしいです。
```

---

## なぜワンクリック AI 3D 生成ではないのか？

Tripo や Meshy といったワンクリック 3D 生成ツールはラフな概念確認には便利ですが、出力は高密度で二次編集しづらい三角面になりがちで、美意識に沿ったピンポイント調整も困難です。**OpenVibeModel は別の道を選びます**——視覚的な審美眼、多彩な造形パラダイム（スカルプト／ボクセル起形・ネイティブ四角面・ハードサーフェス／CAD）、キャラクター造形と物理制作のノウハウ、そしてドメイン別 QA スクリプトをオフラインの Agent Skills として体系化し、Coding Agent が前面の Blender であなたと本当に編集可能なネイティブ資産を共創します：

| 比較項目 | ワンクリック AI 3D 生成 | OpenVibeModel（Agent ＋ Blender ネイティブ共創） |
| :--- | :--- | :--- |
| **メッシュ品質** | 高密度三角面やボクセルリメッシュで後から直しにくい | **スカルプト起形・クリーンな四角面ケージ・精密ハードサーフェス／CAD を適材適所で併用**。どの段階でも頂点調整へ戻れる |
| **協働スタイル** | ブラックボックスで出力待ち、途中介入が難しい | **単一ライブ前面キャンバス共創**：前面 Blender にリアルタイム接続し、1 手ごとにネイティブ `Ctrl/Cmd+Z` で戻せる |
| **審美と局所精修** | 再生成「ガチャ」頼みで目元を直すと顔全体が崩れがち | **独立審美レビュー＋保護領域ロックのピンポイント修整**（視線や輪郭を保ったまま耳根や毛流れだけを調整） |
| **原因特定** | 貫通・ピンチ・リグ破綻の原因が見えにくい | [`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py)・[`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py) 等のドメイン別スクリプトと多角度チェックリストを同梱 |
| **動作方式** | クラウド GPU や有料 API に依存 | **中核は完全オフライン**、ローカルの Blender ＋ 任意の Coding Agent のみ（ネット採風は必要時だけ有効化） |

---

## 19 のワークフロースキル

19 のフラットなスキルは、**事前リサーチと作業場 → 総括ハブと 3D 造形パラダイム → 部位・LookDev・リグ・実体製造 → 審美・技術の二軸検証 → コンパニオン管線・指導・上流還元** の軸で直交分割されており、エージェントが依頼の意図に合わせて自動で組み合わせて読み込みます（`ovm-teach` はユーザーからの明示呼び出し専用）：

```mermaid
flowchart LR
    subgraph Pre["事前リサーチ · 三面図補完 · 作業ボード"]
        VR["ovm-visual-research · スタイル採風"]
        RS["ovm-refsheet · 三面図と白模フィードバック"]
        IG["ovm-imgen · 画像生成プロンプト"]
        BD["ovm-board · 対話型ビジュアルボード"]
    end

    C["ovm-core · 総括 · 環境MCP · 語彙 · 前面共創"]

    subgraph Craft["造形パラダイムと 3D 制作工芸"]
        SC["ovm-blockout-sculpt · スカルプト＆ボクセル起形"]
        PT["ovm-poly-topology · ネイティブ四角面＆リトポ"]
        HS["ovm-hardsurface · ハードサーフェス＆CAD"]
        HF["ovm-head-face · 頭顔・目口・口腔・発毛造形"]
        BW["ovm-body-wardrobe · 体幹・爪尾とレイヤー衣装"]
        LD["ovm-lookdev · マテリアル・レンダリング・NPR"]
        RP["ovm-rig-perform · リグ・ウェイト・表情演出"]
        FB["ovm-fabricate · 3Dプリント＆裁縫型紙"]
    end

    subgraph Loop["二軸検証 · 伴走管線 · 指導 · 還元"]
        RA["ovm-review-aesthetic · 審美レビューと収束ループ"]
        RT["ovm-review-tech · ドメイン別技術検査"]
        L2["ovm-live2d / ovm-blockbench · 伴走パイプライン"]
        TC["ovm-teach · 手動伴走メンター"]
        CT["ovm-contribute · 匿名化フィードバック還元"]
    end

    Pre --> C
    IG -. プロンプト設計 .-> RS
    C --> Craft
    Craft --> RA
    Craft --> RT
    RA -. 継続的な審美修正収束 .-> Craft
    BD -. 全工程の比較と赤入れ .-> RA
    C -. クロス媒体パイプライン .-> L2
    TC -. 安全コピーで添削 .-> RT
    RA -. 実践知見の還元 .-> CT
```

### 総括・リサーチ・三面図補完・対話型作業ボード

| スキル | トリガーと役割 | 主な内容とスクリプト |
| :--- | :--- | :--- |
| [**`ovm-core`**](../../skills/ovm-core/SKILL.md) | **総括ハブ**：着工前 Setup Chore、単一ライブ前面共創、スキル横断ルーティング、Token 最適化 | [環境とデュアル MCP（Undo 実測付き）](../../skills/ovm-core/references/environment-and-mcp.md)、[参考図の解読](../../skills/ovm-core/references/reference-reading.md)、[オープン視覚語彙](../../skills/ovm-core/references/visual-lexicon.md)、[意図→ツール編成](../../skills/ovm-core/references/intent-to-tooling.md)、[`scene_probe.py`](../../skills/ovm-core/scripts/scene_probe.py) |
| [**`ovm-visual-research`**](../../skills/ovm-visual-research/SKILL.md) | 要件が曖昧な段階のスタイル対標探し、エコシステム走査、階層別採風アーカイブ | [エコシステム走査と記号論](../../skills/ovm-visual-research/references/ecosystem-scouting-and-semiotics.md)、[視覚キュレーションと階層アーカイブ（L0/L1/L2）](../../skills/ovm-visual-research/references/visual-curation-and-benchmarking.md) |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | 全工程ローカル増分ビジュアルボード、アセット庫、頭身定規の重ね比較、赤入れ、カード編集 | 既存ディレクトリ互換の `init --minimal`、単一 `workspace.json` ＋ `board.py patch` ホットリロード、CoW `409` 衝突防止保存、[board-schema.md](../../skills/ovm-board/references/board-schema.md)、[`board.py`](../../skills/ovm-board/scripts/board.py) |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | 立ち絵 1 枚から正面／側面／背面の三面図を補完、頭身変換、3D 白模先行ペイントオーバー | [白模ハイブリッド経路](../../skills/ovm-refsheet/references/blockout-hybrid.md)、[スタイル比率・衣装語彙](../../skills/ovm-refsheet/references/style-and-proportion-lexicon.md)、[三面図プロンプト](../../skills/ovm-refsheet/references/turnaround-prompts.md) |
| [**`ovm-imgen`**](../../skills/ovm-imgen/SKILL.md) | 汎用画像生成／部分編集プロンプトコンパイル（GPT-Image および Nano Banana 対応） | [GPT-Image](../../skills/ovm-imgen/references/gpt-image.md)、[Nano Banana](../../skills/ovm-imgen/references/nano-banana.md)、[部分編集と多ラウンド一貫性](../../skills/ovm-imgen/references/editing-and-consistency.md) |

### 造形パラダイムと 3D 制作工芸

| スキル | トリガーと役割 | 主な内容とスクリプト |
| :--- | :--- | :--- |
| [**`ovm-blockout-sculpt`**](../../skills/ovm-blockout-sculpt/SKILL.md) | 初期の大形ボリューム探索、ボクセル／SDF 塊面構成、マルチレゾ彫刻、リトポ引き渡し | [スカルプト起形ワークフロー](../../skills/ovm-blockout-sculpt/references/sculpt-blockout-workflow.md)、[ボクセル／SDF ボリューム造形](../../skills/ovm-blockout-sculpt/references/voxel-sdf-and-volumetric-massing.md)、[リトポ引き渡しとケージ接続](../../skills/ovm-blockout-sculpt/references/retopo-handoff-and-cage-bridge.md) |
| [**`ovm-poly-topology`**](../../skills/ovm-poly-topology/SKILL.md) | ネイティブ頂点・辺・面コントロールケージ、BMesh 面張り、ループ算数、クリーンなリトポ | [ネイティブメッシュと cage.py](../../skills/ovm-poly-topology/references/native-mesh-and-cage.md)、[トポロジ算数とリトポロジ](../../skills/ovm-poly-topology/references/topology-arithmetic-and-retopo.md)、[`cage.py`](../../skills/ovm-poly-topology/scripts/cage.py) |
| [**`ovm-hardsurface`**](../../skills/ovm-hardsurface/SKILL.md) | メカ・フィット型曲面アーマー、武器・小道具、装飾レリーフ、パラメトリック CAD 連携 | [曲面アーマーとブーリアン](../../skills/ovm-hardsurface/references/carapace-and-booleans.md)、[スタイライズ＆装飾レリーフ](../../skills/ovm-hardsurface/references/stylized-and-ornate-relief.md)、[build123d CAD ブリッジ](../../skills/ovm-hardsurface/references/cad-build123d-bridge.md)、[`hardsurface_ops.py`](../../skills/ovm-hardsurface/scripts/hardsurface_ops.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | 頭部全般：頭蓋・比較解剖と Remix、目・口、口腔・鼻腔、耳の付け根、立体髪束造形 | 15 本の詳細リファレンス：[頭頸解剖と Remix](../../skills/ovm-head-face/references/head-neck-anatomy.md) / [写実解剖図譜](../../skills/ovm-head-face/references/realistic-head-neck-anatomy.md)、[目元造形](../../skills/ovm-head-face/references/eye-craft.md)、[口腔と鼻腔](../../skills/ovm-head-face/references/oral-and-nasal-cavities.md)、[短マズル](../../skills/ovm-head-face/references/muzzle-short.md) / [長マズル](../../skills/ovm-head-face/references/muzzle-long.md) / [非人間特殊顔面構造](../../skills/ovm-head-face/references/nonhuman-facial-structures.md) / [人間顔](../../skills/ovm-head-face/references/anime-and-realistic-human.md) / [デフォルメ・ちび](../../skills/ovm-head-face/references/chibi-toy-and-mascot.md)、[立体髪束造形](../../skills/ovm-head-face/references/hair-craft.md) / [7 つの髪造形パイプライン](../../skills/ovm-head-face/references/hair-pipelines.md)、[俯瞰・後頭部シルエット](../../skills/ovm-head-face/references/rear-profile.md) |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | 体幹・四肢の解剖と Remix、関節接続、手足・獣爪・肉球・尻尾、レイヤー衣装 | [体幹解剖と Remix](../../skills/ovm-body-wardrobe/references/body-limb-anatomy-and-remix.md)、[二足体幹と関節](../../skills/ovm-body-wardrobe/references/body-and-joints.md)、[ブリッジと繋ぎ目](../../skills/ovm-body-wardrobe/references/bridges-and-seams.md)、[手足・爪・肉球・尻尾](../../skills/ovm-body-wardrobe/references/hands-feet-paws-tail.md)、[レイヤー衣装と皺](../../skills/ovm-body-wardrobe/references/wardrobe-and-folds.md)、[接触アクセサリと隙間管理](../../skills/ovm-body-wardrobe/references/contacts-and-accessories.md) |
| [**`ovm-lookdev`**](../../skills/ovm-lookdev/SKILL.md) | UV／テクスチャ、NPR×PBR ハイブリッド質感、セルルック／Live3D 感、Blender 5 レンダリング | [NPR×PBR ハイブリッド](../../skills/ovm-lookdev/references/lookdev-npr-pbr-hybrid.md)、[NPR／Live3D と 2D 感](../../skills/ovm-lookdev/references/npr-live3d-and-2d-feel.md)、[毛皮・肌の質感と極端な明度・彩度](../../skills/ovm-lookdev/references/fur-skin-and-color-extremes.md)、[UV と Blender 5 レンダリング](../../skills/ovm-lookdev/references/uv-textures-and-blender5-render.md) |
| [**`ovm-rig-perform`**](../../skills/ovm-rig-perform/SKILL.md) | 関節トポロジ、ボーン、ウェイト、PSD 補正キー、剛体メカ拘束、二軸表情演出 | [関節布線（SVG 4 点）](../../skills/ovm-rig-perform/references/joint-topology.md)、[変形と PSD](../../skills/ovm-rig-perform/references/deformation-and-psd.md)、[補助ボーンと異形生物](../../skills/ovm-rig-perform/references/helper-bones-and-creatures.md)、[機械剛体リグと循環回避](../../skills/ovm-rig-perform/references/mechanical-rigid-rigs.md)、[表情と演技演出](../../skills/ovm-rig-perform/references/expressions-and-acting.md)、補助スクリプト 5 種（[`rig_helpers.py`](../../skills/ovm-rig-perform/scripts/rig_helpers.py) / [`weight_hygiene.py`](../../skills/ovm-rig-perform/scripts/weight_hygiene.py) / [`avatar_prep.py`](../../skills/ovm-rig-perform/scripts/avatar_prep.py) 等） |
| [**`ovm-fabricate`**](../../skills/ovm-fabricate/SKILL.md) | 実体製造向け：3D プリント用シェル／BJD 球体関節、3D→2D 縫製・着ぐるみ型紙展開 | [3D プリントシェルと BJD](../../skills/ovm-fabricate/references/3d-print-shells-and-bjd.md)、[3D→2D 縫製パターニング](../../skills/ovm-fabricate/references/3d-to-2d-sewing-patterning.md) |

### 二軸検証・伴走パイプライン・指導・コミュニティ還元

| スキル | トリガーと役割 | 主な内容とスクリプト |
| :--- | :--- | :--- |
| [**`ovm-review-aesthetic`**](../../skills/ovm-review-aesthetic/SKILL.md) | **審美トラック**：多角度実写撮影、無文脈の独立辛口レビュー、継続的な「検証 → 修正 → 再検証」収束 | [審美批評と美意識](../../skills/ovm-review-aesthetic/references/aesthetic-critique-and-taste.md)、[造形判断と収束停止条件](../../skills/ovm-review-aesthetic/references/judgment-and-stopping.md)、[視覚再検と赤入れ逆写像](../../skills/ovm-review-aesthetic/references/visual-review.md)、[`view_studio.py`](../../skills/ovm-review-aesthetic/scripts/view_studio.py) |
| [**`ovm-review-tech`**](../../skills/ovm-review-tech/SKILL.md) | **技術トラック**：資産パラダイム別に四角面・ハードサーフェス・プリント・型紙・マップ・動的リグを定量監査 | [メッシュ検査と監査](../../skills/ovm-review-tech/references/mesh-check-and-audit.md)、[体系的リグ＆ワイヤーフレーム監査](../../skills/ovm-review-tech/references/systemic-rig-and-wireframe-audit.md)、[`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py)、[`test_quad_mesh.py`](../../skills/ovm-review-tech/scripts/test_quad_mesh.py)、[`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py)、[`check_hardsurface.py`](../../skills/ovm-review-tech/scripts/check_hardsurface.py)、[`check_print_mesh.py`](../../skills/ovm-review-tech/scripts/check_print_mesh.py)、[`check_pattern_mesh.py`](../../skills/ovm-review-tech/scripts/check_pattern_mesh.py)、[`check_maps.py`](../../skills/ovm-review-tech/scripts/check_maps.py)、[`rear_profile.py`](../../skills/ovm-review-tech/scripts/rear_profile.py) |
| [**`ovm-live2d`**](../../skills/ovm-live2d/SKILL.md) | **伴走パイプライン**：Live2D パーツ分け、メッシュ＆パラメータ付け、自動化ルートと VTS 検査 | [パーツ分けとリグ工芸](../../skills/ovm-live2d/references/part-splitting-and-rig-craft.md)、[プログラム経路と VTS](../../skills/ovm-live2d/references/programmatic-routes-and-vts.md)、[`check_live2d_pack.py`](../../skills/ovm-live2d/scripts/check_live2d_pack.py) |
| [**`ovm-blockbench`**](../../skills/ovm-blockbench/SKILL.md) | **伴走パイプライン**：Minecraft Bedrock / `.bbmodel` および Yes Steve Model（YSM） | [Bedrock と `.bbmodel` 工芸](../../skills/ovm-blockbench/references/bedrock-and-bbmodel-craft.md)、[YSM と Molang 工芸](../../skills/ovm-blockbench/references/ysm-and-molang-craft.md)、[`check_bb_ysm.py`](../../skills/ovm-blockbench/scripts/check_bb_ysm.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | **手動伴走メンター**（ユーザー明示呼び出し専用）：独立学習エリアで安全コピーを使って伴走・添削 | 独立 `MISSION.md`／学習記録／用語集、メイン工程の安全な練習コピーとミニ `.blend` 練習場、キャラ設計カリキュラム |
| [**`ovm-contribute`**](../../skills/ovm-contribute/SKILL.md) | **上流への経験還元**：ユーザー同意のうえで実践の詰まりどころや造形突破口を匿名化し Issue/PR 草案化 | [匿名化とプライバシー防衛線](../../skills/ovm-contribute/references/research-and-sanitization.md)、[Issue/PR プレイブック](../../skills/ovm-contribute/references/issue-and-pr-playbook.md) |

> [!NOTE]
> **現在の検証範囲と言語**：第一線の深い実機知見は二足猫科ケモノ（Snow 作例は **Astra 6.3** を用いて Blender 5.4.0 Alpha で反復仕上げ）、S561 のモデリングと演奏ポーズ、および複数回のライブ前面改変・髪型造形・クロススタイル検証に基づいています。その他の異種族・精密 CAD・物理製造・伴走パイプラインは公開の一次業界資料と OSS エコシステム検証を統合したもので、実プロジェクトからの検証とフィードバックを歓迎しています。スキル本文は中国語ですが、最新の Coding Agent は日本語プロンプトからそのまま高精度に読み取れます。スクリプトは標準の `bpy`/`bmesh` と Python 標準ライブラリのみに依存し、推論サーバー等は含みません。

---

## Blender キャラクターモデリング定番アドオン厳選

> 人間のモデラーおよび前面共創向けにまとめた無料・オープンソースのアドオン厳選集です（**Agent Skill ではありません**。OpenVibeModel のスキル自体はこれらを導入しなくても動作します）。着工前の Setup Chore 段階では、エージェントが導入済み拡張を確認したうえで `ovm-core` の対応表からタスクに役立つアドオン一式を提案し、導入済みであれば生 `bpy` 手打ちよりアドオンの機能を優先活用して編集を加速します。

| 工程 | 厳選コンボ（⭐⭐⭐ コア推奨） |
| :--- | :--- |
| **モデリング・リトポロジー** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **スタイライズ髪・毛束造形** | `HairMesh` *(5.1+)* + `Mio3 UV` |
| **リグ・ウェイト・関節補正** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` + `Robust Weight Transfer` |
| **UV・マテリアル** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit 顔トラ・アバター** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` + `MMD Tools` |
| **装備ハードサーフェス・CAD** | `ND` + `Bool Tool` + `CAD Sketcher` + `STEPper Reborn` + `3D Print Toolbox` |

全カテゴリ・推奨ランク・VRChat Unity 関連ツール・導入手順の完全リスト（中国語）はこちら 👉 [**Blender キャラクターモデリング定番アドオン一覧（BLENDER_ADDONS.md）**](../../BLENDER_ADDONS.md)。

---

## 私たちが大切にしていること

私たちは**人と AI の協働**を信じています。単調な反復作業をツールに委ね、観察・美意識・想像力・創作により多くの時間を残したいと考えています。

すべての人間のアーティストに敬意を払います。ひとつの視線をどう生かすのか、なぜこのエッジをここで曲げるのか——そうした判断ははっきり見え、理解され、受け継がれる価値があります。モデリングの途中で不自然な折れに気づいたり、もっとうまい繋ぎ方を思いついたりしたら、ぜひ一緒に改善してください。たった 1 段落の追記でも、次の誰かの遠回りを減らせます。

> **Respect all the fantasy works.**

---

## 関連リンク・貢献・ライセンス

| 項目 | リンクと詳細 |
| :--- | :--- |
| **おすすめアドオン一覧** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md) — Blender キャラクター制作向け無料／OSS アドオン厳選集（非 Skill、手動精修の参考に） |
| **モデリング手記** | [Snow の耳はもう溶接したのに、どうして貼り付けたように見えるの？](../../proj/snow/2026-12-15/README.md) · 同一カメラで見る耳根・短マズル・首肩・後頭部の毛束。 |
| **失敗と改善の記録** | [docs/lessons.md](../lessons.md) — Snow プロジェクトのリアルなつまずき記録と[次に最もほしい比較ケース](../lessons.md#下一批最有用的对照) |
| **参考資料インデックス** | [docs/sources.md](../sources.md) — 制作中に参照した公開資料の出典（普段のスキル利用は完全オフライン） |
| **コントリビュート** | [CONTRIBUTING.ja.md](CONTRIBUTING.ja.md) または [Issue を作成](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **コード・スキル ライセンス** | [MIT License](../../LICENSE)（`skills/`・`tools/`・`tests/` およびリポジトリ文書に適用） |
| **作例素材ライセンス** | [CC BY-NC-SA 4.0](../../examples/LICENSE)（`examples/` および [Snow の誕生日記](../../proj/snow/README.md) の掲載画像に適用。Snow のキャラクターおよび画像の著作権は **Gelercatty** に帰属） |
