/* FreedomStack — on-site support chat widget.
   Static, client-side only (no backend, no API cost). Answers from the same
   facts as kb-00..kb-03 and faq.html. Anything it isn't confident about gets
   routed to support@freedomstack.in, per the KB's own escalation rules. */
(function(){
  if (document.getElementById('fsChatBubble')) return; // never double-inject

  // ---------- knowledge base (condensed from kb-00..kb-03 + faq.html) ----------
  var KB = [
    // ---- General ----
    { q: "What is FreedomStack?", k: ["what is freedomstack","about freedomstack","who built this","who made this","founder"],
      a: "FreedomStack sells digital, ready-to-use AI systems — prompts, instructions and setup guides you build yourself inside your own ChatGPT or Claude account. We never host your data or run anything on our own servers. Built by Aditya Shukla, an L&amp;D professional who built Career Choice to solve his own job-hunting problem." },
    { q: "What products do you sell and what do they cost?", k: ["price","pricing","cost","how much","products","bundle"],
      a: "Four products, all one-time payments, no subscriptions: Career Choice ₹349, Youtube Automation Builder ₹249, Trading Agent ₹149, or the Bundle (all three) for ₹549. Every future update to a product you've bought is free, forever." },
    { q: "Do I need a paid ChatGPT or Claude plan?", k: ["free plan","free account","paid plan","chatgpt plus","claude pro","subscription needed"],
      a: "Depends which product. Career Choice and Youtube Automation Builder both run on scheduled tasks, which need Claude Pro (or higher) or ChatGPT Plus (or higher) — a free account on either can't run the daily automation. Trading Agent is different: it runs on its own cloud server, so a free ChatGPT or Claude account is genuinely enough. For the Bundle, you'll want a paid plan to get full use of all three." },
    { q: "How do I pay, and is it secure?", k: ["payment","razorpay","upi","card","secure","checkout"],
      a: "Payments are handled by Razorpay — cards, UPI, netbanking and wallets all supported. We never see or store your card or UPI details." },
    { q: "What happens right after I pay?", k: ["after payment","what do i get","delivery","receipt"],
      a: "You land straight on your delivery page. A quick pop-up asks for your name, email and phone (for order verification) plus a license tick — submit that and the page unlocks to show your copy-paste build prompts. Razorpay also emails you a receipt, so you can always find your way back." },
    { q: "Do you offer refunds?", k: ["refund","cancel","money back","cancellation"],
      a: "Since you get a working build prompt the instant you pay, sales are final in most cases — orders can't be cancelled once payment completes. If something genuinely doesn't work as described, email support@freedomstack.in with your order details and a description of the issue; we'll try to fix it within 7–14 working days, and only if that doesn't resolve it do we issue a refund. A request made more than 15 days after purchase isn't eligible." },
    { q: "Can I use one purchase on more than one device or account?", k: ["multiple devices","transfer","another account","reinstall"],
      a: "Yes — it's a one-time personal license, not locked to a single device. Paste the same prompts into a new chat any time you need to rebuild or move to a new account." },
    { q: "How do updates work after I buy?", k: ["updates","new version","upgrade free"],
      a: "Whenever we ship a real improvement, you get an email with a small update file. Paste it into the same chat where your dashboard lives and it updates in place — no reinstall, no extra charge, ever." },
    { q: "Can I upgrade from one product to the Bundle later?", k: ["upgrade to bundle","switch to bundle"],
      a: "Yes — email support@freedomstack.in and we'll adjust the price difference so you're not paying full price twice." },
    { q: "What if I get stuck or something breaks?", k: ["stuck","not working","broken","help","support","contact"],
      a: "Email support@freedomstack.in (or just reply to your Razorpay receipt email — same inbox) and we'll help you get unstuck. Every message is acknowledged within 48 hours." },
    { q: "Is my data safe / do you see my resume, trading or channel data?", k: ["privacy","data safe","my data","resume data","personal data"],
      a: "No — everything inside each product (your resume, job data, trading data, channel data) stays inside your own ChatGPT/Claude account, or your own cloud server for Trading Agent. We never see or store it. At checkout we only collect name, email, phone and which product you bought, for order fulfilment and support." },

    // ---- Career Choice ----
    { q: "What does Career Choice do?", k: ["career choice what is it","job hunt system","what is career choice"],
      a: "Career Choice (₹349) is an AI job-hunt system that runs every morning: finds fresh jobs, scores them against your CV, tailors a CV and cover message per job, reads your inbox for replies, preps you for interviews, and tracks every application. You only approve and apply." },
    { q: "Will Career Choice apply to jobs without me seeing them?", k: ["apply automatically","applies for me","without my knowledge","apply on my behalf"],
      a: "No. Only company-site applications go out, and only in a batch you've approved beforehand. Every other opportunity is a link for you to click yourself — never submitted without your say-so." },
    { q: "What do I need before starting Career Choice setup?", k: ["career choice setup","what do i need career choice","resume needed"],
      a: "Just your resume, ready to share in the same chat when the setup prompt asks for it, plus a paid Claude or ChatGPT plan, a Composio account (free tier is fine) for Gmail/Telegram, and a Telegram account. Setup takes about 30–45 minutes, once." },
    { q: "What does the Career Choice dashboard look like?", k: ["career choice dashboard","career choice tabs"],
      a: "A 10-tab app: Home, Your move, Auto-applied, Tracker, Outreach, Emails, Profiles, Switch, Earn and Upskill — covering the whole job hunt, not just a list of openings." },

    // ---- Trading Agent ----
    { q: "What does Trading Agent do?", k: ["trading agent what is it","what is trading agent","paper trading"],
      a: "Trading Agent (₹149) is a 15-agent intraday research & paper-trading system for NSE cash equities, self-hosted on your own cloud server. It reads news, scans the market, backtests strategies and paper-trades every market day. Daily effort: one tap (/login on Telegram before 9:15 AM)." },
    { q: "Does Trading Agent need a paid Claude or ChatGPT plan?", k: ["trading agent free plan","trading agent paid plan"],
      a: "No — this is the one product where a free ChatGPT or Claude account is genuinely enough. It runs on your own cloud server; the AI chat is only used once, during setup." },
    { q: "Will Trading Agent trade with my real money right away?", k: ["real money","live trading","trade for me"],
      a: "No — as shipped it only paper-trades, with real market data but no real money. The product suggests waiting until a strategy passes its three-check go-live checklist before even considering real money, but that's a built-in recommendation, not something we control — the server, the code and the choice are entirely yours." },
    { q: "Is Trading Agent legal / are you a SEBI-registered adviser?", k: ["sebi","legal","investment advice","registered adviser","compliance"],
      a: "This is a research and paper-trading framework, not investment advice, and we are not SEBI-registered investment advisers. For anything about reselling it or operating it for other people, please email support@freedomstack.in — that's a regulatory question we'd rather have Aditya answer directly than risk giving you an incomplete answer here." },
    { q: "What broker does Trading Agent support?", k: ["broker","fyers","zerodha","upstox","angel one","dhan"],
      a: "FYERS is supported and running daily today. Upstox and Angel One are planned next; Zerodha and Dhan are planned but need a paid data-API plan on those platforms. If your broker isn't listed, the broker layer is one small adapter file your AI assistant can help build." },
    { q: "What server do I need for Trading Agent?", k: ["server","aws","lightsail","hosting cost"],
      a: "An AWS Lightsail server (Ubuntu 24.04, 2GB RAM, Mumbai region) — about $10–12/month, a real ongoing cost separate from the one-time ₹149 purchase." },

    // ---- Youtube Automation Builder ----
    { q: "What does Youtube Automation Builder do?", k: ["youtube automation builder what is it","what is youtube builder","content automation"],
      a: "Youtube Automation Builder (₹249) is an AI YouTube growth system: a dashboard that plans 5 Shorts + 1 long-form video every week, handles SEO packaging, and schedules them — all from your own channel data via the vidIQ connector." },
    { q: "Do I need vidIQ for Youtube Automation Builder?", k: ["vidiq","vidiq required","vidiq paid"],
      a: "A vidIQ account is required to connect your channel — but you don't need a paid vidIQ plan to start; the free tier works. If you run low on AI credits under heavy use, vidIQ's paid Boost plan (~$19/mo) gives more headroom." },
    { q: "Will Youtube Automation Builder publish videos without me checking?", k: ["publish automatically","without approval youtube","auto publish"],
      a: "No — there's a hard approval gate. Metadata and scheduling run automatically, but nothing goes live on your channel until you approve that week's batch on the dashboard." },
    { q: "Does Youtube Automation Builder need a paid Claude or ChatGPT plan?", k: ["youtube builder paid plan","youtube builder free plan"],
      a: "Yes — Claude Pro (or higher) or ChatGPT Plus (or higher). There's no server of its own; its weekly research and scheduling run on scheduled tasks, which need a paid tier on either platform." }
  ];

  var STOPWORDS = ("the a an is it to of for and or do does my your i you can will in on at with what how when why who does's don't need "+
    "about this that these those").split(" ");

  function tokenize(s){
    return (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter(function(w){ return w.length > 1 && STOPWORDS.indexOf(w) === -1; });
  }

  function bestMatch(query){
    var qTokens = tokenize(query);
    if (!qTokens.length) return null;
    var best = null, bestScore = 0;
    KB.forEach(function(entry){
      var hay = tokenize(entry.q.concat(" ", entry.k.join(" ")).toString());
      var score = 0;
      qTokens.forEach(function(t){
        entry.k.forEach(function(phrase){ if (phrase.indexOf(t) !== -1) score += 2; });
        if (hay.indexOf(t) !== -1) score += 1;
      });
      if (score > bestScore){ bestScore = score; best = entry; }
    });
    return bestScore >= 2 ? best : null;
  }

  var ESCALATE = 'For anything beyond that — a refund that doesn\'t fit the usual rules, a security concern, or something that needs a direct answer — email <a href="mailto:support@freedomstack.in" style="color:#f2b544;">support@freedomstack.in</a> and we\'ll get back within 48 hours.';
  var FALLBACK = "I don't have a confident answer for that one from what I know. " + ESCALATE;

  // ---------- UI ----------
  var css = document.createElement('style');
  css.textContent = [
    '#fsChatBubble{position:fixed;bottom:22px;right:22px;width:56px;height:56px;border-radius:50%;',
    'background:linear-gradient(135deg,#ffe9a8,#f2b544);border:none;cursor:pointer;z-index:9999;',
    'box-shadow:0 8px 24px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;transition:transform .2s;}',
    '#fsChatBubble:hover{transform:scale(1.06);}',
    '#fsChatBubble svg{width:26px;height:26px;}',
    '#fsChatPanel{position:fixed;bottom:90px;right:22px;width:340px;max-width:calc(100vw - 32px);height:460px;',
    'max-height:calc(100vh - 120px);background:#0b0806;border:1px solid rgba(255,215,130,.16);border-radius:16px;',
    'box-shadow:0 20px 60px rgba(0,0,0,.6);z-index:9999;display:none;flex-direction:column;overflow:hidden;',
    'font-family:\'Segoe UI\',system-ui,-apple-system,sans-serif;}',
    '#fsChatPanel.open{display:flex;}',
    '#fsChatHead{background:linear-gradient(135deg,#1a1309,#0b0806);padding:14px 16px;border-bottom:1px solid rgba(255,215,130,.14);',
    'display:flex;align-items:center;justify-content:space-between;}',
    '#fsChatHead strong{color:#ffe9a8;font-size:14.5px;}',
    '#fsChatHead span{color:#b9ac8e;font-size:11.5px;display:block;margin-top:2px;}',
    '#fsChatClose{background:none;border:none;color:#b9ac8e;font-size:20px;cursor:pointer;line-height:1;}',
    '#fsChatBody{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;}',
    '.fsMsg{max-width:85%;padding:9px 12px;border-radius:12px;font-size:13px;line-height:1.5;}',
    '.fsMsg.bot{background:rgba(255,215,130,.08);color:#f7f1e3;align-self:flex-start;border:1px solid rgba(255,215,130,.12);}',
    '.fsMsg.user{background:linear-gradient(135deg,#ffe9a8,#f2b544);color:#1a1206;align-self:flex-end;font-weight:600;}',
    '.fsChips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;}',
    '.fsChip{background:transparent;border:1px solid rgba(255,215,130,.25);color:#b9ac8e;font-size:11.5px;padding:5px 10px;',
    'border-radius:999px;cursor:pointer;}',
    '.fsChip:hover{border-color:#f2b544;color:#ffe9a8;}',
    '#fsChatForm{display:flex;border-top:1px solid rgba(255,215,130,.14);padding:10px;gap:8px;}',
    '#fsChatInput{flex:1;background:rgba(255,255,255,.04);border:1px solid rgba(255,215,130,.16);border-radius:999px;',
    'padding:9px 14px;color:#f7f1e3;font-size:13px;outline:none;}',
    '#fsChatSend{background:linear-gradient(135deg,#ffe9a8,#f2b544);border:none;color:#1a1206;font-weight:700;',
    'border-radius:999px;padding:0 16px;cursor:pointer;font-size:13px;}'
  ].join('');
  document.head.appendChild(css);

  var bubble = document.createElement('button');
  bubble.id = 'fsChatBubble';
  bubble.setAttribute('aria-label','Chat with FreedomStack support');
  bubble.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#1a1206" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';

  var panel = document.createElement('div');
  panel.id = 'fsChatPanel';
  panel.innerHTML =
    '<div id="fsChatHead"><div><strong>FreedomStack Support</strong><span>Usually answers instantly</span></div>' +
    '<button id="fsChatClose" aria-label="Close chat">×</button></div>' +
    '<div id="fsChatBody"></div>' +
    '<form id="fsChatForm"><input id="fsChatInput" type="text" placeholder="Ask a question…" autocomplete="off" />' +
    '<button id="fsChatSend" type="submit">Send</button></form>';

  document.body.appendChild(bubble);
  document.body.appendChild(panel);

  var body = panel.querySelector('#fsChatBody');
  var form = panel.querySelector('#fsChatForm');
  var input = panel.querySelector('#fsChatInput');

  function addMsg(text, who){
    var div = document.createElement('div');
    div.className = 'fsMsg ' + who;
    div.innerHTML = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function addChips(labels){
    var wrap = document.createElement('div');
    wrap.className = 'fsChips';
    labels.forEach(function(l){
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'fsChip'; b.textContent = l;
      b.addEventListener('click', function(){ handleQuery(l); });
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }

  var opened = false;
  function openPanel(){
    panel.classList.add('open');
    if (!opened){
      opened = true;
      addMsg("Hey! I'm the FreedomStack support assistant. Ask me about pricing, setup, refunds, or any of the four products.", 'bot');
      addChips(['Pricing', 'Which plan do I need?', 'Refund policy', 'What products do you sell?']);
    }
  }

  bubble.addEventListener('click', function(){
    var isOpen = panel.classList.contains('open');
    if (isOpen){ panel.classList.remove('open'); } else { openPanel(); input.focus(); }
  });
  panel.querySelector('#fsChatClose').addEventListener('click', function(){ panel.classList.remove('open'); });

  function handleQuery(text){
    addMsg(text, 'user');
    var match = bestMatch(text);
    setTimeout(function(){
      if (match){
        addMsg(match.a, 'bot');
      } else {
        addMsg(FALLBACK, 'bot');
      }
    }, 260);
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    handleQuery(text);
  });
})();
