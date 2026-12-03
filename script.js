const repositoryUrl = "https://github.com/YaKun9/codex-pets";

const petPreviewAnimation = {
  row: 0,
  frameCount: 7,
  frameWidth: 192,
  frameHeight: 208,
  frameDuration: 140,
  loopPause: 800
};

const pets = [
  {
    id: "chinese-paladin-liu-yifei-zhao-linger",
    series: "chinesePaladin",
    name: { zh: "刘亦菲·赵灵儿", en: "Liu Yifei · Zhao Ling'er" },
    description: {
      zh: "刘亦菲在 2005 版《仙剑奇侠传》中赵灵儿造型的真人写实宠物，保留清雅眉眼、半束长发与白浅玉色纱裙，不采用 Q 版比例。",
      en: "A photorealistic, non-chibi Liu Yifei as Zhao Ling'er from the 2005 live-action Chinese Paladin, with her period hairstyle and white-and-pale-jade gauze costume."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "151, 205, 188"
  },
  {
    id: "genshin-impact-keqing",
    series: "genshin",
    name: { zh: "刻晴", en: "Keqing" },
    description: {
      zh: "《原神》刻晴的官方设定风 Q 版 Codex 宠物，干练优雅，带有鲜明的雷元素气质。",
      en: "A poised chibi Codex pet inspired by Keqing from Genshin Impact, with her unmistakable Electro style."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "181, 142, 255"
  },
  {
    id: "genshin-impact-kamisato-ayaka",
    series: "genshin",
    name: { zh: "神里绫华", en: "Kamisato Ayaka" },
    description: {
      zh: "《原神》神里绫华的官方设定风 Q 版宠物，优雅端庄，保留霜华气质与标志性的白蓝和服甲胄造型。",
      en: "An elegant chibi Kamisato Ayaka with her silver ponytail, blue-white armored kimono, and graceful Cryo poise."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "132, 192, 255"
  },
  {
    id: "naruto-six-paths",
    series: "naruto",
    name: { zh: "六道鸣人", en: "Six Paths Naruto" },
    description: {
      zh: "鸣人六道仙人形态的 Q 版动画宠物，金色查克拉外衣与六道纹样醒目，勇敢而温暖。",
      en: "A warmhearted chibi pet of Naruto in Six Paths Sage Mode, wrapped in a striking golden chakra cloak."
    },
    licenseType: "fan-noncommercial",
    contributor: "GitXMING",
    color: "255, 184, 64"
  },
  {
    id: "honkai-star-rail-yaoguang-yaoyao",
    series: "starrail",
    name: { zh: "爻光·摇摇", en: "Yaoguang · Yaoyao" },
    description: {
      zh: "《崩坏：星穹铁道》爻光的联名摇一摇灵感 Q 版宠物，保留银白长发与青蓝孔雀羽饰。",
      en: "A chibi Codex pet inspired by Yaoguang's Yaoyao interaction, featuring silver hair and peacock ornaments."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "84, 220, 211"
  },
  {
    id: "honkai-star-rail-acheron",
    series: "starrail",
    name: { zh: "黄泉", en: "Acheron" },
    description: {
      zh: "《崩坏：星穹铁道》黄泉的精修同人 Q 版 Codex 宠物：紫发常态待机与十六向注视，白发赤眸终结技形态演绎移动、招呼及任务反应，包含九种状态动画。",
      en: "A refined fan-made chibi Codex pet of Acheron from Honkai: Star Rail: purple-haired normal form for idle and sixteen gaze directions, and her white-haired crimson ultimate form for movement, greetings and task reactions across nine animated states."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "210, 35, 61",
    idleFrameCount: 6
  },
  {
    id: "wuthering-waves-iuno",
    series: "wuthering",
    name: { zh: "尤诺", en: "Iuno" },
    description: {
      zh: "《鸣潮》月相主题共鸣者尤诺的灵动优雅 Q 版宠物，保留深蓝渐变长发与月环意象。",
      en: "An elegant chibi Iuno from Wuthering Waves, preserving her deep-blue hair and signature moon-ring motif."
    },
    licenseType: "fan-noncommercial",
    contributor: "yanhuuo",
    color: "91, 178, 255"
  },
  {
    id: "wuthering-waves-suisui",
    series: "wuthering",
    name: { zh: "穗穗", en: "Suisui" },
    description: {
      zh: "《鸣潮》穗穗的温婉灵动 Q 版宠物，保留金白长发、蓝金水袖、水扇与红色饰件。",
      en: "A gentle and lively chibi Suisui, featuring gold-white hair, flowing blue sleeves, and her water fan."
    },
    licenseType: "fan-noncommercial",
    contributor: "mizunagare",
    color: "104, 211, 235"
  },
  {
    id: "wuthering-waves-aemeath",
    series: "wuthering",
    name: { zh: "爱弥斯", en: "Aemeath" },
    description: {
      zh: "《鸣潮》爱弥斯的星海歌姬风 Q 版宠物，保留粉色长马尾、金色眼眸与星空驾驶员礼服。",
      en: "A polished chibi Aemeath with a pink ponytail, golden eyes, and her white-blue starry pilot outfit."
    },
    licenseType: "fan-noncommercial",
    contributor: "mizunagare",
    color: "255, 129, 197"
  },
  {
    id: "original-taotao",
    series: "original",
    name: { zh: "涛涛", en: "Taotao" },
    description: {
      zh: "涛涛是一个面向开发者社区的原创 IT 吉祥物，以阳光开朗的形象与活力十足的背带舞陪伴每一次编码。",
      en: "Taotao is an original IT mascot for developers, bringing upbeat suspender-dance energy to every coding session."
    },
    licenseType: "cc-by-nc-sa",
    contributor: "GitXMING",
    color: "232, 162, 86"
  },
  {
    id: "original-zongzhu-basketball-chicken",
    series: "original",
    name: { zh: "篮球哥哥", en: "Basketball Bro" },
    description: {
      zh: "篮球哥哥是一个以宗主经典篮球舞台形象为原型的原创宠物，保留蓬松中分发型、黑色高领、白色背带与篮球舞步等标志性元素。",
      en: "Basketball Bro is an original pet inspired by Zongzhu's iconic basketball-stage look, with center-parted hair, a black turtleneck, white suspenders, and signature ball-handling dance moves."
    },
    licenseType: "cc-by-nc-sa",
    contributor: "YaKun9",
    color: "255, 190, 45"
  },
  {
    id: "original-xiaoman",
    series: "original",
    name: { zh: "小满", en: "Xiaoman" },
    description: {
      zh: "小满是一只以中华田园犬为底子的原创 Q 版宠物，圆脸、麦金短毛、奶油胸口和红色织项圈亲切又机灵。",
      en: "Xiaoman is an original chibi Chinese village dog with a rounded puppy face, wheat-gold coat, cream chest, and red woven collar."
    },
    licenseType: "cc-by-nc-sa",
    contributor: "YaKun9",
    color: "217, 154, 72"
  },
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
    color: "46, 188, 181"
  },
  {
    id: "ultraman-tiga-multi-type",
    series: "ultraman",
    name: { zh: "迪迦奥特曼", en: "Ultraman Tiga" },
    description: {
      zh: "《迪迦奥特曼》经典三形态的精致动画赛璐璐风 Q 版宠物，以复合型为主体，并在移动与跳跃动画中展现空中型和强力型。",
      en: "A polished cel-animated chibi Ultraman Tiga featuring all three classic forms, led by Multi Type with Sky Type movement and a Power Type jump."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "136, 91, 200"
  },
  {
    id: "original-bubu-codebrew-bear",
    series: "original",
    name: { zh: "布布", en: "Bubu" },
    description: {
      zh: "布布是一只原创 AI 辅助创作的可可棕色编程熊，专注地使用青色笔记本电脑，身旁放着一只白色咖啡杯。",
      en: "Bubu is an original AI-assisted cocoa-brown coding bear, focused on a cyan laptop with a small white coffee mug nearby."
    },
    licenseType: "cc-by-nc-sa",
    contributor: "xxhh0822",
    color: "73, 201, 210"
  },
  {
    id: "genshin-impact-odette",
    series: "genshin",
    name: { zh: "奥黛塔", en: "Odette" },
    description: {
      zh: "《原神》奥黛塔的 Q 版 Codex 宠物，保留浅蓝发、蓝白芭蕾舞裙与优雅旋转动作。",
      en: "A chibi Codex pet inspired by Odette from Genshin Impact, preserving her pale-blue hair, blue-and-white ballet dress, and graceful pirouette animation."
    },
    licenseType: "fan-noncommercial",
    contributor: "Zlllo",
    color: "142, 194, 255"
  },
  {
    id: "honkai-star-rail-silver-wolf-lv999",
    series: "starrail",
    name: { zh: "银狼 Lv.999", en: "Silver Wolf Lv.999" },
    description: {
      zh: "《崩坏：星穹铁道》银狼 Lv.999 的同人 Q 版 Codex 宠物，呈现虚数·欢愉新形态，保留银色马尾、虹彩护目镜、紫黑赛博夹克与装甲手套。",
      en: "A fan-made chibi Codex pet inspired by Silver Wolf Lv.999 from Honkai: Star Rail, her Imaginary / Elation form, with a silver ponytail, iridescent visor, purple-black cyberpunk jacket, and armored glove."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "159, 125, 235",
    idleFrameCount: 6
  },
  {
    id: "honkai-star-rail-firefly-spring-missive",
    series: "starrail",
    name: { zh: "流萤·春日手信", en: "Firefly · Spring Missive" },
    description: {
      zh: "《崩坏：星穹铁道》流萤「春日手信」时装的精修同人 Q 版宠物，保留银青长发、白色水手服、绿格领结与灰格百褶裙，包含九种状态动画与十六向注视。",
      en: "A refined fan-made chibi Firefly in her Spring Missive outfit from Honkai: Star Rail, with silver-to-teal hair, a white sailor blouse, green plaid bow and gray pleated skirt, across nine animated states and sixteen gaze directions."
    },
    licenseType: "fan-noncommercial",
    contributor: "YaKun9",
    color: "94, 168, 157",
    idleFrameCount: 6
  },
  {
    id: "onimai-oyama-mahiro",
    series: "onimai",
    name: { zh: "绪山真寻", en: "Mahiro Oyama" },
    description: {
      zh: "《别当欧尼酱了！》绪山真寻的 AI 辅助创作同人 Q 版宠物，浅粉长发、花朵发饰与粉色连帽衫，包含九种状态动画和十六向注视。",
      en: "An AI-assisted fan-made chibi Mahiro Oyama from ONIMAI: I'm Now Your Sister!, with pale-pink hair, a flower clip and pink hoodie, nine animated states and sixteen gaze directions."
    },
    licenseType: "fan-noncommercial",
    contributor: "Qinghuan-Lee",
    color: "242, 167, 191",
    idleFrameCount: 6
  }
];

const translations = {
  zh: {
    skipToCatalog: "跳到智能伙伴图鉴",
    navPets: "智能伙伴图鉴",
    navInstall: "安装指南",
    navContribute: "参与贡献",
    heroEyebrow: "社区共建的智能伙伴图鉴",
    heroTitle: "让每一行代码，<br><span>都有伙伴相伴。</span>",
    heroDescription: "从熟悉的游戏角色到原创形象，选一位智能伙伴，陪你一起写代码。",
    browsePets: "浏览图鉴",
    howToInstall: "如何安装",
    statPets: "位伙伴",
    statWorlds: "个作品世界",
    statCreators: "位贡献者",
    catalogKicker: "PET CATALOG",
    catalogTitle: "选择你的智能伙伴",
    catalogDescription: "按作品系列筛选，或直接搜索角色名称。",
    searchLabel: "搜索智能伙伴",
    searchPlaceholder: "搜索名称或 ID",
    emptyState: "没有找到匹配的智能伙伴，试试其他名称或 ID。",
    installKicker: "QUICK START",
    installTitle: "在 Windows、macOS 和 Linux 上安装智能伙伴",
    stepOneTitle: "复制安装提示词",
    stepOneDescription: "在图鉴中找到喜欢的智能伙伴，点击“复制 AI 安装提示词”。",
    stepTwoTitle: "交给 AI 安装",
    stepTwoDescription: "把提示词发给能访问本机文件和网络的 AI。它会从最新的 main 分支安装你选的智能伙伴。",
    stepThreeTitle: "唤醒伙伴",
    stepThreeDescription: "在桌面端打开 Settings → Pets → Refresh，选中刚安装的智能伙伴，再输入 /pet。",
    manualInstallKicker: "手动安装（可选）",
    manualInstallTitle: "也可以复制命令手动安装",
    manualInstallDescription: "将示例中的刻晴 ID 换成所选智能伙伴的 ID。在存放 codex-pets 的父目录运行整段命令：首次克隆，以后先更新干净的 main，成功后才复制。",
    copyCode: "复制",
    contributeKicker: "BUILD THE COLLECTION",
    contributeTitle: "分享你的智能伙伴",
    contributeDescription: "让 Codex 用 @Pets 做好智能伙伴，再按贡献指南提交 Pull Request。",
    readGuide: "查看贡献指南",
    viewRepository: "浏览 GitHub 仓库",
    footerText: "由社区创造，陪每一位开发者写下有温度的代码。",
    allSeries: "全部",
    copyPrompt: "复制 AI 安装提示词",
    viewFiles: "查看文件",
    assetLicense: "素材许可",
    viewFullLicense: "查看完整许可",
    contributedBy: "贡献者",
    copied: "已复制到剪贴板",
    promptCopied: "安装提示词已复制"
  },
  en: {
    skipToCatalog: "Skip to pet catalog",
    navPets: "Pets",
    navInstall: "Install",
    navContribute: "Contribute",
    heroEyebrow: "A community-powered collection of Codex pets",
    heroTitle: "Every line of code<br><span>deserves company.</span>",
    heroDescription: "Discover, install, and share animated companions that bring personality, warmth, and a little delight to your Codex workspace.",
    browsePets: "Browse pets",
    howToInstall: "How to install",
    statPets: "companions",
    statWorlds: "worlds",
    statCreators: "creators",
    catalogKicker: "PET CATALOG",
    catalogTitle: "Choose your coding companion",
    catalogDescription: "Filter by series or search for a character by name.",
    searchLabel: "Search pets",
    searchPlaceholder: "Search by name or ID",
    emptyState: "No matching pets found. Try another search.",
    installKicker: "QUICK START",
    installTitle: "Install a pet on Windows, macOS, or Linux",
    stepOneTitle: "Choose a pet and copy the prompt",
    stepOneDescription: "Pick a pet from the catalog and click “Copy AI install prompt.”",
    stepTwoTitle: "Ask AI to install it",
    stepTwoDescription: "Send the prompt to an AI with local file and network access. It installs the selected pet from the latest main.",
    stepThreeTitle: "Wake your companion",
    stepThreeDescription: "In the desktop app, open Settings → Pets → Refresh, select your pet, then enter /pet.",
    manualInstallKicker: "OPTIONAL · MANUAL INSTALL",
    manualInstallTitle: "Prefer the command line?",
    manualInstallDescription: "Replace Keqing’s ID with your pet’s. Run the block from the parent of codex-pets. It clones on first use and updates a clean main checkout before copying on later runs.",
    copyCode: "Copy",
    contributeKicker: "BUILD THE COLLECTION",
    contributeTitle: "Turn your idea into the next companion.",
    contributeDescription: "Ask Codex to create your pet with @Pets, then follow the contribution guide to open a pull request.",
    readGuide: "Read the contribution guide",
    viewRepository: "Explore the GitHub repository",
    footerText: "Created by the community, for developers who like a little company.",
    allSeries: "All",
    copyPrompt: "Copy AI install prompt",
    viewFiles: "View files",
    assetLicense: "Asset license",
    viewFullLicense: "View full license",
    contributedBy: "By",
    copied: "Copied to clipboard",
    promptCopied: "Install prompt copied"
  }
};

const seriesLabels = {
  onimai: { zh: "别当欧尼酱了！", en: "ONIMAI: I’m Now Your Sister!" },
  chinesePaladin: { zh: "仙剑奇侠传", en: "Chinese Paladin" },
  genshin: { zh: "原神", en: "Genshin Impact" },
  naruto: { zh: "火影忍者", en: "Naruto" },
  ultraman: { zh: "奥特曼", en: "Ultraman" },
  starrail: { zh: "崩坏：星穹铁道", en: "Honkai: Star Rail" },
  wuthering: { zh: "鸣潮", en: "Wuthering Waves" },
  original: { zh: "原创", en: "Original" }
};

const licenseTypes = {
  "fan-noncommercial": {
    tone: "fan",
    icon: "shield",
    label: { zh: "同人 · 非商用", en: "Fan · Non-commercial" },
    title: { zh: "同人素材非商业许可", en: "Fan asset non-commercial permission" },
    description: {
      zh: "允许非商业下载、使用、修改和分享；禁止商用、出售、付费分发和转授权。第三方角色权利归原权利人。",
      en: "Non-commercial download, use, modification, and sharing are permitted. Commercial use, sale, paid distribution, and sublicensing are prohibited. Third-party character rights remain with their owners."
    }
  },
  "cc-by-nc-sa": {
    tone: "original",
    icon: "cc",
    label: { zh: "CC BY-NC-SA", en: "CC BY-NC-SA" },
    title: { zh: "CC BY-NC-SA 4.0", en: "CC BY-NC-SA 4.0" },
    description: {
      zh: "允许非商业使用、修改和分享；需要署名，修改版本须采用相同许可。",
      en: "Non-commercial use, modification, and sharing are permitted with attribution. Adaptations must use the same license."
    }
  }
};

const installCommands = {
  windows: `$petId = "genshin-impact-keqing"
$url = "https://github.com/YaKun9/codex-pets.git"
if (Test-Path "codex-pets/.git") { git -C codex-pets pull --ff-only $url main } else { git clone --branch main $url codex-pets }
if ($LASTEXITCODE -ne 0) { return }
$petsDir = Join-Path ($(if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME ".codex" })) "pets"
New-Item -ItemType Directory -Force -Path $petsDir | Out-Null
Copy-Item -Recurse -Force "codex-pets/$petId" $petsDir`,
  unix: `pet_id="genshin-impact-keqing"
url="https://github.com/YaKun9/codex-pets.git"
if [ -d codex-pets/.git ]; then git -C codex-pets pull --ff-only "$url" main; else git clone --branch main "$url" codex-pets; fi && \\
pets_dir="\${CODEX_HOME:-$HOME/.codex}/pets" && \\
mkdir -p "$pets_dir" && \\
cp -R "codex-pets/$pet_id" "$pets_dir/"`
};

const state = {
  language: localStorage.getItem("codex-pets-language") || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"),
  series: "all",
  query: "",
  platform: "windows"
};

const petGrid = document.querySelector("#petGrid");
const filters = document.querySelector("#seriesFilters");
const searchInput = document.querySelector("#petSearch");
const emptyState = document.querySelector("#emptyState");
const languageToggle = document.querySelector("#languageToggle");
const languageLabel = document.querySelector("#languageLabel");
const installCode = document.querySelector("#installCode");
const codeLabel = document.querySelector("#codeLabel");
const toast = document.querySelector("#toast");
const heroPetSlots = [...document.querySelectorAll("[data-hero-pet]")];
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const spriteSheetCache = new Map();
const activePetPreviews = new Set();

let toastTimer;

function getText(key) {
  return translations[state.language][key];
}

function renderLicenseIcon(license) {
  if (license.icon === "cc") {
    return '<span class="license-mark" aria-hidden="true">CC</span>';
  }

  return '<svg class="license-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19 6v5c0 4.6-2.8 8.5-7 10-4.2-1.5-7-5.4-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>';
}

function renderRandomHeroPets() {
  const randomizedPets = [...pets];

  for (let index = randomizedPets.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [randomizedPets[index], randomizedPets[randomIndex]] = [randomizedPets[randomIndex], randomizedPets[index]];
  }

  heroPetSlots.forEach((slot, index) => {
    const pet = randomizedPets[index];
    const image = slot.querySelector("img");

    slot.dataset.heroPet = pet.id;
    slot.style.setProperty("--pet-color", pet.color);
    image.src = `./${pet.id}/preview.webp`;
  });
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 1800);
}

function createInstallPrompt(pet) {
  if (state.language === "zh") {
    return `请帮我在 ChatGPT 桌面端安装智能伙伴 \`${pet.id}\`：\n\n- 从 ${repositoryUrl} 获取最新 main。首次克隆；复用已有副本时，仅快进更新干净的 main。获取失败或检出与远端 main 不一致时停止，不复制旧资源。\n- 将这个智能伙伴的整个目录复制到 CODEX_HOME 下的 pets 目录；没有设置 CODEX_HOME 时使用 ~/.codex/pets。保留目录原名，不改动素材或其他智能伙伴。\n- 确认安装目录中的 pet.json 和 spritesheetPath 所指文件存在。告诉我实际安装路径，以及如何在 ChatGPT 桌面端选择和唤醒它。`;
  }

  return `Install the ChatGPT desktop pet \`${pet.id}\` for me:\n\n- Get the latest main from ${repositoryUrl}. Clone it the first time; reuse only a clean main checkout and fast-forward it. Stop if Git fails or the checkout does not match upstream main; do not copy stale assets.\n- Copy the whole pet directory into the pets directory under CODEX_HOME, or ~/.codex/pets if CODEX_HOME is unset. Keep its directory name and leave the assets and other pets unchanged.\n- Verify that pet.json and the file named by spritesheetPath exist in the installed directory. Report the installed path and how to select and wake the pet in the ChatGPT desktop app.`;
}

function loadSpriteSheet(petId) {
  if (!spriteSheetCache.has(petId)) {
    const spriteSheet = new Image();
    spriteSheet.decoding = "async";

    const request = new Promise((resolve, reject) => {
      spriteSheet.addEventListener("load", () => resolve(spriteSheet), { once: true });
      spriteSheet.addEventListener("error", reject, { once: true });
    });

    spriteSheet.src = `./${petId}/spritesheet.webp`;
    spriteSheetCache.set(petId, request);
  }

  return spriteSheetCache.get(petId);
}

function drawPetPreviewFrame(preview) {
  const { frameHeight, frameWidth, row } = petPreviewAnimation;

  preview.context.clearRect(0, 0, frameWidth, frameHeight);
  preview.context.drawImage(
    preview.spriteSheet,
    preview.frame * frameWidth,
    row * frameHeight,
    frameWidth,
    frameHeight,
    0,
    0,
    frameWidth,
    frameHeight
  );
}

function schedulePetPreview(preview) {
  if (!preview.active) {
    return;
  }

  drawPetPreviewFrame(preview);
  preview.visual.classList.add("is-animating");

  if (preview.frame === preview.frameCount - 1) {
    preview.timer = window.setTimeout(() => {
      if (!preview.active) {
        return;
      }

      preview.frame = 0;
      drawPetPreviewFrame(preview);
      preview.timer = window.setTimeout(() => {
        preview.frame = 1;
        schedulePetPreview(preview);
      }, petPreviewAnimation.loopPause);
    }, petPreviewAnimation.frameDuration);
    return;
  }

  preview.frame += 1;
  preview.timer = window.setTimeout(
    () => schedulePetPreview(preview),
    petPreviewAnimation.frameDuration
  );
}

async function startPetPreview(preview) {
  if (preview.active || reducedMotionQuery.matches) {
    return;
  }

  preview.active = true;
  activePetPreviews.add(preview);

  try {
    preview.spriteSheet = await loadSpriteSheet(preview.petId);
  } catch {
    stopPetPreview(preview);
    return;
  }

  if (!preview.active) {
    return;
  }

  preview.frame = 0;
  schedulePetPreview(preview);
}

function stopPetPreview(preview) {
  preview.active = false;
  window.clearTimeout(preview.timer);
  preview.visual.classList.remove("is-animating");
  preview.context.clearRect(
    0,
    0,
    petPreviewAnimation.frameWidth,
    petPreviewAnimation.frameHeight
  );
  activePetPreviews.delete(preview);
}

function stopAllPetPreviews() {
  [...activePetPreviews].forEach(stopPetPreview);
}

function bindPetPreviews() {
  petGrid.querySelectorAll("[data-pet-preview]").forEach((visual) => {
    const card = visual.closest(".pet-card");
    const canvas = visual.querySelector("canvas");
    const pet = pets.find((item) => item.id === visual.dataset.petPreview);
    const preview = {
      active: false,
      context: canvas.getContext("2d"),
      frame: 0,
      frameCount: pet?.idleFrameCount ?? petPreviewAnimation.frameCount,
      petId: visual.dataset.petPreview,
      spriteSheet: null,
      timer: null,
      visual
    };
    let hovered = false;
    let focused = false;

    function updatePreview() {
      if (hovered || focused) {
        startPetPreview(preview);
      } else {
        stopPetPreview(preview);
      }
    }

    card.addEventListener("pointerenter", () => {
      hovered = true;
      updatePreview();
    });

    card.addEventListener("pointerleave", () => {
      hovered = false;
      updatePreview();
    });

    card.addEventListener("focusin", () => {
      focused = true;
      updatePreview();
    });

    card.addEventListener("focusout", (event) => {
      if (!card.contains(event.relatedTarget)) {
        focused = false;
        updatePreview();
      }
    });
  });
}

function renderFilters() {
  const options = ["all", ...Object.keys(seriesLabels)];
  filters.innerHTML = options.map((key) => {
    const label = key === "all" ? getText("allSeries") : seriesLabels[key][state.language];
    const active = state.series === key;
    return `<button class="filter-chip${active ? " active" : ""}" type="button" data-series="${key}" aria-pressed="${active}">${label}</button>`;
  }).join("");

  filters.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      state.series = button.dataset.series;
      renderFilters();
      renderPets();
    });
  });
}

function renderPets() {
  stopAllPetPreviews();

  const query = state.query.trim().toLowerCase();
  const visiblePets = pets.filter((pet) => {
    const matchesSeries = state.series === "all" || pet.series === state.series;
    const haystack = `${pet.id} ${pet.name.zh} ${pet.name.en} ${seriesLabels[pet.series].zh} ${seriesLabels[pet.series].en}`.toLowerCase();
    return matchesSeries && (!query || haystack.includes(query));
  });

  petGrid.innerHTML = visiblePets.map((pet) => {
    const license = licenseTypes[pet.licenseType];
    const tooltipId = `license-tooltip-${pet.id}`;

    return `
      <article class="pet-card" style="--pet-rgb: ${pet.color}">
        <div class="pet-visual" data-pet-preview="${pet.id}">
          <span class="series-pill">${seriesLabels[pet.series][state.language]}</span>
          <span class="version-pill">v2</span>
          <img src="./${pet.id}/preview.webp" alt="${pet.name[state.language]}" loading="lazy" width="192" height="208">
          <canvas width="192" height="208" aria-hidden="true"></canvas>
        </div>
        <div class="pet-content">
          <div class="pet-title-row">
            <div>
              <h3>${pet.name[state.language]}</h3>
              <span class="pet-id">${pet.id}</span>
            </div>
          </div>
          <p class="pet-description">${pet.description[state.language]}</p>
          <div class="pet-meta">
            <div class="pet-meta-row">
              <span>${getText("assetLicense")}</span>
              <span class="license-wrap license-${license.tone}">
                <a class="license-badge" href="${repositoryUrl}/blob/main/${pet.id}/LICENSE.md" target="_blank" rel="noreferrer" aria-describedby="${tooltipId}">
                  ${renderLicenseIcon(license)}
                  <span>${license.label[state.language]}</span>
                </a>
                <span class="license-tooltip" id="${tooltipId}" role="tooltip">
                  <strong>${license.title[state.language]}</strong>
                  <span>${license.description[state.language]}</span>
                  <span class="license-tooltip-link">${getText("viewFullLicense")} ↗</span>
                </span>
              </span>
            </div>
            <div class="pet-meta-row">
              <span>${getText("contributedBy")}</span>
              <a class="creator" href="https://github.com/${pet.contributor}" target="_blank" rel="noreferrer">
                <span class="creator-avatar">${pet.contributor.slice(0, 1).toUpperCase()}</span>
                <span>${pet.contributor}</span>
              </a>
            </div>
          </div>
          <div class="pet-actions">
            <button type="button" data-copy-prompt="${pet.id}">${getText("copyPrompt")}</button>
            <a href="${repositoryUrl}/tree/main/${pet.id}" target="_blank" rel="noreferrer" title="${getText("viewFiles")}" aria-label="${getText("viewFiles")}">↗</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  emptyState.hidden = visiblePets.length !== 0;
  bindPetPreviews();

  petGrid.querySelectorAll("[data-copy-prompt]").forEach((button) => {
    button.addEventListener("click", async () => {
      const pet = pets.find((item) => item.id === button.dataset.copyPrompt);
      await navigator.clipboard.writeText(createInstallPrompt(pet));
      showToast(getText("promptCopied"));
    });
  });
}

function renderTranslations() {
  document.documentElement.lang = state.language === "zh" ? "zh-CN" : "en";
  document.title = state.language === "zh" ? "codex-pets · 智能伙伴图鉴" : "codex-pets · Every line deserves company";
  document.querySelector('meta[name="description"]').content = state.language === "zh"
    ? "发现、安装和分享社区创作的智能伙伴。"
    : "Discover, install, and share animated Codex pets that bring personality to every coding session.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.innerHTML = getText(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = getText(element.dataset.i18nPlaceholder);
  });

  filters.setAttribute("aria-label", state.language === "zh" ? "按作品系列筛选智能伙伴" : "Filter pets by series");
  languageLabel.textContent = state.language === "zh" ? "EN" : "中文";
  languageToggle.setAttribute("aria-label", state.language === "zh" ? "Switch to English" : "切换到中文");

  renderFilters();
  renderPets();
}

function renderInstallCode() {
  installCode.textContent = installCommands[state.platform];
  codeLabel.textContent = state.platform === "windows" ? "PowerShell" : "Terminal";
}

languageToggle.addEventListener("click", () => {
  state.language = state.language === "zh" ? "en" : "zh";
  localStorage.setItem("codex-pets-language", state.language);
  renderTranslations();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderPets();
});

document.querySelectorAll(".platform-tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.platform = button.dataset.platform;
    document.querySelectorAll(".platform-tab").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    renderInstallCode();
  });
});

document.querySelector("#copyInstallCode").addEventListener("click", async () => {
  await navigator.clipboard.writeText(installCommands[state.platform]);
  showToast(getText("copied"));
});

document.querySelector("#petCount").textContent = String(pets.length);
document.querySelector("#worldCount").textContent = String(new Set(pets.map((pet) => pet.series)).size);
document.querySelector("#creatorCount").textContent = String(new Set(pets.map((pet) => pet.contributor)).size);

reducedMotionQuery.addEventListener("change", (event) => {
  if (event.matches) {
    stopAllPetPreviews();
  }
});

renderRandomHeroPets();
renderInstallCode();
renderTranslations();
