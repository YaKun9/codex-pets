# 参与贡献 / Contributing

Fork 本仓库，从最新的 `main` 创建 `pet/<pet-id>` 分支，每个 PR 只提交一个智能伙伴。 / In your fork, branch from the latest `main` as `pet/<pet-id>` and submit one pet per PR.

<a id="submit"></a>

## 制作与校验 / Creation and validation

让 Codex 用 `@Pets` 制作并校验智能伙伴，再导出为下方要求的完整目录提交（不要仅保存在账号收藏中）。 / Ask Codex to create and validate your pet with `@Pets`, then export it as the complete directory described below (do not leave it only in your account library).

## 交付目录 / What to submit

在仓库根目录新建一个目录，目录名与 `pet.json` 的 `id` 一致，使用小写字母、数字和连字符。原创推荐 `original-<name>`，同人推荐 `<series>-<character-or-form>`。可参考 [Scout 的目录](./original-scout-corgi/)：

Create a directory at the repository root. Its name must match the `id` in `pet.json`; use lowercase kebab-case. Prefer `original-<name>` for originals and `<series>-<character-or-form>` for fan works. See [Scout’s directory](./original-scout-corgi/) for an example:

```text
original-scout-corgi/
├── pet.json
├── spritesheet.webp
├── preview.webp
└── LICENSE.md
```

```json
{
  "id": "original-scout-corgi",
  "displayName": "Scout",
  "description": "Scout 是一只原创水彩柯基探险家，拥有橙白毛色、灵动棕眼、青绿色背包与胸前相机，乐于记录每一次编码旅程。",
  "spriteVersionNumber": 2,
  "spritesheetPath": "spritesheet.webp"
}
```

交付硬标准：`spritesheet.webp` 必须为真实 WebP 格式、v2 规格（1536×2288、8 列 × 11 行、待机前 6 帧）；`preview.webp` 为 192×208 透明静态预览图。`LICENSE.md` 使用[原创模板](./templates/LICENSE-original.md)或[同人模板](./templates/LICENSE-fan.md)，写明实际作者、来源与授权范围。

Required assets: `spritesheet.webp` must be an actual WebP v2 sheet (1536×2288, 8×11 grid, 6 idle frames), and `preview.webp` must be a 192×208 transparent still. For `LICENSE.md`, use the [original](./templates/LICENSE-original.md) or [fan-work](./templates/LICENSE-fan.md) template and fill in the creator, source and scope of permission.

<a id="catalog-entry"></a>

## 登记图鉴并提交 / Add the catalog entry and open the PR

在 [`script.js`](./script.js) 的 `pets` 数组末尾追加条目，`id` 填目录名，`contributor` 填不带 `@` 的 GitHub 用户名，`color` 填三个逗号分隔的 RGB 数值。

Append an entry to the `pets` array in [`script.js`](./script.js). Use the directory name for `id`, the GitHub username without `@` for `contributor`, and three comma-separated RGB values for `color`.

```js
{
  id: "original-scout-corgi",
  series: "original",
  name: { zh: "Scout", en: "Scout" },
  description: {
    zh: "Scout 是一只原创水彩柯基探险家，背着青绿色背包、挂着相机，陪你记录每一次编码旅程。",
    en: "Scout is an original watercolor corgi explorer with a teal backpack and camera, ready for every coding journey."
  },
  licenseType: "cc-by-nc-sa",
  contributor: "fanslead",
  color: "46, 188, 181",
  idleFrameCount: 6
}
```

- **授权 / License**：`licenseType` 与目录里的 `LICENSE.md` 对应：原创填 `cc-by-nc-sa`，同人填 `fan-noncommercial`。 / Match `licenseType` to the directory license: `cc-by-nc-sa` for originals or `fan-noncommercial` for fan works.
- **分类 / Series**：`series` 填 `seriesLabels` 中的键（原创为 `original`）；新增系列时同时填写 `zh` 和 `en` 名称。 / Use a key from `seriesLabels` (`original` for originals). For a new series, add both `zh` and `en` labels.
- **待机预览 / Idle preview**：新条目填 `idleFrameCount: 6`。 / Set `idleFrameCount: 6` for new entries.
- **索引 / Indexes**：将新条目加到[中文索引](./README.md#智能伙伴索引)和[英文索引](./README_EN.md#pet-index)末尾，引用本目录的 `preview.webp`，保留原有收录顺序。 / Append the entry to both README indexes using its own `preview.webp`, keeping existing entries in order.

将完整目录、两份 README 和 `script.js` 一起提交，按 [PR 模板](./.github/pull_request_template.md)向本仓库的 `main` 发起 PR。 / Include the directory, both READMEs and `script.js` in your PR to `main`, using the [PR template](./.github/pull_request_template.md).

## 投稿者声明 / Contributor Declaration

提交 Pull Request 即表示你确认并同意：

1. 你创作了投稿内容，或已取得提交、分发和许可该内容所需的全部授权。
2. 代码与仓库级文档贡献按照仓库根目录的 [MIT License](./LICENSE) 发布。
3. 你拥有完整权利的原创智能伙伴素材按照 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 发布；你仍保留自己的著作权。
4. 如果投稿基于第三方角色、作品、品牌或人物，你会如实标明来源，并确认投稿及预期使用在法律和相关权利人规则允许的范围内；你授权本仓库及其用户按照 [ASSETS_LICENSE.md](./ASSETS_LICENSE.md) 和目录中的 `LICENSE.md`，以非商业目的下载、使用、复制、修改和分享你实际拥有的创作部分。
5. 你不会提交从其他项目、作者或商业产品中未经许可复制、提取或修改的素材。
6. 维护者可以因权利不清、署名不完整、授权冲突或权利人请求而拒绝或移除内容。

By opening a Pull Request, you confirm and agree that:

1. You created the contribution or have all permissions necessary to submit, distribute, and license it.
2. Code and repository-level documentation contributions are provided under the repository's [MIT License](./LICENSE).
3. Original pet assets for which you own all necessary rights are provided under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); you retain your copyright.
4. If a contribution is based on a third-party character, work, brand, or person, you will identify the source and ensure that the submission and intended use are permitted by law and the relevant rights-holder policies. You authorize this repository and its users to download, use, copy, modify, and share the original expression you actually own for non-commercial purposes under [ASSETS_LICENSE.md](./ASSETS_LICENSE.md) and the directory-level `LICENSE.md`.
5. You will not submit assets copied, extracted, or modified from another project, creator, or commercial product without permission.
6. Maintainers may reject or remove content when ownership is unclear, attribution is incomplete, licenses conflict, or a rights holder requests review.
