<div align="center">

# OpenVibeModel

**Apprenez à tout AI Coding Agent à modéliser des personnages 3D propres et éditables dans Blender — sommet par sommet, arête par arête, quad par quad.**

<sub>Workflow natif en quads 100 % hors ligne · Compatible Claude Code / Codex / Cursor / Antigravity / Astra 6.3 · Installation via <code>npx skills</code></sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-11%20skills-10b981?style=flat-square)](#démarrage-rapide)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; [English](README.en.md) &nbsp;·&nbsp; [日本語](README.ja.md) &nbsp;·&nbsp; [Русский](README.ru.md) &nbsp;·&nbsp; **Français**

<br />

[Démarrage rapide](#démarrage-rapide) &nbsp;·&nbsp; [Les 11 skills](#les-11-skills-du-workflow) &nbsp;·&nbsp; [Add-ons Blender](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Cas Snow](../../examples/snow/README.md) &nbsp;·&nbsp; [Retours d'expérience](../../docs/lessons.md) &nbsp;·&nbsp; [Contribuer](CONTRIBUTING.fr.md)

</div>

<br />

<table>
  <tr>
    <td width="47%" align="center">
      <a href="../../examples/snow/input/concept.webp"><img src="../../examples/snow/input/concept.webp" alt="Planche de concept 2D Snow" width="100%" /></a><br />
      <sub><b>Entrée</b> · Planche de concept 2D</sub>
    </td>
    <td width="23%" align="center">
      <a href="../../examples/snow/output/Full.webp"><img src="../../examples/snow/output/Full.webp" alt="Corps entier natif Blender" width="100%" /></a><br />
      <sub><b>Sortie</b> · Corps entier natif</sub>
    </td>
    <td width="30%" align="center">
      <a href="../../examples/snow/output/Portrait.webp"><img src="../../examples/snow/output/Portrait.webp" alt="Gros plan visage Blender" width="100%" /></a><br />
      <sub><b>Sortie</b> · Regard &amp; museau court</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center">
      <a href="../../examples/snow/output/Topology.webp"><img src="../../examples/snow/output/Topology.webp" alt="Topologie en quads de la tête en 6 vues : face, 3/4, profil en haut ; racine d'oreille, paupières et bouche en bas" width="100%" /></a><br />
      <sub><b>Topologie native en quads (tête)</b> · Boucles bleues : paupières &amp; orbites ; boucles orange : lèvres &amp; museau ; en bas : oreille, clignement &amp; bouche · <a href="../../examples/snow/output/Topology.webp">Ouvrir en haute définition</a></sub>
    </td>
  </tr>
</table>

<p align="center">
  <sub>L'exemple <b>Snow</b> a été réalisé avec <b>Astra 6.3</b> et plusieurs cycles de retours humains (© Gelercatty · <a href="../../examples/LICENSE">CC BY-NC-SA 4.0</a>). Illustration méthodologique uniquement — jamais réutilisé comme base mesh.</sub>
</p>

<details>
<summary><b>Voir plus : tête nue sous 3 angles &amp; palette d'expressions</b></summary>
<br />

| Comparaison coiffé vs tête nue (face / 3/4 / profil) |
| :---: |
| [![Comparaison coiffé et tête nue](../../examples/snow/output/Face.webp)](../../examples/snow/output/Face.webp) |

| Regard, inclinaison de tête &amp; expressions buccales |
| :---: |
| [![Palette d'expressions](../../examples/snow/output/Expressions.webp)](../../examples/snow/output/Expressions.webp) |

Analyse complète dans l'[étude de cas Snow](../../examples/snow/README.md) et les [retours d'expérience](../../docs/lessons.md).

</details>

<br />

> [!IMPORTANT]
> **🤖 Si vous êtes un Coding Agent (Claude Code / Codex / Cursor / Antigravity / Astra 6.3, etc.), lisez ceci en premier**
>
> Pour toute demande de modélisation, retouche ou audit Blender, suivez ces 4 étapes :
>
> 1. **Installez ou chargez le skill d'entrée** : exécutez `npx skills add Somiona/OpenVibeModel` (ou `npx.cmd skills add Somiona/OpenVibeModel` sous Windows PowerShell 5.1) pour installer les 11 skills plats ; si vous êtes déjà dans ce dépôt, commencez par [`AGENTS.md`](../../AGENTS.md) et [`skills/ovm-native/SKILL.md`](../../skills/ovm-native/SKILL.md) (passez à [`ovm-teach`](../../skills/ovm-teach/SKILL.md) si l'utilisateur souhaite apprendre la modélisation manuelle).
> 2. **Vérifiez l'environnement, le périmètre et le double MCP Blender** : lancez `blender --version` et confirmez la référence ainsi que l'objectif exact. Si aucun MCP Blender n'est configuré, demandez l'accord de l'utilisateur et guidez l'installation via [`blender-mcp.md`](../../skills/ovm-native/references/blender-mcp.md) : **MCP officiel** sur le port **`9876`** nommé **`blender-official`**, et **MCP communautaire** (`mcp-for-blender`) sur le port **`9877`** nommé **`blender-community`**.
> 3. **Ouvrez le `.blend` cible en direct et restez 100 % natif** : ouvrez le projet cible dans Blender pendant la modélisation et **privilégiez MCP + `bpy` / `bmesh` ou les scripts** pour éditer le modèle en direct (maillage, topologie, modificateurs, shape keys, poses et rendus ; repli CLI hors ligne possible sans MCP) ; si vous disposez de **Computer Use**, vous pouvez le combiner en complément pour piloter l'interface GUI de Blender (activation d'extensions, réglages viewport). **Interdiction** d'importer un modèle tiers, d'utiliser les générateurs 3D ou banques d'assets du MCP communautaire à la place des quads natifs, de faire un voxel remesh ou de cacher un défaut derrière un accessoire.
> 4. **Double validation à chaque jalon** : rendez face / 3/4 / profil à caméra fixe face au concept, puis exécutez `check_mesh.py` d'[`ovm-review`](../../skills/ovm-review/SKILL.md) sur une copie du `.blend` (et `pose_audit.py` d'[`ovm-rig-deform`](../../skills/ovm-rig-deform/SKILL.md) dès qu'il y a rig/poids/poses). Rapportez séparément topologie, fidélité visuelle et poses non testées.

---

## Démarrage rapide

Assurez-vous que **Blender** est installé localement (`blender` dans le `PATH`, ou indiquez son chemin à votre agent), puis installez en une commande :

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1 (la stratégie par défaut bloque npx.ps1) :
npx.cmd skills add Somiona/OpenVibeModel
```

Vous obtenez **11 skills plats par étape de workflow** : grâce à leur champ YAML `description`, votre agent ne charge automatiquement que le skill utile, sans encombrer son contexte.

<details>
<summary><b>Recommandé : configurer le double MCP Blender (officiel <code>9876</code> + communautaire <code>9877</code>) pour éditer en direct</b></summary>
<br />

Activez les deux extensions sur des ports distincts pour permettre à votre agent d'éditer votre `.blend` ouvert en direct via MCP + `bpy`/`bmesh`, interroger la documentation officielle de l'API Python et capturer le viewport (guide complet et commandes Claude Code / Codex dans [blender-mcp.md](../../skills/ovm-native/references/blender-mcp.md)) :

- **MCP officiel (Blender 5.1+)** : installez l'extension officielle Blender Lab `MCP` sur le port **`9876`**, sous le nom **`blender-official`**.
- **MCP communautaire (Blender 3.0+)** : exécutez `uvx mcp-for-blender install-addon`, passez le port du panneau latéral `N` sur **`9877`**, et enregistrez-le sous **`blender-community`**.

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
<summary>Autres méthodes (skill unique / <code>git clone</code> / export hors ligne)</summary>
<br />

```sh
# Installer uniquement le skill d'audit et de revue visuelle (outil QA Blender autonome)
npx skills add Somiona/OpenVibeModel --skill ovm-review

# Sans npx : cloner le dépôt et indiquer le dossier à votre agent
git clone https://github.com/Somiona/OpenVibeModel.git

# Ou exporter les 11 dossiers de skills propres (Python 3.9+ stdlib uniquement)
python3 tools/export.py dist/
# Windows PowerShell :
py -3 tools/export.py dist/
```

</details>

### Prompts prêts à copier (joignez votre image de référence)

**Modéliser depuis zéro (tête ou corps entier)**

```text
Observe la planche de référence jointe et suis le workflow ovm-native d'OpenVibeModel pour construire une tête (ou un corps entier) éditable en quads dans Blender localement. Préserve le regard et la silhouette ; note les zones cachées comme hypothèses réversibles. Livre un .blend éditable, des rendus face/3-4/profil et le rapport check_mesh.py.
```

**Retouche ciblée sur un `.blend` existant**

```text
Ouvre character.blend dans ce dossier. À partir de la référence et des annotations jointes, corrige uniquement la jonction d'oreille et l'arrière du crâne tout en verrouillant les yeux, la bouche et le regard. Fournis les rendus avant/après et le rapport d'audit du maillage.
```

**Audit de maillage uniquement**

```text
Lance ovm-review sur model.blend, liste les arêtes ouvertes, la géométrie non-manifold, les normales inversées et les écarts cage vs maillage évalué, puis indique quoi corriger en priorité.
```

**Apprendre la modélisation manuelle et le character design (mode tuteur)**

```text
Je veux apprendre à tracer moi-même les boucles d'yeux et la racine des oreilles sans toucher à mon projet principal. Utilise ovm-teach pour créer une copie d'exercice sécurisée de character.blend (ou un mini bac à sable), donne-moi un exercice de 15 minutes et corrige mon travail ensuite.
```

---

## Pourquoi pas un générateur 3D IA en un clic ?

Les outils comme Tripo ou Meshy sont pratiques pour un aperçu rapide, mais produisent des triangles denses très pénibles à retoucher ou rigger. **OpenVibeModel prend le parti inverse** : transformer les règles de topologie, de forme et d'audit en Agent Skills hors ligne pour bâtir un vrai maillage éditable dans Blender :

| Critère | Générateurs 3D IA en un clic | OpenVibeModel (Agent + Blender natif) |
| :--- | :--- | :--- |
| **Topologie** | Triangles denses ou remesh difficile à éditer | **Cage propre en quads**, modifiable à tout moment |
| **Retouches fines** | Régénération aléatoire qui déforme tout le visage | **Zones protégées verrouillées** (*« corriger l'oreille sans toucher au regard »*) |
| **Diagnostic** | Boîte noire opaque face aux pincements/collisions | [`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) et grilles par angle jusqu'à l'arête exacte |
| **Dépendances** | GPU cloud ou API payantes | **100 % hors ligne** — Blender local + votre Coding Agent |

