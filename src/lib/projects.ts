export interface Localized {
  zh: string;
  en: string;
}

export interface ProjectPerspective {
  name: Localized;
  subtitle: Localized;
  /** Display years, as shown in the project itself. */
  years: Localized;
}

export interface ProjectPerspectiveGroup {
  label: Localized;
  perspectives: ProjectPerspective[];
}

export interface Project {
  slug: string;
  /** Root-relative URL of the standalone project (not locale-prefixed). */
  href: string;
  title: Localized;
  kind: Localized;
  summary: Localized;
  features: { zh: string[]; en: string[] };
  perspectivesLabel: Localized;
  perspectiveGroups: ProjectPerspectiveGroup[];
}

export const projects: Project[] = [
  {
    slug: 'fog-atlas',
    href: '/projects/fog-atlas/',
    title: {
      zh: '雾海图志 · 世界探索史',
      en: '雾海图志 · 世界探索史 (Mist Atlas: A History of World Exploration)',
    },
    kind: { zh: '互动地图', en: 'Interactive map' },
    summary: {
      zh: '一张可拖动、可缩放的世界探索地图，收录十二个历史视角。沿年份时间轴播放，行程所经之处的雾海逐渐揭开；地图左下角保留简短旁白，到达有注释的节点后显示当地的故事。',
      en: 'A draggable, zoomable world map of exploration history with twelve historical perspectives. Play along the year timeline and the fog lifts wherever the journeys pass; a short narration stays at the lower left of the map, and the local story appears when a journey reaches an annotated stop.',
    },
    features: {
      zh: ['探索日志', '历史注释', '历史与资料', '陆地与地表覆盖', '交通工具动画与特写', '地图图层', '背景音乐', '全屏'],
      en: ['Exploration log', 'Historical notes', 'History & sources', 'Land & surface coverage', 'Vehicle animation & close-ups', 'Map layers', 'Background music', 'Fullscreen'],
    },
    perspectivesLabel: { zh: '十二个视角', en: 'Twelve perspectives' },
    perspectiveGroups: [
      {
        label: { zh: '文明与大传统', en: 'Civilizations & broad traditions' },
        perspectives: [
          { name: { zh: '中国', en: 'China' }, subtitle: { zh: '出使、求法与下西洋', en: 'Envoys, pilgrimages for the Dharma, and the voyages to the Western Seas' }, years: { zh: '前138–1433', en: '138 BCE–1433' } },
          { name: { zh: '伊斯兰世界', en: 'Islamic world' }, subtitle: { zh: '朝觐、商路与旅行记', en: 'Pilgrimage, trade routes, and travel accounts' }, years: { zh: '650–1354', en: '650–1354' } },
          { name: { zh: '欧洲', en: 'Europe' }, subtitle: { zh: '使节、商旅与远洋航行', en: 'Envoys, merchants, and ocean voyages' }, years: { zh: '800–1600', en: '800–1600' } },
        ],
      },
      {
        label: { zh: '远洋与海商网络', en: 'Oceanic & maritime networks' },
        perspectives: [
          { name: { zh: '南岛语族', en: 'Austronesian peoples' }, subtitle: { zh: '迁徙与远洋航行', en: 'Migration and ocean voyaging' }, years: { zh: '前2200–1300', en: '2200 BCE–1300' } },
          { name: { zh: '腓尼基港市', en: 'Phoenician port cities' }, subtitle: { zh: '从黎凡特到直布罗陀', en: 'From the Levant to Gibraltar' }, years: { zh: '前1000–前500', en: '1000–500 BCE' } },
          { name: { zh: '南印度海商', en: 'South Indian sea traders' }, subtitle: { zh: '从胡椒产地到泰米尔碑铭', en: 'From pepper country to Tamil inscriptions' }, years: { zh: '1–1300', en: '1–1300' } },
          { name: { zh: '斯瓦希里海岸', en: 'Swahili coast' }, subtitle: { zh: '东非港市与印度洋季风', en: 'East African port cities and the Indian Ocean monsoon' }, years: { zh: '700–1500', en: '700–1500' } },
          { name: { zh: '玛雅海商', en: 'Maya sea traders' }, subtitle: { zh: '盐场、独木舟和加勒比港口', en: 'Salt works, canoes, and Caribbean ports' }, years: { zh: '300–1502', en: '300–1502' } },
        ],
      },
      {
        label: { zh: '陆路与商道网络', en: 'Overland & caravan networks' },
        perspectives: [
          { name: { zh: '粟特商旅', en: 'Sogdian merchants' }, subtitle: { zh: '从撒马尔罕追踪商队与家信', en: 'Caravans and family letters traced from Samarkand' }, years: { zh: '250–840', en: '250–840' } },
          { name: { zh: '西非萨赫勒', en: 'West African Sahel' }, subtitle: { zh: '尼日尔河、金矿与沙漠书市', en: 'The Niger, gold mines, and desert book markets' }, years: { zh: '800–1591', en: '800–1591' } },
          { name: { zh: '印加路网', en: 'Inca road network' }, subtitle: { zh: '从库斯科出发的驿道与驮队', en: 'Relay roads and pack trains from Cusco' }, years: { zh: '1438–1532', en: '1438–1532' } },
        ],
      },
      {
        label: { zh: '单次专题航行', en: 'Single-voyage close-up' },
        perspectives: [
          { name: { zh: '贝格尔号', en: 'HMS Beagle' }, subtitle: { zh: '随测量船读环球科考日程', en: 'A survey ship’s circumnavigation, day by day' }, years: { zh: '1831-12-27 至 1836-10-02', en: '1831-12-27 to 1836-10-02' } },
        ],
      },
    ],
  },
];
