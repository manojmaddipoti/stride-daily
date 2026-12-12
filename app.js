(function () {
  const DATA = window.RECOMP_DATA;
  const STORAGE_KEY = 'stride_state_v4';

  const now = new Date();
  const todayRealIdx = now.getDay(); // 0=Sun..6=Sat
  const todayISO = now.toISOString().slice(0, 10);

  const mondayDate = new Date(now);
  const diffToMon = (todayRealIdx === 0 ? -6 : 1 - todayRealIdx);
  mondayDate.setDate(now.getDate() + diffToMon);

  const orderedDays = [1, 2, 3, 4, 5, 6, 0].map((dayIdx, offset) => {
    const dt = new Date(mondayDate);
    dt.setDate(mondayDate.getDate() + offset);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return {
      dayIdx,
      dateObj: dt,
      iso: `${y}-${m}-${d}`,
      dayNum: dt.getDate(),
      fullDate: dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.dailyHistory) parsed.dailyHistory = {};
        if (!parsed.mealOverrides) parsed.mealOverrides = {};
        return parsed;
      }
    } catch (e) {}
    return {
      checks: {},
      daySessions: {},
      completedSessions: {},
      activeSwaps: {},
      mealOverrides: {},    // d{dayIdx}_m{i} -> { name, kcal, p }
      customMeals: {},
      liftNotes: {},
      waterOz: {},
      habits: {},
      groceries: {},
      customGroceries: [],
      dailyHistory: {},     // YYYY-MM-DD -> full daily snapshot for monthly export
      goalLossPerWeek: 1.0,
      weekNum: 1,
      bodyLogs: [{ date: todayISO, weight: 203.0, waist: 38.0 }]
    };
  }

  let state = loadState();
  function snapshotDayToHistory(dayIdx) {
    try {
      const cal = orderedDays.find((c) => c.dayIdx === dayIdx);
      if (!cal) return;
      const dayObj = getDayData(dayIdx);
      const sess = getAssignedSession(dayIdx);
      const nut = calcNutrition(dayObj, sess);
      const prog = calcSessionItems(sess);
      const plannedChecked = [];
      const overriddenMeals = [];
      dayObj.meals.forEach((m, i) => {
        const ov = (state.mealOverrides || {})[`d${dayIdx}_m${i}`];
        if (state.checks[`d${dayIdx}_meal_${i}`]) {
          if (ov) {
            overriddenMeals.push({ slot: m.slot.split(' (')[0], name: ov.name, kcal: ov.kcal || 0, p: ov.p || 0 });
          } else {
            const isSwapped = !!state.activeSwaps[`d${dayIdx}_mswap_${i}`];
            plannedChecked.push(isSwapped ? m.swap : m.title);
          }
        }
      });
      const habitsDone = ['creatine', 'sleep', 'steps', 'clean'].filter((h) => !!state.habits[`d${dayIdx}_${h}`]);
      const sessLiftNotes = {};
      Object.keys(state.liftNotes || {}).forEach((k) => {
        if (k.startsWith(sess.id + '_') && state.liftNotes[k]) sessLiftNotes[k] = state.liftNotes[k];
      });
      if (!state.dailyHistory) state.dailyHistory = {};
      state.dailyHistory[cal.iso] = {
        date: cal.iso,
        dayName: dayObj.name,
        workoutBadge: sess.badge,
        workoutTitle: sess.title,
        workoutItemsDone: prog.done,
        workoutItemsTotal: prog.total,
        sessionCompleted: !!state.completedSessions[sess.id],
        targetKcal: nut.energy.targetKcal,
        eatenKcal: nut.eaten.kcal,
        eatenProtein: nut.eaten.p,
        waterOz: state.waterOz[`d${dayIdx}`] || 0,
        habits: habitsDone,
        plannedMealsChecked: plannedChecked,
        actualMealsLogged: [...overriddenMeals, ...(state.customMeals[dayIdx] || [])],
        liftNotes: sessLiftNotes
      };
    } catch (e) {}
  }

  function saveState(skipSnap) {
    if (!skipSnap) snapshotDayToHistory(activeDayIdx);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportMonthlyJSON() {
    snapshotDayToHistory(activeDayIdx);
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'Stride',
      profile: DATA.profile,
      goalLossPerWeek: state.goalLossPerWeek,
      weekNum: state.weekNum,
      bodyLogs: state.bodyLogs,
      dailyHistory: state.dailyHistory,
      liftNotes: state.liftNotes,
      fullStateBackup: state
    };
    triggerDownload(`stride-monthly-backup-${todayISO}.json`, JSON.stringify(payload, null, 2), 'application/json');
  }

  function exportMonthlyCSV() {
    snapshotDayToHistory(activeDayIdx);
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const bodyByDate = {};
    (state.bodyLogs || []).forEach((b) => { bodyByDate[b.date] = b; });
    const allDates = Array.from(new Set([...Object.keys(state.dailyHistory || {}), ...Object.keys(bodyByDate)])).sort();
    const header = [
      'Date', 'Day', 'Weight_lb', 'Waist_in', 'Workout', 'Workout_Done',
      'Target_Kcal', 'Eaten_Kcal', 'Eaten_Protein_g', 'Water_oz',
      'Habits', 'Planned_Meals_Checked', 'Actually_Ate_Entries', 'Lift_Notes'
    ];
    const rows = [header.join(',')];
    allDates.forEach((dt) => {
      const h = (state.dailyHistory || {})[dt] || {};
      const b = bodyByDate[dt] || {};
      const actualStr = (h.actualMealsLogged || [])
        .map((m) => `[${m.slot || 'Other'}] ${m.name}${m.kcal ? ` (${m.kcal} kcal, ${m.p || 0}g P)` : ''}`)
        .join(' | ');
      const liftStr = Object.values(h.liftNotes || {}).join(' | ');
      rows.push([
        esc(dt),
        esc(h.dayName || ''),
        esc(b.weight ?? ''),
        esc(b.waist ?? ''),
        esc(h.workoutBadge ? `${h.workoutBadge}: ${h.workoutTitle}` : ''),
        esc(h.workoutItemsTotal ? `${h.workoutItemsDone}/${h.workoutItemsTotal}` : ''),
        esc(h.targetKcal ?? ''),
        esc(h.eatenKcal ?? ''),
        esc(h.eatenProtein ?? ''),
        esc(h.waterOz ?? ''),
        esc((h.habits || []).join('; ')),
        esc((h.plannedMealsChecked || []).join(' | ')),
        esc(actualStr),
        esc(liftStr)
      ].join(','));
    });
    triggerDownload(`stride-monthly-summary-${todayISO}.csv`, rows.join('\n'), 'text/csv;charset=utf-8;');
  }

  let activeDayIdx = todayRealIdx;
  let activeTab = 'today';
  let moreSection = 'grocery';
  let openVideos = {};
  let expandedTodayBlocks = {};
  let openMealEditors = {}; // key: d{dayIdx}_m{i} -> true only when user clicks "Ate something else"
  let showExtraSnackBox = false;
  let videoFilter = 'All';
  let videoSearch = '';

  // Inline Quick Rest Timer (60s / 90s / 120s) on Train tab
  let restTimer = { secLeft: 0, intervalId: null };

  // Main WOD Clock
  let timer = {
    mode: 'amrap',
    minutes: 14,
    running: false,
    phase: 'idle',
    secLeft: 14 * 60,
    elapsed: 0,
    round: 1,
    intervalId: null
  };

  function beep(freq = 880, ms = 130) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.value = 0.14;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, ms);
    } catch (e) {}
  }

  function startQuickRest(seconds) {
    clearInterval(restTimer.intervalId);
    if (seconds <= 0) {
      restTimer.secLeft = 0;
      render();
      return;
    }
    restTimer.secLeft = seconds;
    beep(740, 90);
    render();
    restTimer.intervalId = setInterval(() => {
      restTimer.secLeft -= 1;
      if (restTimer.secLeft <= 3 && restTimer.secLeft > 0) beep(700, 80);
      if (restTimer.secLeft <= 0) {
        clearInterval(restTimer.intervalId);
        restTimer.secLeft = 0;
        beep(1120, 260);
      }
      const el = document.getElementById('restCountdownDisplay');
      if (el) el.textContent = restTimer.secLeft > 0 ? formatMMSS(restTimer.secLeft) : 'Ready';
      else if (restTimer.secLeft === 0) render();
    }, 1000);
  }

  function getDayData(idx) {
    return DATA.days.find((d) => d.dayIndex === idx) || DATA.days[1];
  }

  function getSessionById(id) {
    return DATA.sessions.find((s) => s.id === id) || DATA.sessions[0];
  }

  function getAssignedSession(dayIdx) {
    const d = getDayData(dayIdx);
    return getSessionById(state.daySessions[dayIdx] || d.defaultSessionId);
  }

  function setTimerPresetForSession(sess) {
    if (timer.running) return;
    const p = sess.timerPreset || { mode: 'amrap', minutes: 14 };
    timer.mode = p.mode;
    timer.minutes = p.minutes;
    resetTimerClock();
  }

  function resetTimerClock() {
    clearInterval(timer.intervalId);
    timer.running = false;
    timer.phase = 'idle';
    timer.elapsed = 0;
    timer.round = 1;
    if (timer.mode === 'amrap' || timer.mode === 'fortime') timer.secLeft = timer.minutes * 60;
    else if (timer.mode === 'emom') timer.secLeft = 60;
    else timer.secLeft = 20;
    syncHeaderTimer();
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function getClockStrings() {
    if (timer.phase === 'countdown') return { clock: '00:0' + timer.countdown, status: 'GET READY...' };
    if (timer.phase === 'done') return { clock: 'DONE', status: 'SESSION COMPLETE' };
    if (timer.mode === 'amrap') return { clock: formatMMSS(timer.secLeft), status: `AMRAP · ${timer.minutes} min countdown` };
    if (timer.mode === 'fortime') return { clock: formatMMSS(timer.elapsed), status: `FOR TIME · ${timer.minutes}:00 cap` };
    if (timer.mode === 'emom') return { clock: formatMMSS(timer.secLeft), status: `EMOM · Min ${timer.round} of ${timer.minutes}` };
    return { clock: formatMMSS(timer.secLeft), status: `TABATA · Round ${timer.round}/8 (${timer.phase === 'rest' ? 'Rest 10s' : 'Work 20s'})` };
  }

  function syncHeaderTimer() {
    const btn = document.getElementById('openTimerBtn');
    const lbl = document.getElementById('headerTimerLabel');
    if (!btn || !lbl) return;
    if (timer.running) {
      btn.classList.add('running');
      lbl.textContent = getClockStrings().clock;
    } else {
      btn.classList.remove('running');
      lbl.textContent = 'Timer';
    }
  }

  function toggleTimer() {
    if (timer.running) {
      clearInterval(timer.intervalId);
      timer.running = false;
      syncHeaderTimer();
      renderTimerSheet();
      return;
    }
    if (timer.phase === 'idle' || timer.phase === 'done') {
      timer.phase = 'countdown';
      timer.countdown = 3;
      beep(660, 110);
    }
    timer.running = true;
    timer.intervalId = setInterval(() => {
      if (timer.phase === 'countdown') {
        timer.countdown -= 1;
        if (timer.countdown > 0) beep(660, 110);
        else { beep(1120, 240); timer.phase = 'work'; }
      } else if (timer.mode === 'amrap') {
        timer.secLeft -= 1;
        if (timer.secLeft <= 3 && timer.secLeft > 0) beep(700, 90);
        if (timer.secLeft <= 0) { beep(1200, 360); resetTimerClock(); timer.phase = 'done'; }
      } else if (timer.mode === 'fortime') {
        timer.elapsed += 1;
        if (timer.elapsed >= timer.minutes * 60) {
          beep(1200, 360);
          clearInterval(timer.intervalId);
          timer.running = false;
          timer.phase = 'done';
        }
      } else if (timer.mode === 'emom') {
        timer.secLeft -= 1;
        if (timer.secLeft <= 3 && timer.secLeft > 0) beep(700, 90);
        if (timer.secLeft <= 0) {
          if (timer.round >= timer.minutes) { beep(1200, 360); resetTimerClock(); timer.phase = 'done'; }
          else { timer.round += 1; timer.secLeft = 60; beep(1080, 200); }
        }
      } else {
        timer.secLeft -= 1;
        if (timer.secLeft <= 0) {
          if (timer.phase === 'work') { timer.phase = 'rest'; timer.secLeft = 10; beep(520, 180); }
          else if (timer.round >= 8) { beep(1200, 360); resetTimerClock(); timer.phase = 'done'; }
          else { timer.round += 1; timer.phase = 'work'; timer.secLeft = 20; beep(1080, 200); }
        }
      }
      syncHeaderTimer();
      const c = document.getElementById('modalClockVal');
      const s = document.getElementById('modalClockStatus');
      if (c && s) {
        const info = getClockStrings();
        c.textContent = info.clock;
        s.textContent = info.status;
      }
    }, 1000);
    syncHeaderTimer();
    renderTimerSheet();
  }

  // Exact Calorie & 1.0 lb/week Recomposition Math
  function calcEnergyTargets(sess) {
    const isRec = sess.category === 'ruck';
    const tdee = isRec ? 2650 : 2850; // 36yo, 6'2", 203 lb + 3 WODs + 3 Runs + 1 Ruck
    const rate = Number(state.goalLossPerWeek) || 1.0; // lb/week
    const dailyDeficit = Math.round(rate * 500); // 3,500 kcal/lb / 7 days = 500 kcal/day per 1 lb/wk
    const targetKcal = Math.max(1850, tdee - dailyDeficit);
    const protein = 200;
    const fat = isRec ? 70 : 68;
    const carbs = Math.max(100, Math.round((targetKcal - protein * 4 - fat * 9) / 4));
    return { tdee, rate, dailyDeficit, targetKcal, protein, carbs, fat, isRec };
  }

  function calcNutrition(dayObj, sess) {
    const energy = calcEnergyTargets(sess);
    let eaten = { kcal: 0, p: 0, c: 0, f: 0, count: 0 };
    dayObj.meals.forEach((m, i) => {
      if (state.checks[`d${dayObj.dayIndex}_meal_${i}`]) {
        const ov = (state.mealOverrides || {})[`d${dayObj.dayIndex}_m${i}`];
        if (ov) {
          eaten.kcal += Number(ov.kcal) || 0;
          eaten.p += Number(ov.p) || 0;
        } else {
          eaten.kcal += m.macros.kcal;
          eaten.p += m.macros.p;
          eaten.c += m.macros.c;
          eaten.f += m.macros.f;
        }
        eaten.count += 1;
      }
    });
    const extras = state.customMeals[dayObj.dayIndex] || [];
    extras.forEach((ex) => {
      eaten.kcal += Number(ex.kcal) || 0;
      eaten.p += Number(ex.p) || 0;
    });
    const remainingKcal = energy.targetKcal - eaten.kcal;
    return { energy, eaten, extras, remainingKcal };
  }

  function calcSessionItems(sess) {
    let total = 0, done = 0;
    sess.workoutBlocks.forEach((b, bi) => {
      b.items.forEach((_, ii) => {
        total += 1;
        if (state.checks[`sess_${sess.id}_ex_${bi}_${ii}`]) done += 1;
      });
    });
    return { total, done };
  }

  function calcGroceryCounts() {
    let total = 0, left = 0;
    DATA.groceryList.forEach((cat, ci) => {
      cat.items.forEach((_, gi) => {
        total += 1;
        if (!state.groceries[`g_${ci}_${gi}`]) left += 1;
      });
    });
    (state.customGroceries || []).forEach((cg) => {
      total += 1;
      if (!cg.done) left += 1;
    });
    return { total, left };
  }

  function calcWeeklyQuota() {
    const counts = { wod: 0, run: 0, ruck: 0 };
    DATA.sessions.forEach((s) => {
      const p = calcSessionItems(s);
      if (state.completedSessions[s.id] || (p.total > 0 && p.done === p.total)) counts[s.category] += 1;
    });
    return counts;
  }

  function checkSvg() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  }

  function mealIconSvg(idx) {
    const styles = [
      { cls: 'ico-amber', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M3 18h18"/></svg>` },
      { cls: 'ico-lavender', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8l-1 10a4 4 0 0 1-6 0L8 2Z"/><path d="M12 14v8"/><path d="M8 22h8"/></svg>` },
      { cls: 'ico-green', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M12 3v4"/><path d="M8 5l1 2"/><path d="M16 5l-1 2"/></svg>` },
      { cls: 'ico-sky', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.7 1.3 3 3 3h1v10"/><path d="M7 2v7"/><path d="M11 2v7c0 1.7-1.3 3-3 3"/><path d="M18 2v20"/><path d="M18 2c2 0 3 2 3 5s-1 5-3 5"/></svg>` },
      { cls: 'ico-amber', svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>` }
    ];
    const s = styles[idx % styles.length];
    return `<div class="meal-badge-ico ${s.cls}">${s.svg}</div>`;
  }

  function renderDateHeader() {
    const activeCal = orderedDays.find((c) => c.dayIdx === activeDayIdx) || orderedDays[0];
    return `
      <div class="date-bar">
        <div class="date-heading">${activeCal.fullDate}</div>
        <div class="date-nav">
          <button type="button" id="prevDayBtn" aria-label="Previous day">‹</button>
          <button type="button" class="today-jump" id="jumpTodayBtn">Today</button>
          <button type="button" id="nextDayBtn" aria-label="Next day">›</button>
        </div>
      </div>
      <div class="week-strip">
        ${orderedDays
          .map((c) => {
            const d = getDayData(c.dayIdx);
            const sess = getAssignedSession(c.dayIdx);
            const active = c.dayIdx === activeDayIdx;
            return `
              <button type="button" class="cal-day dot-${sess.category} ${active ? 'active' : ''}" data-day="${c.dayIdx}">
                <span class="cal-dow">${d.short}</span>
                <span class="cal-num">${c.dayNum}</span>
                <span class="cal-dot"></span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderHeroArt() {
    return `
      <svg class="hero-art" viewBox="0 0 340 120" preserveAspectRatio="xMaxYMid slice" fill="none" aria-hidden="true">
        <circle cx="268" cy="24" r="24" fill="#f3df9b" opacity="0.88"/>
        <circle cx="268" cy="24" r="38" fill="#f3df9b" opacity="0.18"/>
        <path d="M40 120 L132 48 L192 86 L256 36 L340 94 L340 120 Z" fill="#1e5e41" opacity="0.72"/>
        <path d="M98 120 L176 58 L244 96 L306 54 L340 82 L340 120 Z" fill="#164933"/>
        <path d="M168 120 C196 106, 212 96, 232 90 C252 84, 266 76, 286 78 C264 86, 250 94, 240 104 C232 112, 224 117, 218 120 Z" fill="#dce9bd" opacity="0.82"/>
        <path d="M298 120 L306 94 L314 120 Z M314 120 L321 98 L328 120 Z M136 120 L143 96 L150 120 Z" fill="#0d2f20"/>
      </svg>
    `;
  }

  function renderActualFoodBox(dayObj, nut) {
    const loggedHtml = nut.extras
      .map(
        (ex, idx) => `
        <div class="ate-logged-item">
          <div style="min-width:0">
            <div class="ate-slot-tag">${ex.slot || 'Actually Ate'}</div>
            <div class="row-title" style="font-size:0.86rem">${ex.name}</div>
            <div class="row-meta">${ex.kcal ? `${ex.kcal} kcal` : 'No kcal entered'}${ex.p ? ` · ${ex.p} g protein` : ''}</div>
          </div>
          <button type="button" class="del-btn" data-delextra="${idx}" aria-label="Remove logged food">Remove</button>
        </div>
      `
      )
      .join('');

    const presets = [
      { label: '+ Ascent Whey (120 kcal)', slot: 'Snack', name: '1 scoop Ascent Whey', kcal: 120, p: 25 },
      { label: '+ 2 Boiled Eggs (140 kcal)', slot: 'Breakfast', name: '2 Whole Eggs', kcal: 140, p: 12 },
      { label: '+ Chicken & Rice (550 kcal)', slot: 'Lunch', name: 'Chicken & Basmati Rice Bowl', kcal: 550, p: 45 },
      { label: '+ Coffee w/ Milk (80 kcal)', slot: 'Snack', name: 'Coffee with Milk', kcal: 80, p: 4 }
    ];

    return `
      <div class="ate-box">
        <div class="ate-box-title">
          <span>What I actually ate (skipped / other)</span>
          ${nut.extras.length ? `<span style="font-weight:600;color:var(--ink-muted)">${nut.extras.length} logged</span>` : ''}
        </div>
        ${loggedHtml}
        <input type="text" id="extraName" class="field" placeholder="Type what you really ate (e.g. 2 dosas + egg curry, Chipotle bowl...)" />
        <div class="ate-form-row three">
          <select id="extraSlot" class="field" aria-label="Meal slot">
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch" selected>Lunch</option>
            <option value="Snack">Snack</option>
            <option value="Dinner">Dinner</option>
            <option value="Other">Other</option>
          </select>
          <input type="number" id="extraKcal" class="field" placeholder="kcal (opt)" />
          <input type="number" id="extraPro" class="field" placeholder="Pro g (opt)" />
          <button type="button" class="btn-forest" id="addExtraBtn">Add</button>
        </div>
        <div class="quick-chips">
          ${presets
            .map(
              (pr, pi) =>
                `<button type="button" class="quick-chip" data-presetfood="${pi}">${pr.label}</button>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderInlineMealEditor(dayIdx, mealIdx, existingOv) {
    const key = `d${dayIdx}_m${mealIdx}`;
    const nameVal = (existingOv?.name || '').replace(/"/g, '&quot;');
    const kcalVal = existingOv?.kcal ? existingOv.kcal : '';
    const pVal = existingOv?.p ? existingOv.p : '';
    return `
      <div class="ate-box" style="margin-top:9px;padding-top:9px" data-stopcheck="1">
        <input type="text" class="field" id="ov_name_${key}" placeholder="What did you actually eat? (e.g. 2 dosas + egg curry)" value="${nameVal}" />
        <div class="ate-form-row" style="grid-template-columns:1fr 1fr auto auto;margin-top:6px">
          <input type="number" class="field" id="ov_kcal_${key}" placeholder="kcal (opt)" value="${kcalVal}" />
          <input type="number" class="field" id="ov_p_${key}" placeholder="Pro g (opt)" value="${pVal}" />
          <button type="button" class="btn-forest" data-saveov="${key}" data-ovday="${dayIdx}" data-ovidx="${mealIdx}">Save</button>
          <button type="button" class="btn-soft" data-closeov="${key}">Cancel</button>
        </div>
      </div>
    `;
  }

  function renderTodayTab(dayObj, sess) {
    const nut = calcNutrition(dayObj, sess);
    const groc = calcGroceryCounts();
    const e = nut.energy;

    const blockCount = sess.workoutBlocks.length;
    let blocksDone = 0;
    const workoutSummaryRows = sess.workoutBlocks
      .map((block, bi) => {
        const allExDone = block.items.every((_, ii) => !!state.checks[`sess_${sess.id}_ex_${bi}_${ii}`]);
        if (allExDone) blocksDone += 1;
        const expanded = !!expandedTodayBlocks[`${sess.id}_${bi}`];
        const firstNote = block.items.map((it) => it.name).join(' · ');
        const detailHtml = expanded
          ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed #e6eae1;display:flex;flex-direction:column;gap:6px">
              ${block.items
                .map((it) => {
                  const vid = it.videoKey ? DATA.videos[it.videoKey] : null;
                  return `<div style="font-size:0.78rem;color:var(--ink-muted)">
                    <strong style="color:var(--ink)">${it.name}</strong> (${it.sets}) — ${it.note}
                    ${vid ? ` <a href="https://www.youtube.com/watch?v=${vid.id}" target="_blank" rel="noopener" style="color:var(--forest-mid);font-weight:700">Demo ↗</a>` : ''}
                  </div>`;
                })
                .join('')}
            </div>`
          : '';
        return `
          <div class="check-row ${allExDone ? 'done' : ''}" style="align-items:flex-start">
            <div class="row-left" data-expandblock="${sess.id}_${bi}">
              <div style="flex:1">
                <div class="row-title">${block.type} <span style="font-size:0.72rem;font-weight:600;color:var(--ink-subtle)">${expanded ? '▴' : '▾'}</span></div>
                <div class="row-sub">${firstNote}</div>
                ${detailHtml}
              </div>
            </div>
            <button type="button" class="radio-check" data-toggleblock="${bi}" aria-label="Toggle ${block.type}">${checkSvg()}</button>
          </div>
        `;
      })
      .join('');

    const totalChecklist = blockCount + dayObj.meals.length;
    const doneChecklist = blocksDone + nut.eaten.count;
    const pctDone = Math.round((doneChecklist / Math.max(1, totalChecklist)) * 100);

    const mealRows = dayObj.meals
      .map((m, i) => {
        const k = `d${dayObj.dayIndex}_meal_${i}`;
        const swapKey = `d${dayObj.dayIndex}_mswap_${i}`;
        const ovKey = `d${dayObj.dayIndex}_m${i}`;
        const ov = (state.mealOverrides || {})[ovKey];
        const isEditing = !!openMealEditors[ovKey];
        const isSwapped = !!state.activeSwaps[swapKey];
        const done = !!state.checks[k];
        const shortSlot = m.slot.split(' (')[0];
        const displayTitle = ov ? ov.name : isSwapped ? m.swap : m.title;
        const metaLine = ov
          ? `${shortSlot} · Actually ate${ov.kcal ? ` · ${ov.kcal} kcal` : ''}${ov.p ? ` · ${ov.p} g protein` : ''}`
          : `${shortSlot} · ${m.macros.kcal} kcal · ${m.macros.p} g protein${isSwapped ? ' · Swapped' : ''}`;
        return `
          <div class="check-row ${done ? 'done' : ''}" style="align-items:flex-start">
            <div class="row-left">
              ${mealIconSvg(i)}
              <div style="flex:1">
                <div data-check="${k}">
                  <div class="row-meta">${metaLine}</div>
                  <div class="row-title">${displayTitle}</div>
                </div>
                <div class="inline-actions" style="margin-top:5px">
                  <button type="button" class="mini-pill" data-openov="${ovKey}">${ov ? '✎ Edit what I ate' : '✎ Ate something else'}</button>
                  ${ov ? `<button type="button" class="mini-pill" data-clearov="${ovKey}">↩ Restore plan</button>` : ''}
                </div>
                ${isEditing ? renderInlineMealEditor(dayObj.dayIndex, i, ov) : ''}
              </div>
            </div>
            <button type="button" class="radio-check" data-check="${k}" aria-label="Toggle meal">${checkSvg()}</button>
          </div>
        `;
      })
      .join('');

    const kcalPct = Math.min(100, Math.round((nut.eaten.kcal / e.targetKcal) * 100));
    const proPct = Math.min(100, Math.round((nut.eaten.p / e.protein) * 100));
    const water = state.waterOz[`d${dayObj.dayIndex}`] || 0;
    const habits = [
      { id: 'creatine', label: '5g Creatine' },
      { id: 'sleep', label: '7.5h+ Sleep' },
      { id: 'steps', label: '8k+ Steps' },
      { id: 'clean', label: 'No Alcohol / Soda' }
    ];

    return `
      ${renderDateHeader()}

      <section class="hero-banner">
        <div class="hero-content">
          <div class="hero-kicker">Week ${state.weekNum || 1} of 12 · ${sess.badge}</div>
          <h1 class="hero-title">Today's checklist</h1>
          <div class="hero-progress">
            <div class="hero-bar-track"><div class="hero-bar-fill" style="width:${pctDone}%"></div></div>
            <span class="hero-count">${doneChecklist} / ${totalChecklist} done</span>
          </div>
        </div>
        ${renderHeroArt()}
      </section>

      <section class="pace-strip" data-goto="progress" style="cursor:pointer" title="Tap to adjust your weekly fat-loss pace">
        <div>
          <div class="pace-val">${e.targetKcal.toLocaleString()} kcal</div>
          <div class="pace-lbl">Daily Eat Target</div>
        </div>
        <div>
          <div class="pace-val">-${e.dailyDeficit} kcal</div>
          <div class="pace-lbl">Daily Deficit (Burn ~${e.tdee})</div>
        </div>
        <div>
          <div class="pace-val">${e.rate.toFixed(1)} lb / wk</div>
          <div class="pace-lbl">Target Fat Loss ▸</div>
        </div>
      </section>

      <button type="button" class="grocery-strip" id="openGroceryBanner">
        <div class="grocery-left">
          <div class="grocery-ico">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 11 4-7"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8c.9 0 1.8-.7 2-1.6l1.7-7.4"/></svg>
          </div>
          <div>
            <div class="grocery-title">Grocery list</div>
            <div class="grocery-sub">Indian & Mediterranean weekly staples</div>
          </div>
        </div>
        <div class="grocery-count">${groc.left} of ${groc.total} left</div>
      </button>

      <div class="two-col">
        <div class="col-stack">
          <section class="card">
            <div class="card-head">
              <h2 class="card-title">${sess.badge}</h2>
              <button type="button" class="text-link" data-goto="train">Full workout</button>
            </div>
            <div style="font-size:0.8rem;color:var(--ink-muted);margin:-6px 0 8px">${sess.title} · Tap any step for details</div>
            <div class="row-list">${workoutSummaryRows}</div>
            <div class="card-footer-actions">
              <button type="button" class="subtle-btn" id="inlineSwapBtn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>
                Swap day
              </button>
              <button type="button" class="subtle-btn" data-goto="progress">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                Log progress
              </button>
            </div>
          </section>
        </div>

        <div class="col-stack">
          <section class="card">
            <div class="card-head">
              <h2 class="card-title">Meals</h2>
              <button type="button" class="text-link" data-goto="meals">Recipes & swaps</button>
            </div>
            <div class="row-list">${mealRows}</div>
            <div class="macro-summary">
              <div>
                <div class="macro-big">${nut.eaten.kcal}</div>
                <div class="macro-cap">of ${e.targetKcal} kcal</div>
                <div class="prog-track"><div class="prog-fill amber" style="width:${kcalPct}%"></div></div>
              </div>
              <div>
                <div class="macro-big">${nut.eaten.p} g</div>
                <div class="macro-cap">of ${e.protein} g protein</div>
                <div class="prog-track"><div class="prog-fill" style="width:${proPct}%"></div></div>
              </div>
              <div>
                <div class="macro-big">${nut.remainingKcal >= 0 ? nut.remainingKcal : '+' + Math.abs(nut.remainingKcal)}</div>
                <div class="macro-cap">${nut.remainingKcal >= 0 ? 'kcal left' : 'kcal over'}</div>
                <div class="prog-track"><div class="prog-fill sky" style="width:${Math.min(100, Math.round((nut.eaten.count / dayObj.meals.length) * 100))}%"></div></div>
              </div>
            </div>
          </section>

          <section class="card">
            <div class="card-head" style="margin-bottom:6px">
              <h2 class="card-title">Recovery</h2>
              <span style="font-size:0.78rem;color:var(--ink-muted);font-weight:600">${water} / 112 oz water</span>
            </div>
            <div class="recovery-row">
              <div>
                <div class="row-title">Hydration</div>
                <div class="row-sub">Add electrolytes before runs or rucks</div>
              </div>
              <div class="water-btns">
                <button type="button" class="btn-soft" data-action="water-sub">-16</button>
                <button type="button" class="btn-forest" data-action="water-add">+16 oz</button>
              </div>
            </div>
            <div class="habit-pills">
              ${habits
                .map((h) => {
                  const k = `d${dayObj.dayIndex}_${h.id}`;
                  const on = !!state.habits[k];
                  return `<button type="button" class="habit-pill ${on ? 'on' : ''}" data-habit="${k}">${on ? '✓ ' : ''}${h.label}</button>`;
                })
                .join('')}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function renderTrainTab(dayObj, sess) {
    const q = calcWeeklyQuota();
    const isSessDone = !!state.completedSessions[sess.id];

    const blocksHtml = sess.workoutBlocks
      .map((block, bi) => {
        const itemsHtml = block.items
          .map((item, ii) => {
            const ck = `sess_${sess.id}_ex_${bi}_${ii}`;
            const done = !!state.checks[ck];
            const vid = item.videoKey ? DATA.videos[item.videoKey] : null;
            const vk = `${sess.id}_${bi}_${ii}`;
            const isOpen = !!openVideos[vk];
            const savedNote = state.liftNotes[vk] || '';
            const showLogger = bi === 1 || bi === 2; // Strength & WOD / Run logging
            return `
              <div class="check-row ${done ? 'done' : ''}" style="align-items:flex-start">
                <div class="row-left" style="flex-direction:column;gap:2px">
                  <div style="width:100%" data-check="${ck}">
                    <div class="row-meta">${item.sets}</div>
                    <div class="row-title">${item.name}</div>
                    <div class="row-sub">${item.note}</div>
                  </div>
                  ${
                    showLogger
                      ? `<div class="lift-log-row" style="width:100%">
                          <input type="text" class="lift-input" data-liftnote="${vk}" placeholder="Log weight / pace / score (e.g. 155 lb or 5 rds)" value="${savedNote.replace(/"/g, '&quot;')}" />
                        </div>`
                      : ''
                  }
                  ${
                    vid
                      ? `<div class="inline-actions">
                          <button type="button" class="mini-pill" data-vidtoggle="${vk}">${isOpen ? 'Hide demo' : '▶ Watch CrossFit demo'}</button>
                          <a class="mini-pill" href="https://www.youtube.com/watch?v=${vid.id}" target="_blank" rel="noopener">YouTube ↗</a>
                        </div>`
                      : ''
                  }
                  ${
                    vid && isOpen
                      ? `<div class="video-frame" style="width:100%"><iframe src="https://www.youtube-nocookie.com/embed/${vid.id}?rel=0" title="${vid.title}" allowfullscreen></iframe></div>`
                      : ''
                  }
                </div>
                <button type="button" class="radio-check" data-check="${ck}" aria-label="Complete exercise">${checkSvg()}</button>
              </div>
            `;
          })
          .join('');
        return `
          <section class="card">
            <div class="card-head"><h3 class="card-title">${block.type}</h3></div>
            <div class="row-list">${itemsHtml}</div>
          </section>
        `;
      })
      .join('');

    return `
      ${renderDateHeader()}

      <section class="card" style="margin-bottom:14px">
        <div class="card-head">
          <div>
            <div class="row-meta">${sess.badge} · ${sess.weatherHint} · ${sess.duration}</div>
            <h2 class="card-title">${sess.title}</h2>
          </div>
        </div>
        <div class="quota-row">
          <div class="quota-box ${q.wod >= 3 ? 'done' : ''}"><div class="quota-val">${q.wod}/3</div><div class="quota-lbl">Gym WODs</div></div>
          <div class="quota-box ${q.run >= 3 ? 'done' : ''}"><div class="quota-val">${q.run}/3</div><div class="quota-lbl">Outdoor Runs</div></div>
          <div class="quota-box ${q.ruck >= 1 ? 'done' : ''}"><div class="quota-val">${q.ruck}/1</div><div class="quota-lbl">45 lb Ruck</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn-soft" id="trainSwapBtn">Swap for weather / mood</button>
          <button type="button" class="btn-forest" id="trainMarkDoneBtn">${isSessDone ? '✓ Logged this week' : 'Mark session complete'}</button>
          <button type="button" class="btn-soft" id="trainOpenTimerBtn">Open WOD Clock</button>
        </div>

        <div class="rest-bar">
          <span style="font-size:0.78rem;font-weight:700;color:var(--ink)">Rest Timer: <strong id="restCountdownDisplay" style="color:var(--forest)">${restTimer.secLeft > 0 ? formatMMSS(restTimer.secLeft) : 'Ready'}</strong></span>
          <div style="display:flex;gap:5px">
            <button type="button" class="rest-pill" data-rest="60">60s</button>
            <button type="button" class="rest-pill" data-rest="90">90s</button>
            <button type="button" class="rest-pill" data-rest="120">2:00</button>
            ${restTimer.secLeft > 0 ? `<button type="button" class="rest-pill" data-rest="0">Stop</button>` : ''}
          </div>
        </div>
      </section>

      <div class="col-stack">${blocksHtml}</div>
    `;
  }

  function renderMealsTab(dayObj, sess) {
    const nut = calcNutrition(dayObj, sess);
    const e = nut.energy;

    const mealCards = dayObj.meals
      .map((m, i) => {
        const ck = `d${dayObj.dayIndex}_meal_${i}`;
        const swapKey = `d${dayObj.dayIndex}_mswap_${i}`;
        const ovKey = `d${dayObj.dayIndex}_m${i}`;
        const ov = (state.mealOverrides || {})[ovKey];
        const isEditing = !!openMealEditors[ovKey];
        const done = !!state.checks[ck];
        const isSwapped = !!state.activeSwaps[swapKey];
        const macroPill = ov
          ? `${ov.p ? ov.p + 'g P · ' : ''}${ov.kcal ? ov.kcal + ' kcal' : 'Custom meal logged'}`
          : `${m.macros.p}g P · ${m.macros.kcal} kcal · ${m.macros.c}g C · ${m.macros.f}g F`;
        return `
          <div class="check-row ${done ? 'done' : ''}" style="align-items:flex-start">
            <div class="row-left">
              ${mealIconSvg(i)}
              <div style="flex:1">
                <div class="row-meta">${m.slot} · ${ov ? 'Actually Ate' : isSwapped ? 'Swapped Option' : m.cuisine}</div>
                <div class="row-title">${ov ? ov.name : isSwapped ? m.swap : m.title}</div>
                <div class="row-sub">${ov ? 'Replaced suggested meal (' + m.title + ').' : isSwapped ? 'Same target protein & calories as primary meal (' + m.title + ').' : m.details}</div>
                <div class="inline-actions">
                  <span class="mini-pill" style="cursor:default">${macroPill}</span>
                  ${!ov ? `<button type="button" class="mini-pill" data-swaptoggle="${swapKey}">${isSwapped ? '↩ Back to primary' : '⇄ Swap Indian ↔ Med'}</button>` : ''}
                  <button type="button" class="mini-pill" data-openov="${ovKey}">${ov ? '✎ Edit' : '✎ Ate something else'}</button>
                  ${ov ? `<button type="button" class="mini-pill" data-clearov="${ovKey}">↩ Restore plan</button>` : ''}
                </div>
                ${isEditing ? renderInlineMealEditor(dayObj.dayIndex, i, ov) : ''}
              </div>
            </div>
            <button type="button" class="radio-check" data-check="${ck}" aria-label="Toggle meal">${checkSvg()}</button>
          </div>
        `;
      })
      .join('');

    const extrasHtml = nut.extras
      .map(
        (ex, idx) => `
        <div class="recovery-row" style="padding:8px 0">
          <div>
            <div class="row-title" style="font-size:0.85rem">${ex.name}</div>
            <div class="row-meta">${ex.kcal} kcal · ${ex.p} g protein</div>
          </div>
          <button type="button" class="del-btn" data-delextra="${idx}">Remove</button>
        </div>
      `
      )
      .join('');

    const shakesHtml = DATA.vitamixShakes
      .map(
        (s) => `
        <div class="check-row" style="cursor:default;align-items:flex-start">
          <div class="row-left">
            ${mealIconSvg(1)}
            <div style="flex:1">
              <div class="row-meta">${s.timing} · ${s.macros.p}g protein · ${s.macros.kcal} kcal</div>
              <div class="row-title">${s.name}</div>
              <ul style="margin:6px 0 6px;padding-left:16px;font-size:0.8rem;color:var(--ink-muted)">
                ${s.ingredients.map((ing) => `<li>${ing}</li>`).join('')}
              </ul>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <div class="row-meta" style="color:var(--forest-mid);font-weight:600">${s.blend}</div>
                <button type="button" class="mini-pill" data-logshake="${s.id}">+ Log shake today</button>
              </div>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    return `
      ${renderDateHeader()}

      <section class="card" style="margin-bottom:14px">
        <div class="card-head">
          <div>
            <h2 class="card-title">${dayObj.name} meals</h2>
            <div class="row-meta">Daily burn ~${e.tdee} kcal · Target ${e.targetKcal} kcal (-${e.dailyDeficit} deficit = ${e.rate.toFixed(1)} lb/wk loss)</div>
          </div>
        </div>
        <div class="macro-summary" style="border-top:0;margin-top:0;padding-top:4px;padding-bottom:12px;border-bottom:1px solid #f0f2ec">
          <div><div class="macro-big">${nut.eaten.kcal}</div><div class="macro-cap">of ${e.targetKcal} kcal</div></div>
          <div><div class="macro-big">${nut.eaten.p} g</div><div class="macro-cap">of ${e.protein} g protein</div></div>
          <div><div class="macro-big">${nut.remainingKcal >= 0 ? nut.remainingKcal : '+' + Math.abs(nut.remainingKcal)}</div><div class="macro-cap">${nut.remainingKcal >= 0 ? 'kcal remaining' : 'kcal over'}</div></div>
        </div>
        <div class="row-list">${mealCards}</div>
      </section>

      <section class="card" style="margin-bottom:14px">
        <div class="card-head" style="margin-bottom:${showExtraSnackBox || nut.extras.length ? '6px' : '0'}">
          <h2 class="card-title">Extra snack or drink${nut.extras.length ? ` (${nut.extras.length})` : ''}</h2>
          <button type="button" class="mini-pill" id="toggleExtraBoxBtn">${showExtraSnackBox ? 'Hide' : '+ Add extra'}</button>
        </div>
        ${showExtraSnackBox || nut.extras.length ? renderActualFoodBox(dayObj, nut) : ''}
      </section>

      <section class="card">
        <div class="card-head"><h2 class="card-title">Vitamix 5200 + Ascent Whey recipes</h2></div>
        <div class="row-list">${shakesHtml}</div>
      </section>
    `;
  }

  function renderWeightChartSVG(logs, ratePerWeek) {
    const startW = 203;
    const weeks = 12;
    const endTarget = Math.max(175, +(startW - ratePerWeek * weeks).toFixed(1));
    const minW = Math.floor(Math.min(endTarget, ...logs.map((l) => l.weight)) - 2);
    const maxW = Math.ceil(Math.max(startW, ...logs.map((l) => l.weight)) + 2);
    const W = 440, H = 165, padL = 36, padR = 16, padT = 16, padB = 26;
    const xOf = (wk) => padL + (wk / weeks) * (W - padL - padR);
    const yOf = (wt) => padT + ((maxW - wt) / Math.max(1, maxW - minW)) * (H - padT - padB);

    const t0 = new Date(logs[0]?.date || todayISO).getTime();
    const pts = logs.map((l, idx) => {
      const wk = Math.min(weeks, Math.max(0, (new Date(l.date).getTime() - t0) / (7 * 86400000)));
      return { x: xOf(logs.length === 1 ? 0 : wk || idx), y: yOf(l.weight), w: l.weight };
    });

    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const gridYs = [maxW, Math.round((maxW + minW) / 2), minW];

    return `
      <div class="chart-box">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="12 week weight trajectory">
          ${gridYs
            .map(
              (gy) => `
              <line x1="${padL}" y1="${yOf(gy)}" x2="${W - padR}" y2="${yOf(gy)}" stroke="#dde4d9" stroke-width="1" />
              <text x="${padL - 6}" y="${yOf(gy) + 4}" text-anchor="end" font-size="10" fill="#66756b">${gy}</text>
            `
            )
            .join('')}
          <!-- Target pace dashed line -->
          <line x1="${xOf(0)}" y1="${yOf(startW)}" x2="${xOf(weeks)}" y2="${yOf(endTarget)}" stroke="#8ab89d" stroke-width="2" stroke-dasharray="5 4" />
          <text x="${xOf(weeks) - 2}" y="${yOf(endTarget) - 6}" text-anchor="end" font-size="10" font-weight="700" fill="#1d543c">Goal: ${endTarget} lb</text>
          <!-- Actual logged line -->
          ${pts.length > 1 ? `<polyline points="${poly}" fill="none" stroke="#133c2a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />` : ''}
          ${pts
            .map(
              (p) => `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#d96b38" stroke="#ffffff" stroke-width="2" />`
            )
            .join('')}
          <text x="${xOf(0)}" y="${H - 6}" font-size="10" fill="#66756b">Wk 0</text>
          <text x="${xOf(6)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#66756b">Wk 6</text>
          <text x="${xOf(12)}" y="${H - 6}" text-anchor="end" font-size="10" fill="#66756b">Wk 12</text>
        </svg>
      </div>
    `;
  }

  function renderProgressTab() {
    const logs = state.bodyLogs || [];
    const latest = logs[logs.length - 1] || { weight: 203, waist: 38 };
    const deltaW = (latest.weight - 203).toFixed(1);
    const rate = Number(state.goalLossPerWeek) || 1.0;
    const dailyDef = Math.round(rate * 500);
    const trainKcal = Math.max(1850, 2850 - dailyDef);
    const recKcal = Math.max(1750, 2650 - dailyDef);
    const wk12Weight = +(203 - rate * 12).toFixed(1);

    const rows = logs
      .slice()
      .reverse()
      .map(
        (l, revIdx) => {
          const origIdx = logs.length - 1 - revIdx;
          return `
          <div class="recovery-row">
            <span class="row-meta" style="font-size:0.83rem">${l.date}</span>
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:0.88rem;font-weight:700">${l.weight} lb · Waist ${l.waist}"</span>
              ${logs.length > 1 ? `<button type="button" class="del-btn" data-dellog="${origIdx}">✕</button>` : ''}
            </div>
          </div>
        `;
        }
      )
      .join('');

    return `
      <section class="hero-banner" style="min-height:92px">
        <div class="hero-content">
          <div class="hero-kicker">12-Week Recomposition Pace</div>
          <h1 class="hero-title">${latest.weight} lb (${deltaW > 0 ? '+' : ''}${deltaW}) · Waist ${latest.waist}"</h1>
          <div class="hero-count">Pace: ${rate.toFixed(1)} lb/wk → Projected Wk 12: ${wk12Weight} lb</div>
        </div>
        ${renderHeroArt()}
      </section>

      <section class="card" style="margin-bottom:14px">
        <div class="card-head">
          <h2 class="card-title">Daily Calorie & Weekly Fat-Loss Calculator</h2>
          <span style="font-size:0.82rem;font-weight:800;color:var(--forest)">${rate.toFixed(1)} lb / week</span>
        </div>
        <div class="row-sub">
          1 lb of body fat = <strong>3,500 kcal</strong>. At 6'2", 203 lbs (3 WODs + 3 Runs + 1 Ruck), your maintenance burn is <strong>~2,850 kcal</strong> on training days (~2,650 on recovery ruck day).
        </div>
        <div class="slider-wrap">
          <input type="range" id="paceSlider" min="0.5" max="1.5" step="0.25" value="${rate}" />
          <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--ink-muted)">
            <span>0.5 lb/wk (Slow Recomp)</span>
            <span style="font-weight:700;color:var(--forest)">1.0 lb/wk (Recommended)</span>
            <span>1.5 lb/wk (Aggressive)</span>
          </div>
        </div>
        <div class="macro-summary" style="margin-top:10px">
          <div>
            <div class="macro-big">${trainKcal}</div>
            <div class="macro-cap">Training / Run kcal</div>
          </div>
          <div>
            <div class="macro-big">${recKcal}</div>
            <div class="macro-cap">Recovery Ruck kcal</div>
          </div>
          <div>
            <div class="macro-big">-${dailyDef}</div>
            <div class="macro-cap">Daily kcal deficit</div>
          </div>
        </div>
      </section>

      <section class="card" style="margin-bottom:14px">
        <div class="card-head"><h2 class="card-title">Weight & Waist Trajectory</h2></div>
        ${renderWeightChartSVG(logs, rate)}
        <div class="log-grid">
          <input type="number" step="0.1" id="inpWeight" class="field" placeholder="Weight (lb)" value="${latest.weight}" />
          <input type="number" step="0.1" id="inpWaist" class="field" placeholder="Waist (in)" value="${latest.waist}" />
          <button type="button" class="btn-forest" id="addLogBtn">Log</button>
        </div>
        ${rows}
      </section>

      <section class="card" style="margin-bottom:14px">
        <div class="card-head">
          <h2 class="card-title">Monthly Data Export & Plan Review</h2>
          <span class="row-meta" style="font-weight:700">${Object.keys(state.dailyHistory || {}).length} day(s) archived</span>
        </div>
        <div class="row-sub" style="margin-bottom:12px">
          Every day's checked meals, "What I actually ate" entries, workouts, lift scores, and weigh-ins are archived automatically by date. Download after a month to review in Excel/Sheets or upload the JSON to adjust your next month's plan.
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button type="button" class="btn-forest" id="exportCsvBtn">Download CSV (Spreadsheet)</button>
          <button type="button" class="btn-soft" id="exportJsonBtn">Download JSON (Full Backup)</button>
          <label class="btn-soft" style="cursor:pointer;display:inline-flex;align-items:center">
            Import Backup
            <input type="file" id="importJsonInp" accept="application/json,.json" style="display:none" />
          </label>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h2 class="card-title">Weekly training cadence</h2></div>
        <div class="row-sub" style="margin-bottom:10px">Advance week number or reset weekly checkmarks every Monday (your past daily history stays safely archived for monthly export).</div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <button type="button" class="btn-soft" id="prevWeekBtn">Week -1</button>
          <span style="font-size:0.86rem;font-weight:700">Week ${state.weekNum || 1} of 12</span>
          <button type="button" class="btn-soft" id="nextWeekBtn">Week +1</button>
          <button type="button" class="btn-forest" id="resetWeekQuotaBtn" style="margin-left:auto">Reset week checks</button>
        </div>
      </section>
    `;
  }

  function renderMoreTab() {
    const subTabs = [
      { id: 'grocery', label: 'Grocery list' },
      { id: 'videos', label: 'CrossFit video library' },
      { id: 'gear', label: 'Compact gear & phone setup' }
    ];

    let bodyHtml = '';
    if (moreSection === 'grocery') {
      const customList = (state.customGroceries || [])
        .map(
          (cg, idx) => `
          <div class="check-row ${cg.done ? 'done' : ''}" style="padding:9px 0">
            <div class="row-title" data-togglecustomg="${idx}" style="font-weight:600;font-size:0.86rem;flex:1">${cg.name}</div>
            <button type="button" class="del-btn" data-delcustomg="${idx}">✕</button>
            <button type="button" class="radio-check" data-togglecustomg="${idx}">${checkSvg()}</button>
          </div>
        `
        )
        .join('');

      bodyHtml = `
        <section class="card">
          <div class="card-head">
            <h2 class="card-title">Weekly grocery list</h2>
            <button type="button" class="text-link" id="clearGroceryBtn">Reset checks</button>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:14px">
            <input type="text" id="newGroceryInp" class="field" placeholder="Add your own item (e.g. Cilantro, Coffee)" />
            <button type="button" class="btn-forest" id="addGroceryBtn">Add</button>
          </div>
          ${customList ? `<div style="margin-bottom:14px"><div class="row-meta" style="font-weight:750;text-transform:uppercase;color:var(--forest-mid);margin-bottom:4px">My Custom Items</div>${customList}</div>` : ''}
          ${DATA.groceryList
            .map(
              (cat, ci) => `
              <div style="margin-bottom:14px">
                <div class="row-meta" style="font-weight:750;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:4px;color:var(--forest-mid)">${cat.category}</div>
                <div class="row-list">
                  ${cat.items
                    .map((item, gi) => {
                      const gk = `g_${ci}_${gi}`;
                      const checked = !!state.groceries[gk];
                      return `
                        <div class="check-row ${checked ? 'done' : ''}" data-grocery="${gk}" style="padding:9px 0">
                          <div class="row-title" style="font-weight:600;font-size:0.86rem">${item}</div>
                          <button type="button" class="radio-check">${checkSvg()}</button>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
            )
            .join('')}
        </section>
      `;
    } else if (moreSection === 'videos') {
      const cats = ['All', 'Barbell', 'Gymnastics', 'Gymnastics / Core', 'Bodyweight', 'Kettlebell', 'Dumbbell', 'Plyo / Gymnastics', 'Conditioning', 'Warm-Up', 'Stretch'];
      const q = videoSearch.trim().toLowerCase();
      const entries = Object.entries(DATA.videos).filter(([, v]) => {
        const matchCat = videoFilter === 'All' || v.category === videoFilter;
        const matchSearch = !q || v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });
      bodyHtml = `
        <section class="card">
          <div class="card-head"><h2 class="card-title">Official CrossFit movement library</h2></div>
          <input type="search" id="videoSearchInp" class="search-field" placeholder="Search movements (e.g. Clean, Thruster, Stretch)..." value="${videoSearch.replace(/"/g, '&quot;')}" />
          <div class="chip-bar">
            ${cats.map((c) => `<button type="button" class="chip ${videoFilter === c ? 'active' : ''}" data-vfilter="${c}">${c}</button>`).join('')}
          </div>
          <div class="row-list">
            ${entries
              .map(([key, v]) => {
                const isOpen = !!openVideos['lib_' + key];
                return `
                  <div class="check-row" style="cursor:default;flex-direction:column;align-items:stretch">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
                      <div>
                        <div class="row-meta">${v.category}</div>
                        <div class="row-title">${v.title}</div>
                      </div>
                      <button type="button" class="mini-pill" data-vidtoggle="lib_${key}">${isOpen ? 'Close' : '▶ Watch'}</button>
                    </div>
                    ${
                      isOpen
                        ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0" title="${v.title}" allowfullscreen></iframe></div>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    } else {
      bodyHtml = `
        <section class="card" style="margin-bottom:14px">
          <div class="card-head"><h2 class="card-title">Zero-clutter optional additions</h2></div>
          <div class="row-list">
            ${DATA.missingGear
              .map(
                (m) => `
                <div class="check-row" style="cursor:default;align-items:flex-start">
                  <div>
                    <div class="row-meta" style="color:var(--forest-mid);font-weight:700">${m.priority}</div>
                    <div class="row-title">${m.item}</div>
                    <div class="row-sub">${m.why}</div>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </section>

        <section class="card">
          <div class="card-head"><h2 class="card-title">Add Stride to iPhone Home Screen</h2></div>
          <ol style="margin:0;padding-left:18px;font-size:0.84rem;color:var(--ink-muted);display:flex;flex-direction:column;gap:6px">
            <li>Open your permanent GitHub Pages link in <strong>Safari</strong> on iPhone.</li>
            <li>Tap the <strong>Share</strong> icon (square with upward arrow) at the bottom.</li>
            <li>Tap <strong>"Add to Home Screen"</strong> → <strong>Add</strong>.</li>
            <li>Stride opens full-screen like a native iOS app and saves all checkmarks, meals, lift weights, and progress offline 24/7.</li>
          </ol>
        </section>
      `;
    }

    return `
      <div class="chip-bar" style="margin-bottom:14px">
        ${subTabs.map((t) => `<button type="button" class="chip ${moreSection === t.id ? 'active' : ''}" data-more="${t.id}">${t.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    `;
  }

  function renderTimerSheet() {
    const info = getClockStrings();
    const sess = getAssignedSession(activeDayIdx);
    document.getElementById('timerSheetTitle').textContent = sess.timerPreset ? sess.timerPreset.label : 'Interval Timer';
    const body = document.getElementById('timerSheetBody');
    body.innerHTML = `
      <div class="timer-modes">
        ${['amrap', 'emom', 'fortime', 'tabata']
          .map((m) => `<button type="button" class="chip ${timer.mode === m ? 'active' : ''}" data-tmode="${m}" style="text-align:center">${m.toUpperCase()}</button>`)
          .join('')}
      </div>
      <div class="timer-clock" id="modalClockVal">${info.clock}</div>
      <div class="timer-status" id="modalClockStatus">${info.status}</div>
      <div class="timer-controls">
        ${
          timer.mode !== 'tabata'
            ? `<input type="number" min="1" max="90" value="${timer.minutes}" id="modalTimerMin" class="field" style="width:74px;text-align:center" />`
            : ''
        }
        <button type="button" class="btn-forest" id="modalStartBtn">${timer.running ? 'Pause' : 'Start'}</button>
        <button type="button" class="btn-soft" id="modalResetBtn">Reset</button>
      </div>
    `;

    body.querySelectorAll('[data-tmode]').forEach((el) => {
      el.addEventListener('click', () => {
        timer.mode = el.dataset.tmode;
        resetTimerClock();
        renderTimerSheet();
      });
    });
    const minEl = document.getElementById('modalTimerMin');
    if (minEl) {
      minEl.addEventListener('change', () => {
        timer.minutes = Math.max(1, Math.min(90, Number(minEl.value) || 12));
        resetTimerClock();
        renderTimerSheet();
      });
    }
    document.getElementById('modalStartBtn').addEventListener('click', toggleTimer);
    document.getElementById('modalResetBtn').addEventListener('click', () => {
      resetTimerClock();
      renderTimerSheet();
    });
  }

  function renderSwapSheet() {
    const currentSess = getAssignedSession(activeDayIdx);
    const q = calcWeeklyQuota();
    const body = document.getElementById('swapSheetBody');
    body.innerHTML = `
      <div class="quota-row">
        <div class="quota-box ${q.wod >= 3 ? 'done' : ''}"><div class="quota-val">${q.wod}/3</div><div class="quota-lbl">Gym WODs</div></div>
        <div class="quota-box ${q.run >= 3 ? 'done' : ''}"><div class="quota-val">${q.run}/3</div><div class="quota-lbl">Runs</div></div>
        <div class="quota-box ${q.ruck >= 1 ? 'done' : ''}"><div class="quota-val">${q.ruck}/1</div><div class="quota-lbl">Ruck</div></div>
      </div>
      ${DATA.sessions
        .map((s) => {
          const sel = s.id === currentSess.id;
          const done = !!state.completedSessions[s.id];
          return `
            <button type="button" class="session-opt ${sel ? 'selected' : ''}" data-picksess="${s.id}">
              <div>
                <div class="session-tag">${s.badge} · ${s.weatherHint}</div>
                <div class="row-title" style="margin-top:2px">${s.title}</div>
              </div>
              <span style="font-size:0.75rem;font-weight:700;color:var(--forest)">${done ? 'Done' : sel ? 'Active' : 'Select'}</span>
            </button>
          `;
        })
        .join('')}
    `;

    body.querySelectorAll('[data-picksess]').forEach((el) => {
      el.addEventListener('click', () => {
        const sid = el.dataset.picksess;
        state.daySessions[activeDayIdx] = sid;
        saveState();
        setTimerPresetForSession(getSessionById(sid));
        document.getElementById('swapSheet').classList.add('hidden');
        render();
      });
    });
  }

  function openSwapSheet() {
    renderSwapSheet();
    document.getElementById('swapSheet').classList.remove('hidden');
  }

  function openTimerSheet() {
    renderTimerSheet();
    document.getElementById('timerSheet').classList.remove('hidden');
  }

  function render() {
    const dayObj = getDayData(activeDayIdx);
    const sess = getAssignedSession(activeDayIdx);
    const main = document.getElementById('appMain');

    if (activeTab === 'today') main.innerHTML = renderTodayTab(dayObj, sess);
    else if (activeTab === 'train') main.innerHTML = renderTrainTab(dayObj, sess);
    else if (activeTab === 'meals') main.innerHTML = renderMealsTab(dayObj, sess);
    else if (activeTab === 'progress') main.innerHTML = renderProgressTab();
    else main.innerHTML = renderMoreTab();

    document.querySelectorAll('#bottomNav .nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activeTab);
    });

    bindEvents(dayObj, sess);
  }

  function bindEvents(dayObj, sess) {
    const main = document.getElementById('appMain');

    main.querySelectorAll('[data-day]').forEach((el) => {
      el.addEventListener('click', () => {
        activeDayIdx = Number(el.dataset.day);
        setTimerPresetForSession(getAssignedSession(activeDayIdx));
        render();
      });
    });

    const prevBtn = document.getElementById('prevDayBtn');
    const nextBtn = document.getElementById('nextDayBtn');
    const jumpToday = document.getElementById('jumpTodayBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => {
      const pos = orderedDays.findIndex((c) => c.dayIdx === activeDayIdx);
      activeDayIdx = orderedDays[(pos + 6) % 7].dayIdx;
      setTimerPresetForSession(getAssignedSession(activeDayIdx));
      render();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
      const pos = orderedDays.findIndex((c) => c.dayIdx === activeDayIdx);
      activeDayIdx = orderedDays[(pos + 1) % 7].dayIdx;
      setTimerPresetForSession(getAssignedSession(activeDayIdx));
      render();
    });
    if (jumpToday) jumpToday.addEventListener('click', () => {
      activeDayIdx = todayRealIdx;
      setTimerPresetForSession(getAssignedSession(activeDayIdx));
      render();
    });

    main.querySelectorAll('[data-expandblock]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const k = el.dataset.expandblock;
        expandedTodayBlocks[k] = !expandedTodayBlocks[k];
        render();
      });
    });

    main.querySelectorAll('[data-toggleblock]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const bi = Number(el.dataset.toggleblock);
        const block = sess.workoutBlocks[bi];
        const allDone = block.items.every((_, ii) => !!state.checks[`sess_${sess.id}_ex_${bi}_${ii}`]);
        block.items.forEach((_, ii) => {
          state.checks[`sess_${sess.id}_ex_${bi}_${ii}`] = !allDone;
        });
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-check]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('a, input, [data-vidtoggle], [data-swaptoggle]')) return;
        const k = el.dataset.check;
        state.checks[k] = !state.checks[k];
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-liftnote]').forEach((el) => {
      el.addEventListener('input', () => {
        state.liftNotes[el.dataset.liftnote] = el.value;
        saveState();
      });
    });

    main.querySelectorAll('[data-rest]').forEach((el) => {
      el.addEventListener('click', () => startQuickRest(Number(el.dataset.rest)));
    });

    main.querySelectorAll('[data-habit]').forEach((el) => {
      el.addEventListener('click', () => {
        const k = el.dataset.habit;
        state.habits[k] = !state.habits[k];
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-swaptoggle]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const k = el.dataset.swaptoggle;
        state.activeSwaps[k] = !state.activeSwaps[k];
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-logshake]').forEach((el) => {
      el.addEventListener('click', () => {
        const shake = DATA.vitamixShakes.find((s) => s.id === el.dataset.logshake);
        if (!shake) return;
        if (!state.customMeals[dayObj.dayIndex]) state.customMeals[dayObj.dayIndex] = [];
        state.customMeals[dayObj.dayIndex].push({ name: shake.name, kcal: shake.macros.kcal, p: shake.macros.p });
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-openov]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const k = el.dataset.openov;
        openMealEditors[k] = !openMealEditors[k];
        render();
        if (openMealEditors[k]) {
          const inp = document.getElementById('ov_name_' + k);
          if (inp) inp.focus();
        }
      });
    });

    main.querySelectorAll('[data-closeov]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        delete openMealEditors[el.dataset.closeov];
        render();
      });
    });

    main.querySelectorAll('[data-saveov]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const k = el.dataset.saveov;
        const dIdx = Number(el.dataset.ovday);
        const mIdx = Number(el.dataset.ovidx);
        const name = (document.getElementById('ov_name_' + k)?.value || '').trim();
        if (!name) return;
        const kcal = parseInt(document.getElementById('ov_kcal_' + k)?.value, 10) || 0;
        const p = parseInt(document.getElementById('ov_p_' + k)?.value, 10) || 0;
        if (!state.mealOverrides) state.mealOverrides = {};
        state.mealOverrides[k] = { name, kcal, p };
        state.checks[`d${dIdx}_meal_${mIdx}`] = true;
        delete openMealEditors[k];
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-clearov]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const k = el.dataset.clearov;
        if (state.mealOverrides) delete state.mealOverrides[k];
        delete openMealEditors[k];
        saveState();
        render();
      });
    });

    const toggleExtraBtn = document.getElementById('toggleExtraBoxBtn');
    if (toggleExtraBtn) {
      toggleExtraBtn.addEventListener('click', () => {
        showExtraSnackBox = !showExtraSnackBox;
        render();
      });
    }

    const submitExtraFood = () => {
      const nameEl = document.getElementById('extraName');
      const slotEl = document.getElementById('extraSlot');
      const kcalEl = document.getElementById('extraKcal');
      const proEl = document.getElementById('extraPro');
      const name = (nameEl?.value || '').trim();
      if (!name) return;
      const slot = slotEl ? slotEl.value : 'Actually Ate';
      const kcal = parseInt(kcalEl?.value, 10) || 0;
      const p = parseInt(proEl?.value, 10) || 0;
      if (!state.customMeals[dayObj.dayIndex]) state.customMeals[dayObj.dayIndex] = [];
      state.customMeals[dayObj.dayIndex].push({ slot, name, kcal, p });
      saveState();
      render();
    };

    const addExtraBtn = document.getElementById('addExtraBtn');
    if (addExtraBtn) addExtraBtn.addEventListener('click', submitExtraFood);

    const extraNameInp = document.getElementById('extraName');
    if (extraNameInp) {
      extraNameInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitExtraFood();
        }
      });
    }

    const foodPresets = [
      { slot: 'Snack', name: '1 scoop Ascent Whey', kcal: 120, p: 25 },
      { slot: 'Breakfast', name: '2 Whole Eggs', kcal: 140, p: 12 },
      { slot: 'Lunch', name: 'Chicken & Basmati Rice Bowl', kcal: 550, p: 45 },
      { slot: 'Snack', name: 'Coffee with Milk', kcal: 80, p: 4 }
    ];
    main.querySelectorAll('[data-presetfood]').forEach((el) => {
      el.addEventListener('click', () => {
        const pr = foodPresets[Number(el.dataset.presetfood)];
        if (!pr) return;
        if (!state.customMeals[dayObj.dayIndex]) state.customMeals[dayObj.dayIndex] = [];
        state.customMeals[dayObj.dayIndex].push({ ...pr });
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-delextra]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.delextra);
        if (state.customMeals[dayObj.dayIndex]) {
          state.customMeals[dayObj.dayIndex].splice(idx, 1);
          saveState();
          render();
        }
      });
    });

    main.querySelectorAll('[data-vidtoggle]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const k = el.dataset.vidtoggle;
        openVideos[k] = !openVideos[k];
        render();
      });
    });

    main.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => {
        activeTab = el.dataset.goto;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      });
    });

    main.querySelectorAll('[data-more]').forEach((el) => {
      el.addEventListener('click', () => {
        moreSection = el.dataset.more;
        render();
      });
    });

    main.querySelectorAll('[data-vfilter]').forEach((el) => {
      el.addEventListener('click', () => {
        videoFilter = el.dataset.vfilter;
        render();
      });
    });

    const vSearch = document.getElementById('videoSearchInp');
    if (vSearch) {
      vSearch.addEventListener('input', () => {
        videoSearch = vSearch.value;
        const pos = vSearch.selectionStart;
        render();
        const fresh = document.getElementById('videoSearchInp');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }

    main.querySelectorAll('[data-grocery]').forEach((el) => {
      el.addEventListener('click', () => {
        const k = el.dataset.grocery;
        state.groceries[k] = !state.groceries[k];
        saveState();
        render();
      });
    });

    const addG = document.getElementById('addGroceryBtn');
    if (addG) {
      addG.addEventListener('click', () => {
        const val = (document.getElementById('newGroceryInp').value || '').trim();
        if (val) {
          if (!state.customGroceries) state.customGroceries = [];
          state.customGroceries.push({ name: val, done: false });
          saveState();
          render();
        }
      });
    }

    main.querySelectorAll('[data-togglecustomg]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.togglecustomg);
        if (state.customGroceries[idx]) {
          state.customGroceries[idx].done = !state.customGroceries[idx].done;
          saveState();
          render();
        }
      });
    });

    main.querySelectorAll('[data-delcustomg]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.delcustomg);
        state.customGroceries.splice(idx, 1);
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-action="water-add"]').forEach((el) => {
      el.addEventListener('click', () => {
        state.waterOz[`d${dayObj.dayIndex}`] = Math.min(192, (state.waterOz[`d${dayObj.dayIndex}`] || 0) + 16);
        saveState();
        render();
      });
    });

    main.querySelectorAll('[data-action="water-sub"]').forEach((el) => {
      el.addEventListener('click', () => {
        state.waterOz[`d${dayObj.dayIndex}`] = Math.max(0, (state.waterOz[`d${dayObj.dayIndex}`] || 0) - 16);
        saveState();
        render();
      });
    });

    const grocBanner = document.getElementById('openGroceryBanner');
    if (grocBanner) grocBanner.addEventListener('click', () => {
      activeTab = 'more';
      moreSection = 'grocery';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    });

    const inlineSwap = document.getElementById('inlineSwapBtn');
    if (inlineSwap) inlineSwap.addEventListener('click', openSwapSheet);
    const trainSwap = document.getElementById('trainSwapBtn');
    if (trainSwap) trainSwap.addEventListener('click', openSwapSheet);
    const trainTimer = document.getElementById('trainOpenTimerBtn');
    if (trainTimer) trainTimer.addEventListener('click', openTimerSheet);

    const trainDone = document.getElementById('trainMarkDoneBtn');
    if (trainDone) trainDone.addEventListener('click', () => {
      state.completedSessions[sess.id] = !state.completedSessions[sess.id];
      saveState();
      render();
    });

    const clearG = document.getElementById('clearGroceryBtn');
    if (clearG) clearG.addEventListener('click', () => {
      state.groceries = {};
      (state.customGroceries || []).forEach((c) => { c.done = false; });
      saveState();
      render();
    });

    const paceSlider = document.getElementById('paceSlider');
    if (paceSlider) {
      paceSlider.addEventListener('input', () => {
        state.goalLossPerWeek = parseFloat(paceSlider.value);
        saveState();
        render();
      });
    }

    const addLog = document.getElementById('addLogBtn');
    if (addLog) addLog.addEventListener('click', () => {
      const w = parseFloat(document.getElementById('inpWeight').value);
      const wst = parseFloat(document.getElementById('inpWaist').value);
      if (!isNaN(w) && !isNaN(wst)) {
        state.bodyLogs.push({ date: new Date().toISOString().slice(0, 10), weight: w, waist: wst });
        saveState();
        render();
      }
    });

    main.querySelectorAll('[data-dellog]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.dellog);
        if (state.bodyLogs.length > 1) {
          state.bodyLogs.splice(idx, 1);
          saveState();
          render();
        }
      });
    });

    const expCsv = document.getElementById('exportCsvBtn');
    const expJson = document.getElementById('exportJsonBtn');
    const impJson = document.getElementById('importJsonInp');
    if (expCsv) expCsv.addEventListener('click', exportMonthlyCSV);
    if (expJson) expJson.addEventListener('click', exportMonthlyJSON);
    if (impJson) {
      impJson.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            const restored = parsed.fullStateBackup || parsed;
            if (restored && typeof restored === 'object') {
              state = { ...loadState(), ...restored };
              saveState(true);
              render();
              alert('Backup restored successfully!');
            }
          } catch (err) {
            alert('Could not read backup JSON file.');
          }
        };
        reader.readAsText(file);
      });
    }

    const prevWk = document.getElementById('prevWeekBtn');
    const nextWk = document.getElementById('nextWeekBtn');
    const resetWk = document.getElementById('resetWeekQuotaBtn');
    if (prevWk) prevWk.addEventListener('click', () => { state.weekNum = Math.max(1, (state.weekNum || 1) - 1); saveState(true); render(); });
    if (nextWk) nextWk.addEventListener('click', () => { state.weekNum = Math.min(12, (state.weekNum || 1) + 1); saveState(true); render(); });
    if (resetWk) resetWk.addEventListener('click', () => {
      orderedDays.forEach((c) => snapshotDayToHistory(c.dayIdx));
      state.completedSessions = {};
      state.checks = {};
      state.mealOverrides = {};
      state.customMeals = {};
      state.waterOz = {};
      state.habits = {};
      saveState(true);
      render();
    });
  }

  document.getElementById('brandHome').addEventListener('click', () => { activeTab = 'today'; render(); });
  document.getElementById('openTimerBtn').addEventListener('click', openTimerSheet);
  document.getElementById('openSwapModalBtn').addEventListener('click', openSwapSheet);
  document.getElementById('closeTimerBtn').addEventListener('click', () => document.getElementById('timerSheet').classList.add('hidden'));
  document.getElementById('closeSwapBtn').addEventListener('click', () => document.getElementById('swapSheet').classList.add('hidden'));
  document.getElementById('timerSheet').addEventListener('click', (e) => { if (e.target.id === 'timerSheet') e.currentTarget.classList.add('hidden'); });
  document.getElementById('swapSheet').addEventListener('click', (e) => { if (e.target.id === 'swapSheet') e.currentTarget.classList.add('hidden'); });

  document.querySelectorAll('#bottomNav .nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    });
  });

  setTimerPresetForSession(getAssignedSession(activeDayIdx));
  render();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