---

## Les 11 skills du workflow

Préparation de références (avec 2 skills de prompting d'image) et tableau visuel local incrémental complètent les 6 skills de production et QA, plus [`ovm-teach`](../../skills/ovm-teach/SKILL.md) dès que vous souhaitez pratiquer manuellement :

```mermaid
flowchart LR
    R["ovm-refsheet · Références"] --> A["ovm-native · Plan & Jalons"]
    IG["ovm-imgen-gpt-image / nano-banana"] -. Prompting .-> R
    A --> B["ovm-native-mesh · Quads natifs"]
    B --> C["ovm-head-face · Tête & Archétypes"]
    B --> D["ovm-body-wardrobe · Corps & Habits"]
    B --> F["ovm-rig-deform · Articulations, Rig & Déform"]
    C --> E["ovm-review · Revue & check_mesh.py"]
    D --> E
    F --> E
    W["ovm-board · Tableau visuel local"] -. Couleurs / Superposition / Draw-Over .-> R
    W -. Contrôle par jalons .-> E
    T["ovm-teach · Tuteur Modélisation & Design"] -. Copie d'exercice / Correction .-> E
```

| Skill | Déclenchement automatique | Contenu principal |
| :--- | :--- | :--- |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | Organisation de projet, nuancier, comparaison superposée, zones virtuelles & Draw-Over | Dossiers ouverts (`design/ model/ export/ work/ board/`), `board/workspace.json` incrémental + `board.py patch`, tableau HTML sans dépendance & auto-réparation `sha256` |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | Idée floue à froid, illustration unique sans vues ortho, changement de proportions, blockout 3D → Paint-Over | Lexiques ouverts style/tenue, choix L1/L2, plans SVG silhouettes/motifs optionnels & boucle Paint-Over depuis blockout 3D |
| [**`ovm-imgen-gpt-image`**](../../skills/ovm-imgen-gpt-image/SKILL.md) | Prompting & paramètres API pour GPT-Image-2.6 (Flare / Sunburst) | Matrice de paramètres, formats génération/SVG/GIF, retouches `markup`, compositing multi-références & QA |
| [**`ovm-imgen-nano-banana`**](../../skills/ovm-imgen-nano-banana/SKILL.md) | Prompting & réglages pour Nano Banana 3 | Habitudes clés & matrice de modes, édition croquis/masque, détourages transparents & PNG/SVG en calques, contrôle HEX & 4K/8K |
| [**`ovm-native`**](../../skills/ovm-native/SKILL.md) | Démarrer depuis concept/WIP/idée, environnement multiplateforme, double MCP, jalons C0–C3 | Workflow maître, [environnement multiplateforme](../../skills/ovm-native/references/environment.md), [guide double MCP Blender](../../skills/ovm-native/references/blender-mcp.md), mesures de référence, diagnostic de forme, topologie |
| [**`ovm-native-mesh`**](../../skills/ovm-native-mesh/SKILL.md) | Construire en quads (Edit Mode, BMesh, Python) | Guide natif étape par étape + utilitaire hors ligne [`cage.py`](../../skills/ovm-native-mesh/scripts/cage.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | Tête/visage, clignement, racine d'oreilles, mèches | Crâne, boucles faciales & mi-clignement, oreilles/cheveux, guides Félin / Anime / Museau long / Chibi |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | Torse/articulations, pattes/queue, vêtements | Ponts articulaires et densité, pattes & queue, vêtements & zones de contact |
| [**`ovm-rig-deform`**](../../skills/ovm-rig-deform/SKILL.md) | Topologie des plis articulaires, transitions 3-vers-1, rig, poids, corrective shape keys | Topologie d'articulations (4 schémas SVG), chaînes multi-espèces (bipède/quadrupède/ailé), skinning & poses correctives, script [`pose_audit.py`](../../skills/ovm-rig-deform/scripts/pose_audit.py) |
| [**`ovm-review`**](../../skills/ovm-review/SKILL.md) | Comparaison visuelle, annotations 2D, audit `.blend` | Revue à caméra fixe, report sur cage, [`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) & [`test_mesh.py`](../../skills/ovm-review/scripts/test_mesh.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | Apprendre la modélisation manuelle Blender, la topologie/rigging ou le character design | Dossier d'étude isolé (`MISSION.md`, journal d'acquis, glossaire), copies `.blend` sécurisées & bacs à sable, leçons Markdown, programme design et correction via MCP/scripts |

> [!NOTE]
> **Périmètre & langue des skills** : L'expérience terrain de cette première version vient surtout d'un personnage kemono félin bipède (Snow validé avec **Astra 6.3** sous Blender 5.4.0 Alpha). Les guides anime, museau long et chibi sont des bases de travail ouvertes aux PR. Les fichiers de skills sont rédigés en chinois, ce que les Coding Agents modernes lisent sans effort même lorsque vous promptez en français. Aucun service d'inférence n'est inclus.

---

## Sélection d'add-ons Blender gratuits pour la modélisation de personnages

> Cette liste est un **guide compagnon pour les artistes humains, et non un Agent Skill** (les skills OpenVibeModel fonctionnent de manière autonome sans aucun de ces plugins). Si l'utilisateur les a déjà installés — ou souhaite les installer après discussion avec le Coding Agent — l'agent peut aussi appeler leurs opérateurs ou réutiliser leur code pour accélérer des tâches comme la symétrie, le poids des sommets ou la vérification des clés d'expression et de pose.

| Étape | Sélection gratuite / open-source (⭐⭐⭐) |
| :--- | :--- |
| **Modélisation & Retopologie** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **Rigging, Poids & Déformations** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` |
| **UV & Matériaux** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit, Face Tracking & Avatars** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` / `Cats` |
| **Équipement Hard-Surface & CAD** | `CAD Sketcher` + `Bool Tool` + `STEPper Reborn` + `3D Print Toolbox` |

Liste complète par catégorie (en chinois, avec outils Unity VRChat et guide d'installation) : 👉 [**BLENDER_ADDONS.md**](../../BLENDER_ADDONS.md).

---

## Notre démarche

Nous croyons en la **collaboration humain–IA** : confier la mécanique répétitive aux outils afin de garder plus de temps pour l'observation, la sensibilité, l'imagination et la création.

Nous respectons profondément les artistes humains. Savoir comment préserver un regard ou pourquoi une boucle tourne à tel endroit mérite d'être transparent, partageable et transmissible. Même un paragraphe ou une capture comparative peut faire gagner des heures aux suivants.

> **Respect all the fantasy works.**

---

## Liens · Contribuer · Licence

| Rubrique | Détails |
| :--- | :--- |
| **Add-ons recommandés** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md) — sélection d'add-ons Blender gratuits/OSS pour personnages (hors Skill) |
| **Retours d'expérience** | [docs/lessons.md](../../docs/lessons.md) — pièges réels de Snow & [comparaisons recherchées](../../docs/lessons.md#下一批最有用的对照) |
| **Sources d'étude** | [docs/sources.md](../../docs/sources.md) — références consultées (les skills fonctionnent 100 % hors ligne) |
| **Contribuer** | [CONTRIBUTING.fr.md](CONTRIBUTING.fr.md) ou [ouvrir une Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **Code & Skills** | [MIT License](../../LICENSE) (`skills/`, `tools/`, `tests/` et documentation) |
| **Dossier `examples/`** | [CC BY-NC-SA 4.0](../../examples/LICENSE) (tout `examples/` ; droits d'auteur de [`examples/snow/`](../../examples/snow/README.md) : **Gelercatty**) |
