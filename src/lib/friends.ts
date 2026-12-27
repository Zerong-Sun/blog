export interface Friend {
  name: string;
  url: string;
  avatar: string;
  bio: string;
}

/**
 * Friends' blogs (友链), recovered verbatim from the old site:
 * /Users/zero/blog @ 38cd24e~1 : archive/root-site/site.config.ts -> friends
 * (previously rendered by FriendsGrid.astro at the bottom of /contact/).
 * All avatars are remote URLs, so no local image files needed restoring.
 */
export const friends: Friend[] = [
  {
    name: 'Jaredan Xiao',
    url: 'https://jaredanwolfgang.github.io/',
    avatar: 'https://jaredanwolfgang.github.io/images/avatar.jpg',
    bio: 'A Hufflepuff 🥏🧗🏋️💻🎵',
  },
  {
    name: 'Dragon Xiaoxingchen',
    url: 'https://xiaoxingchendragon.github.io/',
    avatar: 'https://jaredanwolfgang.github.io/images/avatars/xiaoxingchendragon.png',
    bio: '想成为旅行者, 将触摸和所见的全部 都原本, 珍重地接纳',
  },
  {
    name: 'Xiaoyun Liu',
    url: 'https://liuxy.space/',
    avatar: 'https://blogimg.liuxy.space/img/favicons/avatar.JPG',
    bio: 'Exploring the world through code and curiosity',
  },
  {
    name: '木实',
    url: 'http://124.222.18.18/',
    avatar: '',
    bio: '竹雨居——听竹听雨读书处。记录数学、量化、技术与生活随笔。',
  },
];
