<div align="center">

# OpenVibeModel

**Co-créez de vrais modèles 3D éditables et esthétiques dans Blender avec des AI Coding Agents, grâce à des workflows natifs et maîtrisés**

<sub>19 skills de workflow découpés orthogonalement par rôle · Scène unique vivante au premier plan · Double revue esthétique &amp; technique · Compatible Claude Code / Codex / Cursor / Antigravity / Astra 6.3 · Installation en une ligne via <code>npx skills</code></sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-19%20skills-10b981?style=flat-square)](#démarrage-rapide)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; [English](README.en.md) &nbsp;·&nbsp; [日本語](README.ja.md) &nbsp;·&nbsp; [Русский](README.ru.md) &nbsp;·&nbsp; **Français**

<br />

[Démarrage rapide](#démarrage-rapide) &nbsp;·&nbsp; [Les 19 skills](#les-19-skills-du-workflow) &nbsp;·&nbsp; [Add-ons Blender](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Cas Snow](../../examples/snow/README.md) &nbsp;·&nbsp; [Journal de naissance de Snow](#journal-de-naissance-de-snow) &nbsp;·&nbsp; [Retours d'expérience](../lessons.md) &nbsp;·&nbsp; [Contribuer](CONTRIBUTING.fr.md)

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

Analyse complète dans l'[étude de cas Snow](../../examples/snow/README.md) et les [retours d'expérience](../lessons.md).

</details>

## Journal de naissance de Snow

Comment Snow est-elle sortie de sa planche de concept 2D ? Nous consignons ici chaque retouche quotidienne, les pistes essayées puis abandonnées, ainsi que les captures les plus utiles en cours de modélisation.

**[2026-12-19 · Snow, rapproche un peu la guitare](../../proj/snow/2026-12-19/README.md)**

Poignet bas, coude levé, l’épaule s’affaissait. De profil, on a découvert près de deux centimètres entre la guitare et la poche du sweat.

[12-18 · Essayage du sweat](../../proj/snow/2026-12-18/README.md) · [Construire une guitare en suivant une corde](../../proj/snow/2026-12-18/README.md#顺着一根弦做一把琴) · [De la pose debout au jeu](../../docs/lessons.md#从站姿到演奏)

[Parcourir tout le journal →](../../proj/snow/README.md)

<br />

> [!IMPORTANT]
> **🤖 Si vous êtes un Coding Agent (Claude Code / Codex / Cursor / Antigravity / Astra 6.3, etc.), lisez ceci en premier**
>
> Dès qu'un utilisateur vous demande de modéliser, restyler, retoucher, rigger, texturer ou auditer un modèle 3D dans Blender, suivez ces 4 étapes :
>
> 1. **Installez les skills ou lisez le chef d'orchestre** : exécutez `npx skills add Somiona/OpenVibeModel` pour installer les 19 skills plats ; si vous êtes déjà dans ce dépôt, commencez par [`AGENTS.md`](../../AGENTS.md) et [`skills/ovm-core/SKILL.md`](../../skills/ovm-core/SKILL.md) (combinez les autres skills selon l'intention ; n'activez [`ovm-teach`](../../skills/ovm-teach/SKILL.md) que lorsque l'utilisateur demande explicitement à apprendre manuellement).
> 2. **Exécutez le Setup Chore préalable avant de toucher au modèle** : explorez d'abord l'arborescence existante et enregistrez une carte minimale sans réorganiser les dossiers sans accord. Lancez `blender --version` (**5.1+** recommandé), suivez [`environment-and-mcp.md`](../../skills/ovm-core/references/environment-and-mcp.md) pour proposer et configurer le double MCP (**Officiel `9876` / `blender-official`** + **Communautaire `9877` / `blender-community`**) ainsi que la panoplie complète d'add-ons gratuits/open-source adaptée à la tâche selon le tableau d'`ovm-core` (en privilégiant les add-ons installés dès qu'ils simplifient et nettoient l'édition par rapport au `bpy` brut) — ne basculez jamais silencieusement en script headless sans demander. Consultez d'abord toutes les références visuelles et lancez [`ovm-board`](../../skills/ovm-board/SKILL.md) au besoin (affichez simplement l'URL locale dans le chat sans ouvrir le navigateur de force).
> 3. **Co-créez sur la scène unique vivante au premier plan et restez 100 % natif** : la modélisation 3D n'est pas un Git worktree — le `.blend` ouvert au premier plan est l'unique atelier vivant. Éditez en direct et de façon annulable via MCP + `bpy`/`bmesh` avec `ed.undo_push` ; lorsqu'il y a `is_dirty == True`, considérez la scène vivante comme la dernière base de l'utilisateur plutôt que de multiplier les copies (réservez Blender en arrière-plan aux audits en lecture seule, aux rendus lourds ou à l'exploration parallèle de variantes qui doit ensuite converger explicitement). Mixez librement sculpt/voxel, quads natifs et hard-surface/CAD selon l'intention ; **interdiction** d'importer des maillages tiers prêts à l'emploi, d'invoquer un générateur 3D IA en un clic ou de masquer des fentes par voxel remesh ou accessoires.
> 4. **Bouclez avec la double validation esthétique et technique** : les volumes et le rendu visuel passent par des prises de vue multi-angles via [`ovm-review-aesthetic`](../../skills/ovm-review-aesthetic/SKILL.md) (avec possibilité de sous-agent indépendant sans contexte de modélisation en boucle « revue → retouche → revue » ; vidéo native en priorité pour le mouvement, sinon planche-contact adaptative), et la topologie/dynamique par les scripts spécialisés d'[`ovm-review-tech`](../../skills/ovm-review-tech/SKILL.md) ([`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py), etc.). Ne confondez jamais « zéro erreur de script » avec « esthétiquement réussi ».

---

## Démarrage rapide

Assurez-vous que **Blender** est installé localement (**5.1+** recommandé, `blender` dans le `PATH` ou chemin communiqué à votre agent), puis installez tous les skills en une commande :

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1 (la stratégie par défaut bloque npx.ps1) :
npx.cmd skills add Somiona/OpenVibeModel
```

Vous obtenez **19 skills plats découpés orthogonalement par rôle**. Chaque skill ne conserve que les principes directeurs (*Dao*) et des frontières nettes : grâce à leur champ YAML `description`, votre agent compose librement les bons modules selon l'intention — veille stylistique, complétion de vues orthographiques, blockout sculpt, finition visage/cavités/cheveux/tenues, hard-surface/CAD, rendu NPR/Live3D, rig et jeu d'acteur, impression 3D et patronage couture, pipelines compagnons Live2D / Blockbench (YSM) ou double revue esthétique et technique — sans jamais saturer la fenêtre de contexte.

<details>
<summary><b>Recommandé : configurer le double MCP Blender (officiel <code>9876</code> + communautaire <code>9877</code>, scène unique vivante au premier plan)</b></summary>
<br />

Activez les deux extensions sur des ports distincts pour permettre à votre agent de se connecter directement à votre fenêtre `.blend` ouverte au premier plan, d'éditer le modèle en direct de façon annulable via MCP + `bpy`/`bmesh`, d'interroger la documentation officielle de l'API Python et de capturer le viewport sous plusieurs angles (installation complète, contrat d'annulation et configuration Claude Code / Codex dans [environment-and-mcp.md](../../skills/ovm-core/references/environment-and-mcp.md)) :

- **MCP officiel (Blender 5.1+)** : installez l'extension officielle Blender Lab `MCP`, réglez le port sur **`9876`**, sous le nom **`blender-official`**.
- **MCP communautaire (Blender 3.0+)** : exécutez `uvx mcp-for-blender install-addon`, passez le port du panneau latéral `N` sur **`9877`**, sous le nom **`blender-community`**.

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

> Vous pouvez aussi dire directement à votre agent : *« Configure `blender-official` (9876) et `blender-community` (9877) en suivant `environment-and-mcp.md` d'OpenVibeModel. »*

</details>

<details>
<summary>Autres méthodes (skills ciblés / <code>git clone</code> / export hors ligne)</summary>
<br />

```sh
# Installer uniquement la revue esthétique et l'audit technique (outil QA Blender autonome à double voie)
npx skills add Somiona/OpenVibeModel --skill ovm-review-aesthetic --skill ovm-review-tech

# Sans npx : cloner le dépôt et indiquer le dossier à votre agent
git clone https://github.com/Somiona/OpenVibeModel.git

# Ou exporter les 19 dossiers de skills propres (Python 3.9+ stdlib uniquement, zéro dépendance)
python3 tools/export.py dist/
# Windows PowerShell :
py -3 tools/export.py dist/
```

</details>

### Prompts prêts à copier (joignez votre image de référence ou votre projet)

**Modéliser un personnage ou une tête depuis zéro**

```text
Observe la référence jointe et suis le workflow ovm-core d'OpenVibeModel : vérifie d'abord mon environnement et le double MCP Blender, puis construis une tête éditable (ou un corps entier) en direct dans Blender au premier plan. Pose d'abord l'esprit et la silhouette de la référence, consigne les zones cachées comme hypothèses réversibles, et montre-moi les comparatifs après la double revue esthétique et technique.
```

**Changement de style ou alignement de direction artistique**

```text
Je veux adapter character.blend vers un rendu jeu anime lumineux — en gardant l'âme du personnage mais avec des oreilles animales et un museau court — sans encore savoir exactement quelle nuance viser. Utilise ovm-visual-research pour assembler quelques planches de références afin d'aligner la direction, puis itère directement dans Blender au premier plan.
```

**Retouche ciblée sur un `.blend` existant**

```text
Connecte-toi à mon character.blend ouvert au premier plan. À partir de la référence et des annotations jointes, corrige uniquement la jonction d'oreille et l'arrière du crâne en verrouillant les yeux, la bouche et le regard. Laisse une étape d'annulation native à chaque retouche, puis livre un comparatif à caméra fixe et le rapport d'audit.
```

**Double audit uniquement (esthétique + technique)**

```text
Réalise une revue esthétique (ovm-review-aesthetic) et un audit technique (ovm-review-tech) sur model.blend : pointe d'abord les maladresses visuelles en argile et en rendu multi-angles, puis liste les arêtes ouvertes, la géométrie non-manifold, les normales inversées, les poids et les écarts cage vs subdivision évaluée.
```

**Apprendre la modélisation manuelle ou le character design (mode tuteur)**

```text
Je veux apprendre à tracer moi-même les boucles d'yeux et la racine des oreilles sans toucher à mon projet principal. Utilise ovm-teach pour créer une copie d'exercice sécurisée de character.blend, donne-moi un exercice de 15 minutes et corrige mon travail ensuite.
```

---

## Pourquoi pas un générateur 3D IA en un clic ?

Les outils comme Tripo ou Meshy sont pratiques pour un aperçu rapide, mais produisent des triangles denses très pénibles à retoucher et rebelles aux ajustements esthétiques ciblés. **OpenVibeModel prend le parti inverse** : encapsuler jugement esthétique, paradigmes de modélisation multiples (blockout sculpt/voxel, quads natifs, hard-surface/CAD), métiers du personnage et scripts QA par domaine dans des Agent Skills hors ligne pour co-créer avec vous de vrais assets natifs éditables dans Blender au premier plan :

| Critère | Générateurs 3D IA en un clic | OpenVibeModel (Agent + Co-création native dans Blender) |
| :--- | :--- | :--- |
| **Qualité du maillage** | Triangles denses ou voxel remesh difficiles à reprendre | **Mélange à la demande de blockout sculpt, cages en quads propres et hard-surface/CAD précis**, éditables à chaque étape |
| **Mode de collaboration** | Boîte noire en attente du résultat, intervention difficile | **Scène unique vivante au premier plan** : relié en direct à Blender, chaque étape annulable par `Ctrl/Cmd+Z` |
| **Esthétique & retouches** | Tirage « gacha » qui déforme tout le visage pour un détail | **Critique esthétique indépendante + zones protégées verrouillées** (*« retoucher l'oreille ou la mèche sans toucher au regard »*) |
| **Diagnostic** | Impossible de remonter la cause d'un pincement ou d'un rig cassé | Fourni avec [`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py) et grilles multi-angles |
| **Exécution** | GPU cloud ou API payantes | **Cœur 100 % hors ligne** — Blender local + votre Coding Agent (veille web uniquement à la demande) |

