// 作品清单（已移除全部音频与视频，仅保留封面/标题/简介/鸣谢/曲谱/曲目文字说明）

export const NO_IMAGE = '/media/no-image.svg'

// —— 精选项目（大卡片）——
export const featuredWorks = [
  {
    id: 'symphony-silent-fantasia',
    title: '交响曲：失声梦',
    subtitle: 'Symphony: The Silent Fantasia',
    category: '已出版作品 · 交响曲',
    cover: '/media/covers/symphony.png',
    credits: '摄影：Zach Camp · 封面：Jenson Wang',
    description:
      '一部写给自己、写给内心世界的交响曲。四个乐章，从奏鸣曲式冗长而执拗的呈示，到梦幻的小广板、谐谑曲，直至惊幻的急板与诗意的广板——现实与幻想在此交叠，最后以肖邦协奏曲的尾音收束。',
    tracks: [
      { title: '第一乐章', en: 'Sonata Form · Allegro ma non troppo — Vivace scherzando' },
      { title: '第二乐章', en: 'Larghetto Soggerativo' },
      { title: '第三乐章', en: 'Scherzo · Allegro' },
      { title: '第四乐章', en: 'Finale · Presto Illusorio — Largo Poetico' },
    ],
    score: null,
  },
]
