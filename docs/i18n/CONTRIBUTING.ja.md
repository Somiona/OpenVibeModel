<div align="center">

# コントリビュートガイド

**ひとつのモデリング判断を、再現できるかたちで残そう**

[简体中文](../../CONTRIBUTING.md) &nbsp;·&nbsp; [English](CONTRIBUTING.en.md) &nbsp;·&nbsp; **日本語** &nbsp;·&nbsp; [Русский](CONTRIBUTING.ru.md) &nbsp;·&nbsp; [Français](CONTRIBUTING.fr.md)

</div>

---

最小の貢献は、たった 1 段落の修正から始められます。

たとえば「目元がしっくりこない」とき、眼球を固定して上まぶたの頂点だけ動かしたら解決した——そのときのカメラ角度、動かした箇所、確認方法を書いておくだけで、次の創作者や Coding Agent がそのまま再現できます。うまくいかなかった反例を [Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) で共有したり、多言語ドキュメントの表現を磨いたりするのも大歓迎です。

> [!TIP]
> **価値の高い改訂の例**
>
> > 半目にしたときまつ毛ラインが眼球に食い込む。まずまつ毛を非表示にし、側面から開眼・半目・閉眼を比較する。中間だけで食い込むなら両端点は固定したまま、眼球表面の弧に沿って中間位置を持ち上げ、まぶた内側の折り返し列も一緒に動かす。まつ毛を再表示して斜めから再確認する。
>
> **「現象・切り分け手順・確認アングル」** がそろった記述がもっとも実用的です。特定のキャラ類型だけで検証した知見は前提条件を残し、未検証の推論には「試作 / 未実測」と明記してください。

---

## 1. どこを編集すればいい？

本リポジトリは `npx skills` に対応した **11 つのフラットなワークフロースキル**（`skills/<name>/SKILL.md`）で構成されています：

| 追加・改善したい内容 | 編集先 |
| :--- | :--- |
| メインワークフロー、クロスプラットフォーム環境、三面図の計測、造形判断、トポロジ原則 | [`skills/ovm-native/`](../../skills/ovm-native/SKILL.md)（`SKILL.md`・`references/`） |
| 軽量オープンディレクトリ規約とゼロ依存ローカル増分ビジュアルボード（`board.py`・フロントエンド） | [`skills/ovm-board/`](../../skills/ovm-board/SKILL.md)（`SKILL.md`・`references/`・`scripts/`・`assets/`） |
| コールドスタート企画収束、三面図リファレンス補完、スタイル／衣装語彙と 3D 先行ハイブリッド手順 | [`skills/ovm-refsheet/`](../../skills/ovm-refsheet/SKILL.md)（`SKILL.md`・`references/`） |
| GPT-Image-2.6・Nano Banana 3 向け汎用画像生成プロンプト設計 | [`skills/ovm-imgen-gpt-image/`](../../skills/ovm-imgen-gpt-image/SKILL.md) · [`skills/ovm-imgen-nano-banana/`](../../skills/ovm-imgen-nano-banana/SKILL.md) |
| 編集モード / BMesh / Python の構築手法と `cage.py` | [`skills/ovm-native-mesh/`](../../skills/ovm-native-mesh/SKILL.md)（`SKILL.md`・`scripts/`） |
| 頭蓋・後頭部、目口ループとまばたき、耳根と髪束、各キャラ顔型 | [`skills/ovm-head-face/`](../../skills/ovm-head-face/SKILL.md)（`SKILL.md`・`references/`） |
| 二足体幹と関節、手足と尻尾、レイヤー衣装と干渉対策 | [`skills/ovm-body-wardrobe/`](../../skills/ovm-body-wardrobe/SKILL.md)（`SKILL.md`・`references/`） |
| 関節折りたたみ布線、3-to-1 増減線、リグ・ウェイト、ポーズ補正と `pose_audit.py` | [`skills/ovm-rig-deform/`](../../skills/ovm-rig-deform/SKILL.md)（`SKILL.md`・`references/`・`scripts/`） |
| 視覚チェック・赤入れ逆算と `check_mesh.py` 検査スクリプト | [`skills/ovm-review/`](../../skills/ovm-review/SKILL.md)（`SKILL.md`・`references/`・`scripts/`） |
| 手動モデリング＆キャラ設計メンター、練習場レシピと学習テンプレート | [`skills/ovm-teach/`](../../skills/ovm-teach/SKILL.md)（`SKILL.md`・`references/`） |
| 公開権限のある作例比較画像（WebP / SVG のみ許可、ラスターは WebP `q90` 推奨） | `examples/`（[CC BY-NC-SA 4.0](../../examples/LICENSE)）と [docs/lessons.md](../../docs/lessons.md) |
| 参考にした外部記事・講座・資料の出典 | [docs/sources.md](../../docs/sources.md) |
| README・コントリビュートガイド本文および翻訳 | [README.md](../../README.md)・[CONTRIBUTING.md](../../CONTRIBUTING.md)・`docs/i18n/` |

