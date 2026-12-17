<div align="center">

# Contribuer à OpenVibeModel

**Rendre limpide un vrai jugement de modélisation**

[简体中文](../../CONTRIBUTING.md) &nbsp;·&nbsp; [English](CONTRIBUTING.en.md) &nbsp;·&nbsp; [日本語](CONTRIBUTING.ja.md) &nbsp;·&nbsp; [Русский](CONTRIBUTING.ru.md) &nbsp;·&nbsp; **Français**

</div>

---

La plus petite contribution utile peut tenir en un seul paragraphe.

Par exemple, si quelqu'un remarque que « le regard ne colle pas » et que vous constatez qu'il suffit de verrouiller les globes oculaires et de déplacer uniquement le sommet de la paupière supérieure, notez l'angle de caméra, ce qui a bougé et comment vous l'avez vérifié : le prochain créateur ou Coding Agent pourra le reproduire immédiatement. Vous pouvez aussi simplement [ouvrir une Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) pour partager un contre-exemple ou améliorer les traductions.

> [!TIP]
> **À quoi ressemble une excellente contribution ?**
>
> > À mi-clignement, la ligne de cils traverse le globe oculaire. Masquez d'abord les cils et comparez de profil l'œil ouvert, mi-clos et fermé. Si seule la phase intermédiaire rentre dans l'œil, laissez les deux extrémités fixes, relevez les points médians du bord de paupière le long de la surface oculaire et déplacez avec eux le rang de retour interne. Réaffichez les cils et vérifiez de trois-quarts.
>
> Une note qui combine **symptôme précis, action isolée et angle de contrôle** est tout de suite exploitable. Si une règle n'a été testée que sur un seul archétype, conservez ce contexte ; indiquez honnêtement lorsqu'une piste n'est encore qu'une hypothèse.

---

## 1. Où placer votre modification ?

Le dépôt repose sur **11 skills plats** compatibles avec `npx skills` (`skills/<name>/SKILL.md`) :

| Ce que vous souhaitez ajouter ou améliorer | Emplacement |
| :--- | :--- |
| Workflow maître, environnement multiplateforme, prise de cotes, diagnostic de forme, topologie | [`skills/ovm-native/`](../../skills/ovm-native/SKILL.md) (`SKILL.md` & `references/`) |
| Structure de projet ouverte et tableau visuel local incrémental sans dépendance (`board.py` & modules UI) | [`skills/ovm-board/`](../../skills/ovm-board/SKILL.md) (`SKILL.md`, `references/`, `scripts/` & `assets/`) |
| Démarrage à froid, feuilles de référence orthographiques, lexiques style/tenue et parcours hybride blockout 3D | [`skills/ovm-refsheet/`](../../skills/ovm-refsheet/SKILL.md) (`SKILL.md` & `references/`) |
| Prompting générique de génération d'images pour GPT-Image-2.6 et Nano Banana 3 | [`skills/ovm-imgen-gpt-image/`](../../skills/ovm-imgen-gpt-image/SKILL.md) · [`skills/ovm-imgen-nano-banana/`](../../skills/ovm-imgen-nano-banana/SKILL.md) |
| Construction en Edit Mode / BMesh / Python et `cage.py` | [`skills/ovm-native-mesh/`](../../skills/ovm-native-mesh/SKILL.md) (`SKILL.md` & `scripts/`) |
| Crâne, boucles yeux/bouche et clignement, racine d'oreilles, cheveux, archétypes | [`skills/ovm-head-face/`](../../skills/ovm-head-face/SKILL.md) (`SKILL.md` & `references/`) |
| Torse bipède et articulations, pattes/griffes, queue, vêtements multicouches | [`skills/ovm-body-wardrobe/`](../../skills/ovm-body-wardrobe/SKILL.md) (`SKILL.md` & `references/`) |
| Topologie des plis articulaires, transitions 3-vers-1, rig, poids, corrective shape keys & `pose_audit.py` | [`skills/ovm-rig-deform/`](../../skills/ovm-rig-deform/SKILL.md) (`SKILL.md`, `references/` & `scripts/`) |
| Revue visuelle, report d'annotations 2D sur la cage et scripts `check_mesh.py` | [`skills/ovm-review/`](../../skills/ovm-review/SKILL.md) (`SKILL.md`, `references/` & `scripts/`) |
| Mode tuteur modélisation manuelle & character design, bacs à sable et modèles d'étude | [`skills/ovm-teach/`](../../skills/ovm-teach/SKILL.md) (`SKILL.md` & `references/`) |
| Études de cas et visuels partageables (WebP ou SVG uniquement ; WebP `q90` recommandé) | `examples/` ([CC BY-NC-SA 4.0](../../examples/LICENSE)) & [docs/lessons.md](../../docs/lessons.md) |
| Tutoriels, articles ou références externes | [docs/sources.md](../../docs/sources.md) |
| Textes README / Contributing et traductions i18n | [README.md](../../README.md), [CONTRIBUTING.md](../../CONTRIBUTING.md) & `docs/i18n/` |

---

