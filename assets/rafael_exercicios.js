// ==========================================
// MOTOR DO MÓDULO 7 (ENCONTROS CONSONANTAIS) E DA ARENA DE 6 EXERCÍCIOS
// Laboratório de Sílabas do Rafael — 100% compatível com GitHub Pages
// ==========================================

(function () {
    'use strict';

    // ==========================================
    // 1. EFEITOS SONOROS LEVES (WEB AUDIO API) & AUXILIARES DE VOZ
    // ==========================================
    let audioCtx = null;

    function playLabTone(type) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!audioCtx) audioCtx = new AudioCtx();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const now = audioCtx.currentTime;
            const playNote = (freq, start, duration, gainPeak = 0.08) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, start);
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(start);
                osc.stop(start + duration + 0.02);
            };

            if (type === 'tap') {
                playNote(523.25, now, 0.09, 0.06);
            } else if (type === 'syllable') {
                playNote(587.33, now, 0.12, 0.07);
                playNote(659.25, now + 0.08, 0.14, 0.07);
            } else if (type === 'success') {
                playNote(523.25, now, 0.12, 0.09);
                playNote(659.25, now + 0.1, 0.12, 0.09);
                playNote(783.99, now + 0.2, 0.16, 0.09);
                playNote(1046.5, now + 0.32, 0.28, 0.09);
            } else if (type === 'gentle') {
                playNote(329.63, now, 0.14, 0.06);
                playNote(261.63, now + 0.12, 0.18, 0.06);
            }
        } catch (e) {
            // Ignora erro caso navegador bloqueie áudio antes de interação
        }
    }

    let labSpeechToken = 0;

    function speakWithCallback(text, rate, onComplete) {
        labSpeechToken++;
        const token = labSpeechToken;
        if (!('speechSynthesis' in window)) {
            if (onComplete) setTimeout(() => { if (token === labSpeechToken) onComplete(); }, 600);
            return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'pt-BR';
        if (typeof ptVoice !== 'undefined' && ptVoice) utter.voice = ptVoice;
        utter.rate = rate;
        utter.pitch = 1.05;

        let doneCalled = false;
        const done = () => {
            if (doneCalled) return;
            doneCalled = true;
            if (onComplete && token === labSpeechToken) onComplete();
        };
        utter.onend = done;
        utter.onerror = done;
        setTimeout(done, Math.max(1200, text.length * 90 + 600));
        window.speechSynthesis.speak(utter);
    }

    function speakLetterPT(letter, onComplete) {
        if (!letter) return;
        const map = window.RAFAEL_LETTER_SPEECH_MAP || {};
        const spoken = map[letter.toUpperCase()] || letter;
        speakWithCallback(spoken, 0.92, onComplete || null);
    }

    function baseLetter(ch) {
        if (!ch) return '';
        const upper = ch.toUpperCase();
        if (upper === 'Ç') return 'C';
        return upper.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function escapeJsArg(str) {
        return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    }

    function sourceBadgeHTML(source) {
        if (source === 'dicionario') {
            return '<span class="bg-sky-100 text-sky-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">📖 DO DICIONÁRIO</span>';
        }
        if (source === 'laboratorio') {
            return '<span class="bg-purple-100 text-purple-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">🧪 DO LAB</span>';
        }
        return '<span class="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">✨ NOVA</span>';
    }

    function renderSyl(syl, useColors) {
        if (typeof formatSyllableHTML === 'function') {
            return formatSyllableHTML(syl, useColors);
        }
        return escapeHtml(syl);
    }

    // ==========================================
    // 2. EMBARALHAMENTO FISHER-YATES & BARALHO SEM REPETIÇÃO (ShuffledDeck)
    // ==========================================
    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function shuffleAvoidOrder(arr) {
        if (arr.length <= 1) return arr.slice();
        let attempt = shuffleArray(arr);
        let tries = 0;
        while (tries < 6 && attempt.every((v, idx) => v === arr[idx])) {
            attempt = shuffleArray(arr);
            tries++;
        }
        return attempt;
    }

    const deckState = {};

    function getDeckKey(exerciseId, category) {
        return `${exerciseId}:${category}`;
    }

    function resetDeck(exerciseId, category) {
        delete deckState[getDeckKey(exerciseId, category)];
    }

    function drawFromDeck(exerciseId, category, pool) {
        const key = getDeckKey(exerciseId, category);
        let state = deckState[key];
        const poolWords = pool.map(item => item.word);

        if (!state || state.poolSize !== pool.length || state.queue.length === 0) {
            const lastWord = state ? state.lastWord : null;
            let indices = pool.map((_, i) => i);
            indices = shuffleArray(indices);
            // Evita repetir imediatamente a última palavra ao reiniciar o baralho
            if (lastWord && indices.length > 1 && poolWords[indices[0]] === lastWord) {
                const swapIdx = 1 + Math.floor(Math.random() * (indices.length - 1));
                const tmp = indices[0];
                indices[0] = indices[swapIdx];
                indices[swapIdx] = tmp;
            }
            state = {
                queue: indices,
                total: pool.length,
                poolSize: pool.length,
                drawnCount: 0,
                lastWord: lastWord
            };
            deckState[key] = state;
        }

        const nextIdx = state.queue.shift();
        state.drawnCount++;
        const item = pool[nextIdx];
        state.lastWord = item.word;
        return { item, position: state.drawnCount, total: state.total };
    }

    // Expõe para testes/diagnóstico se necessário
    window.RafaelShuffledDeck = { shuffleArray, drawFromDeck, resetDeck };

    // ==========================================
    // 3. PERSISTÊNCIA DE ESTRELAS (LOCALSTORAGE)
    // ==========================================
    const STATS_KEY = 'rafael_lab_stats_v1';

    function loadStats() {
        const fallback = { stars: 0, byExercise: {} };
        try {
            const raw = localStorage.getItem(STATS_KEY);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return {
                stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
                byExercise: parsed.byExercise && typeof parsed.byExercise === 'object' ? parsed.byExercise : {}
            };
        } catch (e) {
            return fallback;
        }
    }

    function saveStats(stats) {
        try {
            localStorage.setItem(STATS_KEY, JSON.stringify(stats));
        } catch (e) {}
    }

    function awardStar(exerciseId) {
        const stats = loadStats();
        stats.stars++;
        stats.byExercise[exerciseId] = (stats.byExercise[exerciseId] || 0) + 1;
        saveStats(stats);
        updateStatsUI();
    }

    function updateStatsUI() {
        const stats = loadStats();
        const headerEl = document.getElementById('header-stars-count');
        const arenaEl = document.getElementById('arena-stars-count');
        if (headerEl) headerEl.textContent = stats.stars;
        if (arenaEl) arenaEl.textContent = stats.stars;
    }

    // ==========================================
    // 4. MÓDULO 7: ENCONTROS CONSONANTAIS (R E L INTROMETIDOS)
    // ==========================================
    let currentEncontroGroup = 'R';
    let currentEncontroPairIndex = 0;
    let isEncontroActive = false;

    function selectEncontroGroup(groupKey) {
        const dataMap = window.RAFAEL_ENCONTROS_DATA || {};
        if (!dataMap[groupKey]) return;
        currentEncontroGroup = groupKey;
        currentEncontroPairIndex = 0;
        isEncontroActive = false;

        ['R', 'L'].forEach(k => {
            const btn = document.getElementById(`btn-enc-${k}`);
            if (!btn) return;
            if (k === groupKey) {
                btn.className = 'enc-group-btn btn-3d bg-teal-50 border-4 border-teal-600 p-4 sm:p-5 rounded-3xl flex items-center gap-4 text-left transition scale-[1.01]';
            } else {
                btn.className = 'enc-group-btn btn-3d bg-white border-4 border-transparent hover:border-teal-300 p-4 sm:p-5 rounded-3xl flex items-center gap-4 text-left transition opacity-90';
            }
        });

        const grp = dataMap[groupKey];
        const badgeEl = document.getElementById('enc-lab-badge');
        const titleEl = document.getElementById('enc-lab-title');
        const descEl = document.getElementById('enc-lab-desc');
        if (badgeEl) badgeEl.textContent = grp.badge;
        if (titleEl) titleEl.textContent = grp.title;
        if (descEl) descEl.textContent = grp.desc;

        const bar = document.getElementById('enc-syllable-bar');
        if (bar) {
            bar.innerHTML = grp.syllables.map(syl => `
                <button onclick="speakPhonetic('${escapeJsArg(syl)}')" class="btn-3d bg-teal-500 hover:bg-teal-400 text-white font-kid font-bold text-lg px-4 py-2 rounded-xl flex items-center gap-1.5">
                    <span>${escapeHtml(syl)}</span>
                    <i class="ph-fill ph-speaker-high text-sm opacity-80"></i>
                </button>
            `).join('');
        }

        renderEncontroPairsSelector();
        renderEncontroStage();
        renderEncontroWordsGrid();
    }

    function renderEncontroPairsSelector() {
        const grp = window.RAFAEL_ENCONTROS_DATA[currentEncontroGroup];
        const container = document.getElementById('enc-pairs-selector');
        if (!container) return;
        container.innerHTML = grp.pairs.map((p, idx) => {
            const active = idx === currentEncontroPairIndex;
            return `
                <button onclick="selectEncontroPair(${idx})" class="btn-3d px-3.5 py-2 rounded-2xl font-kid font-bold text-sm sm:text-base uppercase transition ${
                    active ? 'bg-yellow-400 text-indigo-950 border-2 border-white' : 'bg-white/15 text-white hover:bg-white/25'
                }">
                    ${escapeHtml(p.without.word)} ➡️ ${escapeHtml(p.withM.word)}
                </button>
            `;
        }).join('');
    }

    function selectEncontroPair(idx) {
        currentEncontroPairIndex = idx;
        isEncontroActive = false;
        renderEncontroPairsSelector();
        renderEncontroStage();
        speakCurrentEncontroWord(false);
    }

    function renderEncontroStage() {
        const pair = window.RAFAEL_ENCONTROS_DATA[currentEncontroGroup].pairs[currentEncontroPairIndex];
        const currentData = isEncontroActive ? pair.withM : pair.without;

        const emojiEl = document.getElementById('enc-stage-emoji');
        const meaningEl = document.getElementById('enc-stage-meaning');
        const badgeEl = document.getElementById('enc-stage-state-badge');
        const toggleText = document.getElementById('btn-toggle-enc-text');
        const toggleBtn = document.getElementById('btn-toggle-enc');
        const sylContainer = document.getElementById('enc-stage-syllables');

        if (emojiEl) emojiEl.textContent = currentData.emoji;
        if (meaningEl) meaningEl.textContent = currentData.meaning;

        if (badgeEl && toggleText && toggleBtn) {
            if (isEncontroActive) {
                badgeEl.className = 'bg-teal-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase';
                badgeEl.textContent = `✨ COM O "${currentEncontroGroup}" INTROMETIDO!`;
                toggleText.textContent = `TIRAR O "${currentEncontroGroup}" PARA COMPARAR`;
                toggleBtn.className = 'btn-3d bg-slate-200 hover:bg-slate-300 text-slate-800 font-kid font-bold text-base sm:text-lg px-5 py-4 rounded-2xl flex items-center gap-3 uppercase';
            } else {
                badgeEl.className = 'bg-slate-200 text-slate-700 text-xs font-black px-3 py-1 rounded-full uppercase';
                badgeEl.textContent = `SEM O "${currentEncontroGroup}" (SÍLABA SIMPLES)`;
                toggleText.textContent = `COLOCAR O "${currentEncontroGroup}" NO MEIO!`;
                toggleBtn.className = 'btn-3d btn-3d-amber bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold text-base sm:text-lg px-5 py-4 rounded-2xl flex items-center gap-3 uppercase';
            }
        }

        if (sylContainer) {
            sylContainer.innerHTML = currentData.syllables.map((syl, idx) => {
                const isTarget = idx === pair.targetIndex;
                return `
                    <button onclick="speakPhonetic('${escapeJsArg(syl)}')" class="animate-pop btn-3d px-6 py-4 rounded-3xl font-kid font-bold text-4xl sm:text-5xl border-4 transition flex items-center gap-2 ${
                        isTarget && isEncontroActive ? 'bg-teal-50 border-teal-500 magic-glow' : 'bg-slate-50 border-slate-300'
                    }">
                        <span>${renderSyl(syl, true)}</span>
                    </button>
                `;
            }).join('<span class="font-kid text-3xl text-slate-300 font-bold">-</span>');
        }
    }

    function toggleEncontroMagic() {
        isEncontroActive = !isEncontroActive;
        renderEncontroStage();
        speakCurrentEncontroWord(true);
        if (isEncontroActive) {
            playLabTone('success');
            if (typeof triggerMiniConfetti === 'function') triggerMiniConfetti();
        } else {
            playLabTone('tap');
        }
    }

    function speakCurrentEncontroWord(withSyllables = true) {
        const pair = window.RAFAEL_ENCONTROS_DATA[currentEncontroGroup].pairs[currentEncontroPairIndex];
        const currentData = isEncontroActive ? pair.withM : pair.without;
        if (withSyllables && typeof speakWordWithSyllables === 'function') {
            speakWordWithSyllables(currentData.syllables, currentData.word);
        } else if (typeof speakPhonetic === 'function') {
            speakPhonetic(currentData.word);
        }
    }

    function saveCurrentEncontroWord() {
        const pair = window.RAFAEL_ENCONTROS_DATA[currentEncontroGroup].pairs[currentEncontroPairIndex];
        const currentData = isEncontroActive ? pair.withM : pair.without;
        if (typeof addWordToDiscoveries === 'function') {
            addWordToDiscoveries({
                word: currentData.word,
                syllables: currentData.syllables,
                emoji: currentData.emoji,
                trick: isEncontroActive ? `ENCONTRO COM ${currentEncontroGroup}` : 'SÍLABA SIMPLES'
            });
        }
    }

    function renderEncontroWordsGrid() {
        const grp = window.RAFAEL_ENCONTROS_DATA[currentEncontroGroup];
        const grid = document.getElementById('enc-words-grid');
        if (!grid) return;

        grid.innerHTML = grp.words.map(w => `
            <div class="bg-slate-50 rounded-3xl p-5 border-2 border-teal-200 flex flex-col justify-between gap-4 hover:shadow-md transition">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-4xl">${w.emoji}</span>
                    <div class="flex flex-col items-end gap-1">
                        ${sourceBadgeHTML(w.source)}
                        <span class="text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase bg-teal-100 text-teal-800">${escapeHtml(w.trick)}</span>
                    </div>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-1.5 py-2">
                    ${w.syllables.map(syl => `
                        <button onclick="speakPhonetic('${escapeJsArg(syl)}')" class="btn-3d bg-white px-3.5 py-2 rounded-2xl border-2 border-slate-300 font-kid font-bold text-2xl hover:border-teal-500">
                            ${renderSyl(syl, true)}
                        </button>
                    `).join('<span class="text-slate-300 font-bold">-</span>')}
                </div>
                <div class="flex items-center gap-2">
                    <button onclick='speakWordWithSyllables(${JSON.stringify(w.syllables)}, "${escapeJsArg(w.word)}")' class="flex-1 btn-3d bg-teal-600 hover:bg-teal-500 text-white font-kid font-bold py-2.5 px-3 rounded-xl text-xs sm:text-sm uppercase flex items-center justify-center gap-1.5">
                        <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR
                    </button>
                    <button onclick='addWordToDiscoveries(${JSON.stringify(w)})' class="btn-3d bg-emerald-500 hover:bg-emerald-400 text-white p-2.5 rounded-xl" title="Guardar nas Descobertas">
                        <i class="ph-fill ph-star text-lg"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    function initEncontrosModule() {
        selectEncontroGroup('R');
    }

    // ==========================================
    // 5. ESTADO E CONTROLES DA ARENA DOS 6 EXERCÍCIOS
    // ==========================================
    let currentArenaExercise = 'completar'; // completar | duelo | detetive | montar | escrita | leitura
    let currentArenaCategory = 'todas';     // todas | h | vogal | amigos | encontros | dicionario
    let currentArenaLevel = 'explorador';    // explorador | aventureiro | mestre
    let arenaSessionScore = 0;
    let currentRoundState = null;

    const EXERCISE_META = {
        completar: { title: 'QUAL SÍLABA COMPLETA?', emoji: '🧩', color: 'indigo' },
        duelo:     { title: 'DUELO DOS SONS', emoji: '⚔️', color: 'amber' },
        detetive:  { title: 'DETETIVE DE PALAVRAS', emoji: '🔎', color: 'purple' },
        montar:    { title: 'MONTA-PALAVRAS', emoji: '🧱', color: 'sky' },
        escrita:   { title: 'FÁBRICA DE ESCRITA', emoji: '⌨️', color: 'emerald' },
        leitura:   { title: 'QUAL PALAVRA EU LI?', emoji: '👀', color: 'pink' }
    };

    const CATEGORY_META = [
        { id: 'todas', label: '🎲 TODAS MISTURADAS' },
        { id: 'h', label: '🎩 CH / LH / NH' },
        { id: 'vogal', label: '🛝 AR / AS / AN-AM / AL' },
        { id: 'amigos', label: '🤝 QU / GU / RR / SS' },
        { id: 'encontros', label: '🚀 BR / TR / PL' },
        { id: 'dicionario', label: '📖 DO DICIONÁRIO' }
    ];

    function arenaUsesColors() {
        return currentArenaLevel !== 'mestre';
    }

    function arenaShowsHints() {
        return currentArenaLevel === 'explorador';
    }

    function getFilteredPool(exerciseId) {
        let base;
        if (exerciseId === 'duelo') base = window.RAFAEL_DUELS || [];
        else if (exerciseId === 'detetive') base = window.RAFAEL_DETECTIVE || [];
        else base = window.RAFAEL_WORDS || [];

        if (currentArenaCategory === 'todas') {
            return { pool: base, usedFallback: false };
        }

        let filtered;
        if (currentArenaCategory === 'dicionario') {
            filtered = base.filter(item => item.source === 'dicionario' || item.category === 'dicionario');
        } else {
            filtered = base.filter(item => item.category === currentArenaCategory);
        }

        if (filtered.length === 0) {
            return { pool: base, usedFallback: true };
        }
        return { pool: filtered, usedFallback: false };
    }

    function renderArenaControls() {
        // Abas dos 6 exercícios
        Object.keys(EXERCISE_META).forEach(id => {
            const btn = document.getElementById(`arena-ex-${id}`);
            if (!btn) return;
            if (id === currentArenaExercise) {
                btn.className = 'btn-3d bg-indigo-600 text-white border-4 border-indigo-800 p-3 rounded-2xl flex flex-col items-center text-center gap-1 transition scale-[1.02]';
            } else {
                btn.className = 'btn-3d bg-white text-slate-700 border-4 border-slate-200 hover:border-indigo-300 p-3 rounded-2xl flex flex-col items-center text-center gap-1 transition';
            }
        });

        // Filtros de categoria
        const catBar = document.getElementById('arena-category-bar');
        if (catBar) {
            catBar.innerHTML = CATEGORY_META.map(c => `
                <button onclick="selectArenaCategory('${c.id}')" class="px-3.5 py-2 rounded-xl font-kid font-bold text-xs sm:text-sm uppercase transition border-2 ${
                    currentArenaCategory === c.id
                        ? 'bg-purple-600 text-white border-purple-800 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300'
                }">
                    ${c.label}
                </button>
            `).join('');
        }

        // 3 Níveis de apoio
        ['explorador', 'aventureiro', 'mestre'].forEach(lvl => {
            const btn = document.getElementById(`arena-lvl-${lvl}`);
            if (!btn) return;
            if (lvl === currentArenaLevel) {
                btn.className = 'px-3.5 py-2 rounded-xl font-kid font-bold text-xs sm:text-sm uppercase bg-amber-400 text-indigo-950 border-2 border-amber-600 shadow-sm';
            } else {
                btn.className = 'px-3.5 py-2 rounded-xl font-kid font-bold text-xs sm:text-sm uppercase bg-white text-slate-600 border-2 border-slate-200 hover:border-amber-300';
            }
        });

        updateStatsUI();
    }

    function selectArenaExercise(exId) {
        if (!EXERCISE_META[exId]) return;
        currentArenaExercise = exId;
        renderArenaControls();
        nextArenaItem();
    }

    function selectArenaCategory(catId) {
        currentArenaCategory = catId;
        renderArenaControls();
        nextArenaItem();
    }

    function selectArenaLevel(lvl) {
        currentArenaLevel = lvl;
        renderArenaControls();
        // Re-renderiza a palavra atual mantendo o estado ou recomeçando se for montar
        if (currentRoundState && currentRoundState.exercise === currentArenaExercise) {
            if (currentArenaExercise === 'montar') {
                setupMontarRound(currentRoundState.item, currentRoundState.position, currentRoundState.total, currentRoundState.usedFallback);
            } else if (currentArenaExercise === 'completar') {
                renderCompletarStage();
            } else if (currentArenaExercise === 'duelo') {
                renderDueloStage();
            } else if (currentArenaExercise === 'detetive') {
                renderDetetiveStage();
            } else if (currentArenaExercise === 'escrita') {
                renderEscritaStage();
            } else if (currentArenaExercise === 'leitura') {
                renderLeituraStage();
            }
        } else {
            nextArenaItem();
        }
    }

    function reshuffleArenaDeck() {
        resetDeck(currentArenaExercise, currentArenaCategory);
        playLabTone('tap');
        if (typeof showToast === 'function') showToast('🔀 PALAVRAS EMBARALHADAS!');
        nextArenaItem();
    }

    function nextArenaItem() {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        const { pool, usedFallback } = getFilteredPool(currentArenaExercise);
        const { item, position, total } = drawFromDeck(currentArenaExercise, currentArenaCategory, pool);

        const counterEl = document.getElementById('arena-deck-counter');
        if (counterEl) {
            counterEl.textContent = `SORTEIO ${position} DE ${total}`;
        }

        const fallbackBanner = document.getElementById('arena-fallback-banner');
        if (fallbackBanner) {
            if (usedFallback) fallbackBanner.classList.remove('hidden');
            else fallbackBanner.classList.add('hidden');
        }

        if (currentArenaExercise === 'completar') {
            setupCompletarRound(item, position, total, usedFallback);
        } else if (currentArenaExercise === 'duelo') {
            setupDueloRound(item, position, total, usedFallback);
        } else if (currentArenaExercise === 'detetive') {
            setupDetetiveRound(item, position, total, usedFallback);
        } else if (currentArenaExercise === 'montar') {
            setupMontarRound(item, position, total, usedFallback);
        } else if (currentArenaExercise === 'escrita') {
            setupEscritaRound(item, position, total, usedFallback);
        } else if (currentArenaExercise === 'leitura') {
            setupLeituraRound(item, position, total, usedFallback);
        }
    }

    function saveCurrentArenaWord() {
        if (!currentRoundState || !currentRoundState.item) return;
        const it = currentRoundState.item;
        if (typeof addWordToDiscoveries === 'function') {
            addWordToDiscoveries({
                word: it.word,
                syllables: it.syllables,
                emoji: it.emoji,
                trick: it.hint || it.duelTitle || it.explanation || 'DESAFIO DA ARENA'
            });
        }
    }

    function markSessionWin(exerciseId) {
        arenaSessionScore++;
        const scoreEl = document.getElementById('arena-session-score');
        if (scoreEl) scoreEl.textContent = arenaSessionScore;
        awardStar(exerciseId);
        playLabTone('success');
        if (typeof triggerMiniConfetti === 'function') triggerMiniConfetti();
    }

    // ==========================================
    // EXERCÍCIO 1: QUAL SÍLABA COMPLETA?
    // ==========================================
    function setupCompletarRound(item, position, total, usedFallback) {
        currentRoundState = {
            exercise: 'completar',
            item,
            position,
            total,
            usedFallback,
            options: shuffleArray(item.options),
            solved: false,
            wrongPicked: [],
            feedbackHTML: '',
            feedbackType: ''
        };
        renderCompletarStage();
    }

    function renderCompletarStage() {
        const s = currentRoundState;
        const it = s.item;
        const useColors = arenaUsesColors();
        const showHints = arenaShowsHints();
        const stage = document.getElementById('arena-stage');
        if (!stage) return;

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-5">
                <div class="flex flex-wrap items-center justify-center gap-4">
                    <div class="text-7xl sm:text-8xl animate-float">${it.emoji}</div>
                    <div class="text-left max-w-md space-y-1.5">
                        <div class="flex flex-wrap items-center gap-2">
                            ${sourceBadgeHTML(it.source)}
                            ${showHints ? `<span class="bg-purple-100 text-purple-800 text-xs font-black px-3 py-1 rounded-full uppercase">DICA: ${escapeHtml(it.hint)}</span>` : ''}
                        </div>
                        <p class="text-slate-600 font-bold text-sm sm:text-base uppercase">${showHints ? escapeHtml(it.clue) : 'ESCUTE E ESCOLHA A SÍLABA QUE FALTA!'}</p>
                        <button onclick="speakPhonetic('${escapeJsArg(it.word)}')" class="btn-3d bg-blue-600 hover:bg-blue-500 text-white font-kid font-bold px-4 py-2 rounded-xl text-sm uppercase inline-flex items-center gap-1.5 mt-1">
                            <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR PALAVRA
                        </button>
                    </div>
                </div>

                <div class="flex flex-wrap items-center justify-center gap-3 py-3">
                    ${it.syllables.map((syl, idx) => {
                        if (idx === it.missingIndex && !s.solved) {
                            return `<div class="w-28 h-20 rounded-3xl border-4 border-dashed border-purple-500 bg-purple-50 flex items-center justify-center font-kid font-bold text-4xl text-purple-500">?</div>`;
                        }
                        if (idx === it.missingIndex && s.solved) {
                            return `<div class="animate-pop px-6 h-20 rounded-3xl border-4 border-emerald-500 bg-emerald-50 flex items-center justify-center font-kid font-bold text-3xl sm:text-4xl magic-glow">${renderSyl(syl, useColors)}</div>`;
                        }
                        return `<button onclick="speakPhonetic('${escapeJsArg(syl)}')" class="btn-3d bg-white px-5 h-20 rounded-3xl border-4 border-slate-300 font-kid font-bold text-3xl sm:text-4xl flex items-center justify-center">${renderSyl(syl, useColors)}</button>`;
                    }).join('<span class="font-kid text-3xl text-slate-300 font-bold">-</span>')}
                </div>

                <div class="w-full max-w-2xl">
                    <span class="text-xs font-black text-slate-400 uppercase block mb-3">TOQUE NA SÍLABA CERTA:</span>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        ${s.options.map(opt => {
                            const isCorrect = opt === it.syllables[it.missingIndex];
                            const isWrong = s.wrongPicked.includes(opt);
                            let cls = 'btn-3d bg-white hover:bg-indigo-50 border-3 border-indigo-200 py-4 px-3 rounded-2xl font-kid font-bold text-2xl sm:text-3xl';
                            if (s.solved && isCorrect) cls = 'btn-3d bg-emerald-500 text-white border-3 border-emerald-700 py-4 px-3 rounded-2xl font-kid font-bold text-2xl sm:text-3xl';
                            else if (isWrong) cls = 'btn-3d bg-amber-50 text-amber-700 border-3 border-amber-300 py-4 px-3 rounded-2xl font-kid font-bold text-2xl sm:text-3xl opacity-65';
                            const content = (s.solved && isCorrect) ? escapeHtml(opt) : renderSyl(opt, useColors);
                            return `<button onclick="answerCompletar('${escapeJsArg(opt)}')" class="${cls}">${content}</button>`;
                        }).join('')}
                    </div>
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-2xl p-4 rounded-2xl font-kid font-bold text-base sm:text-lg uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300 gentle-shake'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                ${s.solved ? `
                    <div class="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button onclick="saveCurrentArenaWord()" class="btn-3d bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-5 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            <i class="ph-fill ph-star text-lg"></i> GUARDAR DESCOBERTA
                        </button>
                        <button onclick="nextArenaItem()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            PRÓXIMA PALAVRA <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function answerCompletar(opt) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'completar') return;
        const correct = s.item.syllables[s.item.missingIndex];
        if (typeof speakPhonetic === 'function') speakPhonetic(opt);

        if (opt === correct) {
            if (!s.solved) {
                s.solved = true;
                markSessionWin('completar');
            }
            s.feedbackType = 'success';
            s.feedbackHTML = `🎉 MUITO BEM! ${s.item.syllables.join(' - ')} FORMA ${s.item.word}!`;
            renderCompletarStage();
            setTimeout(() => {
                if (typeof speakWordWithSyllables === 'function') {
                    speakWordWithSyllables(s.item.syllables, s.item.word);
                }
            }, 650);
        } else {
            playLabTone('gentle');
            if (!s.wrongPicked.includes(opt)) s.wrongPicked.push(opt);
            s.feedbackType = 'warn';
            s.feedbackHTML = `👂 ESCUTE "${escapeHtml(opt)}"... QUASE LÁ! TENTE OUTRA PEÇA PARA ${escapeHtml(s.item.word)}!`;
            renderCompletarStage();
        }
    }

    // ==========================================
    // EXERCÍCIO 2: DUELO DOS SONS (2 CARTAS)
    // ==========================================
    function setupDueloRound(item, position, total, usedFallback) {
        currentRoundState = {
            exercise: 'duelo',
            item,
            position,
            total,
            usedFallback,
            options: shuffleArray([item.correct, item.wrong]),
            solved: false,
            wrongPicked: false,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderDueloStage();
    }

    function renderDueloStage() {
        const s = currentRoundState;
        const it = s.item;
        const useColors = arenaUsesColors();
        const showHints = arenaShowsHints();
        const stage = document.getElementById('arena-stage');
        if (!stage) return;

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-5">
                <div class="flex flex-wrap items-center justify-center gap-2">
                    <span class="bg-amber-200 text-amber-950 font-kid font-black text-sm px-4 py-1 rounded-full uppercase">⚔️ ${escapeHtml(it.duelTitle)}</span>
                    ${sourceBadgeHTML(it.source)}
                </div>

                <div class="flex flex-col sm:flex-row items-center gap-4">
                    <div class="text-7xl sm:text-8xl animate-float">${it.emoji}</div>
                    <div class="space-y-2">
                        <div class="flex flex-wrap items-center justify-center gap-2">
                            ${it.syllables.map((syl, idx) => {
                                if (idx === it.targetIndex && !s.solved) {
                                    return `<div class="w-28 h-20 rounded-3xl border-4 border-dashed border-amber-500 bg-amber-50 flex items-center justify-center font-kid font-bold text-3xl text-amber-600">⚔️</div>`;
                                }
                                if (idx === it.targetIndex && s.solved) {
                                    return `<div class="animate-pop px-6 h-20 rounded-3xl border-4 border-emerald-500 bg-emerald-50 flex items-center justify-center font-kid font-bold text-4xl magic-glow">${renderSyl(syl, useColors)}</div>`;
                                }
                                return `<span class="bg-white px-5 h-20 rounded-3xl border-4 border-slate-300 font-kid font-bold text-3xl sm:text-4xl flex items-center justify-center">${renderSyl(syl, useColors)}</span>`;
                            }).join('<span class="font-kid text-3xl text-slate-300 font-bold">-</span>')}
                        </div>
                        <button onclick="speakPhonetic('${escapeJsArg(it.word)}')" class="btn-3d bg-blue-600 hover:bg-blue-500 text-white font-kid font-bold px-4 py-2 rounded-xl text-sm uppercase inline-flex items-center gap-1.5">
                            <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR PALAVRA
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4 sm:gap-6 w-full max-w-lg pt-2">
                    ${s.options.map(opt => {
                        const isCorrect = opt === it.correct;
                        let cls = 'btn-3d bg-white hover:bg-amber-50 border-4 border-amber-300 py-8 px-4 rounded-3xl font-kid font-bold text-4xl sm:text-5xl text-slate-800';
                        if (s.solved && isCorrect) cls = 'btn-3d bg-emerald-500 text-white border-4 border-emerald-700 py-8 px-4 rounded-3xl font-kid font-bold text-4xl sm:text-5xl scale-105';
                        else if (s.wrongPicked && !isCorrect) cls = 'btn-3d bg-amber-50 text-amber-600 border-4 border-amber-300 py-8 px-4 rounded-3xl font-kid font-bold text-4xl sm:text-5xl opacity-60';
                        const label = (s.solved && isCorrect) ? escapeHtml(opt) : renderSyl(opt, useColors);
                        return `<button onclick="answerDuelo('${escapeJsArg(opt)}')" class="${cls}">${label}</button>`;
                    }).join('')}
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-2xl p-4 rounded-2xl font-kid font-bold text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300 gentle-shake'
                    }">${s.feedbackHTML}</div>
                ` : (showHints ? `<p class="text-xs font-bold text-slate-400 uppercase">TOQUE NA CARTA QUE VENCE O DUELO PARA FORMAR ${escapeHtml(it.word)}!</p>` : '')}

                ${s.solved ? `
                    <div class="flex flex-wrap items-center justify-center gap-3">
                        <button onclick="saveCurrentArenaWord()" class="btn-3d bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-5 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            <i class="ph-fill ph-star text-lg"></i> GUARDAR
                        </button>
                        <button onclick="nextArenaItem()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            PRÓXIMO DUELO <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function answerDuelo(opt) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'duelo') return;
        const it = s.item;

        if (opt === it.correct) {
            if (!s.solved) {
                s.solved = true;
                markSessionWin('duelo');
            }
            s.feedbackType = 'success';
            s.feedbackHTML = `🎉 ACERTOU! ${escapeHtml(it.ruleTip)}`;
            renderDueloStage();
            if (typeof speakWordWithSyllables === 'function') speakWordWithSyllables(it.syllables, it.word);
        } else {
            s.wrongPicked = true;
            playLabTone('gentle');
            s.feedbackType = 'warn';
            s.feedbackHTML = `💡 QUASE! DICA: ${escapeHtml(it.ruleTip)}`;
            renderDueloStage();
            if (typeof speakPhonetic === 'function') speakPhonetic(it.ruleTip);
        }
    }

    // ==========================================
    // EXERCÍCIO 3: DETETIVE DE PALAVRAS (ACHAR E CONSERTAR)
    // ==========================================
    function setupDetetiveRound(item, position, total, usedFallback) {
        currentRoundState = {
            exercise: 'detetive',
            item,
            position,
            total,
            usedFallback,
            step: 'find', // 'find' | 'fix' | 'done'
            fixOptions: shuffleArray(item.fixOptions),
            wrongFoundIdx: null,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderDetetiveStage();
    }

    function renderDetetiveStage() {
        const s = currentRoundState;
        const it = s.item;
        const useColors = arenaUsesColors();
        const stage = document.getElementById('arena-stage');
        if (!stage) return;

        const displayedSyllables = it.syllables.map((syl, idx) =>
            idx === it.errorIndex ? (s.step === 'done' ? syl : it.wrongSyllable) : syl
        );

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-5">
                <div class="flex flex-wrap items-center justify-center gap-2">
                    <span class="bg-purple-200 text-purple-950 font-kid font-black text-sm px-4 py-1 rounded-full uppercase">
                        ${s.step === 'find' ? '🔎 PASSO 1: TOQUE NA SÍLABA ERRADA!' : s.step === 'fix' ? '🛠️ PASSO 2: ESCOLHA O CONSERTO!' : '✅ CASO RESOLVIDO!'}
                    </span>
                    ${sourceBadgeHTML(it.source)}
                </div>

                <div class="flex items-center gap-4">
                    <div class="text-7xl animate-float">${it.emoji}</div>
                    <div class="text-left space-y-1">
                        <p class="font-kid font-bold text-slate-700 text-lg uppercase">PALAVRA: ${escapeHtml(it.word)}</p>
                        <button onclick="speakPhonetic('${escapeJsArg(it.word)}')" class="btn-3d bg-blue-600 hover:bg-blue-500 text-white font-kid font-bold px-4 py-2 rounded-xl text-xs sm:text-sm uppercase inline-flex items-center gap-1.5">
                            <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR PALAVRA CERTA
                        </button>
                    </div>
                </div>

                <div class="flex flex-wrap items-center justify-center gap-3 py-2">
                    ${displayedSyllables.map((syl, idx) => {
                        if (s.step === 'fix' && idx === it.errorIndex) {
                            return `<div class="px-6 h-20 rounded-3xl border-4 border-dashed border-purple-500 bg-purple-50 flex items-center justify-center font-kid font-bold text-4xl text-purple-600">?</div>`;
                        }
                        if (s.step === 'done' && idx === it.errorIndex) {
                            return `<div class="animate-pop px-6 h-20 rounded-3xl border-4 border-emerald-500 bg-emerald-50 flex items-center justify-center font-kid font-bold text-4xl magic-glow">${renderSyl(syl, useColors)}</div>`;
                        }
                        const isShake = s.wrongFoundIdx === idx;
                        return `
                            <button onclick="tapDetetiveSyllable(${idx})" class="btn-3d bg-white hover:bg-purple-50 px-6 h-20 rounded-3xl border-4 ${isShake ? 'border-amber-400 gentle-shake' : 'border-slate-300'} font-kid font-bold text-3xl sm:text-4xl flex items-center justify-center">
                                ${renderSyl(syl, useColors)}
                            </button>
                        `;
                    }).join('<span class="font-kid text-3xl text-slate-300 font-bold">-</span>')}
                </div>

                ${s.step === 'fix' ? `
                    <div class="w-full max-w-xl">
                        <span class="text-xs font-black text-purple-600 uppercase block mb-3">QUAL É A SÍLABA CERTA NO LUGAR DE "${escapeHtml(it.wrongSyllable)}"?</span>
                        <div class="grid grid-cols-3 gap-3 sm:gap-4">
                            ${s.fixOptions.map(opt => `
                                <button onclick="fixDetetive('${escapeJsArg(opt)}')" class="btn-3d bg-white hover:bg-purple-50 border-4 border-purple-300 py-5 px-3 rounded-2xl font-kid font-bold text-3xl sm:text-4xl">
                                    ${renderSyl(opt, useColors)}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-2xl p-4 rounded-2xl font-kid font-bold text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                ${s.step === 'done' ? `
                    <div class="flex flex-wrap items-center justify-center gap-3">
                        <button onclick="saveCurrentArenaWord()" class="btn-3d bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-5 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            <i class="ph-fill ph-star text-lg"></i> GUARDAR
                        </button>
                        <button onclick="nextArenaItem()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            PRÓXIMO CASO <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function tapDetetiveSyllable(idx) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'detetive' || s.step !== 'find') return;
        const it = s.item;

        if (idx === it.errorIndex) {
            playLabTone('syllable');
            s.step = 'fix';
            s.wrongFoundIdx = null;
            s.feedbackType = 'warn';
            s.feedbackHTML = `🎯 ACHOU! "${escapeHtml(it.wrongSyllable)}" ESTAVA ESTRANHO! AGORA ESCOLHA O CONSERTO!`;
            renderDetetiveStage();
        } else {
            playLabTone('gentle');
            s.wrongFoundIdx = idx;
            s.feedbackType = 'warn';
            s.feedbackHTML = `ESSA SÍLABA ("${escapeHtml(it.syllables[idx])}") ESTÁ CERTINHA! PROCURE OUTRA!`;
            renderDetetiveStage();
        }
    }

    function fixDetetive(opt) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'detetive' || s.step !== 'fix') return;
        const it = s.item;
        const correct = it.syllables[it.errorIndex];
        if (typeof speakPhonetic === 'function') speakPhonetic(opt);

        if (opt === correct) {
            s.step = 'done';
            markSessionWin('detetive');
            s.feedbackType = 'success';
            s.feedbackHTML = `🎉 DETETIVE NOTA 10! ${escapeHtml(it.explanation)}`;
            renderDetetiveStage();
            setTimeout(() => {
                if (typeof speakWordWithSyllables === 'function') speakWordWithSyllables(it.syllables, it.word);
            }, 650);
        } else {
            playLabTone('gentle');
            s.feedbackType = 'warn';
            s.feedbackHTML = `ESCUTE "${escapeHtml(opt)}"... AINDA NÃO É O CONSERTO DE ${escapeHtml(it.word)}. TENTE OUTRA!`;
            renderDetetiveStage();
        }
    }

    // ==========================================
    // EXERCÍCIO 4: MONTA-PALAVRAS POR SÍLABAS
    // ==========================================
    function pickExtraSyllables(item, count) {
        if (count <= 0) return [];
        const candidates = [];
        const existingSet = new Set(item.syllables);
        (item.options || []).forEach(o => {
            if (!existingSet.has(o) && !candidates.includes(o)) candidates.push(o);
        });
        const allWords = window.RAFAEL_WORDS || [];
        const randomPool = shuffleArray(allWords);
        for (let i = 0; i < randomPool.length && candidates.length < count + 4; i++) {
            const syl = randomPool[i].syllables[Math.floor(Math.random() * randomPool[i].syllables.length)];
            if (!existingSet.has(syl) && !candidates.includes(syl)) candidates.push(syl);
        }
        return shuffleArray(candidates).slice(0, count);
    }

    function setupMontarRound(item, position, total, usedFallback) {
        const extraCount = currentArenaLevel === 'explorador' ? 0 : (currentArenaLevel === 'aventureiro' ? 1 : 2);
        const extras = pickExtraSyllables(item, extraCount);
        const basePieces = item.syllables.map((s, i) => ({ id: `ok-${i}`, text: s, used: false }));
        const extraPieces = extras.map((s, i) => ({ id: `ex-${i}`, text: s, used: false }));
        const combined = shuffleAvoidOrder(basePieces.concat(extraPieces));

        currentRoundState = {
            exercise: 'montar',
            item,
            position,
            total,
            usedFallback,
            slots: new Array(item.syllables.length).fill(null),
            pieces: combined,
            extraCount,
            solved: false,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderMontarStage();
        if (typeof speakPhonetic === 'function') speakPhonetic(item.word);
    }

    function renderMontarStage() {
        const s = currentRoundState;
        const it = s.item;
        const useColors = arenaUsesColors();
        const stage = document.getElementById('arena-stage');
        if (!stage) return;

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-5">
                <div class="flex flex-wrap items-center justify-center gap-4">
                    <div class="text-7xl animate-float">${it.emoji}</div>
                    <div class="text-left space-y-1.5">
                        ${sourceBadgeHTML(it.source)}
                        <p class="font-kid font-bold text-slate-700 text-base sm:text-lg uppercase">
                            MONTE A PALAVRA (${it.syllables.length} ${it.syllables.length === 1 ? 'SÍLABA' : 'SÍLABAS'})!
                        </p>
                        ${s.extraCount > 0 ? `<p class="text-xs font-extrabold text-amber-700 uppercase">⚠️ CUIDADO: TEM ${s.extraCount} ${s.extraCount === 1 ? 'SÍLABA INTRUSA' : 'SÍLABAS INTRUSAS'}!</p>` : ''}
                        <button onclick="speakPhonetic('${escapeJsArg(it.word)}')" class="btn-3d bg-blue-600 hover:bg-blue-500 text-white font-kid font-bold px-4 py-2 rounded-xl text-sm uppercase inline-flex items-center gap-1.5">
                            <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR PALAVRA
                        </button>
                    </div>
                </div>

                <!-- Slots de encaixe -->
                <div class="flex flex-wrap items-center justify-center gap-3 py-2">
                    ${s.slots.map((piece, idx) => {
                        if (piece) {
                            const cls = s.solved
                                ? 'animate-pop btn-3d px-5 h-20 rounded-3xl border-4 border-emerald-500 bg-emerald-50 font-kid font-bold text-3xl sm:text-4xl magic-glow'
                                : 'btn-3d px-5 h-20 rounded-3xl border-4 border-sky-500 bg-sky-50 font-kid font-bold text-3xl sm:text-4xl hover:bg-sky-100';
                            return `<button onclick="removeMontarSlot(${idx})" class="${cls}" title="Toque para tirar">${renderSyl(piece.text, useColors)}</button>`;
                        }
                        return `<div class="w-24 h-20 rounded-3xl border-4 border-dashed border-sky-300 bg-sky-50/50 flex flex-col items-center justify-center font-kid font-bold text-sky-400">
                            <span class="text-xs uppercase">${idx + 1}ª</span>
                            <span class="text-xl">_</span>
                        </div>`;
                    }).join('<span class="font-kid text-2xl text-slate-300 font-bold">-</span>')}
                </div>

                <!-- Bandeja de peças -->
                <div class="w-full max-w-2xl bg-slate-50 p-5 rounded-3xl border-2 border-slate-200 space-y-3">
                    <span class="text-xs font-black text-slate-400 uppercase block">TOQUE NAS SÍLABAS NA ORDEM CERTA:</span>
                    <div class="flex flex-wrap items-center justify-center gap-3">
                        ${s.pieces.map((p, idx) => {
                            if (p.used) {
                                return `<button disabled class="px-5 py-3.5 rounded-2xl bg-slate-200 border-2 border-slate-200 text-slate-400 font-kid font-bold text-2xl opacity-45 cursor-not-allowed">${escapeHtml(p.text)}</button>`;
                            }
                            return `<button onclick="pickMontarPiece(${idx})" class="btn-3d bg-white hover:bg-sky-50 border-3 border-sky-300 px-5 py-3.5 rounded-2xl font-kid font-bold text-2xl sm:text-3xl">${renderSyl(p.text, useColors)}</button>`;
                        }).join('')}
                    </div>
                    ${!s.solved ? `
                        <button onclick="clearMontarSlots()" class="text-xs font-extrabold text-slate-500 hover:text-indigo-600 underline uppercase pt-1">
                            🔄 LIMPAR E TENTAR DE NOVO
                        </button>
                    ` : ''}
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-2xl p-4 rounded-2xl font-kid font-bold text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300 gentle-shake'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                ${s.solved ? `
                    <div class="flex flex-wrap items-center justify-center gap-3">
                        <button onclick="saveCurrentArenaWord()" class="btn-3d bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-5 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            <i class="ph-fill ph-star text-lg"></i> GUARDAR
                        </button>
                        <button onclick="nextArenaItem()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            PRÓXIMA PALAVRA <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function pickMontarPiece(pieceIdx) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'montar' || s.solved) return;
        const p = s.pieces[pieceIdx];
        if (!p || p.used) return;
        const emptyIdx = s.slots.indexOf(null);
        if (emptyIdx === -1) return;

        p.used = true;
        s.slots[emptyIdx] = p;
        playLabTone('tap');
        if (typeof speakPhonetic === 'function') speakPhonetic(p.text);

        // Verifica quando todos os slots estão preenchidos
        if (s.slots.every(Boolean)) {
            const built = s.slots.map(x => x.text).join('');
            if (built === s.item.word) {
                s.solved = true;
                s.feedbackType = 'success';
                s.feedbackHTML = `🎉 PERFEITO! ${s.item.syllables.join(' - ')} = ${s.item.word}!`;
                markSessionWin('montar');
                renderMontarStage();
                setTimeout(() => {
                    if (typeof speakWordWithSyllables === 'function') speakWordWithSyllables(s.item.syllables, s.item.word);
                }, 650);
                return;
            } else {
                playLabTone('gentle');
                s.feedbackType = 'warn';
                s.feedbackHTML = `👂 FORMOU "${escapeHtml(s.slots.map(x => x.text).join('-'))}"... QUASE! TOQUE EM UMA PEÇA PARA TROCAR!`;
            }
        } else {
            s.feedbackHTML = '';
        }
        renderMontarStage();
    }

    function removeMontarSlot(slotIdx) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'montar' || s.solved) return;
        const piece = s.slots[slotIdx];
        if (!piece) return;
        piece.used = false;
        s.slots[slotIdx] = null;
        s.feedbackHTML = '';
        playLabTone('tap');
        renderMontarStage();
    }

    function clearMontarSlots() {
        const s = currentRoundState;
        if (!s || s.exercise !== 'montar' || s.solved) return;
        s.slots = new Array(s.item.syllables.length).fill(null);
        s.pieces.forEach(p => { p.used = false; });
        s.feedbackHTML = '';
        playLabTone('tap');
        renderMontarStage();
    }

    // ==========================================
    // EXERCÍCIO 5: FÁBRICA DE ESCRITA (LETRA POR LETRA EM BLOCOS DE SÍLABAS)
    // ==========================================
    const KB_ROWS = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
    ];

    function setupEscritaRound(item, position, total, usedFallback) {
        currentRoundState = {
            exercise: 'escrita',
            item,
            position,
            total,
            usedFallback,
            sylIndex: 0,
            charIndex: 0,
            wrongCountOnChar: 0,
            hintActive: false,
            solved: false,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderEscritaStage();
        if (typeof speakPhonetic === 'function') speakPhonetic(item.word);
    }

    function getEscritaTargetChar() {
        const s = currentRoundState;
        if (!s || s.solved) return '';
        const syl = s.item.syllables[s.sylIndex];
        return syl ? syl[s.charIndex] : '';
    }

    function renderEscritaStage() {
        const s = currentRoundState;
        const it = s.item;
        const useColors = arenaUsesColors();
        const showHints = arenaShowsHints();
        const targetChar = getEscritaTargetChar();
        const highlightKey = (!s.solved && currentArenaLevel !== 'mestre' && (showHints || s.hintActive || s.wrongCountOnChar >= 2))
            ? baseLetter(targetChar)
            : '';
        const stage = document.getElementById('arena-stage');
        if (!stage) return;

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-5">
                <div class="flex flex-wrap items-center justify-center gap-4">
                    <div class="text-7xl animate-float">${it.emoji}</div>
                    <div class="text-left space-y-1.5">
                        <div class="flex flex-wrap items-center gap-2">
                            ${sourceBadgeHTML(it.source)}
                            <span class="bg-emerald-100 text-emerald-800 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">${it.word.length} LETRAS • ${it.syllables.length} SÍLABAS</span>
                        </div>
                        <p class="font-kid font-bold text-slate-700 text-base uppercase">
                            ${s.solved ? `VOCÊ ESCREVEU ${escapeHtml(it.word)}!` : `DIGITE A ${s.sylIndex + 1}ª SÍLABA (${escapeHtml(it.syllables.length)} AO TODO)!`}
                        </p>
                        <div class="flex flex-wrap items-center gap-2">
                            <button onclick="speakPhonetic('${escapeJsArg(it.word)}')" class="btn-3d bg-blue-600 hover:bg-blue-500 text-white font-kid font-bold px-3.5 py-2 rounded-xl text-xs sm:text-sm uppercase inline-flex items-center gap-1.5">
                                <i class="ph-fill ph-speaker-high text-lg"></i> PALAVRA
                            </button>
                            ${!s.solved ? `
                                <button onclick="speakPhonetic('${escapeJsArg(it.syllables[s.sylIndex])}')" class="btn-3d bg-purple-600 hover:bg-purple-500 text-white font-kid font-bold px-3.5 py-2 rounded-xl text-xs sm:text-sm uppercase inline-flex items-center gap-1.5">
                                    <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR SÍLABA
                                </button>
                                <button onclick="revealEscritaHint()" class="btn-3d bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-3.5 py-2 rounded-xl text-xs sm:text-sm uppercase inline-flex items-center gap-1.5">
                                    💡 DICA
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <!-- Blocos agrupados por sílaba -->
                <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-2">
                    ${it.syllables.map((syl, si) => {
                        const isDoneSyl = s.solved || si < s.sylIndex;
                        const isCurrentSyl = !s.solved && si === s.sylIndex;
                        const boxCls = isDoneSyl
                            ? 'bg-emerald-50 border-emerald-400'
                            : isCurrentSyl
                                ? 'bg-indigo-50 border-indigo-400 shadow-md'
                                : 'bg-slate-50 border-slate-200';
                        return `
                            <div class="p-2.5 sm:p-3 rounded-3xl border-3 ${boxCls} flex flex-col items-center gap-1.5">
                                <span class="text-[10px] font-black uppercase tracking-wider ${isDoneSyl ? 'text-emerald-700' : isCurrentSyl ? 'text-indigo-600' : 'text-slate-400'}">
                                    SÍLABA ${si + 1}
                                </span>
                                <div class="flex items-center gap-1.5">
                                    ${syl.split('').map((ch, ci) => {
                                        const revealed = isDoneSyl || (isCurrentSyl && ci < s.charIndex);
                                        const isCursor = isCurrentSyl && ci === s.charIndex;
                                        if (revealed) {
                                            return `<div class="animate-pop w-11 h-13 sm:w-12 sm:h-14 rounded-xl bg-white border-2 border-emerald-400 flex items-center justify-center font-kid font-bold text-2xl sm:text-3xl shadow-sm">${renderSyl(ch, useColors)}</div>`;
                                        }
                                        if (isCursor) {
                                            return `<div class="w-11 h-13 sm:w-12 sm:h-14 rounded-xl bg-amber-50 border-4 border-dashed border-amber-400 flex items-center justify-center font-kid font-bold text-2xl text-amber-500 animate-pulse">${s.hintActive ? escapeHtml(baseLetter(ch)) : ''}</div>`;
                                        }
                                        return `<div class="w-11 h-13 sm:w-12 sm:h-14 rounded-xl bg-white border-2 border-dashed border-slate-300 flex items-center justify-center font-kid font-bold text-2xl"></div>`;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-2xl p-3.5 rounded-2xl font-kid font-bold text-sm sm:text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                <!-- Teclado Virtual -->
                ${!s.solved ? `
                    <div class="w-full max-w-2xl bg-slate-100 p-3 sm:p-4 rounded-3xl border-2 border-slate-200 flex flex-col gap-2">
                        <span class="text-[11px] font-black text-slate-400 uppercase">TOQUE AQUI OU USE O TECLADO DO COMPUTADOR:</span>
                        ${KB_ROWS.map(row => `
                            <div class="flex justify-center gap-1 sm:gap-1.5">
                                ${row.map(key => {
                                    const isHl = highlightKey && key === highlightKey;
                                    const kCls = isHl
                                        ? 'w-8 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-400 text-indigo-950 border-b-4 border-amber-600 font-kid font-bold text-base sm:text-xl shadow-md animate-pulse flex items-center justify-center'
                                        : 'w-8 h-11 sm:w-12 sm:h-12 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 border-b-4 border-slate-300 font-kid font-bold text-base sm:text-xl shadow-sm active:scale-95 transition flex items-center justify-center';
                                    return `<button onclick="handleEscritaKey('${key}')" class="${kCls}">${key}</button>`;
                                }).join('')}
                            </div>
                        `).join('')}
                    </div>
                ` : `
                    <div class="flex flex-wrap items-center justify-center gap-3">
                        <button onclick="saveCurrentArenaWord()" class="btn-3d bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-5 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            <i class="ph-fill ph-star text-lg"></i> GUARDAR
                        </button>
                        <button onclick="nextArenaItem()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            PRÓXIMA PALAVRA <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                `}
            </div>
        `;
    }

    function revealEscritaHint() {
        const s = currentRoundState;
        if (!s || s.exercise !== 'escrita' || s.solved) return;
        const ch = getEscritaTargetChar();
        s.hintActive = true;
        s.feedbackType = 'warn';
        s.feedbackHTML = `💡 DICA: A PRÓXIMA LETRA É "${escapeHtml(baseLetter(ch))}" (EM "${escapeHtml(s.item.syllables[s.sylIndex])}")!`;
        renderEscritaStage();
        speakLetterPT(ch);
    }

    function handleEscritaKey(rawKey) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'escrita' || s.solved) return;
        const target = getEscritaTargetChar();
        if (!target) return;

        if (baseLetter(rawKey) === baseLetter(target)) {
            s.wrongCountOnChar = 0;
            s.hintActive = false;
            const currentSylText = s.item.syllables[s.sylIndex];
            s.charIndex++;

            if (s.charIndex >= currentSylText.length) {
                // Fechou uma sílaba inteira!
                s.sylIndex++;
                s.charIndex = 0;

                if (s.sylIndex >= s.item.syllables.length) {
                    s.solved = true;
                    s.feedbackType = 'success';
                    s.feedbackHTML = `🎉 INCRÍVEL, RAFAEL! VOCÊ ESCREVEU ${escapeHtml(s.item.word)}!`;
                    markSessionWin('escrita');
                    renderEscritaStage();
                    speakLetterPT(target, () => {
                        if (typeof speakWordWithSyllables === 'function') {
                            speakWordWithSyllables(s.item.syllables, s.item.word);
                        }
                    });
                    return;
                } else {
                    playLabTone('syllable');
                    s.feedbackType = 'success';
                    s.feedbackHTML = `✨ SÍLABA "${escapeHtml(currentSylText)}" COMPLETA!`;
                    renderEscritaStage();
                    speakLetterPT(target, () => {
                        if (typeof speakPhonetic === 'function') speakPhonetic(currentSylText);
                    });
                    return;
                }
            } else {
                playLabTone('tap');
                s.feedbackHTML = '';
                renderEscritaStage();
                speakLetterPT(target);
            }
        } else {
            s.wrongCountOnChar++;
            playLabTone('gentle');
            const currentSylText = s.item.syllables[s.sylIndex];
            s.feedbackType = 'warn';
            if (s.wrongCountOnChar >= 2) {
                s.feedbackHTML = `👂 ESCUTE "${escapeHtml(currentSylText)}"! PROCURANDO A LETRA "${escapeHtml(baseLetter(target))}"!`;
            } else {
                s.feedbackHTML = `QUASE! ESCUTE O SOM DE "${escapeHtml(currentSylText)}" E TENTE DE NOVO!`;
            }
            renderEscritaStage();
            if (s.wrongCountOnChar >= 2 && typeof speakPhonetic === 'function') {
                speakPhonetic(currentSylText);
            }
        }
    }

    // Listener global protegido para teclado físico
    window.addEventListener('keydown', (e) => {
        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
            return;
        }
        if (window.currentLabModule !== 'arena' || currentArenaExercise !== 'escrita') {
            return;
        }
        if (e.key === 'Enter' && currentRoundState && currentRoundState.solved) {
            e.preventDefault();
            nextArenaItem();
            return;
        }
        if (/^[a-zA-ZÀ-ÿ]$/.test(e.key)) {
            handleEscritaKey(e.key.toUpperCase());
        }
    });

    // ==========================================
    // EXERCÍCIO 6: QUAL PALAVRA EU LI? (LEITURA PURA -> IMAGEM)
    // ==========================================
    function pickReadingChoices(targetItem) {
        const all = window.RAFAEL_WORDS || [];
        const usedEmojis = new Set([targetItem.emoji]);
        const chosen = [targetItem];

        // Prioriza distratores da mesma letra inicial / mesmo readingGroup / mesma categoria
        const sameGroup = shuffleArray(all.filter(w => w.word !== targetItem.word && w.readingGroup === targetItem.readingGroup));
        const sameFirst = shuffleArray(all.filter(w => w.word !== targetItem.word && w.word[0] === targetItem.word[0]));
        const sameCat = shuffleArray(all.filter(w => w.word !== targetItem.word && w.category === targetItem.category));
        const rest = shuffleArray(all.filter(w => w.word !== targetItem.word));

        const candidates = sameGroup.concat(sameFirst, sameCat, rest);
        for (let i = 0; i < candidates.length && chosen.length < 4; i++) {
            const c = candidates[i];
            if (!usedEmojis.has(c.emoji) && !chosen.some(x => x.word === c.word)) {
                usedEmojis.add(c.emoji);
                chosen.push(c);
            }
        }
        return shuffleArray(chosen);
    }

    function setupLeituraRound(item, position, total, usedFallback) {
        currentRoundState = {
            exercise: 'leitura',
            item,
            position,
            total,
            usedFallback,
            choices: pickReadingChoices(item),
            wrongWords: [],
            solved: false,
            feedbackHTML: '',
            feedbackType: ''
        };
        renderLeituraStage();
        // NÃO fala automaticamente: objetivo é estimular leitura autônoma!
    }

    function renderLeituraStage() {
        const s = currentRoundState;
        const it = s.item;
        const stage = document.getElementById('arena-stage');
        if (!stage) return;

        let wordDisplayHTML = '';
        if (currentArenaLevel === 'explorador') {
            wordDisplayHTML = it.syllables.map(syl => `
                <span class="bg-white px-5 py-3 rounded-3xl border-4 border-pink-200 shadow-sm font-kid font-bold text-4xl sm:text-5xl">${renderSyl(syl, true)}</span>
            `).join('<span class="font-kid text-3xl text-slate-300 font-bold">-</span>');
        } else if (currentArenaLevel === 'aventureiro') {
            wordDisplayHTML = `<span class="bg-white px-8 py-4 rounded-3xl border-4 border-pink-200 shadow-sm font-kid font-bold text-4xl sm:text-6xl tracking-wide">${renderSyl(it.word, true)}</span>`;
        } else {
            // MESTRE: sem cores fonéticas para leitura autônoma pura
            wordDisplayHTML = `<span class="bg-white px-8 py-4 rounded-3xl border-4 border-slate-300 shadow-sm font-kid font-bold text-4xl sm:text-6xl tracking-wide text-slate-800">${escapeHtml(it.word)}</span>`;
        }

        stage.innerHTML = `
            <div class="flex flex-col items-center text-center space-y-6">
                <div class="flex flex-wrap items-center justify-center gap-2">
                    <span class="bg-pink-100 text-pink-800 font-kid font-black text-xs sm:text-sm px-4 py-1 rounded-full uppercase">👀 LEIA A PALAVRA E TOQUE NO DESENHO CERTO!</span>
                    ${sourceBadgeHTML(it.source)}
                </div>

                <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-2">
                    ${wordDisplayHTML}
                </div>

                <button onclick="speakPhonetic('${escapeJsArg(it.word)}')" class="btn-3d bg-slate-200 hover:bg-slate-300 text-slate-700 font-kid font-bold px-4 py-2 rounded-xl text-xs sm:text-sm uppercase inline-flex items-center gap-1.5">
                    <i class="ph-fill ph-speaker-high text-lg"></i> OUVIR AJUDA
                </button>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl">
                    ${s.choices.map(ch => {
                        const isTarget = ch.word === it.word;
                        const isWrong = s.wrongWords.includes(ch.word);
                        let cls = 'btn-3d bg-white hover:bg-pink-50 border-4 border-slate-200 hover:border-pink-400 py-6 px-3 rounded-3xl flex flex-col items-center justify-center gap-2';
                        if (s.solved && isTarget) cls = 'btn-3d bg-emerald-50 border-4 border-emerald-500 py-6 px-3 rounded-3xl flex flex-col items-center justify-center gap-2 scale-105 magic-glow';
                        else if (isWrong) cls = 'btn-3d bg-amber-50 border-4 border-amber-300 py-6 px-3 rounded-3xl flex flex-col items-center justify-center gap-2 opacity-75';

                        const showLabel = s.solved || isWrong;
                        return `
                            <button onclick="answerLeitura('${escapeJsArg(ch.word)}')" class="${cls}">
                                <span class="text-6xl sm:text-7xl">${ch.emoji}</span>
                                ${showLabel ? `<span class="font-kid font-bold text-xs sm:text-sm uppercase ${isTarget && s.solved ? 'text-emerald-700' : 'text-amber-800'}">${escapeHtml(ch.word)}</span>` : ''}
                            </button>
                        `;
                    }).join('')}
                </div>

                ${s.feedbackHTML ? `
                    <div class="w-full max-w-2xl p-4 rounded-2xl font-kid font-bold text-base uppercase ${
                        s.feedbackType === 'success' ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400 animate-pop' : 'bg-amber-100 text-amber-900 border-2 border-amber-300 gentle-shake'
                    }">${s.feedbackHTML}</div>
                ` : ''}

                ${s.solved ? `
                    <div class="flex flex-wrap items-center justify-center gap-3">
                        <button onclick="saveCurrentArenaWord()" class="btn-3d bg-amber-400 hover:bg-amber-300 text-indigo-950 font-kid font-bold px-5 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            <i class="ph-fill ph-star text-lg"></i> GUARDAR
                        </button>
                        <button onclick="nextArenaItem()" class="btn-3d btn-3d-emerald bg-emerald-600 hover:bg-emerald-500 text-white font-kid font-bold px-6 py-3 rounded-2xl uppercase text-sm inline-flex items-center gap-2">
                            PRÓXIMA LEITURA <i class="ph-bold ph-arrow-right"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function answerLeitura(chosenWord) {
        const s = currentRoundState;
        if (!s || s.exercise !== 'leitura') return;
        const it = s.item;

        if (chosenWord === it.word) {
            if (!s.solved) {
                s.solved = true;
                markSessionWin('leitura');
            }
            s.feedbackType = 'success';
            s.feedbackHTML = `🎉 LEITURA CERTINHA! ${it.emoji} É ${escapeHtml(it.word)}!`;
            renderLeituraStage();
            if (typeof speakWordWithSyllables === 'function') speakWordWithSyllables(it.syllables, it.word);
        } else {
            playLabTone('gentle');
            if (!s.wrongWords.includes(chosenWord)) s.wrongWords.push(chosenWord);
            s.feedbackType = 'warn';
            s.feedbackHTML = `ESSE DESENHO É "${escapeHtml(chosenWord)}". PROCURE "${escapeHtml(it.word)}"!`;
            renderLeituraStage();
        }
    }

    function initArena() {
        renderArenaControls();
        if (!currentRoundState) {
            nextArenaItem();
        }
    }

    // Exporta funções globais para handlers inline no HTML
    window.initEncontrosModule = initEncontrosModule;
    window.selectEncontroGroup = selectEncontroGroup;
    window.selectEncontroPair = selectEncontroPair;
    window.toggleEncontroMagic = toggleEncontroMagic;
    window.speakCurrentEncontroWord = speakCurrentEncontroWord;
    window.saveCurrentEncontroWord = saveCurrentEncontroWord;

    window.initArena = initArena;
    window.selectArenaExercise = selectArenaExercise;
    window.selectArenaCategory = selectArenaCategory;
    window.selectArenaLevel = selectArenaLevel;
    window.reshuffleArenaDeck = reshuffleArenaDeck;
    window.nextArenaItem = nextArenaItem;
    window.saveCurrentArenaWord = saveCurrentArenaWord;

    window.answerCompletar = answerCompletar;
    window.answerDuelo = answerDuelo;
    window.tapDetetiveSyllable = tapDetetiveSyllable;
    window.fixDetetive = fixDetetive;
    window.pickMontarPiece = pickMontarPiece;
    window.removeMontarSlot = removeMontarSlot;
    window.clearMontarSlots = clearMontarSlots;
    window.revealEscritaHint = revealEscritaHint;
    window.handleEscritaKey = handleEscritaKey;
    window.answerLeitura = answerLeitura;
    window.updateLabStatsUI = updateStatsUI;
})();
