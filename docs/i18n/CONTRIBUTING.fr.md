<div align="center">

# Contribuer à OpenVibeModel

**Rendre limpide un vrai jugement de modélisation**

[简体中文](../../CONTRIBUTING.md) &nbsp;·&nbsp; [English](CONTRIBUTING.en.md) &nbsp;·&nbsp; [日本語](CONTRIBUTING.ja.md) &nbsp;·&nbsp; [Русский](CONTRIBUTING.ru.md) &nbsp;·&nbsp; **Français**

</div>

---

La plus petite contribution utile peut tenir en un seul paragraphe.

Par exemple, si quelqu'un remarque que « le regard ne colle pas » et que vous constatez qu'il suffit de verrouiller les globes oculaires et de déplacer uniquement le sommet de la paupière supérieure, notez l'angle de caméra, ce qui a bougé et comment vous l'avez vérifié : le prochain créateur ou Coding Agent pourra le reproduire immédiatement. Vous pouvez aussi utiliser le skill intégré [`ovm-contribute`](../../skills/ovm-contribute/SKILL.md) après une session réelle pour extraire un brouillon anonymisé, ou simplement [ouvrir une Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) pour partager un contre-exemple, signaler les pièges d'un archétype particulier ou affiner les traductions.

> [!TIP]
> **À quoi ressemble une excellente contribution ?**
>
> > À mi-clignement, la ligne de cils traverse le globe oculaire. Masquez d'abord les cils et comparez de profil l'œil ouvert, mi-clos et fermé. Si seule la phase intermédiaire rentre dans l'œil, laissez les deux extrémités fixes, relevez les points médians du bord de paupière le long de la surface oculaire et déplacez avec eux le rang de retour interne. Réaffichez les cils et vérifiez de trois-quarts.
>
> Une note combinant **symptôme précis, action isolée et angle de contrôle** est tout de suite exploitable. Si une règle n'a été validée que sur un seul type de personnage, conservez ce cadre ; mentionnez honnêtement « brouillon / non testé » pour toute extrapolation ; et n'hésitez jamais à signaler les cas où une méthode échoue.

---

## 1. Où placer votre modification ? (Carte orthogonale des 19 skills)

Ce dépôt suit une architecture de **19 skills plats découpés orthogonalement**, compatibles `npx skills` (`skills/<name>/SKILL.md`). Rendez-vous directement dans la dimension que vous souhaitez enrichir :

