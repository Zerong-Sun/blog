export const site = {
  author: 'Zerong Sun',
  authorZh: '孙泽荣',
  url: process.env.SITE_URL ?? 'http://localhost:4321',
  defaultLocale: 'zh' as const,

  hero: {
    photo: '/images/home/hero-western-sichuan-snow-peak-above-clouds.jpg',
    location: 'Western Sichuan',
    locationZh: '川西',
    // EXIF DateTimeOriginal of the source photo: 2026-06-12.
    date: '2026.06',
    alt: 'Snow peaks rising above a sea of clouds in western Sichuan',
    altZh: '川西云海上方的雪山',
  },

  categories: [
    { id: 'trips', icon: '✈', color: 'sky', href: '/notes/category/trips/' },
    { id: 'cooking', icon: '⌂', color: 'moss', href: '/notes/category/cooking/' },
    { id: 'essay', icon: '✎', color: 'lilac', href: '/notes/category/essay/' },
    { id: 'academic', icon: '✷', color: 'brick', href: '/notes/category/academic/' },
  ] as const,

  tagColors: {
    trips: 'sky',
    cooking: 'moss',
    essay: 'lilac',
    research: 'brick',
    note: 'lilac',
    美食: 'mustard',
    香料: 'moss',
    甜品: 'mustard',
    烘焙: 'coral',
    做饭: 'moss',
    潮汕: 'sky',
    广东: 'coral',
    香港: 'brick',
    中亚: 'teal',
    乌兹别克斯坦: 'teal',
    坦桑尼亚: 'sky',
    非洲: 'moss',
    history: 'brick',
    neuroscience: 'teal',
    'protein-design': 'moss',
    'single-cell': 'teal',
    genomics: 'mustard',
    neuro: 'sky',
    'ai-methods': 'lilac',
    arxiv: 'brick',
    pet: 'teal',
    biomechanics: 'sky',
    biochemistry: 'moss',
    proteinstructure: 'teal',
    drugdesign: 'brick',
    neuromorphic: 'lilac',
  } as Record<string, string>,

  now: {
    reading: 'Protein design papers & travel writing',
    making: 'Spice handbook notes & this site',
    listening: 'City ambient playlists',
    visited: 'Central Asia, East Africa, South China coast',
    learning: 'De novo protein design workflows',
  },
  nowZh: {
    reading: '蛋白设计论文与旅行写作',
    making: '香料手册笔记和这个网站',
    listening: '城市氛围音乐播放列表',
    visited: '中亚、东非、华南海岸',
    learning: '从头设计蛋白的工作流',
  },

  // Personal photos from media-library/, web-compressed into public/images/home/.
  // date is filled only when the source photo carries an EXIF capture date.
  photos: [
    { src: '/images/home/strip-central-asia-snow-peak-steppe.jpg', location: 'Central Asia', locationZh: '中亚', date: '', alt: 'Snow peak above golden steppe', altZh: '雪山前的金黄草原' },
    { src: '/images/home/strip-western-sichuan-alpine-lake.jpg', location: 'Danba, Western Sichuan', locationZh: '川西 · 丹巴', date: '2026.06.14', alt: 'Alpine lake below rocky slopes and larches', altZh: '高山湖泊、碎石坡与落叶松' },
    { src: '/images/home/strip-nepal-fishtail-peak-stone-trail.jpg', location: 'Nepal', locationZh: '尼泊尔', date: '2024.10.06', alt: 'Fishtail peak above a stone trail', altZh: '石板路上望见鱼尾峰' },
    { src: '/images/home/strip-central-asia-brick-portal-green-dome.jpg', location: 'Central Asia', locationZh: '中亚', date: '', alt: 'Brick portal with a green dome', altZh: '黄砖尖拱门与绿色穹顶' },
    { src: '/images/home/strip-western-sichuan-jade-canyon-river.jpg', location: 'Western Sichuan', locationZh: '川西', date: '', alt: 'Jade-green river in a canyon', altZh: '峡谷里的碧绿河水' },
    { src: '/images/home/strip-central-asia-spice-bins.jpg', location: 'Central Asia', locationZh: '中亚', date: '', alt: 'Bulk spice bins with Cyrillic labels', altZh: '贴着西里尔字母标签的散装香料格' },
  ],

  timeline: [
    { year: '2022', title: 'Started undergraduate at SUSTech', titleZh: '在南方科技大学开始本科', place: 'Shenzhen', placeZh: '深圳' },
    { year: '2024', title: 'UC Berkeley BISP semester', titleZh: '加州大学伯克利分校 BISP 学期', place: 'Berkeley', placeZh: '伯克利' },
    { year: '2024', title: 'Neuro-inspired materials & protein design labs', titleZh: '神经启发材料与蛋白设计实验室', place: 'SUSTech / JHU', placeZh: '南科大 / JHU' },
    { year: '2025', title: 'Central Asia travel & food notes', titleZh: '中亚旅行与美食笔记', place: 'Uzbekistan', placeZh: '乌兹别克斯坦' },
    { year: '2026', title: 'Kilimanjaro trek & spice handbook', titleZh: '乞力马扎罗徒步与香料手册', place: 'Tanzania', placeZh: '坦桑尼亚' },
  ],

  interests: [
    { label: 'Research', labelZh: '研究', color: 'brick' },
    { label: 'Food', labelZh: '美食', color: 'mustard' },
    { label: 'Travel', labelZh: '旅行', color: 'sky' },
    { label: 'Cooking', labelZh: '做饭', color: 'moss' },
    { label: 'Design', labelZh: '设计', color: 'lilac' },
    { label: 'Outdoors', labelZh: '户外', color: 'teal' },
  ],

  footer: { start: 2022 },

  social: {
    email: 'Zero.de.sun@outlook.com',
    github: 'https://github.com/zerong-sun',
    rednote: 'https://www.xiaohongshu.com/user/profile/62b04442000000001b02a320',
  },
} as const;

export type SiteConfig = typeof site;
