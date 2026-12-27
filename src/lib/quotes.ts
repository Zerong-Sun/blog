export interface HomeQuote {
  /** Verbatim sentence copied from the source post. */
  text: string;
  slug: string;
  titleZh: string;
  titleEn: string;
}

/**
 * Homepage quote notes. Every `text` is copied verbatim from the post at `slug`
 * (the Tanzania line is the opening clause of its source sentence, as requested).
 */
export const homeQuotes: HomeQuote[] = [
  {
    text: '这些事好像跟爬山也没什么关系。',
    slug: '2026-03-06-tanzania-kilimanjaro',
    titleZh: '瘦瘦的牛羊，长脚的鸡，还有坦桑尼亚',
    titleEn: 'Thin Cattle, Long-Legged Chickens, and Tanzania',
  },
  {
    text: '没有手机的日子，本身还是很幸福的。',
    slug: '2026-03-06-tanzania-kilimanjaro',
    titleZh: '瘦瘦的牛羊，长脚的鸡，还有坦桑尼亚',
    titleEn: 'Thin Cattle, Long-Legged Chickens, and Tanzania',
  },
  {
    text: '下山后只感叹干爽的贴身衣物就是最大的幸福，如果同时有干爽的被褥，那就是天堂！',
    slug: '2026-03-06-tanzania-kilimanjaro',
    titleZh: '瘦瘦的牛羊，长脚的鸡，还有坦桑尼亚',
    titleEn: 'Thin Cattle, Long-Legged Chickens, and Tanzania',
  },
  {
    text: '我事先想的是白雪。走到上面，是大片黑色、红褐色的火山岩和火山砂，很荒。',
    slug: '2026-07-14-mount-fuji-fujinomiya-day-trip',
    titleZh: '日本攻略 01｜富士山一日往返：富士宫线',
    titleEn: 'Japan Guide 01: A Day Trip up Mount Fuji via the Fujinomiya Trail',
  },
  {
    text: '有热饭，谁还吃能量胶。',
    slug: '2026-07-14-mount-fuji-fujinomiya-day-trip',
    titleZh: '日本攻略 01｜富士山一日往返：富士宫线',
    titleEn: 'Japan Guide 01: A Day Trip up Mount Fuji via the Fujinomiya Trail',
  },
  {
    text: '过了 4 番，乡间安静下来，骑着骑着，心情也松下来。',
    slug: '2026-07-19-shikoku-pilgrimage',
    titleZh: '日本攻略 02｜四国遍路：第一次，从德岛骑起来',
    titleEn: 'Japan Guide 02: The Shikoku Pilgrimage — Start from Tokushima by E-bike',
  },
  {
    text: '帽子现在在我家卧室的衣橱上面。大师还在不在，我不知道。',
    slug: '2026-07-19-shikoku-pilgrimage',
    titleZh: '日本攻略 02｜四国遍路：第一次，从德岛骑起来',
    titleEn: 'Japan Guide 02: The Shikoku Pilgrimage — Start from Tokushima by E-bike',
  },
  {
    text: '太平洋一直在旁边，蓝得发暗，路上没有别人。',
    slug: '2026-07-19-shikoku-pilgrimage',
    titleZh: '日本攻略 02｜四国遍路：第一次，从德岛骑起来',
    titleEn: 'Japan Guide 02: The Shikoku Pilgrimage — Start from Tokushima by E-bike',
  },
  {
    text: '下山的时候咱走蚂蟥多的路也没关系，被咬是个难得的经历',
    slug: '2025-05-23-nepal-kathmandu-mbc',
    titleZh: '尼泊尔：加都和MBC',
    titleEn: 'Nepal: Kathmandu and the MBC Trail',
  },
  {
    text: '它不是乳制品的温柔，而是碳火、脂肪、香料共同酝酿出的野性奶香。',
    slug: '2025-10-07-uzbekistan-tandir-kebab',
    titleZh: '罕为人知的乌兹别克瑰宝：坦德尔烤肉',
    titleEn: "Uzbekistan's Hidden Gem: Tandir Kebab",
  },
  {
    text: '不是那种火燎火烤的焦香，是沉在肉里、干干净净的香，越嚼越有味道。',
    slug: '2026-01-10-sham-tseng-yue-kee-roast-goose',
    titleZh: '香港深井：裕记烧鹅',
    titleEn: 'Sham Tseng, Hong Kong: Yu Kee Roast Goose',
  },
  {
    text: '这次在日本吃了很多肉。吃到后来，觉得「和牛」这两个字没那么重要。',
    slug: '2026-07-22-japan-meat-guide',
    titleZh: '日本攻略 04｜日本食肉：和牛、炸猪排、马肉刺身，还有一根鸡屁股',
    titleEn: 'Japan Guide 04: Eating Meat in Japan — Wagyu, Tonkatsu, Basashi, and a Chicken-Tail Skewer',
  },
  {
    text: '站在超市里吃完这一串，我给自己封了个号：日本超市仙人。',
    slug: '2026-07-22-japan-meat-guide',
    titleZh: '日本攻略 04｜日本食肉：和牛、炸猪排、马肉刺身，还有一根鸡屁股',
    titleEn: 'Japan Guide 04: Eating Meat in Japan — Wagyu, Tonkatsu, Basashi, and a Chicken-Tail Skewer',
  },
  {
    text: '旅途第一夜，有口热乎的就算不错。',
    slug: '2026-07-24-japan-supermarket-guide',
    titleZh: '日本攻略 03｜日本超市攻略：半价、刺身、水果和那排看不懂的酱油',
    titleEn: 'Japan Guide 03: Supermarkets — Half-Price Sushi, Fish, Fruit, and a Wall of Soy Sauce',
  },
  {
    text: '浪漫不只在建筑里，也在人身上。',
    slug: '2026-10-30-france-romance-beyond-buildings',
    titleZh: '法国的浪漫，不只在建筑里',
    titleEn: "France's Romance Is Not Only in the Buildings",
  },
  {
    text: '那一瞬间，我像是被音乐直接摁进了三百年前，甚至五百年前。',
    slug: '2026-10-30-france-romance-beyond-buildings',
    titleZh: '法国的浪漫，不只在建筑里',
    titleEn: "France's Romance Is Not Only in the Buildings",
  },
  {
    text: '我上去是去睡觉。他们下来是去争加工报酬。',
    slug: '2026-09-29-lyon-slopes-labor-capitalism',
    titleZh: '沿着里昂的山坡，重新理解工人运动与资本主义',
    titleEn: 'Down the Slopes of Lyon: Labor, the State, and Capitalism',
  },
  {
    text: '《棉花帝国》我读了四年，还没读完。',
    slug: '2026-10-12-indian-weavers-cotton-empire',
    titleZh: '那些不愿服从棉花帝国的印度织工',
    titleEn: 'The Indian Weavers Who Refused the Cotton Empire',
  },
];
