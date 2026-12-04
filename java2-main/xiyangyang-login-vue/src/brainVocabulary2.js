// 脑力运动题库 —— 英语词汇卡（来源：桌面「新建文本文档 (2).txt」）
// 与第一批同样规则：每个单词拆成英译中、中译英两张卡；重复词合并释义。

const RAW = [
  ['cake', '/keɪk/', 'n.', '蛋糕'],
  ['calculate', '/ˈkælkjuleɪt/', 'v.', '计算'],
  ['call', '/kɔːl/', 'v.', '呼叫；称呼；电话'],
  ['calm', '/kɑːm/', 'adj.', '平静的；使平静'],
  ['camera', '/ˈkæmərə/', 'n.', '照相机'],
  ['camp', '/kæmp/', 'n.', '营地；露营'],
  ['campaign', '/kæmˈpeɪn/', 'n.', '运动；战役'],
  ['cancel', '/ˈkænsl/', 'v.', '取消'],
  ['cancer', '/ˈkænsə/', 'n.', '癌症'],
  ['candidate', '/ˈkændɪdət/', 'n.', '候选人'],
  ['capital', '/ˈkæpɪtl/', 'n.', '首都；资本；大写的'],
  ['capture', '/ˈkæptʃə/', 'v.', '捕获；抓住'],
  ['car', '/kɑː/', 'n.', '小汽车'],
  ['carbon', '/ˈkɑːbən/', 'n.', '碳'],
  ['card', '/kɑːd/', 'n.', '卡片'],
  ['care', '/keə/', 'n./v.', '关心；在意'],
  ['careful', '/ˈkeəfl/', 'adj.', '小心的'],
  ['careless', '/ˈkeələs/', 'adj.', '粗心的'],
  ['carry', '/ˈkæri/', 'v.', '搬运；携带'],
  ['case', '/keɪs/', 'n.', '情况；案例；箱子'],
  ['cash', '/kæʃ/', 'n.', '现金'],
  ['cast', '/kɑːst/', 'v.', '投掷；投射'],
  ['catch', '/kætʃ/', 'v.', '抓住；赶上'],
  ['cause', '/kɔːz/', 'n.', '原因；导致'],
  ['cease', '/siːs/', 'v.', '停止'],
  ['celebrate', '/ˈselɪbreɪt/', 'v.', '庆祝'],
  ['cent', '/sent/', 'n.', '分'],
  ['central', '/ˈsentrəl/', 'adj.', '中心的'],
  ['centre', '/ˈsentə/', 'n.', '中心'],
  ['certain', '/ˈsɜːtn/', 'adj.', '确定的；某一'],
  ['certainly', '/ˈsɜːtnli/', 'adv.', '当然'],
  ['certificate', '/səˈtɪfɪkət/', 'n.', '证书'],
  ['chain', '/tʃeɪn/', 'n.', '链条'],
  ['chair', '/tʃeə/', 'n.', '椅子'],
  ['challenge', '/ˈtʃælɪndʒ/', 'n./v.', '挑战'],
  ['chance', '/tʃɑːns/', 'n.', '机会'],
  ['change', '/tʃeɪndʒ/', 'v./n.', '改变；零钱'],
  ['character', '/ˈkærəktə/', 'n.', '性格；文字；角色'],
  ['charge', '/tʃɑːdʒ/', 'v.', '收费；充电；指控；费用'],
  ['chart', '/tʃɑːt/', 'n.', '图表'],
  ['chase', '/tʃeɪs/', 'v.', '追逐'],
  ['cheap', '/tʃiːp/', 'adj.', '便宜的'],
  ['check', '/tʃek/', 'v./n.', '检查；核对'],
  ['cheer', '/tʃɪə/', 'v./n.', '欢呼'],
  ['chemical', '/ˈkemɪkl/', 'adj.', '化学的；化学品'],
  ['chemistry', '/ˈkemɪstri/', 'n.', '化学'],
  ['chief', '/tʃiːf/', 'adj.', '主要的；首领'],
  ['child', '/tʃaɪld/', 'n.', '孩子'],
  ['choice', '/tʃɔɪs/', 'n.', '选择'],
  ['choose', '/tʃuːz/', 'v.', '选择'],
  ['circle', '/ˈsɜːkl/', 'n.', '圆圈；环绕'],
  ['citizen', '/ˈsɪtɪzn/', 'n.', '公民'],
  ['city', '/ˈsɪti/', 'n.', '城市'],
  ['claim', '/kleɪm/', 'v./n.', '声称；索要'],
  ['class', '/klɑːs/', 'n.', '班级；课；等级'],
  ['classic', '/ˈklæsɪk/', 'adj.', '经典的'],
  ['classify', '/ˈklæsɪfaɪ/', 'v.', '分类'],
  ['clean', '/kliːn/', 'adj.', '干净的；打扫'],
  ['clear', '/klɪə/', 'adj.', '清楚的；清除'],
  ['clerk', '/klɑːk/', 'n.', '职员'],
  ['climate', '/ˈklaɪmət/', 'n.', '气候'],
  ['climb', '/klaɪm/', 'v.', '攀爬'],
  ['close', '/kləʊz/', 'v.', '关闭；近的'],
  ['cloud', '/klaʊd/', 'n.', '云'],
  ['club', '/klʌb/', 'n.', '俱乐部'],
  ['coach', '/kəʊtʃ/', 'n.', '教练；长途客车'],
  ['coal', '/kəʊl/', 'n.', '煤'],
  ['coast', '/kəʊst/', 'n.', '海岸'],
  ['code', '/kəʊd/', 'n.', '代码；密码'],
  ['coffee', '/ˈkɒfi/', 'n.', '咖啡'],
  ['coin', '/kɔɪn/', 'n.', '硬币'],
  ['cold', '/kəʊld/', 'adj.', '寒冷的；感冒'],
  ['collect', '/kəˈlekt/', 'v.', '收集'],
  ['college', '/ˈkɒlɪdʒ/', 'n.', '大学，学院'],
  ['colour', '/ˈkʌlə/', 'n.', '颜色'],
  ['combine', '/kəmˈbaɪn/', 'v.', '结合'],
  ['come', '/kʌm/', 'v.', '来'],
  ['comfort', '/ˈkʌmfət/', 'n./v.', '安慰'],
  ['comfortable', '/ˈkʌmftəbl/', 'adj.', '舒适的'],
  ['command', '/kəˈmɑːnd/', 'v./n.', '命令'],
  ['comment', '/ˈkɒment/', 'n./v.', '评论'],
  ['commercial', '/kəˈmɜːʃl/', 'adj.', '商业的'],
  ['commit', '/kəˈmɪt/', 'v.', '犯（错）；承诺'],
  ['common', '/ˈkɒmən/', 'adj.', '普通的，共同的'],
  ['communicate', '/kəˈmjuːnɪkeɪt/', 'v.', '交流'],
  ['community', '/kəˈmjuːnəti/', 'n.', '社区'],
  ['company', '/ˈkʌmpəni/', 'n.', '公司；陪伴'],
  ['compare', '/kəmˈpeə/', 'v.', '比较'],
  ['compete', '/kəmˈpiːt/', 'v.', '竞争'],
  ['competition', '/ˌkɒmpəˈtɪʃn/', 'n.', '竞赛'],
  ['complete', '/kəmˈpliːt/', 'adj.', '完整的；完成'],
  ['complex', '/ˈkɒmpleks/', 'adj.', '复杂的'],
  ['component', '/kəmˈpəʊnənt/', 'n.', '组成部分'],
  ['compose', '/kəmˈpəʊz/', 'v.', '组成；创作'],
  ['concern', '/kənˈsɜːn/', 'v.', '涉及；使担忧；担忧'],
  ['conclude', '/kənˈkluːd/', 'v.', '得出结论；结束'],
  ['condition', '/kənˈdɪʃn/', 'n.', '条件，状况'],
  ['conduct', '/kənˈdʌkt/', 'v.', '引导；实施；传导'],
  ['conference', '/ˈkɒnfərəns/', 'n.', '会议'],
  ['confidence', '/ˈkɒnfɪdəns/', 'n.', '信心'],
  ['confirm', '/kənˈfɜːm/', 'v.', '确认'],
  ['conflict', '/ˈkɒnflɪkt/', 'n.', '冲突；冲突'],
  ['confuse', '/kənˈfjuːz/', 'v.', '使困惑'],
  ['congratulate', '/kənˈɡrætʃuleɪt/', 'v.', '祝贺'],
  ['connect', '/kəˈnekt/', 'v.', '连接'],
  ['conscience', '/ˈkɒnʃəns/', 'n.', '良心'],
  ['conscious', '/ˈkɒnʃəs/', 'adj.', '有意识的'],
  ['consent', '/kənˈsent/', 'n./v.', '同意'],
  ['consequence', '/ˈkɒnsɪkwəns/', 'n.', '结果，后果'],
  ['consider', '/kənˈsɪdə/', 'v.', '考虑；认为'],
  ['consist', '/kənˈsɪst/', 'v.', '由…… 组成'],
  ['constant', '/ˈkɒnstənt/', 'adj.', '持续的，恒定的'],
  ['construct', '/kənˈstrʌkt/', 'v.', '建造'],
  ['consult', '/kənˈsʌlt/', 'v.', '咨询；查阅'],
  ['consume', '/kənˈsjuːm/', 'v.', '消耗'],
  ['contain', '/kənˈteɪn/', 'v.', '包含'],
  ['continue', '/kənˈtɪnjuː/', 'v.', '继续'],
  ['contract', '/ˈkɒntrækt/', 'n.', '合同；收缩'],
  ['contrast', '/ˈkɒntrɑːst/', 'n./v.', '对比'],
  ['contribute', '/kənˈtrɪbjuːt/', 'v.', '贡献；促成'],
  ['control', '/kənˈtrəʊl/', 'v./n.', '控制'],
  ['convenient', '/kənˈviːniənt/', 'adj.', '方便的'],
  ['conversation', '/ˌkɒnvəˈseɪʃn/', 'n.', '对话'],
  ['convince', '/kənˈvɪns/', 'v.', '使信服'],
  ['cook', '/kʊk/', 'v.', '烹饪；厨师'],
  ['cool', '/kuːl/', 'adj.', '凉爽的；冷却'],
  ['cooperate', '/kəʊˈɒpəreɪt/', 'v.', '合作'],
  ['copy', '/ˈkɒpi/', 'n.', '副本；复制'],
  ['core', '/kɔː/', 'n.', '核心'],
  ['correct', '/kəˈrekt/', 'adj.', '正确的；纠正'],
  ['cost', '/kɒst/', 'v.', '花费；成本'],
  ['cottage', '/ˈkɒtɪdʒ/', 'n.', '小屋'],
  ['cotton', '/ˈkɒtn/', 'n.', '棉花'],
  ['cough', '/kɒf/', 'v./n.', '咳嗽'],
  ['could', '/kʊd/', 'modal.', '能够，可以'],
  ['count', '/kaʊnt/', 'v.', '数；算作'],
  ['country', '/ˈkʌntri/', 'n.', '国家；乡村'],
  ['couple', '/ˈkʌpl/', 'n.', '一对；夫妇'],
  ['courage', '/ˈkʌrɪdʒ/', 'n.', '勇气'],
  ['course', '/kɔːs/', 'n.', '课程；过程'],
  ['court', '/kɔːt/', 'n.', '法庭；球场'],
  ['cover', '/ˈkʌvə/', 'v.', '覆盖；包含；封面'],
  ['crash', '/kræʃ/', 'v./n.', '碰撞；坠毁'],
  ['create', '/kriˈeɪt/', 'v.', '创造'],
  ['credit', '/ˈkredɪt/', 'n.', '信用；学分'],
  ['crew', '/kruː/', 'n.', '全体工作人员'],
  ['crime', '/kraɪm/', 'n.', '罪行'],
  ['crisis', '/ˈkraɪsɪs/', 'n.', '危机'],
  ['critic', '/ˈkrɪtɪk/', 'n.', '批评家'],
  ['critical', '/ˈkrɪtɪkl/', 'adj.', '关键的；批判的'],
  ['cross', '/krɒs/', 'v.', '穿过；十字'],
  ['crowd', '/kraʊd/', 'n.', '人群；挤满'],
  ['cruel', '/ˈkruːəl/', 'adj.', '残忍的'],
  ['cry', '/kraɪ/', 'v./n.', '哭；大喊'],
  ['culture', '/ˈkʌltʃə/', 'n.', '文化'],
  ['cure', '/kjʊə/', 'v.', '治愈；疗法'],
  ['current', '/ˈkʌrənt/', 'adj.', '当前的；水流；电流'],
  ['custom', '/ˈkʌstəm/', 'n.', '习俗'],
  ['customer', '/ˈkʌstəmə/', 'n.', '顾客'],
  ['cut', '/kʌt/', 'v./n.', '切，削减'],
]

function splitMeanings(text) {
  const clean = String(text).replace(/（[^）]*）/g, '').replace(/[（(]/g, '')
  return clean.split(/[，,；;、]/).map(s => s.trim()).filter(Boolean)
}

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
    questions.push({
      type: 'vocab',
      direction: 'en2cn',
      subject: '英语词汇',
      q: word,
      answer: cn,
      accept,
      answerText: `${word}  ${detail}`
    })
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

export const vocabPapers2 = []
for (let i = 0; i < WORDS.length; i += 20) {
  const n = vocabPapers2.length + 5
  const num = ['零', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫'][n] || String(n)
  vocabPapers2.push(buildPaper('词汇' + num, i, Math.min(i + 20, WORDS.length)))
}
