/* FreedomStack — on-site support chat widget.
   Static, client-side only (no backend, no API cost). Answers from the same
   facts as kb-00..kb-03 and faq.html. Anything it isn't confident about gets
   routed to support@freedomstack.in, per the KB's own escalation rules. */
(function(){
  if (document.getElementById('fsChatBubble')) return; // never double-inject

  // ---------- knowledge base (condensed from kb-00..kb-03 + faq.html) ----------
  var KB = [
    // ---- General ----
    { q: "What is FreedomStack?", k: ["what is freedomstack","about freedomstack","who built this","who made this","founder","one person","who is behind this","who is aditya"],
      a: "FreedomStack sells digital, ready-to-use AI systems — prompts, instructions and setup guides you build yourself inside your own ChatGPT or Claude account. We never host your data or run anything on our own servers. Built by Aditya Shukla, an L&amp;D professional who built Career Choice to solve his own job-hunting problem." },
    { q: "How do these products actually work / what's the mechanism?", k: ["how does it work","how do they work","how do the products work","how products work","how this works","mechanism","actually get","actually do","what happens when i buy","what am i buying"],
      a: "Each product is a set of prompts + a setup guide you paste into your own ChatGPT or Claude account (or, for Trading Agent, onto your own small cloud server). There's nothing to download from us and no app to install — you're building the system inside tools you already use, and you own the result. Setup takes 30–45 minutes once, then it runs on its own going forward." },
    { q: "What products do you sell and what do they cost?", k: ["price","pricing","cost","how much","products","bundle"],
      a: "Four products, all one-time payments, no subscriptions: Career Choice ₹349, Youtube Automation Builder ₹249, Trading Agent ₹149, or the Bundle (all three) for ₹549. Every future update to a product you've bought is free, forever." },
    { q: "Why is it so cheap — what's the catch?", k: ["so cheap","catch","too good to be true","why so low","hidden cost"],
      a: "No catch — these are prompt-and-guide systems that run inside tools you already pay for (or that are free), not a SaaS we host for you, so there's no server cost to pass on to you. The one exception is Trading Agent, which needs its own small cloud server (~$10–12/month) that you pay directly to AWS, separate from our ₹149." },
    { q: "Is this a scam / is it legit?", k: ["scam","legit","is this real","trustworthy","is this fake"],
      a: "It's a real, working system — payments go through Razorpay (not us directly), you're covered by the refund policy if something genuinely doesn't work as described, and support replies within 48 hours. The homepage's \"how it works\" video shows the actual dashboard before you buy." },
    { q: "Do you have reviews or testimonials?", k: ["reviews","testimonials","proof","does it actually work","case study"],
      a: "We're an early, independently-run product rather than a big company with a review wall. If you want to see it in action before buying, the \"how it works\" video on the homepage walks through the real dashboards." },
    { q: "Do I need a paid ChatGPT or Claude plan?", k: ["free plan","free account","paid plan","chatgpt plus","claude pro","subscription needed"],
      a: "Depends which product. Career Choice and Youtube Automation Builder both run on scheduled tasks, which need Claude Pro (or higher) or ChatGPT Plus (or higher) — a free account on either can't run the daily automation. Trading Agent is different: it runs on its own cloud server, so a free ChatGPT or Claude account is genuinely enough. For the Bundle, you'll want a paid plan to get full use of all three." },
    { q: "Do I need to know how to code or prompt AI?", k: ["coding skills","need to code","technical skills","prompt engineering","non technical","beginner friendly","complete beginner"],
      a: "No coding and no prompting experience needed. Setup is copy-paste: you paste one prompt into a new chat, answer a few questions it asks you, and the dashboard builds itself. If you can copy and paste text, you can set this up." },
    { q: "How much time does this take, daily or to set up?", k: ["how much time","time commitment","daily effort","how long to set up","time per day"],
      a: "Setup is a one-time 30–45 minutes. After that: Career Choice and Youtube Automation Builder run on their own schedule and just need your approval taps; Trading Agent needs one tap a day (/login on Telegram before 9:15 AM)." },
    { q: "How do I pay, and is it secure?", k: ["payment","razorpay","upi","card","secure","checkout"],
      a: "Payments are handled by Razorpay — cards, UPI, netbanking and wallets all supported. We never see or store your card or UPI details." },
    { q: "Do I get an invoice or GST bill?", k: ["invoice","gst bill","gst invoice","tax receipt"],
      a: "Razorpay emails you a payment receipt automatically at checkout. If you specifically need a formal GST invoice, email support@freedomstack.in with your order ID." },
    { q: "What happens right after I pay?", k: ["after payment","what do i get","delivery","receipt"],
      a: "You land straight on your delivery page. A quick pop-up asks for your name, email and phone (for order verification) plus a license tick — submit that and the page unlocks to show your copy-paste build prompts. Razorpay also emails you a receipt, so you can always find your way back." },
    { q: "Do you offer refunds?", k: ["refund","cancel","money back","cancellation"],
      a: "Since you get a working build prompt the instant you pay, sales are final in most cases — orders can't be cancelled once payment completes. If something genuinely doesn't work as described, email support@freedomstack.in with your order details and a description of the issue; we'll try to fix it within 7–14 working days, and only if that doesn't resolve it do we issue a refund. A request made more than 15 days after purchase isn't eligible." },
    { q: "Is there a free trial or demo?", k: ["free trial","demo","try before buy","test it first"],
      a: "No free trial, since there's nothing to meter — but the \"how it works\" video on the homepage shows the real dashboard in action before you buy, and the refund policy covers you if it genuinely doesn't work as described once you do." },
    { q: "Can I use one purchase on more than one device or account?", k: ["multiple devices","transfer","another account","reinstall"],
      a: "Yes — it's a one-time personal license, not locked to a single device. Paste the same prompts into a new chat any time you need to rebuild or move to a new account. It's meant for your own personal use, not for running as a paid service for other people — for that, email support@freedomstack.in first." },
    { q: "Can I resell this or use it for clients?", k: ["resell","for clients","as a service","white label","use for others"],
      a: "That's a licensing question we'd rather Aditya answer directly rather than risk giving you an incomplete answer here — please email support@freedomstack.in with what you have in mind." },
    { q: "How do updates work after I buy?", k: ["updates","new version","upgrade free","ai changes break it","chatgpt changes"],
      a: "Whenever we ship a real improvement, you get an email with a small update file. Paste it into the same chat where your dashboard lives and it updates in place — no reinstall, no extra charge, ever." },
    { q: "Can I upgrade from one product to the Bundle later?", k: ["upgrade to bundle","switch to bundle"],
      a: "Yes — email support@freedomstack.in and we'll adjust the price difference so you're not paying full price twice." },
    { q: "What if I get stuck or something breaks?", k: ["stuck","not working","broken","help","support","contact"],
      a: "Email support@freedomstack.in (or just reply to your Razorpay receipt email — same inbox) and we'll help you get unstuck. Every message is acknowledged within 48 hours." },
    { q: "Is my data safe / do you see my resume, trading or channel data?", k: ["privacy","data safe","my data","resume data","personal data"],
      a: "No — everything inside each product (your resume, job data, trading data, channel data) stays inside your own ChatGPT/Claude account, or your own cloud server for Trading Agent. We never see or store it. At checkout we only collect name, email, phone and which product you bought, for order fulfilment and support." },
    { q: "Does this work outside India / in another language?", k: ["outside india","international","another language","non english","other countries"],
      a: "Career Choice and Youtube Automation Builder work with your own resume or channel in any country or language, since it's your own AI account doing the work — we just haven't formally tested every language. Trading Agent is India-specific: it only covers NSE/BSE cash equities, so it's not useful if you can't trade on the Indian stock market." },
    { q: "Is there a mobile app?", k: ["mobile app","app store","does it work on phone","android app","ios app"],
      a: "There's no separate app — everything runs inside the ChatGPT or Claude app/website you already use, which works fine on mobile. Trading Agent is controlled over Telegram, which is naturally mobile-friendly." },
    { q: "Does FreedomStack guarantee results — a job, profits, or views?", k: ["guarantee","will it get me a job","guaranteed profit","guaranteed views","promise results"],
      a: "No guarantees — Career Choice automates the grind of job-hunting but can't guarantee an offer; Trading Agent only produces research and paper-trade recommendations, never a guaranteed profit, and nothing it suggests is FreedomStack's call; Youtube Automation Builder automates planning and packaging, but growth still depends on your content and niche." },

    { q: "Will you ask for more money later, or is it really one-time forever?", k: ["ask for more money","hidden renewal","charge again","really one time","forever free"],
      a: "Really one-time. You pay once per product (or once for the Bundle), and every future update to what you've bought is free, forever — no renewal, no subscription, no surprise charge later." },
    { q: "What happens to what I've built if FreedomStack ever shuts down?", k: ["if you shut down","stop operating","go out of business","stop existing"],
      a: "Everything you've built lives in your own ChatGPT/Claude account (or your own server, for Trading Agent) — not on ours. So even in that scenario you'd keep using what you already have; only future updates from us would stop." },
    { q: "Is there a community or way to talk to other users?", k: ["community","discord","telegram group","other users"],
      a: "Not a public community right now — support is direct, over email. If that changes we'll announce it to past customers." },
    { q: "Can I talk to a real person / is there a phone number?", k: ["phone number","call support","talk to a human","real person"],
      a: "Support is over email (support@freedomstack.in, or just reply to your Razorpay receipt) rather than phone, with a 48-hour response time — it's a solo-run product, so email keeps every request properly tracked." },

    // ---- Career Choice ----
    { q: "What does Career Choice do?", k: ["career choice what is it","job hunt system","what is career choice"],
      a: "Career Choice (₹349) is an AI job-hunt system that runs every morning: finds fresh jobs, scores them against your CV, tailors a CV and cover message per job, reads your inbox for replies, preps you for interviews, and tracks every application. You only approve and apply." },
    { q: "Will Career Choice apply to jobs without me seeing them?", k: ["apply automatically","applies for me","without my knowledge","apply on my behalf"],
      a: "No. Only company-site applications go out, and only in a batch you've approved beforehand. Every other opportunity is a link for you to click yourself — never submitted without your say-so." },
    { q: "What do I need before starting Career Choice setup?", k: ["career choice setup","what do i need career choice","resume needed"],
      a: "Just your resume, ready to share in the same chat when the setup prompt asks for it, plus a paid Claude or ChatGPT plan, a Composio account (free tier is fine) for Gmail/Telegram, and a Telegram account. Setup takes about 30–45 minutes, once." },
    { q: "What does the Career Choice dashboard look like?", k: ["career choice dashboard","career choice tabs"],
      a: "A 10-tab app: Home, Your move, Auto-applied, Tracker, Outreach, Emails, Profiles, Switch, Earn and Upskill — covering the whole job hunt, not just a list of openings." },
    { q: "Will my current employer find out I'm job hunting?", k: ["current employer find out","confidential job search","boss find out","employer know"],
      a: "No — Career Choice runs entirely inside your own Claude/ChatGPT account and your own inbox. We never see or share any of it, and nothing about your job search goes anywhere near your employer." },
    { q: "Does Career Choice work for freshers or senior/leadership roles?", k: ["freshers","no experience","entry level","senior role","leadership role"],
      a: "Yes to both — it works from your actual resume and the roles you tell it to target, so it adapts to whatever level you're searching at; there's no built-in assumption about seniority." },
    { q: "What if I get no interview calls using Career Choice?", k: ["no interview calls","not getting calls","no responses"],
      a: "It can't guarantee interview calls — market demand and your profile still matter. What it does guarantee is that the grind (finding roles, tailoring applications, following up, tracking everything) happens consistently every day instead of depending on your own time and energy." },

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
      a: "Any broker that offers algo/API trading access works — it's not limited to one. FYERS is the easy, recommended default since it's already fully wired and running daily in the reference setup; for any other broker (Zerodha, Upstox, Angel One, Dhan, etc.) with API access, the broker layer is one small adapter file, and your AI assistant can help you build it." },
    { q: "What server do I need for Trading Agent?", k: ["server","aws","lightsail","hosting cost"],
      a: "An AWS Lightsail server (Ubuntu 24.04, 2GB RAM, Mumbai region) — about $10–12/month, a real ongoing cost separate from the one-time ₹149 purchase." },
    { q: "Do I need trading experience or a lot of capital?", k: ["trading experience","how much capital","need to know trading"],
      a: "No prior trading experience is assumed — it's built to research and paper-trade from scratch. As shipped it only paper-trades (no real money), so there's no capital requirement until and unless you later choose to go live yourself." },
    { q: "Does Trading Agent cover options/F&O or only cash equities?", k: ["options","f&o","futures","derivatives","swing trading"],
      a: "Cash equities intraday only, for NSE/BSE — it doesn't currently cover options, futures or swing trading." },
    { q: "What if my strategy loses money in paper trading?", k: ["strategy loses money","losing strategy","bad results trading"],
      a: "That's exactly what paper-trading is for — finding that out with no real money at risk. The go-live checklist exists precisely so a losing strategy gets caught before you'd ever consider real capital." },

    // ---- Youtube Automation Builder ----
    { q: "What does Youtube Automation Builder do?", k: ["youtube automation builder what is it","what is youtube builder","content automation"],
      a: "Youtube Automation Builder (₹249) is an AI YouTube growth system: a dashboard that plans 5 Shorts + 1 long-form video every week, handles SEO packaging, and schedules them — all from your own channel data via the vidIQ connector." },
    { q: "Do I need vidIQ for Youtube Automation Builder?", k: ["vidiq","vidiq required","vidiq paid"],
      a: "A vidIQ account is required to connect your channel — but you don't need a paid vidIQ plan to start; the free tier works. If you run low on AI credits under heavy use, vidIQ's paid Boost plan (~$19/mo) gives more headroom." },
    { q: "Will Youtube Automation Builder publish videos without me checking?", k: ["publish automatically","without approval youtube","auto publish"],
      a: "No — there's a hard approval gate. Metadata and scheduling run automatically, but nothing goes live on your channel until you approve that week's batch on the dashboard." },
    { q: "Does Youtube Automation Builder need a paid Claude or ChatGPT plan?", k: ["youtube builder paid plan","youtube builder free plan"],
      a: "Yes — Claude Pro (or higher) or ChatGPT Plus (or higher). There's no server of its own; its weekly research and scheduling run on scheduled tasks, which need a paid tier on either platform." },
    { q: "Do I need to be on camera or record anything myself?", k: ["on camera","record myself","face on video","do i need to film"],
      a: "It plans, packages and schedules — the dashboard builds the content brief, SEO metadata and the weekly plan. Filming or producing the actual video is still on you; it's a growth-and-workflow system, not a video generator." },
    { q: "Does it work for any niche, even a tiny or new channel?", k: ["any niche","zero subscribers","new channel","small channel"],
      a: "Yes — it works from your own channel data and whatever niche you tell it, so it adapts whether you're starting from zero or already established." }
  ];

  // ---------- extended knowledge base — loaded from genie-kb.json ----------
  // That file holds the full 400-entry FreedomStack support Q&A set (Bundle,
  // Career Choice, Trading Agent, Youtube Automation Builder — 100 each),
  // reviewed Dec 2026, the same material the human/email support playbook
  // uses. It's fetched async so a slow network never blocks the hand-written
  // KB above from answering instantly.
  var EXT_READY = false;
  fetch('genie-kb.json').then(function(r){ return r.json(); }).then(function(data){
    data.forEach(function(e){
      // k (the high-weight phrase list) is the question's own words only —
      // the product name is kept out of k and only used as a light tiebreak
      // in hay, so "which broker" doesn't lose to "is X the same as X agent"
      // just because both mention the product name.
      KB.push({ q: e.q, k: tokenize(e.q), a: e.a, id: e.id, product: e.product });
    });
    EXT_READY = true;
  }).catch(function(){ /* extended KB unavailable — hand-written KB above still answers */ });

  var STOPWORDS = ("the a an is it to of for and or do does my your i you can will in on at with what how when why who which does's don't need "+
    "about this that these those any me we they both so if then than not no only").split(" ");

  function tokenize(s){
    return (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter(function(w){ return w.length > 1 && STOPWORDS.indexOf(w) === -1; });
  }

  // Very light stemming so "refund"/"refunds", "product"/"products" etc. count
  // as the same word — queries are user-typed and plurals shouldn't cost a match.
  function stem(w){
    return (w.length > 3 && w.charAt(w.length - 1) === 's') ? w.slice(0, -1) : w;
  }

  // Product names (and generic site words) appear in almost every entry about
  // that product, so a keyword-list hit on one of these carries much weaker
  // disambiguating signal than a real distinguishing word like "broker" or
  // "refund". Capping their weight is what lets a specific entry beat a
  // generic one when a query mentions the product by name (which almost
  // every real question does) — without this, "which broker does trading
  // agent support" loses to "what does trading agent do" on a raw score tie.
  var PRODUCT_WORDS = { trading:1, agent:1, career:1, choice:1, youtube:1, automation:1, builder:1, bundle:1 };

  // Genie v2 — human-style conversational backend (Gemini Flash via a
  // Supabase Edge Function). KB entries still do all the fact-grounding —
  // this just lets Genie phrase things naturally, ask its own follow-up
  // questions, and act like a sales rep instead of a lookup table. If the
  // call fails for any reason (key not set yet, network, rate limit), Genie
  // falls straight back to the old keyword-matched canned answer below —
  // never a silent/broken chat.
  var GENIE_API = 'https://oxcwfvavvkfhitlbqeyi.supabase.co/functions/v1/genie-chat';
  var history = []; // [{role:'user'|'bot', content:'...'}]

  function bestMatches(query, n){
    var qTokens = tokenize(query);
    if (!qTokens.length) return [];
    var scored = [];
    KB.forEach(function(entry){
      var kWords = {};
      entry.k.forEach(function(phrase){
        tokenize(phrase).forEach(function(w){ kWords[stem(w)] = true; });
      });
      var haySet = {};
      tokenize(entry.q + " " + entry.k.join(" ") + " " + (entry.product || "")).forEach(function(w){ haySet[stem(w)] = true; });
      var score = 0;
      qTokens.forEach(function(t){
        var s = stem(t);
        if (kWords[s]) score += PRODUCT_WORDS[s] ? 2 : 3;
        else if (haySet[s]) score += 1;
      });
      if (score > 0) scored.push({ entry: entry, score: score });
    });
    scored.sort(function(a,b){ return b.score - a.score; });
    return scored.slice(0, n || 3).map(function(s){ return s.entry; });
  }

  // A random per-browser-tab id (not tied to any identity) so logged
  // conversations can be grouped into one chat thread for review, without
  // storing anything personal.
  function getSessionId(){
    try {
      var id = sessionStorage.getItem('fsGenieSession');
      if (!id){ id = 'g_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('fsGenieSession', id); }
      return id;
    } catch(e){ return null; }
  }

  function askGenie(text, onReply, onFail){
    var matches = bestMatches(text, 3);
    var payload = {
      messages: history.concat([{ role: 'user', content: text }]).slice(-10),
      kb: matches.map(function(m){ return { q: m.q, a: m.a }; }),
      session_id: getSessionId()
    };
    // Backend can take up to ~6s on Gemini + ~8s on Groq if Gemini times out
    // first, so this needs real headroom over that combined worst case.
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function(){ if (ctrl) ctrl.abort(); }, 16000);
    fetch(GENIE_API, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function(r){ return r.json(); }).then(function(data){
      clearTimeout(timer);
      if (data && data.reply) onReply(data.reply); else onFail();
    }).catch(function(){ clearTimeout(timer); onFail(); });
  }

  function bestMatch(query){
    // This is the LAST-RESORT reply, used only when Genie's AI backend (both
    // Gemini and Groq) failed. A wrong canned answer here is worse than
    // admitting "I don't know" — so unlike bestMatches() below (which just
    // feeds hints to the AI, where a loose guess is harmless), this one
    // requires at least one real keyword hit, not just a few weak
    // appears-anywhere-in-the-text coincidences, before it'll answer at all.
    var qTokens = tokenize(query);
    if (!qTokens.length) return null;
    var best = null, bestScore = 0, bestHadStrongHit = false;
    KB.forEach(function(entry){
      // Build a de-duplicated set of whole (stemmed) words from the keyword
      // phrases, instead of looping per-phrase. A phrase that repeats
      // "trading agent" across several wordings must NOT get to count that
      // match multiple times — that's what let a generic description entry
      // out-score a specific one (e.g. "which broker..." losing to "what
      // does X do"). A single confident keyword hit (+3) is enough on its
      // own to clear the match threshold below.
      var kWords = {};
      entry.k.forEach(function(phrase){
        tokenize(phrase).forEach(function(w){ kWords[stem(w)] = true; });
      });
      var haySet = {};
      tokenize(entry.q + " " + entry.k.join(" ") + " " + (entry.product || "")).forEach(function(w){ haySet[stem(w)] = true; });
      var score = 0, hadStrongHit = false;
      qTokens.forEach(function(t){
        var s = stem(t);
        if (kWords[s]) { score += PRODUCT_WORDS[s] ? 2 : 3; hadStrongHit = true; }  // whole-word hit — capped for product/generic words, full weight for real distinguishing keywords
        else if (haySet[s]) score += 1;                     // weaker fallback: appears anywhere in q/k/product
      });
      if (score > bestScore){ bestScore = score; best = entry; bestHadStrongHit = hadStrongHit; }
    });
    // Require both a decent score AND at least one real keyword hit — never
    // answer confidently off weak, coincidental word overlaps alone.
    return (bestScore >= 3 && bestHadStrongHit) ? best : null;
  }

  function mailLink(label, questionText){
    var subject = encodeURIComponent('FreedomStack support — question from site chat');
    var bodyLines = [];
    if (questionText) bodyLines.push('My question: ' + questionText, '');
    bodyLines.push('(Sent from the on-site chat widget — Genie couldn\'t find a confident answer.)');
    var bodyParam = encodeURIComponent(bodyLines.join('\n'));
    return '<a href="mailto:support@freedomstack.in?subject=' + subject + '&body=' + bodyParam +
      '" style="color:#1a1206;background:linear-gradient(135deg,#ffe9a8,#f2b544);font-weight:700;' +
      'padding:6px 14px;border-radius:999px;text-decoration:none;display:inline-block;margin-top:8px;font-size:12.5px;">' + label + '</a>';
  }

  function fallbackMsg(questionText){
    return "I don't have a confident answer for that one yet. Easiest way to get a real answer — raise it with our support team and we'll get back within 48 hours:<br/>" +
      mailLink('📧 Email our support team', questionText);
  }

  // ---------- UI ----------
  var css = document.createElement('style');
  css.textContent = [
    '#fsChatBubble{position:fixed;bottom:18px;right:14px;width:84px;height:auto;border-radius:0;',
    'background:transparent;border:none;cursor:pointer;z-index:9999;padding:0;',
    'display:flex;align-items:center;justify-content:center;transition:transform .2s;}',
    '#fsChatBubble:hover{transform:scale(1.07);}',
    '#fsChatBubble img{width:100%;height:auto;object-fit:contain;filter:drop-shadow(0 6px 16px rgba(0,0,0,.55));}',
    '#fsChatTeaser{position:fixed;bottom:108px;right:14px;z-index:9998;max-width:200px;',
    'background:linear-gradient(165deg,rgba(255,215,130,.1),rgba(255,215,130,.03)),#120d07;',
    'border:1px solid rgba(255,215,130,.22);border-radius:14px 14px 4px 14px;',
    'padding:10px 13px;color:#f7f1e3;font-size:12.5px;line-height:1.4;font-weight:600;',
    'box-shadow:0 10px 30px rgba(0,0,0,.5);opacity:0;transform:translateY(8px) scale(.96);',
    'pointer-events:none;transition:opacity .35s ease,transform .35s ease;',
    'font-family:\'Segoe UI\',system-ui,-apple-system,sans-serif;}',
    '#fsChatTeaser.show{opacity:1;transform:translateY(0) scale(1);}',
    '#fsChatTeaser::after{content:"";position:absolute;bottom:-6px;right:22px;width:12px;height:12px;',
    'background:#120d07;border-right:1px solid rgba(255,215,130,.22);border-bottom:1px solid rgba(255,215,130,.22);',
    'transform:rotate(45deg);}',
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
    '#fsChatBody{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;}',
    '#fsChatPanel{overscroll-behavior:contain;}',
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
    'border-radius:999px;padding:0 16px;cursor:pointer;font-size:13px;}',
    '#fsChatFooter{text-align:center;font-size:11px;color:#8a7d64;padding:0 10px 10px;}',
    '#fsChatFooter a{color:#f2b544;text-decoration:none;}',
    '#fsChatFooter a:hover{text-decoration:underline;}',
    '.fsTyping{display:flex;gap:4px;align-items:center;padding:11px 14px;}',
    '.fsTyping span{width:6px;height:6px;border-radius:50%;background:#f2b544;opacity:.5;',
    'animation:fsBlink 1.2s infinite ease-in-out;}',
    '.fsTyping span:nth-child(2){animation-delay:.2s;}',
    '.fsTyping span:nth-child(3){animation-delay:.4s;}',
    '@keyframes fsBlink{0%,80%,100%{opacity:.3;transform:translateY(0);}40%{opacity:1;transform:translateY(-3px);}}'
  ].join('');
  document.head.appendChild(css);

  var bubble = document.createElement('button');
  bubble.id = 'fsChatBubble';
  bubble.setAttribute('aria-label','Chat with FreedomStack support');
  bubble.innerHTML = '<img src="img/genie-icon.png" alt="" />';

  var teaser = document.createElement('div');
  teaser.id = 'fsChatTeaser';
  teaser.textContent = "Happy to see you here, let's chat?";

  var panel = document.createElement('div');
  panel.id = 'fsChatPanel';
  panel.innerHTML =
    '<div id="fsChatHead"><div><strong>Genie — FreedomStack Support</strong><span>Usually answers instantly</span></div>' +
    '<button id="fsChatClose" aria-label="Close chat">×</button></div>' +
    '<div id="fsChatBody"></div>' +
    '<form id="fsChatForm"><input id="fsChatInput" type="text" placeholder="Ask a question…" autocomplete="off" />' +
    '<button id="fsChatSend" type="submit">Send</button></form>' +
    '<div id="fsChatFooter">Can\'t find it here? <a id="fsRaiseTicket" href="#">Raise a ticket / email us →</a></div>';

  document.body.appendChild(bubble);
  document.body.appendChild(teaser);
  document.body.appendChild(panel);

  // Show the "let's chat?" teaser a moment after load, hide it once the
  // visitor opens the chat (or dismisses it by clicking it directly).
  var teaserTimer = setTimeout(function(){ teaser.classList.add('show'); }, 1800);
  teaser.addEventListener('click', function(){ teaser.classList.remove('show'); bubble.click(); });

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
      addMsg("Hey! I'm Genie, your personal FreedomStack assistant. You bring the ambition. I'll help you navigate the rest.", 'bot');
      addChips(['Pricing', 'Which plan do I need?', 'Refund policy', 'What products do you sell?']);
    }
  }

  bubble.addEventListener('click', function(){
    clearTimeout(teaserTimer);
    teaser.classList.remove('show');
    var isOpen = panel.classList.contains('open');
    if (isOpen){ panel.classList.remove('open'); } else { openPanel(); input.focus(); }
  });
  panel.querySelector('#fsChatClose').addEventListener('click', function(){ panel.classList.remove('open'); });

  var lastQuestion = '';
  function buildTicketUrl(){
    var subject = encodeURIComponent('FreedomStack support — question from site chat');
    var bodyLines = [];
    if (lastQuestion) bodyLines.push('My question: ' + lastQuestion, '');
    bodyLines.push('(Sent from the on-site chat widget.)');
    return 'mailto:support@freedomstack.in?subject=' + subject + '&body=' + encodeURIComponent(bodyLines.join('\n'));
  }
  panel.querySelector('#fsRaiseTicket').addEventListener('click', function(e){
    e.preventDefault();
    window.location.href = buildTicketUrl();
  });

  function typingIndicator(){
    var div = document.createElement('div');
    div.className = 'fsMsg bot fsTyping';
    div.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  }

  function handleQuery(text){
    lastQuestion = text;
    addMsg(text, 'user');
    var typing = typingIndicator();

    askGenie(text, function(reply){
      typing.remove();
      addMsg(reply, 'bot');
      history.push({ role: 'user', content: text });
      history.push({ role: 'bot', content: reply });
    }, function(){
      // Genie's conversational backend isn't reachable (not deployed yet,
      // key not configured, offline, or rate-limited) — fall back to the
      // original instant keyword-matched answer so the widget still works.
      typing.remove();
      var match = bestMatch(text);
      if (match){
        addMsg(match.a, 'bot');
      } else {
        addMsg(fallbackMsg(text), 'bot');
      }
    });
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    handleQuery(text);
  });
})();
