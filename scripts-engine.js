/**
 * 2026 台灣接案 LINE／Email 防殺價・防無限改稿・高情商催款話術產生器
 * Pure, zero-dependency template engine (6 free scenarios x 3 tones = 18 scripts).
 */

export const TONES = [
  { id: 'gentle', label: '溫和委婉（老客戶／剛合作）' },
  { id: 'pro', label: '專業標準（一般企業窗口）' },
  { id: 'firm', label: '堅定止損（已讀不回／硬拗）' }
];

export const SCENARIOS = [
  {
    id: 'lowball',
    title: '客戶砍價（說預算有限／以後會長期合作）',
    badge: '最常遇到',
    fields: ['clientName', 'quoteAmount', 'clientBudget', 'scopeSummary']
  },
  {
    id: 'free_spec',
    title: '婉拒免費試稿／無償比稿',
    badge: '必備防雷',
    fields: ['clientName', 'testFee', 'portfolioUrl']
  },
  {
    id: 'deposit',
    title: '開工前自然要求「先收訂金才排程」',
    badge: '保護現金流',
    fields: ['clientName', 'quoteAmount', 'depositPct', 'draftDate']
  },
  {
    id: 'extra_revision',
    title: '超出免費修改次數，啟動加價報價',
    badge: '防無限改稿',
    fields: ['clientName', 'freeRevisions', 'extraFee', 'extraDays']
  },
  {
    id: 'chase_payment',
    title: '尾款逾期催款（溫和提醒到正式停工）',
    badge: '討回尾款',
    fields: ['clientName', 'projectName', 'quoteAmount', 'overdueDays', 'bankInfo']
  },
  {
    id: 'billing_check',
    title: '簽約前確認窗口勞報單格式與匯款週期',
    badge: '少改兩次',
    fields: ['clientName', 'projectName']
  }
];

export const PRO_LOCKED_SCENARIOS = [
  {
    title: '逾期 14 天正式停工＋保留原始檔止損通知',
    desc: '依合約第六條合法暫停作業與原始檔釋出，不構成違約又能快速拿到款項。'
  },
  {
    title: '客戶臨時壓縮交期：35%–50% 急件加成報價腳本',
    desc: '客戶週末突然要後天上線？用透明工時拆解合理收下急件趕工費。'
  },
  {
    title: '方向已確認卻被主管推翻重作：階段重啟報價',
    desc: '處理「老闆臨時換口味」的經典職場難題，守住已投入工時不白做。'
  },
  {
    title: '結案好評順勢轉「月費顧問／長期維護單」話術',
    desc: '把一次性專案轉成每月穩定 NT$12,000+ 被動續約收入的黃金收尾句。'
  }
];

export function formatTwd(val, fallback = '30,000') {
  const n = Number(String(val ?? '').replace(/,/g, ''));
  if (!Number.isFinite(n) || n <= 0) return `NT$${fallback}`;
  return `NT$${Math.round(n).toLocaleString('zh-TW')}`;
}