---

## Les 19 skills du workflow

Les 19 skills plats s'articulent orthogonalement selon **Veille & Espace de travail → Chef d'orchestre & Paradigmes 3D → Métiers personnage / LookDev / Rig / Fabrication → Double revue esthétique & technique → Pipelines compagnons / Tuteur / Contribution amont**, composés dynamiquement selon l'intention (`ovm-teach` sur demande explicite) :

```mermaid
flowchart LR
    subgraph Pre["Veille · Références · Espace de travail"]
        VR["ovm-visual-research · Veille stylistique"]
        RS["ovm-refsheet · Turnarounds & Blockout hybride"]
        IG["ovm-imgen · Prompting d'image"]
        BD["ovm-board · Tableau visuel interactif"]
    end

    C["ovm-core · Chef d'orchestre · Env & MCP · Lexique · Scène live"]

    subgraph Craft["Paradigmes de modélisation & Métiers 3D"]
        SC["ovm-blockout-sculpt · Sculpt & Blockout voxel"]
        PT["ovm-poly-topology · Quads natifs & Retopo"]
        HS["ovm-hardsurface · Hard-Surface & CAD"]
        HF["ovm-head-face · Tête, Visage, Cavités & Cheveux"]
        BW["ovm-body-wardrobe · Corps, Pattes, Queue & Tenues"]
        LD["ovm-lookdev · Matériaux, NPR & Rendu"]
        RP["ovm-rig-perform · Rig, Poids & Expressions"]
        FB["ovm-fabricate · Impression 3D & Patronage couture"]
    end

    subgraph Loop["Double revue · Compagnons · Tuteur · Communauté"]
        RA["ovm-review-aesthetic · Revue esthétique & boucle"]
        RT["ovm-review-tech · Audits techniques dédiés"]
        L2["ovm-live2d / ovm-blockbench · Pipelines compagnons"]
        TC["ovm-teach · Tuteur pratique"]
        CT["ovm-contribute · Retour anonymisé amont"]
    end

    Pre --> C
    IG -. Compilation de prompts .-> RS
    C --> Craft
    Craft --> RA
    Craft --> RT
    RA -. Boucle revue-correction .-> Craft
    BD -. Comparaisons & annotations .-> RA
    C -. Pipelines cross-médias .-> L2
    TC -. Correction sur copie sûre .-> RT
    RA -. Leçons capitalisées .-> CT
```