---

## 2. スキル作成・編集のルール

**原則として既存スキルまたは配下の `references/` に追記してください。** トリガー条件が明確に独立しており、YAML `description` で単独発火させたい場合のみ `skills/ovm-<英小文字名>/SKILL.md` を新設します。

以下の規約は `tools/check.py` で自動検証されます：

1. **フラット構造を維持**：必ず `skills/ovm-<name>/SKILL.md` に配置し、階層を深くしないでください。リポジトリ直読み・`.agents/skills/`・`~/.agents/skills/` のいずれでも兄弟リンク `../<name>/SKILL.md` がそのまま通ります。
2. **1 行形式の YAML フロントマター**：ディレクトリ名と `name`（`ovm-[a-z0-9-]+`、64 文字未満）を一致させます。`description` は 1 行・1024 文字以内で、半角 `: `・` #`・`<>` を含めないでください。多言語プロンプトから自動ヒットしやすくするため、簡潔な英語キーワードを添えるのがおすすめです。
3. **完全オフラインとリンク到達性**：詳細ガイドは `references/`、スクリプトは `scripts/` に置き、そのスキルの `SKILL.md` と主入口 [`ovm-native`](../../skills/ovm-native/SKILL.md) の両方から相対リンクで辿れるようにします。`skills/` 内では**外部 `http://` / `https://` リンク禁止**です（出典は [docs/sources.md](../../docs/sources.md) へ）。
4. **リポジトリ相対パスをハードコードしない**：Blender CLI の実行例は `--python <スキル名>/scripts/<スクリプト>.py`（例：`<ovm-review>/scripts/check_mesh.py`）の形式で書き、どこにインストールされても動かせるようにします。
5. **画像・大型ファイル**：リポジトリ内の画像（`examples/`・`proj/`・`skills/` など）は **`.webp` または `.svg` のみ許可**されます。ラスター画像は事前に WebP（`cwebp -q 90 -m 6` 推奨）へ変換して元の `.png`/`.jpg` を削除し、他形式の画像や `.blend`・`.zip`・`dist/` 出力はコミットしないでください（`tools/check.py` で強制検証されます）。

**最小テンプレート：**

```markdown
---
name: ovm-example
description: いつ自動トリガーされ、どんなモデリング課題を解くかを 1 行で記述（英語キーワード併記推奨）。
---

# この手順で解決する課題

対象範囲と入力を明記し、「観察 → 操作 → 再確認」の順で書きます。代表的な失敗サインと戻せる修正案を 1 つ入れ、どのキャラ・状態で検証したか書き添えてください。
```

---

## 3. PR 作成とローカル検証

1. **Fork して `main` からブランチを作成**：1 PR = 1 テーマを心がけてください。文章修正や翻訳改善は GitHub の Web エディタから直接 PR を出せます。
2. **根拠のレベルを明記**：PR 本文で「Blender 実機で検証済み（バージョン・対象・ポーズ明記）」「汎用手順からの試作」「未確認の範囲」を区別してください。
3. **ローカルチェックを実行**（リポジトリ直下、Python 3.9+ 標準ライブラリのみ。GitHub Actions でも同じチェックが走ります）：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. **`npx skills` 検出を確認**（スキル構造や frontmatter を変えた場合）：

```sh
npx skills add . --list
```

5. **Blender 実機テスト**（Python ジオメトリや検査スクリプトを変更した場合）：ローカルの一時フォルダで実際に動かし、Blender バージョンと制限を明記してください。検査スクリプトの単体セルフテスト [test_mesh.py](../../skills/ovm-review/scripts/test_mesh.py) も利用できます（CI 上では Blender は実行されません）：

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review/scripts/test_mesh.py
```

6. **PR を送信**：`Somiona/OpenVibeModel:main` 宛てにテンプレートに沿って作成してください。

---

## 4. ライセンス・クレジット・創作者への配慮

- **ライセンス区分**：
  - スキル文書・Python スクリプト・ツール一式：[MIT License](../../LICENSE)
  - `examples/` ディレクトリ内の全作例・展示画像：[CC BY-NC-SA 4.0](../../examples/LICENSE)（表示 - 非営利 - 継承）。新しい作例を追加する際は、そのフォルダの `README.md` と `examples/LICENSE` に著作権者・クレジットを明記してください。
- **公開権限のある素材のみ**：他者の有料講座、無断使用の設定画、クライアント案件ファイル、第三者モデル、個人チャットのログはアップロードしないでください。スクショやスクリプトから個人パス・アカウント・秘密情報を必ず除去してください。
- **オフライン安全性**：見知らぬ外部スクリプトのダウンロード、参考画像の外部送信、ユーザー環境の無断変更をエージェントに指示しないでください。

クレジット漏れや出典・権利範囲に問題を見つけた場合は、[Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) で該当ファイルをお知らせいただければ速やかに対応します。
