/* =========================================================
   油气科普 — 全局 JavaScript
   智能客服 + 通用功能
   ========================================================= */

// ===== 知识库 =====
const knowledgeBase = [
  {
    keywords: ['网站', '科普', '介绍', '油气科普', '这个网站', '你们'],
    answer: '欢迎来到「油气科普」网站！我们专注于石油与天然气科学知识的普及，内容涵盖油气成因、勘探开发、安全生产等各个方面。您可以通过顶部导航浏览不同栏目。',
    source: '首页'
  },
  {
    keywords: ['石油', '成因', '怎么形成', '形成', '石油成因', '生成', '来源'],
    answer: '石油主要由古代海洋中的浮游生物（如藻类和浮游动物）在缺氧环境下沉积形成。这些有机质被层层泥沙掩埋，随着埋藏深度增加，温度和压力不断升高，经过数百万年的热演化，有机质逐步转化为干酪根，再进一步裂解生成液态石油。生成的石油在多孔储集岩中聚集，形成可供开采的油藏。',
    source: '油气知识'
  },
  {
    keywords: ['天然气', '成因', '怎么形成', '形成', '天然气成因', '生成', '来源', '甲烷'],
    answer: '天然气的成因按类型分为两类：① 生物成因气——在浅埋藏低温环境下，微生物分解有机质直接生成甲烷，常见于沼泽和浅层沉积物；② 热成因气——与石油同源，有机质在深埋高温条件下，干酪根和已生成的石油进一步裂解，产生以甲烷为主的气态烃。',
    source: '油气知识'
  },
  {
    keywords: ['石油', '组成', '成分', '用途', '石油组成', '汽油', '柴油'],
    answer: '石油的主要成分是烃类混合物（烷烃、环烷烃、芳香烃），常温常压下为深褐色至黑色的液态。通过分馏可得到汽油、柴油、煤油、沥青等产品，广泛用于交通燃料、塑料化纤制造、道路铺设和发电等领域。',
    source: '油气知识'
  },
  {
    keywords: ['天然气', '组成', '成分', '用途', '天然气组成', 'LNG', '燃气'],
    answer: '天然气的主要成分是甲烷（占70–90%），含少量乙烷、丙烷，常温常压下为无色气态。经处理后得到管道气或液化天然气（LNG），主要用于城镇燃气、发电、工业燃料和化工原料。',
    source: '油气知识'
  },
  {
    keywords: ['勘探', '找油', '发现', '地质', '地震', '勘探阶段'],
    answer: '勘探是油气开发的第一步。通过地质调查、地震勘探和地球化学分析，识别可能含有油气的构造或地层圈闭。勘探决定了后续工作的方向和价值，是发现油气田的关键环节。',
    source: '勘探开发'
  },
  {
    keywords: ['钻井', '钻机', '钻头', '打井', '钻井阶段'],
    answer: '钻井是利用钻机将钻头从地面钻至目标油层，形成油气从地层流向井筒的通道。钻井是油气开发中技术最密集、成本最高的环节之一，需要精确控制井眼轨迹和泥浆性能。',
    source: '勘探开发'
  },
  {
    keywords: ['完井', '套管', '固井', '射孔', '完井阶段'],
    answer: '钻井完成后进入完井阶段：下入套管并用水泥固井，再通过射孔弹在油层段射穿套管和水泥环，建立油气从地层流入井筒的通路。完井质量直接影响油气井的产量和寿命。',
    source: '勘探开发'
  },
  {
    keywords: ['开采', '采油', '采气', '抽油', '举升', '开采阶段', '生产'],
    answer: '开采是依靠油层自身压力或通过人工举升（如抽油机、电潜泵）将油气采出地面的过程。开采阶段的管理水平决定了油藏的最终采收率和经济效益。',
    source: '勘探开发'
  },
  {
    keywords: ['井控', '井喷', '防喷', 'BOP', '泥浆', '井控安全'],
    answer: '防止井喷是钻井作业的首要任务。通过泥浆静液柱压力平衡地层压力，配合防喷器组（BOP）等井控设备，确保井筒压力受控，是钻井安全的核心保障。',
    source: '安全科普'
  },
  {
    keywords: ['硫化氢', 'H₂S', 'H2S', '有毒', '毒气', '硫化氢防护'],
    answer: '硫化氢（H₂S）是油气生产中常见的剧毒气体，比空气重，低浓度即有强臭鸡蛋味。作业区须配备固定式与便携式 H₂S 检测仪及正压式空气呼吸器，作业人员必须经过专门培训。',
    source: '安全科普'
  },
  {
    keywords: ['防火', '防爆', '火灾', '爆炸', '烟火', '动火', '防火防爆'],
    answer: '油气场所为爆炸危险区域，严禁烟火、手机和非防爆电子设备。电气设备须符合防爆等级要求，动火作业前必须办理许可证并做气体检测，确保作业安全。',
    source: '安全科普'
  },
  {
    keywords: ['个人防护', 'PPE', '安全帽', '防护服', '防护', '劳保'],
    answer: '进入油气作业现场必须佩戴安全帽、防护服、防护手套和安全鞋。根据具体作业内容，还需选用护目镜、耳塞、防毒面具等专用防护装备，做好个人安全防护。',
    source: '安全科普'
  },
  {
    keywords: ['受限空间', '储罐', '管道', '气体检测', '监护', '受限空间作业'],
    answer: '储罐、管道、地沟等受限空间作业前，必须进行隔离、清洗和气体检测。作业全程保持通风，并安排专人监护，严禁未经审批擅自进入，防止中毒和窒息事故。',
    source: '安全科普'
  },
  {
    keywords: ['应急', '预案', '演练', '逃生', '急救', '应急响应', '灭火器'],
    answer: '每座油气场站都须制定应急预案并定期演练，确保全员熟悉逃生路线和集合点。现场应配备充足的灭火器、急救箱、洗眼器等应急设施，做到防患于未然。',
    source: '安全科普'
  }
];