### Chef d'orchestre, Veille visuelle, Références & Tableau interactif

| Skill | Déclenchement & rôle | Références & scripts clés |
| :--- | :--- | :--- |
| [**`ovm-core`**](../../skills/ovm-core/SKILL.md) | **Point d'entrée** : Setup Chore, scène unique vivante au premier plan, routage inter-skills & hygiène de contexte | [Env & double MCP (règles d'annulation vérifiées)](../../skills/ovm-core/references/environment-and-mcp.md), [lecture de références](../../skills/ovm-core/references/reference-reading.md), [lexique visuel ouvert](../../skills/ovm-core/references/visual-lexicon.md), [intention → outillage](../../skills/ovm-core/references/intent-to-tooling.md), [`scene_probe.py`](../../skills/ovm-core/scripts/scene_probe.py) |
| [**`ovm-visual-research`**](../../skills/ovm-visual-research/SKILL.md) | Brief flou, benchmarks stylistiques, exploration d'écosystèmes & dossiers de veille hiérarchisés | [Veille écosystème & sémiotique](../../skills/ovm-visual-research/references/ecosystem-scouting-and-semiotics.md), [curation visuelle & archivage L0/L1/L2](../../skills/ovm-visual-research/references/visual-curation-and-benchmarking.md) |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | Tableau visuel local incrémental tout au long du projet, bibliothèque d'assets, règle de proportions, superpositions, Draw-Over & édition de fiches | Compatible avec tout dossier (`init --minimal`), `workspace.json` unique + rechargement à chaud `board.py patch`, écriture sûre CoW `409`, [board-schema.md](../../skills/ovm-board/references/board-schema.md), [`board.py`](../../skills/ovm-board/scripts/board.py) |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | Complétion face/profil/dos depuis une illustration unique, transposition de proportions & Paint-Over depuis blockout 3D | [Parcours hybride blockout](../../skills/ovm-refsheet/references/blockout-hybrid.md), [lexique styles & proportions](../../skills/ovm-refsheet/references/style-and-proportion-lexicon.md), [prompts de turnaround](../../skills/ovm-refsheet/references/turnaround-prompts.md) |
| [**`ovm-imgen`**](../../skills/ovm-imgen/SKILL.md) | Compilation générique de prompts de génération / retouche d'image (GPT-Image & Nano Banana) | [GPT-Image](../../skills/ovm-imgen/references/gpt-image.md), [Nano Banana](../../skills/ovm-imgen/references/nano-banana.md), [retouches ciblées & cohérence](../../skills/ovm-imgen/references/editing-and-consistency.md) |