export function generateScript(scenarioId, toneId, rawInputs = {}) {
  const name = (rawInputs.clientName || '').trim() || '陳小姐';
  const quote = formatTwd(rawInputs.quoteAmount, '38,000');
  const budget = formatTwd(rawInputs.clientBudget, '25,000');
  const scope = (rawInputs.scopeSummary || '').trim() || 'A＋B 核心項目';
  const testFee = formatTwd(rawInputs.testFee, '4,500');
  const portfolio = (rawInputs.portfolioUrl || '').trim() || '【附上作品集連結】';
  const depositPct = Math.min(100, Math.max(10, Number(rawInputs.depositPct) || 40));
  const draftDate = (rawInputs.draftDate || '').trim() || '下週五';
  const freeRev = Math.max(1, Number(rawInputs.freeRevisions) || 2);
  const extraFee = formatTwd(rawInputs.extraFee, '3,500');
  const extraDays = Math.max(1, Number(rawInputs.extraDays) || 2);
  const project = (rawInputs.projectName || '').trim() || '品牌視覺設計專案';
  const overdue = Math.max(1, Number(rawInputs.overdueDays) || 7);
  const bank = (rawInputs.bankInfo || '').trim() || '【銀行代碼 822／帳號 XXXX-XXXX-XXXX／戶名】';

  const tone = ['gentle', 'pro', 'firm'].includes(toneId) ? toneId : 'pro';

  switch (scenarioId) {
    case 'lowball':
      if (tone === 'gentle') {
        return `${name}您好，謝謝您這麼信任我，我也很期待後續有機會長期合作！原報價 ${quote} 是對應完整規格與 ${freeRev} 次細修的標準工時。如果這期預算抓在 ${budget}，為了不犧牲成品品質，我幫您調整成「精簡版方案（先完成 ${scope}，其餘項目等下一期有預算再追加）」，這樣既符合預算也能先把最關鍵的成果上線，您看這樣安排可以嗎？`;
      }
      if (tone === 'firm') {
        return `${name}您好，理解貴司本次預算上限為 ${budget}。我的報價 ${quote} 已經是依據實際投入工時計算的實價，沒有額外灌水空間，因此無法以原規格直接降價承接。若需控制在 ${budget} 內，我們需要同步將交付範圍縮減為「${scope}」並調整修改次數；若需維持完整規格，則仍須以 ${quote} 執行，再麻煩您評估後告訴我決定！`;
      }
      return `${name}您好，感謝分享預算規劃，我也很樂意協助專案順利推進！原本報價 ${quote} 包含完整交付項目與售後微調；若希望配合本次預算 ${budget}，建議採「範圍對齊預算」的方式——這期先聚焦交付 ${scope}，把核心效果做出來，後續有長期合作或第二期預算再擴充其他項目。您看我們先從這個版本啟動如何？`;

    case 'free_spec':
      if (tone === 'gentle') {
        return `${name}您好，完全理解簽約前想先確認風格是否合拍！我過去的實戰作品集都在這邊 ${portfolio}，可以最真實看到成品水準。因為每一版提案都需要投入完整研究與設計時間，我目前沒辦法提供無償試稿；不過如果您想先小額測試合作默契，我們可以先做一個低門檻的「付費單項試做（${testFee}）」，確認滿意後這筆費用可以直接全額折抵正式專案總價，您覺得這樣如何呢？`;
      }
      if (tone === 'firm') {
        return `${name}您好，謝謝邀請提案。基於對每位付費客戶排程的公平原則，我這邊不參與任何形式的無償比稿或免費試稿。過去成品品質可參考作品集：${portfolio}。若貴司需要專案專屬試作評估，可安排單次付費試稿（${testFee}，完成後若簽正式合約可全額折抵），如符合貴司流程我們隨時可以啟動。`;
      }
      return `${name}您好，了解您希望降低合作風險！我的歷史作品集可先參考 ${portfolio}。由於試稿本身已包含構想與實作工時，目前不提供免費試稿服務；建議改採「付費試做方案（${testFee}）」，既能讓您看到專屬本案的實作成果，確認簽約後該筆費用也會 100% 折抵專案尾款，對雙方都更有保障！`;

    case 'deposit':
      if (tone === 'gentle') {
        return `太好了${name}，很開心跟您正式展開合作！報價單已經寄到您信箱囉～為了幫您把這段專屬檔期先鎖下來，我的習慣流程是在「確認報價＋收到 ${depositPct}% 訂金」後隔天就正式啟動計算工期。只要這兩天完成匯款並回傳後五碼，我們就能穩穩在 ${draftDate} 交付第一版初稿給您！`;
      }
      if (tone === 'firm') {
        return `${name}您好，已收到您的合作確認。依報價單付款條款，專案需於「回簽確認＋入帳 ${depositPct}% 訂金（${quote} 之訂金）」後始正式鎖定檔期並啟動製作。目前尚未收到訂金入帳通知，為免影響原訂 ${draftDate} 交期，再麻煩協助安排匯款，款項確認後我將立刻開工。`;
      }
      return `${name}您好，很高興正式啟動專案！這邊已同步寄出報價單與工作說明書。我的標準合作流程為：確認報價單並完成 ${depositPct}% 訂金匯款後，即為您保留專屬製作檔期並開始起算工期，預計可於 ${draftDate} 交付初稿。匯款完成後再麻煩跟我說一聲（或提供後五碼）即可！`;

    case 'extra_revision':
      if (tone === 'gentle') {
        return `${name}您好，收到您這次新的調整想法，這樣改確實會更有亮點！不過跟您說明一下，原本報價內包含的 ${freeRev} 次免費微調我們已經使用完畢，這次新增的調整屬於額外修改工時，會需要追加費用 ${extraFee}，交期同步順延 ${extraDays} 個工作日。如果您確認沒問題，直接回我「OK 確認追加」我就馬上幫您排進去處理！`;
      }
      if (tone === 'firm') {
        return `${name}您好，本案原合約包含之 ${freeRev} 次免費修改已全數完成，本次提出的變更已超出原定修改次數與規格範圍。依約超額修改將另行計費 ${extraFee}，且原定交期須順延 ${extraDays} 個工作日。請先以文字回覆確認同意此筆追加費用後，我這邊再行啟動修改作業，謝謝配合。`;
      }
      return `${name}您好，已收到本輪調整需求。經核對紀錄，專案內含的 ${freeRev} 次免費修改已經完成，本次屬於第 ${freeRev + 1} 次追加修改，將產生額外工時費用 ${extraFee}，交付日順延 ${extraDays} 個工作日。再麻煩確認是否同意追加，確認後我立即為您排程執行！`;

    case 'chase_payment':
      if (tone === 'gentle') {
        return `哈囉 ${name}，希望這週一切順利！想跟您溫馨確認一下「${project}」款項 ${quote} 的撥款進度，原訂付款日至今已過約 ${overdue} 天，剛對帳還沒有看到入帳，擔心是不是財務流程有漏件需要我補資料。再麻煩有空幫我確認一下預計入帳日，謝謝您！`;
      }
      if (tone === 'firm') {
        return `${name}您好，關於「${project}」已完成驗收之款項 ${quote}，目前已逾期 ${overdue} 日尚未入帳。請協助於 2 個工作日內確認撥款並提供匯款水單，方便完成帳務核銷；依雙方約定，在前期款項入帳前，後續新需求與最終原始檔交付將先行暫緩。匯款資訊如下：${bank}，感謝儘速處理。`;
      }
      return `${name}您好，跟您追蹤一下「${project}」已驗收款項 ${quote} 的匯款進度，目前距離原訂付款日已逾期 ${overdue} 天。再麻煩您協助跟貴司財務確認預計入帳時間，若有需要補件請隨時告訴我。附上匯款帳戶供核對：${bank}，謝謝您的協助！`;

    case 'billing_check':
    default:
      if (tone === 'gentle') {
        return `${name}您好，趁剛確認合作氣氛最好，先順手跟您確認一下「${project}」結案請款的小細節，方便到時候一次到位不耽誤您作業：\n1. 個人勞務報酬單可以收我這邊產出的標準 A4 PDF，還是需要用貴司制式表單呢？\n2. 所得代碼會申報 9A、9B 還是 50？（如果有保職業工會我也可以附在保證明免扣 2.11% 二代健保）\n3. 貴司關帳日與匯款日大概是每個月幾號呢？\n先對齊好，結案就能省下很多來回修改的時間，謝謝您！`;
      }
      if (tone === 'firm') {
        return `${name}您好，為確保「${project}」結案撥款流程順暢，開工前請先書面確認貴司財務請款規範：\n1. 請款單據：通用勞報單 A4 PDF 或貴司制式表格（若是制式檔請先提供空白範本）。\n2. 扣繳類別：9A／9B／50 所得代碼，及職業工會在保證明免扣二代健保之收件方式。\n3. 結帳與撥款日：每月關帳日與明確匯款天數（例如驗收後 15 日內或月結 30 天）。\n確認完成後我們即依此標準辦理請款，謝謝！`;
      }
      return `${name}您好，開工前先跟您同步確認「${project}」後續財務請款格式，避免結案來回重簽：\n1. 勞務報酬單是否可接受標準 A4 PDF 電子簽名檔，或須使用貴司制式表格？\n2. 本案申報所得類別為 9A（執行業務）、9B（稿費）或 50（兼職薪資）？\n3. 請款文件是寄 Email 電子檔即可，還是需要紙本正本掛號？以及貴司關帳與匯款週期為何？\n先確認一次，之後結案對帳會超順暢！`;
  }
}
