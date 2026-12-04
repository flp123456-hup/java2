// 脑力运动题库 —— 英语词汇卡（来源：桌面「新建文本文档.txt」）
// 每个单词拆成两张卡：给英文写中文、给中文写英文；答对自动下一张。
// 原文中重复出现的 affect / afford / adapt / adopt 已合并，释义取并集。

import { vocabPapers2 } from './brainVocabulary2.js'

// [单词, 音标, 词性, 中文释义]
const RAW = [
  ['ability', '/əˈbɪləti/', 'n.', '能力，才能'],
  ['able', '/ˈeɪbl/', 'adj.', '能够的，有能力的'],
  ['about', '/əˈbaʊt/', 'prep.', '关于；大约'],
  ['above', '/əˈbʌv/', 'prep.', '在…… 上方'],
  ['abroad', '/əˈbrɔːd/', 'adv.', '在国外'],
  ['accept', '/əkˈsept/', 'v.', '接受'],
  ['access', '/ˈækses/', 'n./v.', '通道；使用权；访问'],
  ['accident', '/ˈæksɪdənt/', 'n.', '事故'],
  ['accompany', '/əˈkʌmpəni/', 'v.', '陪伴'],
  ['accomplish', '/əˈkʌmplɪʃ/', 'v.', '完成，实现'],
  ['according', '/əˈkɔːdɪŋ/', 'prep.', '根据'],
  ['account', '/əˈkaʊnt/', 'n./v.', '账户；理由；解释'],
  ['accurate', '/ˈækjərət/', 'adj.', '准确的'],
  ['accuse', '/əˈkjuːz/', 'v.', '控告，指责'],
  ['achieve', '/əˈtʃiːv/', 'v.', '实现，取得'],
  ['achievement', '/əˈtʃiːvmənt/', 'n.', '成就'],
  ['acquire', '/əˈkwaɪə/', 'v.', '获得；习得'],
  ['across', '/əˈkrɒs/', 'prep.', '穿过'],
  ['act', '/ækt/', 'v./n.', '行动；表演；行为'],
  ['active', '/ˈæktɪv/', 'adj.', '积极的'],
  ['activity', '/ækˈtɪvəti/', 'n.', '活动'],
  ['actual', '/ˈæktʃuəl/', 'adj.', '实际的'],
  ['adapt', '/əˈdæpt/', 'v.', '适应；改编'],
  ['add', '/æd/', 'v.', '增加，添加'],
  ['addition', '/əˈdɪʃn/', 'n.', '增加'],
  ['additional', '/əˈdɪʃənl/', 'adj.', '额外的'],
  ['address', '/əˈdres/', 'n./v.', '地址；解决；致辞'],
  ['adequate', '/ˈædɪkwət/', 'adj.', '足够的'],
  ['adjust', '/əˈdʒʌst/', 'v.', '调整'],
  ['admit', '/ədˈmɪt/', 'v.', '承认；准许进入'],
  ['adopt', '/əˈdɒpt/', 'v.', '采纳；收养'],
  ['adult', '/əˈdʌlt/', 'n.', '成年人'],
  ['advance', '/ədˈvɑːns/', 'v./n.', '前进，推进'],
  ['advanced', '/ədˈvɑːnst/', 'adj.', '先进的，高级的'],
  ['advantage', '/ədˈvɑːntɪdʒ/', 'n.', '优势'],
  ['adventure', '/ədˈventʃə/', 'n.', '冒险'],
  ['advertise', '/ˈædvətaɪz/', 'v.', '做广告'],
  ['advice', '/ədˈvaɪs/', 'n.', '建议（不可数）'],
  ['advise', '/ədˈvaɪz/', 'v.', '建议'],
  ['affair', '/əˈfeə/', 'n.', '事情'],
  ['affect', '/əˈfekt/', 'v.', '影响'],
  ['afford', '/əˈfɔːd/', 'v.', '负担得起；提供'],
  ['afraid', '/əˈfreɪd/', 'adj.', '害怕的'],
  ['after', '/ˈɑːftə/', 'prep.', '在…… 之后'],
  ['again', '/əˈɡen/', 'adv.', '再一次'],
  ['against', '/əˈɡenst/', 'prep.', '反对；靠着'],
  ['age', '/eɪdʒ/', 'n./v.', '年龄；变老'],
  ['agency', '/ˈeɪdʒənsi/', 'n.', '机构'],
  ['agent', '/ˈeɪdʒənt/', 'n.', '代理人'],
  ['ago', '/əˈɡəʊ/', 'adv.', '…… 以前'],
  ['agree', '/əˈɡriː/', 'v.', '同意'],
  ['agreement', '/əˈɡriːmənt/', 'n.', '协议，同意'],
  ['affect', '', 'v.', '影响'],
  ['afford', '', 'v.', '负担得起'],
  ['avoid', '', 'v.', '避免'],
  ['benefit', '', 'v./n.', '受益，好处'],
  ['consider', '', 'v.', '考虑；认为'],
  ['contribute', '', 'v.', '贡献，促成'],
  ['decrease', '', 'v.', '减少'],
  ['deserve', '', 'v.', '值得，应得'],
  ['enable', '', 'v.', '使能够'],
  ['ignore', '', 'v.', '忽视'],
  ['involve', '', 'v.', '包含，涉及'],
  ['obtain', '', 'v.', '获得'],
  ['prevent', '', 'v.', '阻止'],
  ['provide', '', 'v.', '提供'],
  ['require', '', 'v.', '要求'],
  ['survive', '', 'v.', '幸存'],
  ['tend', '', 'v.', '倾向于'],
  ['vary', '', 'v.', '变化'],
  ['adapt', '', 'v.', '适应'],
  ['adopt', '', 'v.', '采纳'],
  ['appreciate', '', 'v.', '欣赏，感激'],
  ['approve', '', 'v.', '赞成，批准'],
  ['barrier', '', 'n.', '障碍'],
  ['career', '', 'n.', '职业，生涯'],
  ['expand', '', 'v.', '扩大'],
  ['stimulate', '', 'v.', '刺激'],
  ['transmit', '', 'v.', '传递，传播']
]

