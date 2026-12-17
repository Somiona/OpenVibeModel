<div align="center">

# OpenVibeModel

**AI Coding Agent が Blender で頂点・辺・面から編集可能な 3D キャラクターを組めるスキル集**

<sub>完全オフライン・ネイティブ四角面ワークフロー · Claude Code / Codex / Cursor / Antigravity / Astra 6.3 対応 · <code>npx skills</code> 一括導入</sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-11%20skills-10b981?style=flat-square)](#クイックスタート)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; [English](README.en.md) &nbsp;·&nbsp; **日本語** &nbsp;·&nbsp; [Русский](README.ru.md) &nbsp;·&nbsp; [Français](README.fr.md)

<br />

[クイックスタート](#クイックスタート) &nbsp;·&nbsp; [11 のスキル](#11-つのワークフロースキル) &nbsp;·&nbsp; [おすすめアドオン](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Snow サンプル](../../examples/snow/README.md) &nbsp;·&nbsp; [振り返り](../../docs/lessons.md) &nbsp;·&nbsp; [コントリビュート](CONTRIBUTING.ja.md)

</div>

<br />

<table>
  <tr>
    <td width="47%" align="center">
      <a href="../../examples/snow/input/concept.webp"><img src="../../examples/snow/input/concept.webp" alt="Snow キャラクター設定表" width="100%" /></a><br />
      <sub><b>入力</b> · 2D キャラクター設定画</sub>
    </td>
    <td width="23%" align="center">
      <a href="../../examples/snow/output/Full.webp"><img src="../../examples/snow/output/Full.webp" alt="Blender 全身ネイティブメッシュ" width="100%" /></a><br />
      <sub><b>出力</b> · 全身ネイティブメッシュ</sub>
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
      <sub><b>ネイティブ四角面・頭部トポロジ</b> · 青線はまぶたと眼窩、橙線は唇縁とマズル。下段は耳の付け根・まばたき・口周りの拡大 · <a href="../../examples/snow/output/Topology.webp">高解像度で開く</a></sub>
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

詳細な解説は [Snow ケーススタディ](../../examples/snow/README.md) と [振り返り](../../docs/lessons.md) をご覧ください。

</details>

<br />

> [!IMPORTANT]
> **🤖 Coding Agent（Claude Code / Codex / Cursor / Antigravity / Astra 6.3 など）の方へ — まずここを読んでください**
>
> ユーザーから Blender のキャラクターモデリング・局所修正・メッシュ検査を依頼されたら、次の 4 ステップを徹底してください：
>
> 1. **まずスキルを導入または読み込む**：`npx skills add Somiona/OpenVibeModel`（Windows PowerShell 5.1 では `npx.cmd skills add Somiona/OpenVibeModel`）で 11 のフラットスキルを導入します。すでに本リポジトリ内なら [`AGENTS.md`](../../AGENTS.md) と [`skills/ovm-native/SKILL.md`](../../skills/ovm-native/SKILL.md) を最初に読んでください（手動モデリングやキャラ設計を学びたい場合は [`ovm-teach`](../../skills/ovm-teach/SKILL.md) へ）。
> 2. **着手前に環境・範囲とデュアル MCP を確認する**：`blender --version` と参考画像・作業範囲を確認すること。Blender MCP が未導入なら [`blender-mcp.md`](../../skills/ovm-native/references/blender-mcp.md) に沿ってユーザーの同意を得たうえで導入を支援します：**公式 MCP** はポート **`9876`**・設定名 **`blender-official`**、**コミュニティ MCP**（`mcp-for-blender`）はポート **`9877`**・設定名 **`blender-community`**。
> 3. **対象プロジェクトを Blender で開いて直接編集し、四角面原則を厳守する**：制作中は対象 `.blend` を Blender で開き、**MCP + `bpy` / `bmesh` やスクリプトを優先して**モデル編集（メッシュ構築・トポロジ調整・モディファイア・シェイプキー・ポーズ・撮影）を進めます（MCP なしでも CLI 単独で動作可）。**Computer Use** 機能がある場合は、アドオン有効化やビューポート操作などの補助として Blender GUI 操作を併用できます。既成モデル読込、コミュニティ MCP 内のワンクリック 3D 生成や外部アセット取得による代用、ボクセルリメッシュ、小物で隙間を隠す対処は**禁止**です。
> 4. **各マイルストーンで二重検証する**：正面・斜め・側面を同一カメラで設定画と比較し、別名保存した `.blend` で [`ovm-review`](../../skills/ovm-review/SKILL.md) の `check_mesh.py`（リグ・ウェイト・動的変形を含む場合は [`ovm-rig-deform`](../../skills/ovm-rig-deform/SKILL.md) の `pose_audit.py` も併用）を実行します。トポロジ統計・再現度・未検証ポーズは分けて報告してください。

---

## クイックスタート

ローカルに **Blender** をインストールした状態で、1 コマンドで導入できます：

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1（既定ポリシーで npx.ps1 がブロックされる場合）：
npx.cmd skills add Somiona/OpenVibeModel
```

ワークフロー別に整理された **11 つのフラットなスキル** が入り、YAML の `description` により必要なスキルだけが会話内容から自動トリガーされます。

<details>
<summary><b>おすすめ連携：Blender デュアル MCP 設定（公式 <code>9876</code> + コミュニティ <code>9877</code> でリアルタイム編集）</b></summary>
<br />

2 つのアドオンを別ポートで起動しておくと、開いている `.blend` に対してエージェントが MCP + `bpy`/`bmesh` で直接モデル編集・API 検索・ビューポート撮影を行えます（詳細手順と Claude Code / Codex 用コマンドは [blender-mcp.md](../../skills/ovm-native/references/blender-mcp.md)）：

- **公式 MCP（Blender 5.1+）**：Blender Lab 公式 `MCP` 拡張をポート **`9876`** で起動し、設定名 **`blender-official`** で登録。
- **コミュニティ MCP（Blender 3.0+）**：`uvx mcp-for-blender install-addon` で導入し、3D ビューの `N` パネルでポートを **`9877`** に変更して **`blender-community`** として登録。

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

</details>

<details>
<summary>その他の導入方法（単体導入 / <code>git clone</code> / オフライン出力）</summary>
<br />

```sh
# 検査・レビュー用スキルだけ単体導入（汎用 Blender メッシュチェッカーとして利用可能）
npx skills add Somiona/OpenVibeModel --skill ovm-review

# npx を使わずにリポジトリを直接クローン
git clone https://github.com/Somiona/OpenVibeModel.git

# クリーンな 11 スキルフォルダを書き出す（Python 3.9+ 標準ライブラリのみ）
python3 tools/export.py dist/
# Windows PowerShell:
py -3 tools/export.py dist/
```

</details>

### そのまま使えるプロンプト例（参考画像を添付して送信）

**新規モデリング（頭部 / 全身）**

```text
添付の参考画像をもとに、OpenVibeModel の ovm-native ワークフローを使ってローカルの Blender で頂点・辺・四角面から編集可能な頭部モデル（全身なら「全身モデル」）を作成してください。目元とシルエットを優先的に維持し、見えない背面は後から直せる仮設として記録してください。編集可能な .blend、正面・斜め・側面レンダリング、check_mesh.py の結果を納品してください。
```

**既存 `.blend` のピンポイント修正**

```text
このフォルダの character.blend を開き、添付の参考画像と赤入れメモに従って、目口と視線はロックしたまま耳の付け根の折れと後頭部のシルエットだけ修正してください。修正前後の比較画像とメッシュ検査結果を出してください。
```

**トポロジ品質チェックのみ**

```text
ovm-review を使って model.blend を検査し、開いた辺・非多様体・法線反転・ケージとサブディビジョン後の差異を一覧化して、優先的に直すべき箇所を教えてください。
```

**手動モデリングやキャラ設計を学びたい（メンター伴走モード）**

```text
目のループと耳の付け根の繋ぎ方を自分で手を動かして学びたいです。メインの .blend は直接いじらず、ovm-teach で character.blend の練習用コピー（または専用のミニ練習場）を作って 15 分の課題を出して、終わったら添削してください。
```

---

## ワンクリック AI 3D 生成との違い

Tripo や Meshy などは素早いプロトタイプ確認に便利ですが、密な三角面になりやすく細部の修正やリグ入れに向きません。**OpenVibeModel は逆のアプローチ**をとり、実践的な造形判断・トポロジ設計・検証スクリプトをオフラインの Agent Skills にして、Blender 上で直接編集できるネイティブ四角面を組みます：

| 比較項目 | ワンクリック AI 3D 生成 | OpenVibeModel（Agent + Blender ネイティブ） |
| :--- | :--- | :--- |
| **メッシュ構造** | 高密度三角面・リメッシュで編集しづらい | **きれいな四角面コントロールケージ**。どの段階でも手直し可能 |
| **局所修正** | 再生成ガチャで目元を直すと顔全体が崩れがち | **保護領域を固定して局所修正**（例：視線は変えず耳根だけ直す） |
| **原因特定** | ブラックボックスで破綻原因が追いにくい | [`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) と視点チェックで問題の辺・面を特定 |
| **動作環境** | クラウド GPU や有料 API が必要 | **完全オフライン**（ローカル Blender + 任意の Coding Agent） |

---

## 11 つのワークフロースキル

リファレンス準備（汎用画像生成プロンプト 2 種を含む）とローカル増分ビジュアルボード、6 つの制作・検証スキル、さらに手動伴走メンター [`ovm-teach`](../../skills/ovm-teach/SKILL.md) が一気通貫で連携します：

```mermaid
flowchart LR
    R["ovm-refsheet · リファレンス準備"] --> A["ovm-native · 読図と計画"]
    IG["ovm-imgen-gpt-image / nano-banana"] -. プロンプト設計 .-> R
    A --> B["ovm-native-mesh · 四角面構築"]
    B --> C["ovm-head-face · 頭部と顔型"]
    B --> D["ovm-body-wardrobe · 体幹と衣装"]
    B --> F["ovm-rig-deform · 関節布線とリグ変形"]
    C --> E["ovm-review · 視覚比較と検査"]
    D --> E
    F --> E
    W["ovm-board · ローカル視覚ボード"] -. 核色 / 重ね比較 / 赤入れ .-> R
    W -. マイルストーン確認 .-> E
    T["ovm-teach · 手動モデリング＆設計メンター"] -. 安全コピー / 課題添削 .-> E
```

| スキル | 自動トリガー場面 | 主な内容 |
| :--- | :--- | :--- |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | フォルダ整理、カラーパレット調整、重ね比較、仮想ゾーン整理、赤入れスケッチ | オープン構成（`design/ model/ export/ work/ board/`）、単一増分 `board/workspace.json` + `board.py patch`、ゼロ依存 HTML 無限ボードと `sha256` 経路自動修復 |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | 曖昧な企画の収束、立ち絵1枚からの三面図補完、頭身変換、3D 白模先行ペイントオーバー | 非閉鎖型 3D スタイル・衣装語彙、L1/L2 仕上げ度選択、任意 SVG 輪郭／模様ブループリントと 3D 白模フィードバック |
| [**`ovm-imgen-gpt-image`**](../../skills/ovm-imgen-gpt-image/SKILL.md) | GPT-Image-2.6（Flare / Sunburst）向けプロンプト作成・API パラメータ調整 | パラメータ行列、生成／SVG／GIF 形式、`markup` 部分編集、複数参照合成と品質チェック |
| [**`ovm-imgen-nano-banana`**](../../skills/ovm-imgen-nano-banana/SKILL.md) | Nano Banana 3 向けプロンプト作成・呼び出し設定 | コア習慣・モード行列、スケッチ／マスク編集、透過切り抜き・多層 PNG/SVG、厳密 HEX 制御と 4K/8K 拡大 |
| [**`ovm-native`**](../../skills/ovm-native/SKILL.md) | 設定画や途中データからの設計、クロスプラットフォーム環境、デュアル MCP、C0–C3 進行 | メインワークフロー、[環境トラブル対策](../../skills/ovm-native/references/environment.md)、[Blender デュアル MCP 連携ガイド](../../skills/ovm-native/references/blender-mcp.md)、参考図の計測、造形判断、トポロジ原則 |
| [**`ovm-native-mesh`**](../../skills/ovm-native-mesh/SKILL.md) | 編集モード・BMesh・Python での面張りやミラー | ネイティブ構築手順、オフライン動作する [`cage.py`](../../skills/ovm-native-mesh/scripts/cage.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | 頭部・顔、まばたき貫通、耳根段差、房髪、顔型 | 頭蓋・後頭部、目口ループと半閉じ補正、耳と髪、猫科ケモノ / アニメ / 長マズル / ちび指針 |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | 二足体幹と関節、肉球・爪・尻尾、服の貫通対策 | 関節の橋渡しと辺数調整、手足と尻尾、レイヤー衣装と干渉エリア対策 |
| [**`ovm-rig-deform`**](../../skills/ovm-rig-deform/SKILL.md) | 関節折りたたみ布線、3-to-1 増減線、ボーン・ウェイト、補正シェイプキーと動的変形 | 関節トポロジ（SVG 図解 4 点）、二足/四足/多肢/有翼の運動鎖、スキニングとポーズ補正、マルチフレーム検査 [`pose_audit.py`](../../skills/ovm-rig-deform/scripts/pose_audit.py) |
| [**`ovm-review`**](../../skills/ovm-review/SKILL.md) | 設定画・赤入れ照合、任意の `.blend` 品質チェック | 同一カメラ比較、赤入れのケージ逆算、[`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) & [`test_mesh.py`](../../skills/ovm-review/scripts/test_mesh.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | 手動 Blender モデリング・トポロジ・キャラ設計を学びたいとき | 独立学習フォルダ（`MISSION.md`・学習記録・用語集）、安全な練習用 `.blend` コピー＆ミニ練習場、Markdown 課題、キャラ設計カリキュラムと MCP/スクリプト添削 |

> [!NOTE]
> **現在の対応範囲**：初版の実践知見は主に二足猫科ケモノ（Snow 作例は **Astra 6.3** + Blender 5.4.0 Alpha で検証）に基づいています。アニメ顔・長マズル・ちびキャラの指針は試作版で、実データでの検証 PR を歓迎しています。スキル本文は中国語ですが、最新の Coding Agent なら日本語プロンプトからそのまま問題なく利用できます。推論サーバー等は含まれません。

---

## Blender キャラクターモデリング定番アドオン厳選

> 人間のモデラー向けにまとめた無料・オープンソースのアドオン集です（**Agent Skill ではありません**。OpenVibeModel スキル自体はこれらの導入なしで動作します）。ユーザーがすでに導入済み、または Coding Agent と相談のうえ導入を希望した場合は、Agent がアドオンの機能呼び出しやコード再利用によって、対称化・ウェイト調整・表情／ポーズシェイプキー検査などを手早く進めることもできます。

| 工程 | 厳選コンボ（⭐⭐⭐ コア推奨） |
| :--- | :--- |
| **モデリング・リトポロジー** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **リグ・ウェイト・関節補正** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` |
| **UV・マテリアル** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit 顔トラ・アバター** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` / `Cats` |
| **ハードサーフェス・CAD** | `CAD Sketcher` + `Bool Tool` + `STEPper Reborn` + `3D Print Toolbox` |

全カテゴリ・VRChat Unity ツール・導入方法の完全リスト（中国語）はこちら 👉 [**BLENDER_ADDONS.md**](../../BLENDER_ADDONS.md)。

---

## 私たちが大切にしていること

私たちは**人と AI の協働**を信じています。機械的な反復作業をツールに任せ、観察・美意識・想像力・創作にもっと時間を使えるようにしたいと考えています。

すべての人間のアーティストに敬意を払います。瞳の表情をどう残すか、なぜここでエッジを曲げるのか——そうした判断が誰でも見て学び、試して改善できる透明な知識であってほしいと願っています。小さな疑問や 1 段落の修正でも大歓迎です。

> **Respect all the fantasy works.**

---

## 関連リンク・貢献・ライセンス

| 項目 | リンクと詳細 |
| :--- | :--- |
| **おすすめアドオン集** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md)（キャラクター制作向け無料・OSS アドオン一覧／Skill 外の参考資料） |
| **失敗と改善の記録** | [docs/lessons.md](../../docs/lessons.md)（Snow プロジェクトの実例と[募集中の比較ケース](../../docs/lessons.md#下一批最有用的对照)） |
| **参考資料一覧** | [docs/sources.md](../../docs/sources.md)（制作時に参照した公開資料。スキルは完全オフライン） |
| **コントリビュート** | [CONTRIBUTING.ja.md](CONTRIBUTING.ja.md) または [Issue を作成](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **コード・スキル** | [MIT License](../../LICENSE)（`skills/`・`tools/`・`tests/`・ドキュメント） |
| **作例・サンプル** | [CC BY-NC-SA 4.0](../../examples/LICENSE)（`examples/` 全体。[`examples/snow/`](../../examples/snow/README.md) の著作権は **Gelercatty** に帰属） |