| Dimension | Ce que vous souhaitez apporter | Emplacement |
| :--- | :--- | :--- |
| **Cœur & Veille** | Principes directeurs (*Dao*), Setup Chore préalable, scène unique vivante, lexique visuel ouvert, lecture de références, environnement/double MCP & `scene_probe.py` | [`skills/ovm-core/`](../../skills/ovm-core/SKILL.md) |
| | Veille visuelle en ligne, curation de benchmarks stylistiques, exploration en boule de neige, archivage par niveaux & lecture vidéo / planches-contacts adaptatives | [`skills/ovm-visual-research/`](../../skills/ovm-visual-research/SKILL.md) |
| **Trois moteurs de forme** | Recherche rapide de volumes, sculpt volumétrique, OpenVDB/voxel/SDF/métaballes & passage de relais Sculpt au premier plan | [`skills/ovm-blockout-sculpt/`](../../skills/ovm-blockout-sculpt/SKILL.md) |
| | Flux d'arêtes de précision, cages de contrôle natives en quads, `cage.py`/BMesh, parité de boucles, retopo & retouches préservant l'ordre des sommets | [`skills/ovm-poly-topology/`](../../skills/ovm-poly-topology/SKILL.md) |
| | Armures hard-surface, carapaces ajustées, armes, booléens/chanfreins, reliefs courbe-SDF & CAD paramétrique `build123d` | [`skills/ovm-hardsurface/`](../../skills/ovm-hardsurface/SKILL.md) |
| **Anatomie & LookDev** | Anatomie comparée tête-cou & remix, atlas anatomique réaliste, crâne, cavités oculaire/orale/nasale, museaux court/long & organes non humains, oreilles, **mèches 3D** & profil arrière | [`skills/ovm-head-face/`](../../skills/ovm-head-face/SKILL.md) |
| | Anatomie comparée tronc/membres & remix, cinq grandes articulations, ponts/coutures, mains/pieds/pattes/coussinets/queue, plis multicouches & jeux de contact | [`skills/ovm-body-wardrobe/`](../../skills/ovm-body-wardrobe/SKILL.md) |
| | Shaders multi-styles, fusion non linéaire NPR×PBR, rendu Live3D/2D, fourrure/peau/couleurs extrêmes, UV, éclairage studio & rendu Blender 4.2+/5.x | [`skills/ovm-lookdev/`](../../skills/ovm-lookdev/SKILL.md) |
| **Dynamique & Fabrication** | Topologie des plis articulaires, poids/PSD, os auxiliaires, contraintes rigides, physique tissu/cheveux/fourrure, jeu facial & export multi-moteurs | [`skills/ovm-rig-perform/`](../../skills/ovm-rig-perform/SKILL.md) |
| | Impression 3D physique (P3a/b/c tête fursuit / FDM / tolérances et découpes BJD) & patronage couture électronique 3D→2D (P4) | [`skills/ovm-fabricate/`](../../skills/ovm-fabricate/SKILL.md) |
| **Double revue indépendante** | Critique esthétique purement visuelle et non quantitative, boucle « revue → retouche → revue », sous-agent sans contexte & `view_studio.py` | [`skills/ovm-review-aesthetic/`](../../skills/ovm-review-aesthetic/SKILL.md) |
| | Scripts d'audit d'ingénierie par domaine (`check_quad_mesh.py`/`pose_audit.py`/`check_hardsurface.py`/`check_maps.py`/`check_print_mesh.py`/`check_pattern_mesh.py`/`rear_profile.py`) & régressions multi-poses | [`skills/ovm-review-tech/`](../../skills/ovm-review-tech/SKILL.md) |
| **Préparation & Collaboration** | Convergence d'idée à froid, fiches de spécifications, vues orthographiques & parcours hybride blockout 3D en premier | [`skills/ovm-refsheet/`](../../skills/ovm-refsheet/SKILL.md) |
| | Prompting générique de génération et retouche d'images pour GPT-Image & Nano Banana | [`skills/ovm-imgen/`](../../skills/ovm-imgen/SKILL.md) |
| | Tableau visuel local incrémental sans dépendance, compatible avec toute arborescence et rechargement à chaud (`board.py` & modules front-end) | [`skills/ovm-board/`](../../skills/ovm-board/SKILL.md) |
| | Anonymisation de retours terrain, garde-fous anti-surapprentissage & protocole communautaire Issue/PR | [`skills/ovm-contribute/`](../../skills/ovm-contribute/SKILL.md) |
| | Mode tuteur modélisation manuelle & character design, bacs à sable sécurisés & modèles d'étude (`disable-model-invocation: true`) | [`skills/ovm-teach/`](../../skills/ovm-teach/SKILL.md) |
| **Compagnons passifs** | Skills hors écosystème Blender (jamais réveillés sur une tâche Blender standard) : Live2D / Blockbench & YSM | [`skills/ovm-live2d/`](../../skills/ovm-live2d/SKILL.md) · [`skills/ovm-blockbench/`](../../skills/ovm-blockbench/SKILL.md) |
| **Ressources du dépôt** | Visuels d'études de cas dont vous détenez les droits (WebP ou SVG uniquement ; WebP `q90` recommandé) | `examples/` ([CC BY-NC-SA 4.0](../../examples/LICENSE)) & [docs/lessons.md](../lessons.md) |
| | Tutoriels externes, projets open-source ou articles de référence | [docs/sources.md](../sources.md) |
| | Textes README / Contributing et traductions multilingues | [README.md](../../README.md), [CONTRIBUTING.md](../../CONTRIBUTING.md) & `docs/i18n/` |

---

## 2. Méthodologie centrale de rédaction : donner du levier à l'Agent sans le verrouiller

Rédiger un Skill de création 3D pour des Coding Agents multimodaux modernes obéit à d'autres lois qu'un guide de style purement logiciel. Passez chaque ajout ou réécriture au crible de ces **6 piliers** :

1. **50 % Savoir-faire (*Shu*) × 50 % Principes (*Dao*) — double voie séparée, sans usurpation** :
   - **Préservez la rigueur technique du Savoir-faire** : arithmétique de topologie (parité de boucles comme `6×6=24`), épaisseurs de parois physiques, angles de porte-à-faux, seuils d'étirement, pièges avérés de l'API Blender 5.x, scripts d'audit quantitatifs par domaine — ne sacrifiez jamais les détails d'ingénierie qui évitent de vrais crashs sous prétexte d'être concis.
   - **Refusez la pseudo-quantification et les listes fermées dans les Principes** : la critique esthétique n'utilise ni fausses notes ni formules géométriques figées. Restaurez toujours le socle implicite que les manuels humains passent sous silence — **« les volumes, les traits et la silhouette sont-ils d'abord naturellement justes et agréables à l'œil ? »** Maintenez une séparation stricte entre revue esthétique (`ovm-review-aesthetic`) et audit technique (`ovm-review-tech`) : **zéro erreur de script = `0 %` de preuve esthétique**.