function splitMeanings(text) {
  const clean = String(text).replace(/（[^）]*）/g, '').replace(/[（(]/g, '')
  return clean.split(/[，,；;、]/).map(s => s.trim()).filter(Boolean)
}

// 同一个单词出现多次时合并释义（例如 afford：负担得起 / 提供）
const wordMap = new Map()
for (const [word, phonetic, pos, meaning] of RAW) {
  const key = word.toLowerCase()
  const meanings = splitMeanings(meaning)
  if (!wordMap.has(key)) {
    wordMap.set(key, { word, phonetic, pos, meanings })
    continue
  }
  const old = wordMap.get(key)
  for (const m of meanings) {
    if (!old.meanings.includes(m)) old.meanings.push(m)
  }
  if (!old.phonetic && phonetic) old.phonetic = phonetic
}

const WORDS = [...wordMap.values()]

function acceptList(meanings) {
  const list = []
  for (const m of meanings) {
    list.push(m)
    // “在…… 上方”“…… 以前”这类，允许只答“上方”“以前”
    if (m.includes('……')) {
      const tail = m.replace(/^.*?……\s*/, '')
      if (tail && !list.includes(tail)) list.push(tail)
    }
  }
  return [...new Set(list)]
}

function buildPaper(label, start, end) {
  const questions = []
  const chunk = WORDS.slice(start, end)

  for (const { word, phonetic, pos, meanings } of chunk) {
    const cn = [...new Set(meanings)].join('、')
    const accept = acceptList(meanings)
    const detail = [phonetic, pos].filter(Boolean).join(' ') + ' ' + cn

    // 卡片 1：给英文，回答中文
    questions.push({
      type: 'vocab',
      direction: 'en2cn',
      subject: '英语词汇',
      q: word,
      answer: cn,
      accept,
      answerText: `${word}  ${detail}`
    })

    // 卡片 2：给中文，回答英文
    questions.push({
      type: 'vocab',
      direction: 'cn2en',
      subject: '英语词汇',
      q: cn,
      answer: word,
      accept: [word],
      answerText: `${cn} → ${word}`
    })
  }

  return {
    year: label,
    title: `英语词汇卡 · ${label}`,
    desc: `${chunk.length} 个单词 × 英译中 / 中译英 = ${questions.length} 张卡`,
    badge: '🔤',
    questions
  }
}

export const vocabPapers = [
  buildPaper('词汇①', 0, 20),
  buildPaper('词汇②', 20, 40),
  buildPaper('词汇③', 40, 60),
  buildPaper('词汇④', 60, WORDS.length),
  ...vocabPapers2
]

// 供组件判分使用：输入是否算答对
export function isVocabAnswerCorrect(input, q) {
  const norm = s => String(s).toLowerCase().replace(/[\s…·.。，,；;：:！!？?（）()\[\]【】]/g, '')
  const value = norm(input)
  if (!value) return false

  if (q.direction === 'cn2en') {
    // 英文单词要求完整拼对，避免 act 命中 action 之类的误判
    return q.accept.some(a => value === norm(a))
  }

  // 中文释义：答出任意一个意思即可；也允许从完整释义中提取关键词
  return q.accept.some(a => {
    const target = norm(a)
    return value === target || (target.length >= 2 && value.includes(target))
  })
}