### Paradigmes de modélisation & Métiers 3D

| Skill | Déclenchement & rôle | Références & scripts clés |
| :--- | :--- | :--- |
| [**`ovm-blockout-sculpt`**](../../skills/ovm-blockout-sculpt/SKILL.md) | Recherche rapide de volumes, masses voxel/SDF, sculpt multi-résolution & passage de relais vers la retopologie | [Workflow blockout sculpt](../../skills/ovm-blockout-sculpt/references/sculpt-blockout-workflow.md), [masses volumétriques voxel/SDF](../../skills/ovm-blockout-sculpt/references/voxel-sdf-and-volumetric-massing.md), [passage retopo & pont cage](../../skills/ovm-blockout-sculpt/references/retopo-handoff-and-cage-bridge.md) |
| [**`ovm-poly-topology`**](../../skills/ovm-poly-topology/SKILL.md) | Cages de contrôle natives en quads, surfaçage BMesh programmatique, arithmétique de boucles & retopologie propre | [Maillage natif & cage.py](../../skills/ovm-poly-topology/references/native-mesh-and-cage.md), [arithmétique topologique & retopo](../../skills/ovm-poly-topology/references/topology-arithmetic-and-retopo.md), [`cage.py`](../../skills/ovm-poly-topology/scripts/cage.py) |
| [**`ovm-hardsurface`**](../../skills/ovm-hardsurface/SKILL.md) | Armures ajustées, méchas, armes/accessoires, reliefs baroques stylisés & pont CAD paramétrique | [Carapace & booléens](../../skills/ovm-hardsurface/references/carapace-and-booleans.md), [stylisé & reliefs ornementaux](../../skills/ovm-hardsurface/references/stylized-and-ornate-relief.md), [pont CAD build123d](../../skills/ovm-hardsurface/references/cad-build123d-bridge.md), [`hardsurface_ops.py`](../../skills/ovm-hardsurface/scripts/hardsurface_ops.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | Tout le spectre de la tête : crâne, anatomie comparée & remix artistique, yeux/bouche, cavités orale/nasale, oreilles & coiffure | 15 guides dédiés : [anatomie tête-cou & remix](../../skills/ovm-head-face/references/head-neck-anatomy.md) / [atlas anatomique réaliste](../../skills/ovm-head-face/references/realistic-head-neck-anatomy.md), [travail des yeux](../../skills/ovm-head-face/references/eye-craft.md), [cavités orale & nasale](../../skills/ovm-head-face/references/oral-and-nasal-cavities.md), [museau court](../../skills/ovm-head-face/references/muzzle-short.md) / [museau long](../../skills/ovm-head-face/references/muzzle-long.md) / [structures faciales non humaines](../../skills/ovm-head-face/references/nonhuman-facial-structures.md) / [visage humain anime & réaliste](../../skills/ovm-head-face/references/anime-and-realistic-human.md) / [chibi, jouet & mascotte](../../skills/ovm-head-face/references/chibi-toy-and-mascot.md), [mèches & coiffure](../../skills/ovm-head-face/references/hair-craft.md) / [7 pipelines capillaires](../../skills/ovm-head-face/references/hair-pipelines.md), [arrière du crâne](../../skills/ovm-head-face/references/rear-profile.md) |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | Anatomie & remix du tronc et des membres, ponts articulaires, mains/pieds/pattes/coussinets/queue & tenues multicouches | [Anatomie corps/membres & remix](../../skills/ovm-body-wardrobe/references/body-limb-anatomy-and-remix.md), [corps bipède & articulations](../../skills/ovm-body-wardrobe/references/body-and-joints.md), [ponts & coutures](../../skills/ovm-body-wardrobe/references/bridges-and-seams.md), [mains, pieds, pattes & queue](../../skills/ovm-body-wardrobe/references/hands-feet-paws-tail.md), [tenues & plis](../../skills/ovm-body-wardrobe/references/wardrobe-and-folds.md), [contacts & accessoires](../../skills/ovm-body-wardrobe/references/contacts-and-accessories.md) |
| [**`ovm-lookdev`**](../../skills/ovm-lookdev/SKILL.md) | UV/textures, matériaux hybrides NPR×PBR, rendu cel / Live3D à ressenti 2D & rendu Blender 5 | [Hybride NPR×PBR](../../skills/ovm-lookdev/references/lookdev-npr-pbr-hybrid.md), [NPR/Live3D & ressenti 2D](../../skills/ovm-lookdev/references/npr-live3d-and-2d-feel.md), [fourrure, peau & couleurs extrêmes](../../skills/ovm-lookdev/references/fur-skin-and-color-extremes.md), [UV & rendu Blender 5](../../skills/ovm-lookdev/references/uv-textures-and-blender5-render.md) |
| [**`ovm-rig-perform`**](../../skills/ovm-rig-perform/SKILL.md) | Topologie des plis articulaires, squelettes, poids, clés correctives PSD, contraintes mécaniques acycliques & expressions double voie | [Topologie articulaire (4 SVG)](../../skills/ovm-rig-perform/references/joint-topology.md), [déformation & PSD](../../skills/ovm-rig-perform/references/deformation-and-psd.md), [os auxiliaires & créatures](../../skills/ovm-rig-perform/references/helper-bones-and-creatures.md), [rigs mécaniques rigides](../../skills/ovm-rig-perform/references/mechanical-rigid-rigs.md), [expressions & jeu d'acteur](../../skills/ovm-rig-perform/references/expressions-and-acting.md), 5 scripts auxiliaires ([`rig_helpers.py`](../../skills/ovm-rig-perform/scripts/rig_helpers.py), [`weight_hygiene.py`](../../skills/ovm-rig-perform/scripts/weight_hygiene.py), [`avatar_prep.py`](../../skills/ovm-rig-perform/scripts/avatar_prep.py), etc.) |
| [**`ovm-fabricate`**](../../skills/ovm-fabricate/SKILL.md) | Fabrication physique : coques d'impression 3D / articulations BJD & patronage couture/fursuit 3D→2D | [Coques impression 3D & BJD](../../skills/ovm-fabricate/references/3d-print-shells-and-bjd.md), [patronage couture 3D→2D](../../skills/ovm-fabricate/references/3d-to-2d-sewing-patterning.md) |

### Double revue, Pipelines compagnons, Tuteur & Contribution amont

| Skill | Déclenchement & rôle | Références & scripts clés |
| :--- | :--- | :--- |
| [**`ovm-review-aesthetic`**](../../skills/ovm-review-aesthetic/SKILL.md) | **Voie esthétique** : prises de vue studio multi-angles, critique indépendante sans contexte & boucle « revue → retouche → revue » | [Critique esthétique & goût](../../skills/ovm-review-aesthetic/references/aesthetic-critique-and-taste.md), [jugement formel & critère d'arrêt](../../skills/ovm-review-aesthetic/references/judgment-and-stopping.md), [revue visuelle & report d'annotations](../../skills/ovm-review-aesthetic/references/visual-review.md), [`view_studio.py`](../../skills/ovm-review-aesthetic/scripts/view_studio.py) |
| [**`ovm-review-tech`**](../../skills/ovm-review-tech/SKILL.md) | **Voie technique** : audits quantitatifs par domaine (quads, hard-surface, impression, patrons, textures & rig dynamique) | [Contrôle & audit maillage](../../skills/ovm-review-tech/references/mesh-check-and-audit.md), [audit systémique rig & filaire](../../skills/ovm-review-tech/references/systemic-rig-and-wireframe-audit.md), [`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`test_quad_mesh.py`](../../skills/ovm-review-tech/scripts/test_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py), [`check_hardsurface.py`](../../skills/ovm-review-tech/scripts/check_hardsurface.py), [`check_print_mesh.py`](../../skills/ovm-review-tech/scripts/check_print_mesh.py), [`check_pattern_mesh.py`](../../skills/ovm-review-tech/scripts/check_pattern_mesh.py), [`check_maps.py`](../../skills/ovm-review-tech/scripts/check_maps.py), [`rear_profile.py`](../../skills/ovm-review-tech/scripts/rear_profile.py) |
| [**`ovm-live2d`**](../../skills/ovm-live2d/SKILL.md) | **Pipeline compagnon** : découpage de calques Live2D, maillage & rig de paramètres, voies programmatiques & contrôle VTS | [Découpage & artisanat rig](../../skills/ovm-live2d/references/part-splitting-and-rig-craft.md), [voies programmatiques & VTS](../../skills/ovm-live2d/references/programmatic-routes-and-vts.md), [`check_live2d_pack.py`](../../skills/ovm-live2d/scripts/check_live2d_pack.py) |
| [**`ovm-blockbench`**](../../skills/ovm-blockbench/SKILL.md) | **Pipeline compagnon** : Minecraft Bedrock / `.bbmodel` & Yes Steve Model (YSM) | [Artisanat Bedrock & `.bbmodel`](../../skills/ovm-blockbench/references/bedrock-and-bbmodel-craft.md), [Artisanat YSM & Molang](../../skills/ovm-blockbench/references/ysm-and-molang-craft.md), [`check_bb_ysm.py`](../../skills/ovm-blockbench/scripts/check_bb_ysm.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | **Tuteur pratique** (invoqué explicitement) : espace d'étude isolé avec copies sûres & corrections objectives | `MISSION.md` / journal d'acquis / glossaire isolés, copies d'exercice sûres & mini bacs à sable `.blend`, programme de character design |
| [**`ovm-contribute`**](../../skills/ovm-contribute/SKILL.md) | **Contribution amont** : après accord explicite, anonymise vos pièges terrain et percées esthétiques en brouillons d'Issue/PR | [Lignes rouges d'anonymisation](../../skills/ovm-contribute/references/research-and-sanitization.md), [guide Issue/PR](../../skills/ovm-contribute/references/issue-and-pr-playbook.md) |

> [!NOTE]
> **Couverture actuelle & langue des skills** : L'expérience terrain approfondie provient de la modélisation d'un personnage kemono félin bipède (le cas Snow a été itéré par **Astra 6.3** sous Blender 5.4.0 Alpha) ainsi que de la modélisation de la S561, de la pose de jeu et de multiples sessions en direct de retouche, coiffure et transposition de style ; les autres guides (multi-espèces, CAO de précision, fabrication physique et pipelines compagnons) synthétisent des ressources métiers publiques et des vérifications open-source — vos retours sur projets réels et PR sont les bienvenus. Les fichiers de skills sont rédigés en chinois, que les Coding Agents modernes lisent sans effort même lorsque vous promptez en français. Tous les scripts reposent uniquement sur `bpy`/`bmesh` et la bibliothèque standard Python ; aucun service d'inférence hébergé n'est inclus.

---

## Sélection d'add-ons Blender gratuits pour la modélisation de personnages

> Cette rubrique recense des add-ons gratuits / open-source pour les artistes humains et la co-création au premier plan, et **ne fait pas partie des Agent Skills** (les skills OpenVibeModel fonctionnent de manière autonome sans aucun de ces plugins). Lors du Setup Chore initial, votre agent vérifie vos extensions installées et vous propose la panoplie complète pertinente issue du tableau d'`ovm-core` ; une fois activés, il privilégie ces add-ons dès qu'ils rendent l'édition plus simple et plus propre que du `bpy` brut.

| Étape | Sélection gratuite / open-source (⭐⭐⭐) |
| :--- | :--- |
| **Modélisation & Retopologie** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **Coiffure & Mèches stylisées** | `HairMesh` *(5.1+)* + `Mio3 UV` |
| **Rigging, Poids & Déformations** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` + `Robust Weight Transfer` |
| **UV & Matériaux** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit, Face Tracking & Avatars** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` + `MMD Tools` |
| **Équipement Hard-Surface & CAD** | `ND` + `Bool Tool` + `CAD Sketcher` + `STEPper Reborn` + `3D Print Toolbox` |

Liste complète par catégorie, niveaux de recommandation, outils Unity VRChat et guide d'installation : 👉 [**Sélection d'add-ons Blender pour personnages (BLENDER_ADDONS.md)**](../../BLENDER_ADDONS.md).

---

## Notre démarche

Nous croyons en la **collaboration humain–IA** : confier la mécanique répétitive aux outils afin de garder plus de temps pour l'observation, la sensibilité, l'imagination et la création.

Nous respectons profondément chaque artiste humain. Savoir comment préserver un regard ou pourquoi une boucle tourne à tel endroit mérite d'être visible, compris et transmis. Si vous repérez un volume maladroit ou connaissez un raccord plus élégant, venez améliorer le dépôt — même un seul paragraphe peut faire gagner des heures aux suivants.

> **Respect all the fantasy works.**

---

## Pour aller plus loin · Contribuer · Licence

| Rubrique | Détails |
| :--- | :--- |
| **Add-ons recommandés** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md) — sélection d'add-ons Blender gratuits/open-source pour personnages (hors Skill, pour finition manuelle) |
| **Notes de modélisation** | [Les oreilles de Snow sont soudées — pourquoi ont-elles encore l'air collées ?](../../proj/snow/2026-12-15/README.md) · Comparaisons à caméra fixe sur la racine d'oreille, le museau court, le raccord cou-épaules et les mèches arrière. |
| **Retours d'expérience** | [docs/lessons.md](../lessons.md) — pièges réels du projet Snow & [comparaisons les plus attendues](../lessons.md#下一批最有用的对照) |
| **Sources d'étude** | [docs/sources.md](../sources.md) — ressources publiques consultées lors de la rédaction (usage quotidien des skills 100 % hors ligne) |
| **Contribuer** | [CONTRIBUTING.fr.md](CONTRIBUTING.fr.md) ou [ouvrir une Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **Licence Code & Skills** | [MIT License](../../LICENSE) (couvre `skills/`, `tools/`, `tests/` et la documentation du dépôt) |
| **Licence des exemples** | [CC BY-NC-SA 4.0](../../examples/LICENSE) (couvre `examples/` et les visuels du [Journal de naissance de Snow](../../proj/snow/README.md) ; droits du personnage Snow et des images : **Gelercatty**) |