2. **Anti-surapprentissage, refus des menus fermés et prévention de la « cécité induite par le Skill »** :
   - Les LLM post-entraînés suivent les instructions au pied de la lettre : figer des cas d'étude en correspondances rigides (ex. *« couleur locale claire ⇒ aplats translucides »*) ou en menus fermés bride le raisonnement et le goût natifs du modèle, au point qu'il obéit au document tout en s'éloignant de la référence sous ses yeux.
   - Adoptez un **juste milieu à contexte ouvert** : fournissez des lexiques très discriminants, des repères de contexte et des indices d'intention par courant, **sans jamais câbler d'associations rigides**, et rappelez explicitement aux points charnières que **« tout ce qui figure dans le document n'est qu'un exemple, jamais une frontière »** afin que l'Agent mobilise sa propre culture visuelle pour déceler des défauts non listés.
3. **Découplage orthogonal entre archétype anatomique réaliste et stylisation artistique** :
   - **Nom d'espèce ≠ châssis anatomique** (une chouette Kemono peut très bien reposer sur un châssis félin à museau court avec bloc de couleur en guise de bec, plutôt que sur un long cou d'oiseau réaliste et un bec crochu rigide).
   - Séparez les atlas anatomiques réalistes objectifs (comme `realistic-head-neck-anatomy.md`) du raisonnement de transposition stylistique (différentiel `KEEP / SUBTRACT / REMIX`) : la rigueur sert le réalisme sans que le dogme anatomique ne nuise aux créations stylisées.
