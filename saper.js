/* ============================================================
   🚩 САПЁР — «Мы следим за сценой. Господь следит за нами.
   Сапёр следит за Вами)»
   Автор: Константин Леонидович Карманов
   ============================================================ */

(function () {
    'use strict';

    // Подключаем аккуратный шрифт Inter, если страница ещё не подгрузила его
    if (!document.querySelector('link[href*="fonts.googleapis.com/css2?family=Inter"]')) {
        const fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
        document.head.appendChild(fontLink);
    }

    // --- 1. ВНЕДРЕНИЕ СТИЛЕЙ ---
    const style = document.createElement('style');
    style.textContent = `
        #saper-trigger {
            position: fixed;
            left: 20px;
            bottom: 20px;
            z-index: 9990;
            width: 52px;
            height: 52px;
            background: #1C1C1F;
            border: 1px solid rgba(197, 160, 89, 0.65);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            cursor: pointer;
            opacity: 0.45;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
            transition: opacity 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
        }
        #saper-trigger:hover {
            opacity: 1;
            transform: scale(1.08);
            border-color: #D4B475;
            box-shadow: 0 0 22px rgba(197, 160, 89, 0.45);
        }

        /* Модальное окно и гарантия видимого курсора */
        #saper-modal {
            position: fixed;
            inset: 0;
            z-index: 10050;
            background: rgba(12, 12, 14, 0.84);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            cursor: auto !important;
            animation: saperFadeIn 0.25s ease;
        }
        #saper-modal.active {
            display: flex;
        }
        #saper-modal,
        #saper-modal * {
            font-family: 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }
        #saper-modal button,
        #saper-modal .saper-cell,
        #saper-modal .saper-close,
        #saper-modal .saper-diff-btn,
        #saper-modal .saper-restart {
            cursor: pointer !important;
        }
        #saper-modal .saper-cell.revealed {
            cursor: default !important;
        }

        @keyframes saperFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .saper-window {
            background: linear-gradient(180deg, #FCFBF8 0%, #F6F4EE 100%);
            border-radius: 18px;
            max-width: 540px;
            width: 100%;
            padding: 32px 26px 26px;
            box-shadow: 0 32px 85px rgba(0, 0, 0, 0.6);
            border: 1px solid rgba(197, 160, 89, 0.35);
            border-top: 4px solid #C5A059;
            position: relative;
            cursor: auto !important;
            animation: saperSlideUp 0.32s cubic-bezier(0.2, 0.85, 0.3, 1);
            max-height: 95vh;
            overflow-y: auto;
        }
        @keyframes saperSlideUp {
            from { transform: translateY(22px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }

        .saper-close {
            position: absolute;
            top: 14px;
            right: 16px;
            background: rgba(24, 24, 26, 0.05);
            border: 1px solid rgba(24, 24, 26, 0.1);
            border-radius: 50%;
            width: 36px;
            height: 36px;
            font-size: 22px;
            color: #3A3A40;
            line-height: 1;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .saper-close:hover {
            background: rgba(197, 160, 89, 0.18);
            border-color: #C5A059;
            color: #18181A;
            transform: rotate(90deg);
        }

        .saper-title {
            font-size: 1.08rem;
            font-weight: 700;
            color: #18181A;
            text-align: center;
            margin-bottom: 6px;
            letter-spacing: 1.4px;
            text-transform: uppercase;
        }
        .saper-slogan {
            font-size: 0.82rem;
            color: #63636B;
            text-align: center;
            font-style: italic;
            line-height: 1.55;
            margin-bottom: 20px;
            padding: 0 12px;
        }

        /* Панель управления */
        .saper-controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            margin-bottom: 16px;
            flex-wrap: wrap;
        }
        .saper-difficulty {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
        }
        .saper-diff-btn {
            padding: 7px 13px;
            font-size: 0.78rem;
            border: 1px solid rgba(24, 24, 26, 0.14);
            background: #FFFFFF;
            border-radius: 8px;
            color: #3A3A40;
            transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
            font-weight: 600;
            letter-spacing: 0.2px;
        }
        .saper-diff-btn:hover {
            border-color: #C5A059;
            color: #8E6D2B;
        }
        .saper-diff-btn.active {
            background: #18181A;
            color: #F7F5F0;
            border-color: #18181A;
        }

        .saper-stats {
            display: flex;
            gap: 14px;
            font-size: 0.88rem;
            font-weight: 700;
            color: #18181A;
            font-variant-numeric: tabular-nums;
            background: #FFFFFF;
            padding: 6px 12px;
            border-radius: 8px;
            border: 1px solid rgba(197, 160, 89, 0.28);
        }
        .saper-stats span {
            color: #9A7734;
        }

        /* Игровое поле */
        .saper-board-wrap {
            display: flex;
            justify-content: center;
            margin-bottom: 14px;
            overflow-x: auto;
        }
        .saper-board {
            display: grid;
            gap: 3px;
            background: #E4DFD4;
            padding: 6px;
            border-radius: 10px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            user-select: none;
            -webkit-user-select: none;
            touch-action: manipulation;
        }
        .saper-cell {
            width: 31px;
            height: 31px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 24, 26, 0.06);
            border-radius: 5px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
            transition: background-color 0.12s ease, transform 0.12s ease, box-shadow 0.12s ease;
            color: #18181A;
            padding: 0;
            line-height: 1;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
            -webkit-touch-callout: none;
        }
        .saper-cell:hover:not(.revealed) {
            background: #F4EFE4;
            border-color: rgba(197, 160, 89, 0.45);
        }
        .saper-cell:active:not(.revealed) {
            transform: scale(0.95);
        }
        .saper-cell.holding {
            box-shadow: inset 0 0 0 2px #C5A059;
            background: #F9F3E6;
        }
        .saper-cell.revealed {
            background: #EFECE4;
            box-shadow: none;
            border-color: rgba(24, 24, 26, 0.04);
        }
        .saper-cell.mine {
            background: #D93829 !important;
            color: #FFFFFF;
        }
        .saper-cell.flag {
            color: #9A7734;
            background: #FFFDF8;
            border-color: rgba(197, 160, 89, 0.5);
        }
        .saper-cell.wrong {
            background: #FDE8E8 !important;
            color: #D93829;
        }

        /* Цвета цифр */
        .saper-cell[data-n="1"] { color: #1976D2; }
        .saper-cell[data-n="2"] { color: #2E7D32; }
        .saper-cell[data-n="3"] { color: #C62828; }
        .saper-cell[data-n="4"] { color: #6A1B9A; }
        .saper-cell[data-n="5"] { color: #D84315; }
        .saper-cell[data-n="6"] { color: #00838F; }
        .saper-cell[data-n="7"] { color: #18181A; }
        .saper-cell[data-n="8"] { color: #5C5C63; }

        .saper-hint {
            text-align: center;
            font-size: 0.76rem;
            color: #6B6B73;
            margin-bottom: 10px;
            line-height: 1.45;
        }

        /* Статус */
        .saper-status {
            text-align: center;
            font-size: 0.94rem;
            font-weight: 700;
            min-height: 24px;
            color: #18181A;
            margin-bottom: 12px;
            line-height: 1.45;
        }
        .saper-status.win {
            color: #2E7D32;
        }
        .saper-status.lose {
            color: #C62828;
        }

        /* Кнопка рестарта */
        .saper-restart {
            display: block;
            width: 100%;
            padding: 12px 16px;
            background: #18181A;
            color: #F7F5F0;
            border: 1px solid #18181A;
            border-radius: 10px;
            font-size: 0.92rem;
            font-weight: 600;
            letter-spacing: 0.3px;
            transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .saper-restart:hover {
            background: #9A7734;
            border-color: #9A7734;
            color: #FFFFFF;
            transform: translateY(-1px);
        }

        /* Адаптив */
        @media (max-width: 480px) {
            #saper-trigger {
                width: 46px;
                height: 46px;
                font-size: 20px;
                left: 14px;
                bottom: 14px;
            }
            .saper-window {
                padding: 26px 14px 20px;
                border-radius: 14px;
            }
            .saper-cell {
                width: 26px;
                height: 26px;
                font-size: 12px;
            }
            .saper-title {
                font-size: 0.96rem;
            }
            .saper-slogan {
                font-size: 0.75rem;
            }
            .saper-controls {
                flex-direction: column;
            }
        }
        @media (max-width: 380px) {
            .saper-cell {
                width: 22px;
                height: 22px;
                font-size: 11px;
            }
        }
    `;
    document.head.appendChild(style);

    // --- 2. ИКОНКА-ТРИГГЕР ---
    const trigger = document.createElement('div');
    trigger.id = 'saper-trigger';
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.innerHTML = '🚩';
    trigger.title = 'Секретный уровень для своих';
    trigger.setAttribute('aria-label', 'Открыть игру Сапёр');
    document.body.appendChild(trigger);

    // --- 3. МОДАЛЬНОЕ ОКНО ---
    const modal = document.createElement('div');
    modal.id = 'saper-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Сапёр: технический перерыв');
    modal.innerHTML = `
        <div class="saper-window">
            <button type="button" class="saper-close" aria-label="Закрыть">×</button>
            <div class="saper-title">🚩 Сапёр: технический перерыв</div>
            <div class="saper-slogan">Мы следим за сценой. Господь следит за нами.<br>Сапёр следит за Вами)</div>
            <div class="saper-controls">
                <div class="saper-difficulty">
                    <button type="button" class="saper-diff-btn active" data-level="easy">Новичок</button>
                    <button type="button" class="saper-diff-btn" data-level="medium">Средний</button>
                    <button type="button" class="saper-diff-btn" data-level="hard">Сложный</button>
                </div>
                <div class="saper-stats">
                    <div>💣 <span id="saper-mines">10</span></div>
                    <div>⏱ <span id="saper-time">0</span></div>
                </div>
            </div>
            <div class="saper-board-wrap">
                <div class="saper-board" id="saper-board"></div>
            </div>
            <div class="saper-hint">На компе: клик — разминировать, правый клик — флажок.<br>На смартфоне: удержание 1 сек. — поставить или снять флажок.</div>
            <div class="saper-status" id="saper-status"></div>
            <button type="button" class="saper-restart" id="saper-restart">Начать заново</button>
        </div>
    `;
    document.body.appendChild(modal);

    // --- 4. ИГРОВАЯ ЛОГИКА ---
    const boardEl = modal.querySelector('#saper-board');
    const statusEl = modal.querySelector('#saper-status');
    const minesEl = modal.querySelector('#saper-mines');
    const timeEl = modal.querySelector('#saper-time');
    const restartBtn = modal.querySelector('#saper-restart');
    const diffBtns = modal.querySelectorAll('.saper-diff-btn');
    const closeBtn = modal.querySelector('.saper-close');

    const LEVELS = {
        easy:   { rows: 9,  cols: 9,  mines: 10 },
        medium: { rows: 12, cols: 12, mines: 22 },
        hard:   { rows: 14, cols: 14, mines: 35 }
    };

    const LONG_PRESS_MS = 1000;

    let currentLevel = 'easy';
    let rows, cols, totalMines;
    let grid = [];
    let revealed = [];
    let flagged = [];
    let gameOver = false;
    let firstMove = true;
    let timer = null;
    let seconds = 0;
    let flagsUsed = 0;
    let savedBodyCursorActive = false;

    function openModal() {
        savedBodyCursorActive = document.body.classList.contains('custom-cursor-active');
        if (savedBodyCursorActive) {
            document.body.classList.remove('custom-cursor-active');
        }
        modal.classList.add('active');
        if (!timer && !gameOver) initGame();
    }

    function closeModal() {
        modal.classList.remove('active');
        if (savedBodyCursorActive) {
            document.body.classList.add('custom-cursor-active');
        }
    }

    function initGame() {
        const cfg = LEVELS[currentLevel];
        rows = cfg.rows;
        cols = cfg.cols;
        totalMines = cfg.mines;

        grid = Array.from({ length: rows }, () => Array(cols).fill(0));
        revealed = Array.from({ length: rows }, () => Array(cols).fill(false));
        flagged = Array.from({ length: rows }, () => Array(cols).fill(false));
        gameOver = false;
        firstMove = true;
        flagsUsed = 0;
        seconds = 0;

        clearInterval(timer);
        timer = null;
        timeEl.textContent = '0';
        statusEl.textContent = '';
        statusEl.className = 'saper-status';
        minesEl.textContent = totalMines;

        renderBoard();
    }

    function renderBoard() {
        boardEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
        boardEl.innerHTML = '';

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = document.createElement('button');
                cell.type = 'button';
                cell.className = 'saper-cell';
                cell.dataset.r = r;
                cell.dataset.c = c;

                let pressTimer = null;
                let longPressTriggered = false;
                let startX = 0;
                let startY = 0;

                const clearPress = () => {
                    if (pressTimer) {
                        clearTimeout(pressTimer);
                        pressTimer = null;
                    }
                    cell.classList.remove('holding');
                };

                cell.addEventListener('click', () => {
                    if (longPressTriggered) {
                        longPressTriggered = false;
                        return;
                    }
                    handleClick(r, c);
                });

                cell.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    handleFlag(r, c);
                });

                // Удержание 1 сек. для постановки и снятия флажка на смартфоне
                cell.addEventListener('touchstart', (e) => {
                    if (gameOver || revealed[r][c]) return;
                    if (e.touches && e.touches.length === 1) {
                        startX = e.touches[0].clientX;
                        startY = e.touches[0].clientY;
                    }
                    longPressTriggered = false;
                    clearPress();
                    cell.classList.add('holding');

                    pressTimer = setTimeout(() => {
                        pressTimer = null;
                        longPressTriggered = true;
                        cell.classList.remove('holding');
                        handleFlag(r, c);
                        if (navigator.vibrate) {
                            navigator.vibrate(25);
                        }
                    }, LONG_PRESS_MS);
                }, { passive: true });

                cell.addEventListener('touchmove', (e) => {
                    if (!pressTimer || !e.touches || !e.touches.length) return;
                    const dx = Math.abs(e.touches[0].clientX - startX);
                    const dy = Math.abs(e.touches[0].clientY - startY);
                    if (dx > 12 || dy > 12) {
                        clearPress();
                    }
                }, { passive: true });

                cell.addEventListener('touchend', () => {
                    clearPress();
                });

                cell.addEventListener('touchcancel', () => {
                    clearPress();
                    longPressTriggered = false;
                });

                boardEl.appendChild(cell);
            }
        }
    }

    function startTimer() {
        if (timer) return;
        timer = setInterval(() => {
            seconds++;
            timeEl.textContent = seconds;
        }, 1000);
    }

    function placeMines(safeR, safeC) {
        const safeZone = new Set();
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                safeZone.add(`${safeR + dr},${safeC + dc}`);
            }
        }

        let placed = 0;
        while (placed < totalMines) {
            const r = Math.floor(Math.random() * rows);
            const c = Math.floor(Math.random() * cols);
            if (grid[r][c] === -1) continue;
            if (safeZone.has(`${r},${c}`)) continue;
            grid[r][c] = -1;
            placed++;
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === -1) continue;
                let count = 0;
                for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                        if (dr === 0 && dc === 0) continue;
                        const nr = r + dr, nc = c + dc;
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === -1) count++;
                    }
                }
                grid[r][c] = count;
            }
        }
    }

    function getCell(r, c) {
        return boardEl.children[r * cols + c];
    }

    function handleClick(r, c) {
        if (gameOver || revealed[r][c] || flagged[r][c]) return;

        if (firstMove) {
            placeMines(r, c);
            firstMove = false;
            startTimer();
        }

        if (grid[r][c] === -1) {
            revealAllMines();
            gameOver = true;
            clearInterval(timer);
            statusEl.textContent = '💥 Подрыв! Попробуйте ещё раз.';
            statusEl.className = 'saper-status lose';
            return;
        }

        revealCell(r, c);
        checkWin();
    }

    function revealCell(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (revealed[r][c] || flagged[r][c]) return;

        revealed[r][c] = true;
        const cell = getCell(r, c);
        cell.classList.add('revealed');

        if (grid[r][c] > 0) {
            cell.textContent = grid[r][c];
            cell.dataset.n = grid[r][c];
        } else {
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    if (dr === 0 && dc === 0) continue;
                    revealCell(r + dr, c + dc);
                }
            }
        }
    }

    function handleFlag(r, c) {
        if (gameOver || revealed[r][c]) return;

        flagged[r][c] = !flagged[r][c];
        flagsUsed += flagged[r][c] ? 1 : -1;
        const cell = getCell(r, c);
        cell.classList.toggle('flag', flagged[r][c]);
        cell.textContent = flagged[r][c] ? '🚩' : '';
        minesEl.textContent = totalMines - flagsUsed;
    }

    function revealAllMines() {
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === -1) {
                    const cell = getCell(r, c);
                    cell.classList.add('revealed', 'mine');
                    cell.textContent = '💣';
                } else if (flagged[r][c]) {
                    const cell = getCell(r, c);
                    cell.classList.add('wrong');
                    cell.textContent = '✕';
                }
            }
        }
    }

    function checkWin() {
        let revealedCount = 0;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (revealed[r][c]) revealedCount++;
            }
        }
        if (revealedCount === rows * cols - totalMines) {
            gameOver = true;
            clearInterval(timer);
            statusEl.textContent = `🎉 Победа! Вы понравитесь техническому директору! Время: ${seconds} сек.`;
            statusEl.className = 'saper-status win';
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (grid[r][c] === -1 && !flagged[r][c]) {
                        const cell = getCell(r, c);
                        cell.classList.add('flag');
                        cell.textContent = '🚩';
                    }
                }
            }
            minesEl.textContent = 0;
        }
    }

    // --- 5. СОБЫТИЯ ---
    trigger.addEventListener('click', openModal);
    trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal();
        }
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    restartBtn.addEventListener('click', () => {
        initGame();
    });

    diffBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            diffBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLevel = btn.dataset.level;
            initGame();
        });
    });

    boardEl.addEventListener('contextmenu', (e) => e.preventDefault());

    initGame();

})();