## 2. Règles d'écriture des Skills

**Privilégiez l'enrichissement d'un skill existant ou de son dossier `references/`.** Ne créez un nouveau `skills/ovm-<nom-court>/SKILL.md` que si le cas de déclenchement est réellement indépendant et mérite son propre trigger YAML `description`.

Ces conventions sont vérifiées automatiquement par `tools/check.py` :

1. **Conserver l'arborescence plate** : toujours `skills/ovm-<name>/SKILL.md`, sans sous-dossiers de catégories. Ainsi, les liens entre skills (`../<name>/SKILL.md`) fonctionnent à l'identique dans le dépôt, dans `.agents/skills/` et dans `~/.agents/skills/` après `npx skills add`.
2. **Frontmatter YAML valide sur une ligne** : le nom du dossier doit correspondre à `name` (`ovm-[a-z0-9-]+`, `< 64` caractères). Gardez `description` sur une seule ligne (`<= 1024` caractères), sans `: ` ASCII, ni ` #`, ni `<>`. Ajoutez quelques mots-clés anglais concis pour améliorer le déclenchement multilingue.
3. **Autonome et 100 % hors ligne** : placez les guides détaillés dans `references/` et les scripts dans `scripts/`, tous joignables par liens relatifs depuis le `SKILL.md` local et depuis [`ovm-native`](../../skills/ovm-native/SKILL.md). **Aucun lien externe `http://` ou `https://` dans `skills/`** — regroupez les sources externes dans [docs/sources.md](../../docs/sources.md).
4. **Ne codez pas en dur les chemins depuis la racine du dépôt** : dans les commandes Blender CLI, utilisez le motif `--python <nom-du-skill>/scripts/<script>.py` (ex. `<ovm-review>/scripts/check_mesh.py`) afin que la commande fonctionne quel que soit l'emplacement d'installation.
5. **Images et légèreté du dépôt** : seules les images `.webp` et `.svg` sont autorisées dans le dépôt (`examples/`, `proj/`, `skills/`, etc.) ; convertissez les images matricielles en WebP (`cwebp -q 90 -m 6` recommandé) et supprimez les originaux `.png`/`.jpg` avant de commiter (`tools/check.py` le vérifie). Ne commitez ni `.blend`, ni `.zip`, ni les builds `dist/`.

**Modèle minimal de Skill :**

```markdown
---
name: ovm-example
description: Description en une ligne du déclencheur et du problème de modélisation traité (mots-clés anglais recommandés).
---

# Problème résolu à cette étape

Précisez le périmètre et les entrées. Suivez l'ordre « Observer → Agir → Vérifier ». Donnez un signal d'échec courant, un correctif réversible et les archétypes ou poses réellement testés.
```

---

## 3. Soumettre une PR et vérifier en local

1. **Forkez et créez une branche depuis `main`** : une PR = un sujet clair. Les retouches purement textuelles ou traductions peuvent être proposées directement via l'éditeur web GitHub.
2. **Précisez le niveau de preuve** : distinguez ce qui a été **vérifié dans Blender** (version, sujet, poses), ce qui relève d'une **base de travail extrapolée** et ce qui reste **non testé**.
3. **Lancez les vérifications locales** à la racine du dépôt (Python 3.9+ stdlib uniquement ; GitHub Actions rejoue les mêmes tests sur chaque PR) :

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. **Vérifiez la détection `npx skills`** si vous touchez à la structure ou au frontmatter :

```sh
npx skills add . --list
```

5. **Testez dans Blender en local** si vous modifiez la logique géométrique ou les scripts QA, en précisant votre version de Blender et les limites. Le script d'audit inclut l'auto-test synthétique [test_mesh.py](../../skills/ovm-review/scripts/test_mesh.py) (la CI ne lance pas Blender) :

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review/scripts/test_mesh.py
```

6. **Ouvrez une PR** vers `Somiona/OpenVibeModel:main` en remplissant le modèle proposé.

---

## 4. Licences, attribution et respect des créateurs

- **Double licence** :
  - Documentation des skills, scripts Python et outillage : [MIT License](../../LICENSE).
  - Ensemble du dossier `examples/` (visuels et études de cas) : [CC BY-NC-SA 4.0](../../examples/LICENSE) (Attribution - Pas d'Utilisation Commerciale - Partage dans les Mêmes Conditions). Pour tout nouvel exemple, précisez clairement le titulaire des droits d'auteur dans son `README.md` et dans `examples/LICENSE`.
- **Ne partagez que des contenus dont vous détenez les droits** : n'envoyez pas de cours payants, planches non autorisées, fichiers clients, modèles tiers ou conversations privées. Nettoyez chemins locaux, comptes et secrets avant de commiter.
- **Sécurité et transparence hors ligne** : n'induisez jamais un Coding Agent à télécharger un script distant inconnu, téléverser les images de référence d'un utilisateur ou modifier silencieusement son système.

En cas d'oubli de crédit, d'erreur de source ou de question de licence, [ouvrez une Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) en indiquant le fichier concerné afin que nous corrigions cela au plus vite.