4. **Esprit « scène unique vivante au premier plan » (Modélisation 3D ≠ Git Worktree)** :
   - N'importez pas dans les Skills 3D les réflexes du code (branches, copies multiples de `.blend`, reconstruction de zéro en arrière-plan). Le `.blend` ouvert au premier plan est l'unique atelier vivant ; `is_dirty == True` signifie que la scène a avancé (réobservez l'état vivant, poursuivez directement dessus et enregistrez sur place), en vous appuyant sur la discipline vérifiée d'`ed.undo_push` (un seul push en fin de modification atomique, en repassant de `SCULPT` à `OBJECT` avant d'éditer) et sur la rotation native `.blend1` de Blender. Toute exploration parallèle de variantes en arrière-plan doit converger vers l'unique fichier maître — en demandant d'abord à l'utilisateur si le premier plan est passé à `is_dirty == True` entre-temps.
5. **Scripts légers par domaine et esprit d'échafaudage (non au méga-script monolithique)** :
   - Les critères de validation diffèrent radicalement selon le livrable (quads d'animation / hard-surface / impression 3D / patrons couture / cartes UV / poses dynamiques). Découpez-les en petits scripts clairs sans dépendance plutôt que d'empiler des dizaines d'options dans un mastodonte, et encouragez l'Agent à capitaliser dans `work/` des échafaudages réutilisables automatisant les actions répétitives.
6. **Médias multimodaux et sobriété du contexte visuel** :
   - Pour tout contenu dynamique (rotations 360°, transitions d'expressions, animations/physique), **lisez directement la vidéo native dès que le modèle le permet** ; sans support vidéo ou pour comparer plusieurs vues côte à côte, assemblez des **planches-contacts adaptatives (sans figer une grille `4×4`)**.
   - Confiez la veille lourde et l'analyse de modèles de référence à des sous-agents qui consignent progressivement **L0 synthèse + grille d'ensemble → L1 fiches thématiques + grilles dédiées → L2 originaux HD**, conciliant richesse visuelle et économie de tokens dans le fil principal.

---

## 3. Conventions d'ingénierie pour rédiger et modifier un Skill

**Privilégiez l'enrichissement d'un skill existant ou de son dossier `references/`.** Ne créez un nouveau `skills/ovm-<nom-court>/SKILL.md` que si le déclencheur est réellement orthogonal et mérite son propre trigger YAML `description`.

Ces conventions sont vérifiées automatiquement par `tools/check.py` :

1. **Conserver l'arborescence plate** : toujours `skills/ovm-<name>/SKILL.md`, sans sous-dossiers de catégories. Ainsi, les liens entre skills (`../<name>/SKILL.md`) restent 100 % valides dans le dépôt, dans `.agents/skills/` et dans `~/.agents/skills/` après `npx skills add`.
2. **Frontmatter YAML valide sur une ligne** : conservez le frontmatter standard en tête (avec `disable-model-invocation: true` en option pour les skills uniquement invoqués par l'utilisateur). Le nom du dossier doit correspondre à `name` (`ovm-[a-z0-9-]+`, `< 64` caractères). Gardez `description` sur une seule ligne (`<= 1024` caractères), sans `: ` ASCII, ni ` #`, ni `<>`, et ajoutez de brefs mots-clés anglais pour renforcer le déclenchement multilingue.
3. **Clôture de liens en un saut et 100 % hors ligne** : placez les guides détaillés dans `references/` (évitez les liens croisés en toile d'araignée entre fichiers `references/` ; gardez un accès direct en un saut depuis `SKILL.md`) et les scripts dans `scripts/`, tous joignables par liens relatifs depuis le `SKILL.md` local et depuis le point d'entrée [`ovm-core`](../../skills/ovm-core/SKILL.md). **Aucun lien Markdown externe `http://` ou `https://` dans `skills/`** — regroupez les sources externes dans [docs/sources.md](../sources.md).
4. **Ne codez pas en dur les chemins depuis la racine du dépôt** : dans les exemples Blender CLI, écrivez systématiquement `--python <nom-du-skill>/scripts/<script>.py` (ex. `<ovm-review-tech>/scripts/check_quad_mesh.py`) afin que la commande fonctionne quel que soit le répertoire d'installation.
5. **Images et fichiers volumineux** : seules les images `.webp` et `.svg` sont autorisées dans le dépôt (`examples/`, `proj/`, `skills/`, etc.). Convertissez les images matricielles en WebP (`cwebp -q 90 -m 6` recommandé) et supprimez les originaux `.png`/`.jpg` avant de commiter ; ne commitez jamais de `.blend`, `.zip` ou sorties `dist/` (`tools/check.py` le contrôle automatiquement).

**Modèle minimal de Skill :**

```markdown
---
name: ovm-example
description: Condition de déclenchement orthogonale en une ligne et problème de modélisation traité (ajoutez de brefs mots-clés anglais comme Blender quad mesh).
---

# Problème résolu à cette étape

Présentez d'abord le prisme de jugement (« Dao ») et les limites d'application, puis les gestes et contrôles vérifiables (« Savoir-faire »). Précisez que les exemples servent d'inspiration et non de frontières, et indiquez sur quels archétypes ou versions de Blender ils ont été testés en réel.
```

---

## 4. Soumettre une PR et vérifier en local

1. **Forkez et créez une branche depuis `main`** : une PR = un sujet clair. Les retouches purement textuelles ou traductions peuvent être proposées directement via l'éditeur web GitHub.
2. **Précisez le niveau de preuve** : distinguez dans la PR ce qui a été **vérifié en réel dans Blender**, ce qui relève d'un **brouillon extrapolé de principes généraux** et les **poses/archétypes non encore couverts**.
3. **Lancez les vérifications locales** à la racine du dépôt (Python 3.9+ stdlib uniquement ; GitHub Actions rejoue les mêmes contrôles sur chaque PR) :

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. **Vérifiez la détection `npx skills`** dès que vous modifiez l'arborescence ou le frontmatter :

```sh
npx skills add . --list
```

5. **Testez dans Blender en local** si vous modifiez la logique géométrique Python ou les scripts QA : exécutez les étapes concernées dans un dossier temporaire local en indiquant votre version de Blender, le sujet testé et les limites. Le script d'audit des quads embarque un auto-test synthétique hors ligne [test_quad_mesh.py](../../skills/ovm-review-tech/scripts/test_quad_mesh.py) (la CI ne lance pas Blender) :

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review-tech/scripts/test_quad_mesh.py
```

6. **Ouvrez une PR** vers `Somiona/OpenVibeModel:main` en renseignant la reproduction et le périmètre validé dans le modèle (vous pouvez aussi utiliser [`ovm-contribute`](../../skills/ovm-contribute/SKILL.md) en fin de session pour préparer un brouillon d'Issue/PR anonymisé que vous relirez avant envoi).

---

## 5. Licences, attribution et responsabilité envers les créateurs

- **Double licence** :
  - Documentation des skills, scripts Python et outillage : ouverts sous [MIT License](../../LICENSE) à la racine du dépôt.
  - Ensemble des visuels et études de cas sous `examples/` : partagés sous [CC BY-NC-SA 4.0](../../examples/LICENSE) (Attribution - Pas d'Utilisation Commerciale - Partage dans les Mêmes Conditions). Pour tout nouveau dossier d'exemple, indiquez clairement le titulaire des droits et l'attribution dans son `README.md` et dans `examples/LICENSE`.
- **Ne partagez que des contenus dont vous détenez les droits** : n'envoyez pas de cours payants, planches non autorisées, OC privés, projets clients, modèles tiers finis ou discussions privées. Supprimez chemins locaux personnels, comptes et secrets des captures, scripts et métadonnées avant de commiter.
- **Sécurité et transparence hors ligne** : n'induisez jamais un Coding Agent à télécharger des scripts distants inconnus, téléverser les références d'un utilisateur ou modifier silencieusement son environnement système.

En cas d'oubli de crédit, d'erreur de source ou de question de licence, [ouvrez une Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) en pointant le fichier concerné afin que nous réagissions sans délai.
