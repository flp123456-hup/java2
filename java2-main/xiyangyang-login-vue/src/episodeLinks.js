// ============================================================
//  分集播放链接脚本  episodeLinks.js
//  ------------------------------------------------------------
//  作用：给一部剧的「每一集」算出一条可播放的链接。
//  播放器（DramaModal / VideoPlayer）换集时会调用本脚本，
//  所以只要在这里配好规则，全部剧集就都能点开观看。
//
//  【怎么用 · 30 秒上手】
//  1) 什么都不用改：现在每集就能播（没配真实链接时会自动用本地
//     演示视频轮流播放，方便看出"换集真的生效了"）。
//  2) 想放真实的每集视频：把视频文件放进 public/videos/ 目录，
//     然后在下面 EPISODE_LINKS 里按剧名加一行即可（三种写法任选，见下）。
// ============================================================

// 全局兜底视频（公开版权示例，保证任何情况下都不会白屏）
const GLOBAL_FALLBACK =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'

// 演示轮换池：没配真实分集链接时，按集数轮流播这些本地视频。
// 这样点不同集会播不同内容，能直观看到"选集生效"。正式上线可把 DEMO_ROTATE 改成 false。
const DEMO_POOL = [
  '/videos/video1.mp4',
  '/videos/video2.mp4',
  '/videos/video3.mp4',
  '/videos/video4.mp4',
  '/videos/video5.mp4'
]
const DEMO_ROTATE = true

// ★ 每集都用「该剧第一集片头」：开启后，同一部剧点任意一集都播同一个片头视频，
//   不再按集数轮换。想要回"每集不同视频"的演示效果，把它改成 false。
const SAME_VIDEO_ALL_EPISODES = true

// ============================================================
//  ★★★ 真实链接配置区（只有这里需要你动手）★★★
//  key 用「剧名」最省事，也可以用 media.id（如 d1 或后端的数字 id）。
//  三种写法任选其一：
//
//   A. 数组：一集一条，下标 0 = 第 1 集
//      '三生三世十里桃花': ['/videos/sansheng/ep01.mp4', '/videos/sansheng/ep02.mp4', ...],
//
//   B. 模板：{ep}=集号，{ep2}=补零集号(01,02...)
//      适合视频按 ep01.mp4 / ep02.mp4 这种规则命名
//      '三生三世十里桃花': { template: '/videos/sansheng/ep{ep2}.mp4' },
//
//   C. 函数：最灵活，可拼任意规则 / 远程地址（m3u8 需另行引入 hls.js）
//      '三生三世十里桃花': (ep) => `https://你的域名/sansheng/${ep}.mp4`,
// ============================================================
const EPISODE_LINKS = {
  // 示例（把注释去掉、改成你自己的文件名即可生效）：
  // '长月烬明': { template: '/videos/changyue/ep{ep2}.mp4' },
  // '三生三世十里桃花': (ep) => `/videos/sansheng/ep${ep}.mp4`,
  // '香蜜沉沉烬如霜': ['/videos/xiangmi/01.mp4', '/videos/xiangmi/02.mp4']
}

// ============================================================
//  数据库链接缓存：应用启动时从后端 episode_link 表一次性加载。
//  key = "剧名|集数"，value = play_url。查得到就用数据库的链接。
// ============================================================
const linkTable = new Map()

/** 从后端加载全部分集链接到内存（异步，启动时调用一次即可） */
export async function loadEpisodeLinks() {
  try {
    const res = await fetch('/api/episode/all')
    const json = await res.json()
    if (json.code === 200 && Array.isArray(json.data)) {
      linkTable.clear()
      json.data.forEach(row => {
        if (row.dramaTitle && row.episode && row.playUrl) {
          linkTable.set(row.dramaTitle + '|' + row.episode, row.playUrl)
        }
      })
      return linkTable.size
    }
  } catch (e) { /* 后端未启动：保持空表，走下面的本地兜底 */ }
  return 0
}

// 按 剧名 / id 找配置
function pickConfig(media) {
  const keys = [media.title, media.id, String(media.id)]
  for (const k of keys) {
    if (k && EPISODE_LINKS[k] != null) return EPISODE_LINKS[k]
  }
  return null
}

// 把模板里的占位符替换成实际集号
function fillTemplate(tpl, n) {
  return String(tpl)
    .replace(/\{ep2\}/g, String(n).padStart(2, '0'))
    .replace(/\{ep\}/g, String(n))
}

/**
 * 算出某部剧某一集的播放链接。
 * @param {Object} media 剧目对象（需含 title / id / videoUrl）
 * @param {Number} ep    集号，从 1 开始
 * @returns {String} 可直接放进 <video src> 的链接
 */
export function resolveEpisodeUrl(media, ep) {
  if (!media) return GLOBAL_FALLBACK
  const n = Math.max(1, Number(ep) || 1)

  // -1) 每集都用该剧片头（开关开启时最优先，同一部剧所有集播同一段）
  if (SAME_VIDEO_ALL_EPISODES) {
    return media.videoUrl || GLOBAL_FALLBACK
  }

  // 0) 数据库表里配置了这一集 → 最优先（后台可随时改，无需改代码）
  if (media.title) {
    const fromDb = linkTable.get(media.title + '|' + n)
    if (fromDb) return fromDb
  }

  // 1) 用户配置了真实链接 → 优先使用
  const cfg = pickConfig(media)
  if (cfg) {
    if (typeof cfg === 'function') return cfg(n) || GLOBAL_FALLBACK
    if (Array.isArray(cfg)) return cfg[n - 1] || cfg[0] || GLOBAL_FALLBACK
    if (typeof cfg === 'string') return fillTemplate(cfg, n)
    if (cfg.template) return fillTemplate(cfg.template, n)
    if (cfg.base) return `${cfg.base}${n}${cfg.ext || '.mp4'}`
  }

  // 2) 没配置：演示轮换。第 1 集用该剧自己的片头，之后按池子轮流播
  if (DEMO_ROTATE) {
    if (n === 1 && media.videoUrl) return media.videoUrl
    if (DEMO_POOL.length) {
      const idx = ((n - 2) % DEMO_POOL.length + DEMO_POOL.length) % DEMO_POOL.length
      return DEMO_POOL[idx]
    }
  }

  // 3) 最后兜底：该剧片头 / 全局示例
  return media.videoUrl || GLOBAL_FALLBACK
}

/**
 * 一次算出整部剧所有集的链接（方便调试或导出清单）。
 * @param {Object} media 剧目对象
 * @returns {String[]} 下标 0 = 第 1 集
 */
export function buildEpisodeList(media, total) {
  const n = Number(total) || Number(String(media.episodes || '').match(/\d+/)?.[0]) || 1
  return Array.from({ length: n }, (_, i) => resolveEpisodeUrl(media, i + 1))
}
