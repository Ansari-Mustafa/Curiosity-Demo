// Mock AI assistant. Provides keyword-matched canned responses with typewriter streaming.
// Different "personas" for student tutor, teacher insights, admin insights.

(function () {
  function rng(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  // Canned response patterns: each matches keywords and returns a structured response
  // Responses can include: text content, a chart spec, a linked resource list, suggestion chips
  const PATTERNS = {
    student: [
      {
        match: ['why', 'wrong', 'parallel', 'resistor'],
        text: `Great question! Let's work through this together.\n\nFor parallel resistors, the formula is:\n  1/R = 1/R₁ + 1/R₂ + 1/R₃\n\nWith 4Ω, 6Ω, and 12Ω in parallel:\n  1/R = 1/4 + 1/6 + 1/12\n\nFinding a common denominator of 12:\n  1/R = 3/12 + 2/12 + 1/12 = 6/12\n\nSo R = 12/6 = **2Ω**\n\nThe key insight: in parallel, total resistance is always **less than the smallest individual resistor**. That's a quick sanity check you can use!`,
      },
      {
        match: ['why', 'wrong'],
        text: `Let me break this down for you.\n\nThe most common reason students get this wrong is confusing the formula direction. Let's go through it step-by-step:\n\n1. First, identify what you know vs. what you need.\n2. Pick the right formula based on the variables you have.\n3. Substitute carefully — keep units consistent.\n4. Sanity-check the magnitude of your answer.\n\nWant me to walk through a similar problem so you can practice?`,
      },
      {
        match: ['static electricity', 'static'],
        text: `Static electricity is one of those topics that trips up a lot of students. Here's the core idea:\n\n• Atoms have positive nuclei and negative electrons.\n• When two materials rub together, electrons can transfer from one to the other.\n• The material that loses electrons becomes **positively** charged.\n• The material that gains electrons becomes **negatively** charged.\n\nKey rule: **like charges repel, opposite charges attract.**\n\nWant a practice question to test your understanding?`,
      },
      {
        match: ['ohm', 'law', 'voltage', 'current'],
        text: `Ohm's Law is the foundation of circuit analysis:\n\n  **V = I × R**\n\nWhere:\n  V = voltage (volts)\n  I = current (amps)\n  R = resistance (ohms)\n\nQuick rearrangements:\n  I = V/R\n  R = V/I\n\nA helpful memory trick: think of a triangle with V on top, I and R on the bottom. Cover the variable you want to find — what's left is the formula!\n\nReady to try a problem?`,
      },
      {
        match: ['photosynthesis'],
        text: `Photosynthesis is the process plants use to make their own food.\n\nWord equation:\n  **carbon dioxide + water → glucose + oxygen** (in the presence of light energy and chlorophyll)\n\nBalanced symbol equation:\n  6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂\n\nIt happens in the **chloroplasts**, mostly in the leaves. The chlorophyll absorbs light energy and uses it to combine CO₂ and water into glucose.\n\nKey factors that affect the rate: **light intensity, CO₂ concentration, temperature, and chlorophyll amount**.`,
      },
      {
        match: ['mole', 'stoichiometry', 'mass'],
        text: `Mole calculations come down to this triangle:\n\n  **moles = mass / molar mass**\n\nWalk through a problem with me:\n\n1. Find the molar mass (Mr) by adding atomic masses from the periodic table.\n2. Plug in your given mass.\n3. Divide.\n\nExample: 22 g of CO₂ → Mr(CO₂) = 12 + (16×2) = 44 → moles = 22/44 = **0.5 mol**.\n\nWhat problem are you stuck on? Paste it and I'll work through it with you.`,
      },
      {
        match: ['cell', 'plant', 'animal'],
        text: `Plant and animal cells share a lot, but plants have three extra structures:\n\n**Both have:**\n• Cell membrane (controls what enters/leaves)\n• Cytoplasm (where reactions happen)\n• Nucleus (contains DNA)\n• Mitochondria (release energy)\n• Ribosomes (make proteins)\n\n**Only plant cells have:**\n• **Cell wall** — made of cellulose, gives shape & support\n• **Chloroplasts** — contain chlorophyll for photosynthesis\n• **Permanent vacuole** — holds cell sap, helps maintain turgor\n\nSpot the difference next time and you'll never lose marks here!`,
      },
    ],
    teacher: [
      {
        match: ['struggling', 'momentum', 'physics'],
        text: `I analyzed performance across your Physics classes for the last 14 days.\n\n**Top struggling concept**: Momentum & Collisions (avg 47%)\n\n**Students needing intervention** (5 flagged):\n• Hassan Ali — Grade 10A — 38% avg, missing Newton's 2nd law applications\n• Maha Khalid — Grade 10B — 41% avg, conceptual gap in conservation laws\n• Tameem Asad — Grade 10A — 44% avg, calculation errors only\n• Wajiha Zafar — Grade 10B — 46% avg, struggles with vector direction\n• Faraz Bukhari — Grade 11A — 49% avg, recently slipped from 65%\n\n**Recommendation**: A 30-minute targeted re-teach session on momentum conservation, followed by an adaptive quiz. I can generate one for you — just say the word.`,
      },
      {
        match: ['weak', 'topic', 'class'],
        text: `Across your assigned classes, the three weakest topics this term are:\n\n1. **Static Electricity** (Grade 10A & 10B) — class avg 42%\n2. **Atomic & Nuclear Physics** (Grade 11A) — class avg 51%\n3. **Magnetism & EM Induction** (Grade 11B) — class avg 54%\n\nPattern detected: The Static Electricity gap is consistent across both Grade 10 sections, suggesting a delivery issue rather than student-specific.\n\nWant me to draft a re-teach plan or generate a diagnostic quiz?`,
      },
      {
        match: ['who', 'best', 'top', 'student'],
        text: `Top 5 performing students across your classes (last 30 days):\n\n1. **Ahmed Khan** (10A) — 91% avg, 12 quizzes attempted\n2. **Mariam Siddiqui** (10A) — 88% avg, 11 quizzes\n3. **Sara Hussain** (10A) — 86% avg, 13 quizzes\n4. **Yusuf Asif** (10A) — 84% avg, 10 quizzes\n5. **Fatima Iqbal** (10A) — 82% avg, 9 quizzes\n\nNote: Grade 10A is significantly outperforming 10B (10A avg 76% vs 10B avg 64%). Worth comparing teaching approaches.`,
      },
      {
        match: ['homework', 'submission'],
        text: `Homework completion summary for your classes this week:\n\n• **Electricity Worksheet 4** (Grade 10A): 24/28 submitted (86%)\n• **Forces Practice Set** (Grade 10B): 19/26 submitted (73%)\n• **Waves Reading** (Grade 11A): 18/22 submitted (82%)\n\n**Late/missing**: 15 students total. Top non-submitters:\n• Hassan Ali (10A) — 3 missed\n• Bisma Nawaz (10B) — 4 missed\n• Burhan Tahir (10B) — 3 missed\n\nWant me to draft a follow-up email to the parents of these students?`,
      },
      {
        match: ['attendance', 'pattern', 'flag'],
        text: `Three students are showing concerning behavioral patterns the system has flagged:\n\n• **Rida Sajid** (10A) — Inconsistent answer timing across 3 quizzes (long pauses then rushed responses). Possible attention issue.\n• **Daniyal Mahmood** (10B) — Sharp drop in performance (65% → 41%) over 2 weeks. Out-of-character.\n• **Esha Junaid** (11A) — Repeatedly missing the same question type (graph interpretation), suggesting a specific gap rather than effort issue.\n\nThese are flags, not diagnoses. Worth a brief conversation with each.`,
      },
    ],
    admin: [
      {
        match: ['who', 'best', 'top', 'teacher', 'physics'],
        text: `Comparing your 2 Physics teachers (last 90 days):\n\n**Mr. Imran Hussain** (12 yrs exp, 3 classes)\n• Class avg: 71%\n• Quiz completion rate: 88%\n• Students above 75% threshold: 42%\n\n**Ms. Fatima Sheikh** (6 yrs exp, 2 classes)\n• Class avg: 64%\n• Quiz completion rate: 79%\n• Students above 75% threshold: 31%\n\n**Insight**: Mr. Hussain's classes consistently outperform across all metrics, but the gap narrows when controlling for class composition. Consider pairing them for collaborative planning.`,
      },
      {
        match: ['mock', 'exam', 'grade 10'],
        text: `Last grade-10 mock exam summary (held 2026-04-15):\n\n**By subject:**\n• Physics: 68% avg (Mr. Hussain's section: 73%, Ms. Sheikh's: 61%)\n• Mathematics: 71% avg\n• Chemistry: 64% avg\n• Biology: 70% avg\n\n**Top performing teacher**: Mr. Adeel Rashid (Math) — 78% avg\n**Most improved class**: Grade 10A — up 9% from previous mock\n\n**Concerning**: Chemistry scores show widening variance (σ=18, vs cohort σ=12). Suggests inconsistent grasp across the cohort.`,
      },
      {
        match: ['syllabus', 'coverage'],
        text: `Syllabus coverage status (term ends 2026-06-15):\n\n• Physics — **78% complete** (on track)\n• Mathematics — **84% complete** (slightly ahead)\n• Chemistry — **66% complete** (12% behind schedule)\n• Biology — **74% complete** (on track)\n\n**Concern**: Chemistry coverage gap is largest with Dr. Nadia Ahmed's classes. Topics outstanding: Electrochemistry, Rates of Reaction. Suggest coordinating a pacing review.`,
      },
      {
        match: ['compare', 'teachers'],
        text: `Teacher performance comparison (this term):\n\n| Teacher | Subject | Class Avg | Trend |\n|---|---|---|---|\n| Imran Hussain | Physics | 71% | ↑ 3% |\n| Fatima Sheikh | Physics | 64% | → flat |\n| Adeel Rashid | Math | 78% | ↑ 5% |\n| Hina Qureshi | Math | 64% | ↓ 2% |\n| Nadia Ahmed | Chemistry | 67% | → flat |\n| Bilal Khan | Biology | 73% | ↑ 4% |\n\n**Top performer**: Mr. Adeel Rashid\n**Needs support**: Ms. Hina Qureshi — would benefit from mentoring; her workload also includes 2 difficult sections.`,
      },
      {
        match: ['improved', 'most', 'class'],
        text: `Most-improved classes this term:\n\n1. **Grade 10A** — overall avg ↑ from 68% to 76% (+8%)\n   • Driven by strong Math and Physics gains\n2. **Grade 11A** — ↑ from 70% to 75% (+5%)\n3. **Grade 9A** — ↑ from 65% to 69% (+4%)\n\n**Stagnant or declining:**\n• Grade 10B — flat at 64%\n• Grade 11B — slight dip from 72% to 70%\n\nGrade 10A's improvement coincides with the rollout of the adaptive quiz feature. Consider scaling the same approach to 10B.`,
      },
      {
        match: ['onboard', 'new teacher'],
        text: `When onboarding a new teacher, the platform recommends this checklist:\n\n1. **Subject assignment** — match expertise; avoid overloading with weak-performing classes initially.\n2. **Mentor pairing** — assign an experienced colleague in same subject.\n3. **First 30-day review** — check student engagement metrics, not just scores.\n4. **AI-assisted lesson notes** — enable Co-Pilot mode for first term.\n5. **Class composition review** — ensure they get a mixed-ability class to learn the platform.\n\nWant to start the onboarding wizard?`,
      },
    ],
  };

  function defaultResponse(persona) {
    if (persona === 'student') return `That's a good question! Could you give me a bit more context — for example, the subject and the specific topic or question you're working on? The more detail you share, the better I can help.`;
    if (persona === 'teacher') return `I can pull up performance data, identify struggling students, suggest interventions, or generate quizzes targeted at weak topics. Try asking about a specific class, subject, or topic, like "Which students in 10B are struggling with momentum?" or "Top performing student in Physics this month?"`;
    return `I can analyze school-wide trends across teachers, classes, and subjects. Try asking things like "Which teacher had the highest grade-10 mock scores?", "Which class improved most this term?", or "Show me syllabus coverage by subject."`;
  }

  function pickResponse(persona, query) {
    const q = query.toLowerCase();
    const patterns = PATTERNS[persona] || [];
    let best = null;
    let bestScore = 0;
    patterns.forEach((p) => {
      const score = p.match.filter((kw) => q.includes(kw.toLowerCase())).length;
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    });
    if (best && bestScore > 0) return best.text;
    return defaultResponse(persona);
  }

  // Stream text into a target element with a typewriter effect
  function streamInto(targetEl, text, { speed = 14, onDone } = {}) {
    targetEl.textContent = '';
    let i = 0;
    function tick() {
      if (i >= text.length) { if (onDone) onDone(); return; }
      // Append in small chunks for speed
      const chunk = text.slice(i, i + 3);
      targetEl.textContent += chunk;
      i += 3;
      setTimeout(tick, speed);
    }
    tick();
  }

  // Higher-level helper: append a user message + AI response with streaming
  // chatEl: element with .chat-messages
  function ask(chatEl, persona, userText, { onDone } = {}) {
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg';
    userMsg.innerHTML = `
      <div class="msg-avatar user">You</div>
      <div class="msg-body">
        <div class="msg-author">You</div>
        <div class="msg-content">${escapeHtml(userText)}</div>
      </div>
    `;
    chatEl.appendChild(userMsg);

    const aiMsg = document.createElement('div');
    aiMsg.className = 'chat-msg';
    aiMsg.innerHTML = `
      <div class="msg-avatar ai">AI</div>
      <div class="msg-body">
        <div class="msg-author">Curiosity AI</div>
        <div class="msg-content"><div class="typing-dots"><span></span><span></span><span></span></div></div>
      </div>
    `;
    chatEl.appendChild(aiMsg);
    chatEl.scrollTop = chatEl.scrollHeight;

    const responseText = pickResponse(persona, userText);
    const contentEl = aiMsg.querySelector('.msg-content');

    // brief "thinking" delay
    setTimeout(() => {
      streamInto(contentEl, responseText, {
        speed: 12,
        onDone: () => {
          // Re-render with markdown-ish formatting (just bold)
          contentEl.innerHTML = formatRichText(responseText);
          chatEl.scrollTop = chatEl.scrollHeight;
          if (onDone) onDone();
        },
      });
    }, 600 + rng(300, 800));
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function formatRichText(text) {
    // Very simple: **bold**, line breaks, bullets
    let html = escapeHtml(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  window.AI = {
    ask,
    pickResponse,
    streamInto,
    formatRichText,
  };
})();
