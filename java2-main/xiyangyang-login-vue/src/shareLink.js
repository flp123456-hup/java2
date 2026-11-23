// ============================================================
//  观看分享链接  shareLink.js
//  格式： http://192.168.68.44:5173/?drama=三生三世十里桃花&ep=5
//  点开即进入首页并自动打开该剧第 5 集。
// ============================================================

/** 生成某剧某集的完整观看链接 */
export function buildShareLink(title, ep) {
  const url = new URL(window.location.href)
  url.search = ''                       // 清掉旧参数
  url.hash = ''
  url.searchParams.set('drama', title || '')
  const n = Math.max(1, Number(ep) || 1)
  if (n > 1) url.searchParams.set('ep', String(n))
  return url.toString()
}

/** 读取当前页面 URL 里的观看参数 */
export function readShareParams() {
  const q = new URLSearchParams(window.location.search)
  const drama = (q.get('drama') || '').trim()
  const ep = Math.max(1, parseInt(q.get('ep'), 10) || 1)
  return { drama, ep }
}

/** 复制文本到剪贴板（http 局域网环境用 execCommand 兜底） */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch (e) { /* 继续走降级方案 */ }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.left = '-9999px'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch (e) {
    return false
  }
}
