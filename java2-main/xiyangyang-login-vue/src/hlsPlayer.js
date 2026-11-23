// ============================================================
//  播放源工具 hlsPlayer.js
//  ------------------------------------------------------------
//  统一给 <video> 绑定播放源：
//   · .m3u8 流 → 用 hls.js 挂载（Safari 走原生）
//   · .mp4 / 其它 → 直接设 video.src（原生播放）
//  这样以后数据库 / episodeLinks 里填 m3u8 地址也能直接播，
//  当前的本地 mp4 片头行为完全不受影响。
// ============================================================
import Hls from 'hls.js'

// 同一时刻只有一个播放器在显示，用单例即可
let currentHls = null

/** 判断是不是 m3u8 地址 */
export function isM3u8(url) {
  return typeof url === 'string' && /\.m3u8(?:\?|$)/i.test(url)
}

/** 解绑并清理（换集 / 关闭播放器时调用） */
export function detachSource(video) {
  if (currentHls) {
    try { currentHls.destroy() } catch (e) {}
    currentHls = null
  }
  if (video) {
    try { video.removeAttribute('src'); video.load() } catch (e) {}
  }
}

/**
 * 把播放源绑到 video 元素。
 * @param {HTMLVideoElement} video video DOM
 * @param {String} url 播放地址（m3u8 或 mp4）
 */
export function attachSource(video, url) {
  if (!video) return
  detachSource(video)               // 先清掉上一集 / 上一部剧的实例
  if (!url) return

  const safePlay = () => { try { const p = video.play(); if (p && p.catch) p.catch(() => {}) } catch (e) {} }

  if (isM3u8(url)) {
    // Safari 等原生支持 HLS
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url
      safePlay()
      return
    }
    // Chrome / Edge / Firefox 走 hls.js
    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: true })
      currentHls = hls
      hls.loadSource(url)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, safePlay)
      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (!data || !data.fatal) return
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          hls.startLoad()                       // 网络错误：重试
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          hls.recoverMediaError()               // 解码错误：恢复
        } else {
          detachSource(video)
        }
      })
      return
    }
    // 都不支持：直接塞给原生，能播多少算多少
    video.src = url
    safePlay()
    return
  }

  // 普通 mp4 等：原生播放
  video.src = url
  safePlay()
}