// ===== 问答引擎 =====

/**
 * 简单中文分词：按常见分隔符拆分 + 提取有意义的二字及以上词汇
 */
function tokenize(text) {
  const cleaned = text.replace(/[？?！!，,。、；;：:""''（）()《》【】\s]+/g, ' ');
  const words = cleaned.split(' ').filter(w => w.length >= 1);
  // 额外提取二字词组（滑动窗口）
  const bigrams = [];
  const chars = text.replace(/[？?！!，,。、；;：:""''（）()《》【】\s]/g, '');
  for (let i = 0; i < chars.length - 1; i++) {
    bigrams.push(chars.substring(i, i + 2));
  }
  return [...new Set([...words, ...bigrams])];
}

/**
 * 计算用户输入与知识条目的匹配得分
 */
function matchScore(inputTokens, entry) {
  let matchCount = 0;
  const inputLower = inputTokens.map(t => t.toLowerCase());

  for (const kw of entry.keywords) {
    const kwLower = kw.toLowerCase();
    // 直接包含关键词
    if (inputTokens.some(t => t.includes(kwLower) || kwLower.includes(t))) {
      matchCount++;
      continue;
    }
    // 拼音或简繁兼容
    if (inputLower.some(t => t.length >= 2 && kwLower.includes(t))) {
      matchCount++;
    }
  }

  // 用关键词总数做分母，避免长关键词列表的条目天然高分
  return entry.keywords.length > 0 ? matchCount / entry.keywords.length : 0;
}

/**
 * 根据用户输入找到最佳回答
 */
function findBestAnswer(userInput) {
  const tokens = tokenize(userInput);
  if (tokens.length === 0) {
    return null;
  }

  let best = { entry: null, score: 0 };
  const threshold = 0.15;

  for (const entry of knowledgeBase) {
    const score = matchScore(tokens, entry);
    if (score > best.score) {
      best = { entry, score };
    }
  }

  if (best.score >= threshold) {
    return best.entry;
  }
  return null;
}

// ===== 聊天 UI =====

let chatWindowOpen = false;

function createChatUI() {
  // 按钮
  const btn = document.createElement('button');
  btn.className = 'chat-btn';
  btn.id = 'chatBtn';
  btn.textContent = '💬';
  btn.setAttribute('aria-label', '打开智能客服');
  document.body.appendChild(btn);

  // 窗口
  const win = document.createElement('div');
  win.className = 'chat-window';
  win.id = 'chatWindow';

  win.innerHTML = `
    <div class="chat-header">
      <span>🛢️ 智能客服</span>
      <button class="chat-header-close" id="chatClose" aria-label="关闭">✕</button>
    </div>
    <div class="chat-messages" id="chatMessages"></div>
    <div class="chat-input-area">
      <input type="text" id="chatInput" placeholder="输入你的问题..." autocomplete="off">
      <button id="chatSend">发送</button>
    </div>
  `;

  document.body.appendChild(win);

  // 事件绑定
  btn.addEventListener('click', toggleChat);
  document.getElementById('chatClose').addEventListener('click', toggleChat);
  document.getElementById('chatSend').addEventListener('click', onSend);
  document.getElementById('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  });
}

function toggleChat() {
  chatWindowOpen = !chatWindowOpen;
  const win = document.getElementById('chatWindow');
  const btn = document.getElementById('chatBtn');

  win.classList.toggle('open', chatWindowOpen);
  btn.textContent = chatWindowOpen ? '✕' : '💬';

  if (chatWindowOpen) {
    document.getElementById('chatInput').focus();
    // 初次打开时发送欢迎语
    const messages = document.getElementById('chatMessages');
    if (messages.children.length === 0) {
      addBotMessage('你好！我是油气科普智能助手，你可以问我关于石油天然气的问题，例如「石油怎么形成的」「怎么做好安全防护」等。');
    }
  }
}

function addUserMessage(text) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg user';
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function addBotMessage(text) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function onSend() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  addUserMessage(text);

  // 模拟思考延迟（让对话更自然）
  setTimeout(() => {
    const result = findBestAnswer(text);
    if (result) {
      let reply = result.answer;
      if (result.source) {
        reply += `\n\n（参考：${result.source}）`;
      }
      addBotMessage(reply);
    } else {
      addBotMessage('抱歉，我还没学会这个问题。请试试问其他油气相关问题，例如「石油的成因」「钻井安全」「H₂S防护」等。');
    }
  }, 400);
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
  createChatUI();
  console.log('油气科普网站已加载');
});
