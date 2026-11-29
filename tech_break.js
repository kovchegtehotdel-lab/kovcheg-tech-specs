/* ============================================================
   🎛️ УГОЛОК ТЕХНИЧЕСКОГО ПЕРЕРЫВА — Премиум-хаб мини-игр (v2)
   Единые кастомные золотые SVG-логотипы игр, строгая вёрстка
   карточек без переносов и выхода текста за рамки, адаптивный Сапёр.
   ============================================================ */

(function () {
    'use strict';

    if (window.__techBreakHubLoaded) return;
    window.__techBreakHubLoaded = true;

    if (!document.querySelector('link[href*="fonts.googleapis.com/css2?family=Inter"]')) {
        const fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
        document.head.appendChild(fontLink);
    }

    const style = document.createElement('style');
    style.textContent = `
        /* ---------------- КНОПКА-ЗНАЧОК УГОЛКА ---------------- */
        #tbh-trigger {
            position: fixed;
            left: 20px;
            bottom: 20px;
            z-index: 9990;
            width: 54px;
            height: 54px;
            background: radial-gradient(circle at 30% 25%, #2B2A25 0%, #161619 75%);
            border: 1px solid rgba(197, 160, 89, 0.72);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #E8C987;
            cursor: pointer;
            opacity: 0.56;
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 232, 179, 0.18);
            transition: opacity 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
        }
        #tbh-trigger svg {
            width: 24px;
            height: 24px;
            display: block;
        }
        #tbh-trigger:hover {
            opacity: 1;
            transform: scale(1.08);
            border-color: #DFBE7B;
            box-shadow: 0 0 24px rgba(197, 160, 89, 0.5), 0 12px 30px rgba(0, 0, 0, 0.4);
        }

        /* ---------------- БАЗОВОЕ МОДАЛЬНОЕ ОКНО ---------------- */
        #tbh-modal {
            position: fixed;
            inset: 0;
            z-index: 10050;
            background: rgba(10, 10, 12, 0.86);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            display: none;
            align-items: center;
            justify-content: center;
            padding: 18px;
            cursor: auto !important;
            animation: tbhFadeIn 0.24s ease;
        }
        #tbh-modal.active {
            display: flex;
        }
        #tbh-modal,
        #tbh-modal * {
            font-family: 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            box-sizing: border-box;
        }
        #tbh-modal button {
            cursor: pointer !important;
        }

        @keyframes tbhFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .tbh-window {
            background: linear-gradient(180deg, #FCFBF8 0%, #F5F2EA 100%);
            border-radius: 20px;
            width: 100%;
            max-width: 730px;
            max-height: 94vh;
            overflow-y: auto;
            padding: 28px 28px 26px;
            box-shadow: 0 34px 90px rgba(0, 0, 0, 0.65);
            border: 1px solid rgba(197, 160, 89, 0.38);
            border-top: 4px solid #C5A059;
            position: relative;
            animation: tbhSlideUp 0.3s cubic-bezier(0.2, 0.85, 0.3, 1);
        }
        .tbh-window.game-wide {
            max-width: 640px;
        }
        .tbh-window.game-compact {
            max-width: 450px;
        }

        @keyframes tbhSlideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }

        .tbh-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 18px;
            padding-right: 44px;
        }
        .tbh-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 7px 13px;
            border-radius: 9px;
            border: 1px solid rgba(24, 24, 26, 0.14);
            background: #FFFFFF;
            color: #26262A;
            font-size: 0.8rem;
            font-weight: 600;
            transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .tbh-back-btn:hover {
            border-color: #C5A059;
            color: #8E6D2B;
            background: #FCF9F2;
        }
        .tbh-crumb {
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 1.2px;
            text-transform: uppercase;
            color: #9A7734;
        }

        .tbh-close {
            position: absolute;
            top: 16px;
            right: 18px;
            background: rgba(24, 24, 26, 0.05);
            border: 1px solid rgba(24, 24, 26, 0.12);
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
        .tbh-close:hover {
            background: rgba(197, 160, 89, 0.2);
            border-color: #C5A059;
            color: #18181A;
            transform: rotate(90deg);
        }

        /* ---------------- МЕНЮ ВЫБОРА ИГР ---------------- */
        .tbh-hero {
            text-align: center;
            margin-bottom: 22px;
            padding: 0 28px;
        }
        .tbh-badge {
            display: inline-block;
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            color: #9A7734;
            background: rgba(197, 160, 89, 0.14);
            border: 1px solid rgba(197, 160, 89, 0.35);
            padding: 4px 12px;
            border-radius: 999px;
            margin-bottom: 10px;
        }
        .tbh-main-title {
            font-size: 1.28rem;
            font-weight: 800;
            color: #18181A;
            letter-spacing: 0.4px;
            margin: 0 0 6px;
        }
        .tbh-main-sub {
            font-size: 0.84rem;
            color: #5E5E66;
            line-height: 1.5;
            max-width: 540px;
            margin: 0 auto;
        }

        .tbh-menu-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
        }

        .tbh-game-card {
            text-align: left;
            background: #FFFFFF;
            border: 1px solid rgba(24, 24, 26, 0.09);
            border-radius: 14px;
            padding: 16px 17px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            overflow: hidden;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
            transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .tbh-game-card:hover {
            transform: translateY(-2px);
            border-color: #C5A059;
            background: #FFFDF9;
            box-shadow: 0 12px 26px rgba(154, 119, 52, 0.14);
        }

        .tbh-card-head {
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 0;
        }
        .tbh-card-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: linear-gradient(145deg, #242320 0%, #141417 100%);
            color: #E8C987;
            border: 1px solid rgba(197, 160, 89, 0.5);
            box-shadow: inset 0 1px 0 rgba(255, 232, 179, 0.14), 0 3px 8px rgba(0, 0, 0, 0.12);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .tbh-game-card:hover .tbh-card-icon {
            border-color: #DFBE7B;
            transform: scale(1.04);
        }
        .tbh-card-icon svg {
            width: 22px;
            height: 22px;
            display: block;
        }

        .tbh-card-meta {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
            min-width: 0;
            flex: 1;
        }
        .tbh-card-title {
            font-size: 0.98rem;
            font-weight: 700;
            color: #18181A;
            line-height: 1.2;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100%;
        }
        .tbh-card-tag {
            display: inline-block;
            font-size: 0.69rem;
            font-weight: 600;
            color: #8E6D2B;
            background: rgba(197, 160, 89, 0.14);
            border: 1px solid rgba(197, 160, 89, 0.25);
            padding: 2px 8px;
            border-radius: 6px;
            line-height: 1.35;
            max-width: 100%;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .tbh-card-desc {
            font-size: 0.8rem;
            color: #56565E;
            line-height: 1.48;
            margin: 0;
        }
        .tbh-card-cta {
            margin-top: auto;
            padding-top: 6px;
            border-top: 1px solid rgba(24, 24, 26, 0.06);
            font-size: 0.78rem;
            font-weight: 700;
            color: #18181A;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .tbh-game-card:hover .tbh-card-cta {
            color: #9A7734;
        }

        /* ---------------- ОБЩИЕ ЭЛЕМЕНТЫ ИГР ---------------- */
        .game-header {
            text-align: center;
            margin-bottom: 14px;
        }
        .game-title {
            font-size: 1.08rem;
            font-weight: 800;
            color: #18181A;
            letter-spacing: 0.8px;
            text-transform: uppercase;
            margin-bottom: 4px;
        }
        .game-sub {
            font-size: 0.8rem;
            color: #63636B;
            line-height: 1.48;
        }
        .game-rules-box {
            background: rgba(197, 160, 89, 0.1);
            border: 1px solid rgba(197, 160, 89, 0.28);
            border-radius: 10px;
            padding: 8px 12px;
            font-size: 0.76rem;
            color: #4A4A52;
            line-height: 1.5;
            text-align: center;
            margin-bottom: 14px;
        }
        .game-status {
            text-align: center;
            font-size: 0.9rem;
            font-weight: 700;
            min-height: 22px;
            color: #18181A;
            margin-bottom: 12px;
            line-height: 1.42;
        }
        .game-status.win { color: #2E7D32; }
        .game-status.lose { color: #C62828; }

        .game-primary-btn {
            display: block;
            width: 100%;
            padding: 12px 16px;
            background: #18181A;
            color: #F7F5F0;
            border: 1px solid #18181A;
            border-radius: 11px;
            font-size: 0.9rem;
            font-weight: 600;
            transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .game-primary-btn:hover {
            background: #9A7734;
            border-color: #9A7734;
            color: #FFFFFF;
        }

        /* ---------------- САПЁР (АДАПТИВНЫЙ И МАСШТАБИРУЕМЫЙ) ---------------- */
        .sp-controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            margin-bottom: 12px;
            flex-wrap: wrap;
        }
        .sp-diffs {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
        }
        .sp-diff-btn {
            padding: 7px 12px;
            font-size: 0.78rem;
            font-weight: 600;
            border-radius: 8px;
            border: 1px solid rgba(24, 24, 26, 0.14);
            background: #FFFFFF;
            color: #3A3A40;
            transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .sp-diff-btn.active {
            background: #18181A;
            color: #F7F5F0;
            border-color: #18181A;
        }
        .sp-stats {
            display: flex;
            gap: 14px;
            font-size: 0.86rem;
            font-weight: 700;
            color: #18181A;
            font-variant-numeric: tabular-nums;
            background: #FFFFFF;
            padding: 6px 12px;
            border-radius: 8px;
            border: 1px solid rgba(197, 160, 89, 0.3);
        }
        .sp-stats span { color: #9A7734; }

        .sp-board-wrap {
            width: 100%;
            display: flex;
            justify-content: center;
            margin-bottom: 12px;
        }
        .sp-board {
            --sp-cell: 32px;
            display: grid;
            grid-template-columns: repeat(var(--sp-cols, 9), var(--sp-cell));
            gap: 2px;
            background: #E2DDD1;
            padding: 6px;
            border-radius: 10px;
            border: 1px solid rgba(197, 160, 89, 0.32);
            user-select: none;
            -webkit-user-select: none;
            touch-action: manipulation;
        }
        .sp-cell {
            width: var(--sp-cell);
            height: var(--sp-cell);
            background: #FFFFFF;
            border: 1px solid rgba(24, 24, 26, 0.06);
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: calc(var(--sp-cell) * 0.45);
            font-weight: 700;
            font-variant-numeric: tabular-nums;
            color: #18181A;
            padding: 0;
            line-height: 1;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
            -webkit-touch-callout: none;
        }
        .sp-cell:hover:not(.revealed) {
            background: #F4EFE4;
            border-color: rgba(197, 160, 89, 0.45);
        }
        .sp-cell.holding {
            box-shadow: inset 0 0 0 2px #C5A059;
            background: #F9F3E6;
        }
        .sp-cell.revealed {
            background: #EFECE4;
            box-shadow: none;
            border-color: rgba(24, 24, 26, 0.04);
        }
        .sp-cell.mine {
            background: #D93829 !important;
            color: #FFFFFF;
        }
        .sp-cell.flag {
            color: #9A7734;
            background: #FFFDF8;
            border-color: rgba(197, 160, 89, 0.5);
        }
        .sp-cell.wrong {
            background: #FDE8E8 !important;
            color: #D93829;
        }
        .sp-cell[data-n="1"] { color: #1976D2; }
        .sp-cell[data-n="2"] { color: #2E7D32; }
        .sp-cell[data-n="3"] { color: #C62828; }
        .sp-cell[data-n="4"] { color: #6A1B9A; }
        .sp-cell[data-n="5"] { color: #D84315; }
        .sp-cell[data-n="6"] { color: #00838F; }
        .sp-cell[data-n="7"] { color: #18181A; }
        .sp-cell[data-n="8"] { color: #5C5C63; }

        /* ---------------- ПЯТНАШКИ ---------------- */
        .ft-stats {
            display: flex;
            justify-content: center;
            gap: 18px;
            font-size: 0.86rem;
            font-weight: 700;
            color: #18181A;
            font-variant-numeric: tabular-nums;
            background: #FFFFFF;
            padding: 7px 16px;
            border-radius: 8px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            width: fit-content;
            margin: 0 auto 14px;
        }
        .ft-stats span { color: #9A7734; }
        .ft-board {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
            background: #E4DFD4;
            padding: 10px;
            border-radius: 12px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            max-width: 320px;
            width: 100%;
            aspect-ratio: 1 / 1;
            margin: 0 auto 14px;
            user-select: none;
            touch-action: manipulation;
        }
        .ft-tile {
            background: #FFFFFF;
            border: 1px solid rgba(197, 160, 89, 0.35);
            border-radius: 8px;
            font-size: 1.2rem;
            font-weight: 700;
            color: #18181A;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
        }
        .ft-tile.correct { color: #2E7D32; border-color: rgba(46, 125, 50, 0.45); }
        .ft-tile.empty {
            background: rgba(24, 24, 26, 0.05);
            border: 1px dashed rgba(24, 24, 26, 0.14);
            box-shadow: none;
            cursor: default !important;
        }

        /* ---------------- 2048 ---------------- */
        .g2-stats {
            display: flex;
            justify-content: center;
            gap: 18px;
            font-size: 0.86rem;
            font-weight: 700;
            color: #18181A;
            font-variant-numeric: tabular-nums;
            background: #FFFFFF;
            padding: 7px 16px;
            border-radius: 8px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            width: fit-content;
            margin: 0 auto 14px;
        }
        .g2-stats span { color: #9A7734; }
        .g2-board {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
            background: #E4DFD4;
            padding: 10px;
            border-radius: 12px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            max-width: 320px;
            width: 100%;
            aspect-ratio: 1 / 1;
            margin: 0 auto 14px;
            user-select: none;
            touch-action: none;
        }
        .g2-tile {
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 1.25rem;
            background: rgba(255, 255, 255, 0.55);
            color: #18181A;
        }
        .g2-tile[data-v="2"] { background: #FFFDF7; }
        .g2-tile[data-v="4"] { background: #F7EFE0; }
        .g2-tile[data-v="8"] { background: #EAD3A3; }
        .g2-tile[data-v="16"] { background: #DEB974; }
        .g2-tile[data-v="32"] { background: #C5A059; color: #FFFFFF; }
        .g2-tile[data-v="64"] { background: #AD8740; color: #FFFFFF; }
        .g2-tile[data-v="128"] { background: #8F6C2C; color: #FFFFFF; font-size: 1.1rem; }
        .g2-tile[data-v="256"] { background: #6E511D; color: #FFFFFF; font-size: 1.1rem; }
        .g2-tile[data-v="512"] { background: #4E3812; color: #F7E5B7; font-size: 1.1rem; }
        .g2-tile[data-v="1024"] { background: #2A251D; color: #F2D28B; font-size: 0.96rem; }
        .g2-tile[data-v="2048"] { background: #18181A; color: #FFE39A; border: 1px solid #C5A059; font-size: 0.96rem; }

        /* ---------------- ЗМЕЙКА ---------------- */
        .sn-stats {
            display: flex;
            justify-content: center;
            gap: 18px;
            font-size: 0.86rem;
            font-weight: 700;
            color: #18181A;
            font-variant-numeric: tabular-nums;
            background: #FFFFFF;
            padding: 7px 16px;
            border-radius: 8px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            width: fit-content;
            margin: 0 auto 12px;
        }
        .sn-stats span { color: #9A7734; }
        .sn-canvas-wrap {
            display: flex;
            justify-content: center;
            margin-bottom: 12px;
        }
        #sn-canvas {
            background: #161619;
            border-radius: 10px;
            border: 2px solid rgba(197, 160, 89, 0.45);
            max-width: 100%;
            touch-action: none;
        }
        .sn-pad {
            display: none;
            flex-direction: column;
            align-items: center;
            gap: 6px;
            margin-bottom: 12px;
        }
        .sn-pad-row { display: flex; gap: 8px; }
        .sn-pad-btn {
            width: 48px;
            height: 40px;
            border-radius: 8px;
            border: 1px solid rgba(24, 24, 26, 0.16);
            background: #FFFFFF;
            color: #18181A;
            font-size: 1rem;
            font-weight: 700;
        }

        /* ---------------- КРЕСТИКИ-НОЛИКИ ---------------- */
        .tt-modes {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-bottom: 14px;
        }
        .tt-mode-btn {
            padding: 7px 14px;
            font-size: 0.78rem;
            font-weight: 600;
            border-radius: 8px;
            border: 1px solid rgba(24, 24, 26, 0.14);
            background: #FFFFFF;
            color: #3A3A40;
        }
        .tt-mode-btn.active {
            background: #18181A;
            color: #F7F5F0;
            border-color: #18181A;
        }
        .tt-board {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
            background: #E4DFD4;
            padding: 10px;
            border-radius: 12px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            max-width: 270px;
            width: 100%;
            aspect-ratio: 1 / 1;
            margin: 0 auto 14px;
            user-select: none;
        }
        .tt-cell {
            background: #FFFFFF;
            border: 1px solid rgba(24, 24, 26, 0.08);
            border-radius: 8px;
            font-size: 2rem;
            font-weight: 700;
            color: #18181A;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
        }
        .tt-cell.x { color: #9A7734; }
        .tt-cell.o { color: #18181A; }
        .tt-cell.win { background: #E8F5E9; border-color: #2E7D32; }

        /* ---------------- НАЙДИ ПАРУ ---------------- */
        .mm-stats {
            display: flex;
            justify-content: center;
            gap: 18px;
            font-size: 0.86rem;
            font-weight: 700;
            color: #18181A;
            font-variant-numeric: tabular-nums;
            background: #FFFFFF;
            padding: 7px 16px;
            border-radius: 8px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            width: fit-content;
            margin: 0 auto 14px;
        }
        .mm-stats span { color: #9A7734; }
        .mm-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
            background: #E4DFD4;
            padding: 10px;
            border-radius: 12px;
            border: 1px solid rgba(197, 160, 89, 0.28);
            max-width: 310px;
            width: 100%;
            margin: 0 auto 14px;
            user-select: none;
        }
        .mm-card {
            aspect-ratio: 1 / 1;
            background: #FFFFFF;
            border: 1px solid rgba(24, 24, 26, 0.1);
            border-radius: 8px;
            font-size: 1.35rem;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
        }
        .mm-card.open { background: #FFFDF8; border-color: #C5A059; }
        .mm-card.matched { background: #E8F5E9; border-color: #2E7D32; cursor: default !important; }

        /* ---------------- АДАПТИВНОСТЬ ---------------- */
        @media (max-width: 768px) {
            .sn-pad { display: flex; }
        }
        @media (max-width: 640px) {
            .tbh-menu-grid { grid-template-columns: 1fr; }
            .tbh-window { padding: 24px 16px 20px; border-radius: 16px; }
            .tbh-hero { padding: 0 26px; }
            .tbh-main-title { font-size: 1.12rem; }
        }
        @media (max-width: 480px) {
            #tbh-trigger {
                width: 48px;
                height: 48px;
                left: 14px;
                bottom: 14px;
            }
            .sp-controls { flex-direction: column; align-items: stretch; }
            .sp-diffs { justify-content: center; }
            .sp-stats { justify-content: center; }
        }
    `;
    document.head.appendChild(style);

    /* ---------------- КАСТОМНЫЕ ЗОЛОТЫЕ SVG-ЛОГОТИПЫ ---------------- */
    const ICONS = {
        hub: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/>
            <line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>
            <circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/>
        </svg>`,
        saper: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 20V4"/>
            <path d="M6 4l11 4.2L6 12.5" fill="currentColor" fill-opacity="0.24"/>
            <path d="M4 20h5"/>
        </svg>`,
        fifteen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" fill="currentColor" fill-opacity="0.22"/>
            <rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/>
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/>
            <rect x="14.5" y="14.5" width="5" height="5" rx="1.2" stroke-dasharray="2 2" opacity="0.6"/>
        </svg>`,
        g2048: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="currentColor" fill-opacity="0.14"/>
            <path d="M8.5 12h7M12 8.5v7"/>
            <circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none"/>
            <circle cx="16.5" cy="16.5" r="1" fill="currentColor" stroke="none"/>
        </svg>`,
        snake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 17h7.5a3 3 0 0 0 0-6h-3a3 3 0 0 1 0-6H16"/>
            <circle cx="19" cy="5" r="1.6" fill="currentColor" stroke="none"/>
        </svg>`,
        ttt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 5l5.5 5.5M10.5 5L5 10.5"/>
            <circle cx="16.5" cy="16.5" r="3.2"/>
            <line x1="12" y1="3.5" x2="12" y2="20.5" opacity="0.35" stroke-width="1.4"/>
            <line x1="3.5" y1="12" x2="20.5" y2="12" opacity="0.35" stroke-width="1.4"/>
        </svg>`,
        memory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3.5" y="5.5" width="9.5" height="13" rx="2"/>
            <rect x="11" y="3.5" width="9.5" height="13" rx="2" fill="#18181A"/>
            <path d="M15.75 7.8l1.6 2.2-1.6 2.2-1.6-2.2 1.6-2.2z" fill="currentColor" stroke="none"/>
        </svg>`
    };

    const GAMES_META = [
        {
            id: 'saper',
            icon: ICONS.saper,
            title: 'Сапёр',
            tag: 'Логика · 3 уровня',
            desc: 'Открывайте безопасные клетки по цифрам-подсказкам и отмечайте мины флажками. Поле автоматически подстраивается под любой экран.',
            windowClass: 'game-wide'
        },
        {
            id: 'fifteen',
            icon: ICONS.fifteen,
            title: 'Пятнашки',
            tag: 'Головоломка · 4×4',
            desc: 'Сдвиньте пронумерованные плитки от 1 до 15 в правильном порядке за минимальное число ходов и секунд.',
            windowClass: 'game-compact'
        },
        {
            id: 'g2048',
            icon: ICONS.g2048,
            title: '2048',
            tag: 'Стратегия · Рекорд',
            desc: 'Сдвигайте плитки и объединяйте одинаковые числа, чтобы дойти до 2048 и побить свой лучший результат.',
            windowClass: 'game-compact'
        },
        {
            id: 'snake',
            icon: ICONS.snake,
            title: 'Змейка',
            tag: 'Реакция · Аркада',
            desc: 'Управляйте змейкой, собирайте золотые точки, растите и не задевайте стены и собственный хвост.',
            windowClass: 'game-compact'
        },
        {
            id: 'ttt',
            icon: ICONS.ttt,
            title: 'Крестики-нолики',
            tag: 'Дуэль · Бот или 2 игрока',
            desc: 'Быстрая партия на поле 3×3: сыграйте против компьютера или передайте управление напарнику рядом.',
            windowClass: 'game-compact'
        },
        {
            id: 'memory',
            icon: ICONS.memory,
            title: 'Найди пару',
            tag: 'Внимание · 8 пар',
            desc: 'Переворачивайте карточки и находите одинаковые символы сценического и технического пульта за минимум ходов.',
            windowClass: 'game-compact'
        }
    ];

    const trigger = document.createElement('div');
    trigger.id = 'tbh-trigger';
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.innerHTML = ICONS.hub;
    trigger.title = 'Уголок технического перерыва — выбор мини-игр';
    trigger.setAttribute('aria-label', 'Открыть уголок технического перерыва');
    document.body.appendChild(trigger);

    const modal = document.createElement('div');
    modal.id = 'tbh-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Уголок технического перерыва');
    modal.innerHTML = `
        <div class="tbh-window" id="tbh-window">
            <button type="button" class="tbh-close" id="tbh-close" aria-label="Закрыть">×</button>

            <div class="tbh-topbar" id="tbh-topbar" style="display:none;">
                <button type="button" class="tbh-back-btn" id="tbh-back">← Все игры</button>
                <div class="tbh-crumb" id="tbh-crumb">УГОЛОК ТЕХНИЧЕСКОГО ПЕРЕРЫВА</div>
            </div>

            <div id="tbh-menu-view">
                <div class="tbh-hero">
                    <div class="tbh-badge">Уголок технического перерыва</div>
                    <h2 class="tbh-main-title">Выберите мини-игру для паузы</h2>
                    <p class="tbh-main-sub">Мы следим за сценой. Господь следит за нами. А здесь можно на минуту переключиться между делами.</p>
                </div>
                <div class="tbh-menu-grid" id="tbh-menu-grid"></div>
            </div>

            <div id="tbh-game-view" style="display:none;"></div>
        </div>
    `;
    document.body.appendChild(modal);

    const winEl = modal.querySelector('#tbh-window');
    const closeBtn = modal.querySelector('#tbh-close');
    const topbarEl = modal.querySelector('#tbh-topbar');
    const backBtn = modal.querySelector('#tbh-back');
    const crumbEl = modal.querySelector('#tbh-crumb');
    const menuView = modal.querySelector('#tbh-menu-view');
    const menuGrid = modal.querySelector('#tbh-menu-grid');
    const gameView = modal.querySelector('#tbh-game-view');

    let activeGameId = null;
    let savedCursor = false;
    let cleanups = [];

    function registerCleanup(fn) {
        cleanups.push(fn);
    }

    function runGameCleanups() {
        while (cleanups.length) {
            const fn = cleanups.pop();
            try { fn(); } catch (_) {}
        }
    }

    function openModal() {
        savedCursor = document.body.classList.contains('custom-cursor-active');
        if (savedCursor) document.body.classList.remove('custom-cursor-active');
        modal.classList.add('active');
        showMenu();
    }

    function closeModal() {
        runGameCleanups();
        activeGameId = null;
        modal.classList.remove('active');
        if (savedCursor) document.body.classList.add('custom-cursor-active');
    }

    function showMenu() {
        runGameCleanups();
        activeGameId = null;
        winEl.className = 'tbh-window';
        topbarEl.style.display = 'none';
        gameView.style.display = 'none';
        gameView.innerHTML = '';
        menuView.style.display = 'block';
    }

    function showGame(gameId) {
        const meta = GAMES_META.find(g => g.id === gameId);
        if (!meta) return;
        runGameCleanups();
        activeGameId = gameId;
        winEl.className = `tbh-window ${meta.windowClass || ''}`.trim();
        menuView.style.display = 'none';
        topbarEl.style.display = 'flex';
        crumbEl.textContent = meta.title;
        gameView.innerHTML = '';
        gameView.style.display = 'block';

        if (gameId === 'saper') mountSaper(gameView);
        else if (gameId === 'fifteen') mountFifteen(gameView);
        else if (gameId === 'g2048') mount2048(gameView);
        else if (gameId === 'snake') mountSnake(gameView);
        else if (gameId === 'ttt') mountTTT(gameView);
        else if (gameId === 'memory') mountMemory(gameView);
    }

    function renderMenuCards() {
        menuGrid.innerHTML = '';
        GAMES_META.forEach(item => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'tbh-game-card';
            card.innerHTML = `
                <div class="tbh-card-head">
                    <span class="tbh-card-icon">${item.icon}</span>
                    <div class="tbh-card-meta">
                        <span class="tbh-card-title">${item.title}</span>
                        <span class="tbh-card-tag">${item.tag}</span>
                    </div>
                </div>
                <p class="tbh-card-desc">${item.desc}</p>
                <div class="tbh-card-cta">
                    <span>Запустить игру</span>
                    <span>→</span>
                </div>
            `;
            card.addEventListener('click', () => showGame(item.id));
            menuGrid.appendChild(card);
        });
    }

    /* ---------------- ИГРА 1: САПЁР (АДАПТИВНЫЙ МАСШТАБ) ---------------- */
    function mountSaper(container) {
        container.innerHTML = `
            <div class="game-header">
                <div class="game-title">Сапёр</div>
                <div class="game-sub">Сапёр следит за Вами)</div>
            </div>
            <div class="game-rules-box">
                <strong>Как играть:</strong> цифра показывает, сколько мин вокруг клетки. На ПК: клик — открыть, правый клик — флажок. На смартфоне: тап — открыть, удержание 1 сек. — флажок.
            </div>
            <div class="sp-controls">
                <div class="sp-diffs">
                    <button type="button" class="sp-diff-btn active" data-level="easy">Новичок (9×9)</button>
                    <button type="button" class="sp-diff-btn" data-level="medium">Средний (12×12)</button>
                    <button type="button" class="sp-diff-btn" data-level="hard">Сложный (14×14)</button>
                </div>
                <div class="sp-stats">
                    <div>💣 <span id="sp-mines">10</span></div>
                    <div>⏱ <span id="sp-time">0</span></div>
                </div>
            </div>
            <div class="sp-board-wrap">
                <div class="sp-board" id="sp-board"></div>
            </div>
            <div class="game-status" id="sp-status"></div>
            <button type="button" class="game-primary-btn" id="sp-restart">Начать заново</button>
        `;

        const LEVELS = {
            easy:   { rows: 9,  cols: 9,  mines: 10 },
            medium: { rows: 12, cols: 12, mines: 22 },
            hard:   { rows: 14, cols: 14, mines: 35 }
        };

        const boardEl = container.querySelector('#sp-board');
        const minesEl = container.querySelector('#sp-mines');
        const timeEl = container.querySelector('#sp-time');
        const statusEl = container.querySelector('#sp-status');
        const restartBtn = container.querySelector('#sp-restart');
        const diffBtns = container.querySelectorAll('.sp-diff-btn');

        let level = 'easy';
        let rows, cols, totalMines;
        let grid = [], revealed = [], flagged = [];
        let gameOver = false, firstMove = true, timer = null, seconds = 0, flagsUsed = 0;

        function fitCellSize() {
            const availWidth = Math.min(window.innerWidth - 66, 560);
            const gapTotal = (cols - 1) * 2 + 12;
            const rawSize = Math.floor((availWidth - gapTotal) / cols);
            const cellPx = Math.max(18, Math.min(34, rawSize));
            boardEl.style.setProperty('--sp-cols', cols);
            boardEl.style.setProperty('--sp-cell', `${cellPx}px`);
        }

        const onResize = () => fitCellSize();
        window.addEventListener('resize', onResize);
        registerCleanup(() => {
            clearInterval(timer);
            window.removeEventListener('resize', onResize);
        });

        function startTimer() {
            if (timer) return;
            timer = setInterval(() => {
                seconds++;
                timeEl.textContent = seconds;
            }, 1000);
        }

        function initGame() {
            clearInterval(timer);
            timer = null;
            seconds = 0;
            flagsUsed = 0;
            gameOver = false;
            firstMove = true;

            const cfg = LEVELS[level];
            rows = cfg.rows;
            cols = cfg.cols;
            totalMines = cfg.mines;

            grid = Array.from({ length: rows }, () => Array(cols).fill(0));
            revealed = Array.from({ length: rows }, () => Array(cols).fill(false));
            flagged = Array.from({ length: rows }, () => Array(cols).fill(false));

            minesEl.textContent = totalMines;
            timeEl.textContent = '0';
            statusEl.textContent = '';
            statusEl.className = 'game-status';

            fitCellSize();
            renderBoard();
        }

        function renderBoard() {
            boardEl.innerHTML = '';
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const cell = document.createElement('button');
                    cell.type = 'button';
                    cell.className = 'sp-cell';

                    let pressTimer = null;
                    let longPressTriggered = false;
                    let sx = 0, sy = 0;

                    const clearPress = () => {
                        if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
                        cell.classList.remove('holding');
                    };

                    cell.addEventListener('click', () => {
                        if (longPressTriggered) { longPressTriggered = false; return; }
                        handleClick(r, c);
                    });

                    cell.addEventListener('contextmenu', (e) => {
                        e.preventDefault();
                        handleFlag(r, c);
                    });

                    cell.addEventListener('touchstart', (e) => {
                        if (gameOver || revealed[r][c]) return;
                        if (e.touches && e.touches.length === 1) {
                            sx = e.touches[0].clientX;
                            sy = e.touches[0].clientY;
                        }
                        longPressTriggered = false;
                        clearPress();
                        cell.classList.add('holding');
                        pressTimer = setTimeout(() => {
                            pressTimer = null;
                            longPressTriggered = true;
                            cell.classList.remove('holding');
                            handleFlag(r, c);
                            if (navigator.vibrate) navigator.vibrate(25);
                        }, 1000);
                    }, { passive: true });

                    cell.addEventListener('touchmove', (e) => {
                        if (!pressTimer || !e.touches || !e.touches.length) return;
                        if (Math.abs(e.touches[0].clientX - sx) > 12 || Math.abs(e.touches[0].clientY - sy) > 12) {
                            clearPress();
                        }
                    }, { passive: true });

                    cell.addEventListener('touchend', clearPress);
                    cell.addEventListener('touchcancel', () => { clearPress(); longPressTriggered = false; });

                    boardEl.appendChild(cell);
                }
            }
        }

        function placeMines(safeR, safeC) {
            const safeSet = new Set();
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    safeSet.add(`${safeR + dr},${safeC + dc}`);
                }
            }
            let placed = 0;
            while (placed < totalMines) {
                const r = Math.floor(Math.random() * rows);
                const c = Math.floor(Math.random() * cols);
                if (grid[r][c] === -1 || safeSet.has(`${r},${c}`)) continue;
                grid[r][c] = -1;
                placed++;
            }
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (grid[r][c] === -1) continue;
                    let cnt = 0;
                    for (let dr = -1; dr <= 1; dr++) {
                        for (let dc = -1; dc <= 1; dc++) {
                            if (dr === 0 && dc === 0) continue;
                            const nr = r + dr, nc = c + dc;
                            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === -1) cnt++;
                        }
                    }
                    grid[r][c] = cnt;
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
                statusEl.className = 'game-status lose';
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
                        if (dr !== 0 || dc !== 0) revealCell(r + dr, c + dc);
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
            let openCnt = 0;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (revealed[r][c]) openCnt++;
                }
            }
            if (openCnt === rows * cols - totalMines) {
                gameOver = true;
                clearInterval(timer);
                statusEl.textContent = `🎉 Победа! Вы понравитесь техническому директору! Время: ${seconds} сек.`;
                statusEl.className = 'game-status win';
                minesEl.textContent = 0;
            }
        }

        diffBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                diffBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                level = btn.dataset.level;
                initGame();
            });
        });

        restartBtn.addEventListener('click', initGame);
        initGame();
    }

    /* ---------------- ИГРА 2: ПЯТНАШКИ ---------------- */
    function mountFifteen(container) {
        container.innerHTML = `
            <div class="game-header">
                <div class="game-title">Пятнашки</div>
                <div class="game-sub">Соберите числа от 1 до 15 по порядку</div>
            </div>
            <div class="game-rules-box">
                <strong>Как играть:</strong> нажимайте на плитку рядом с пустой клеткой, делайте свайп или используйте стрелки клавиатуры.
            </div>
            <div class="ft-stats">
                <div>Ходы: <span id="ft-moves">0</span></div>
                <div>⏱ <span id="ft-time">0</span> сек.</div>
            </div>
            <div class="ft-board" id="ft-board"></div>
            <div class="game-status win" id="ft-status"></div>
            <button type="button" class="game-primary-btn" id="ft-restart">Перемешать заново</button>
        `;

        const boardEl = container.querySelector('#ft-board');
        const movesEl = container.querySelector('#ft-moves');
        const timeEl = container.querySelector('#ft-time');
        const statusEl = container.querySelector('#ft-status');
        const restartBtn = container.querySelector('#ft-restart');

        let tiles = [], moves = 0, seconds = 0, timer = null, started = false, solved = false;
        registerCleanup(() => clearInterval(timer));

        function startTimer() {
            if (timer) return;
            timer = setInterval(() => { seconds++; timeEl.textContent = seconds; }, 1000);
        }

        function isSolved() {
            for (let i = 0; i < 15; i++) if (tiles[i] !== i + 1) return false;
            return tiles[15] === 0;
        }

        function initGame() {
            clearInterval(timer);
            timer = null; seconds = 0; moves = 0; started = false; solved = false;
            movesEl.textContent = '0'; timeEl.textContent = '0'; statusEl.textContent = '';

            tiles = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0];
            let emptyIdx = 15, lastIdx = -1;
            for (let i = 0; i < 180; i++) {
                const r = Math.floor(emptyIdx / 4), c = emptyIdx % 4;
                const nb = [];
                if (r > 0) nb.push((r - 1) * 4 + c);
                if (r < 3) nb.push((r + 1) * 4 + c);
                if (c > 0) nb.push(r * 4 + (c - 1));
                if (c < 3) nb.push(r * 4 + (c + 1));
                const f = nb.filter(x => x !== lastIdx);
                const pool = f.length ? f : nb;
                const pick = pool[Math.floor(Math.random() * pool.length)];
                [tiles[emptyIdx], tiles[pick]] = [tiles[pick], tiles[emptyIdx]];
                lastIdx = emptyIdx; emptyIdx = pick;
            }
            if (isSolved()) [tiles[14], tiles[13]] = [tiles[13], tiles[14]];
            render();
        }

        function tryMoveIndex(idx) {
            if (solved || idx < 0 || idx > 15 || tiles[idx] === 0) return;
            const emptyIdx = tiles.indexOf(0);
            const r1 = Math.floor(idx / 4), c1 = idx % 4;
            const r2 = Math.floor(emptyIdx / 4), c2 = emptyIdx % 4;
            if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
            if (!started) { started = true; startTimer(); }
            [tiles[emptyIdx], tiles[idx]] = [tiles[idx], tiles[emptyIdx]];
            moves++; movesEl.textContent = moves;
            render();
            if (isSolved()) {
                solved = true; clearInterval(timer);
                statusEl.textContent = `🎉 Собрано! Ходов: ${moves}, время: ${seconds} сек.`;
            }
        }

        function tryMoveDir(dr, dc) {
            const emptyIdx = tiles.indexOf(0);
            const er = Math.floor(emptyIdx / 4), ec = emptyIdx % 4;
            const tr = er - dr, tc = ec - dc;
            if (tr >= 0 && tr < 4 && tc >= 0 && tc < 4) tryMoveIndex(tr * 4 + tc);
        }

        function render() {
            boardEl.innerHTML = '';
            tiles.forEach((val, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'ft-tile';
                if (val === 0) {
                    btn.classList.add('empty'); btn.disabled = true;
                } else {
                    btn.textContent = val;
                    if (val === idx + 1) btn.classList.add('correct');
                    btn.addEventListener('click', () => tryMoveIndex(idx));
                }
                boardEl.appendChild(btn);
            });
        }

        const onKey = (e) => {
            if (activeGameId !== 'fifteen') return;
            if (e.key === 'ArrowUp') { e.preventDefault(); tryMoveDir(-1, 0); }
            if (e.key === 'ArrowDown') { e.preventDefault(); tryMoveDir(1, 0); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); tryMoveDir(0, -1); }
            if (e.key === 'ArrowRight') { e.preventDefault(); tryMoveDir(0, 1); }
        };
        document.addEventListener('keydown', onKey);
        registerCleanup(() => document.removeEventListener('keydown', onKey));

        let sx = 0, sy = 0;
        boardEl.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
        }, { passive: true });
        boardEl.addEventListener('touchend', (e) => {
            if (!e.changedTouches || !e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 28) return;
            if (Math.abs(dx) > Math.abs(dy)) tryMoveDir(0, dx > 0 ? 1 : -1);
            else tryMoveDir(dy > 0 ? 1 : -1, 0);
        }, { passive: true });

        restartBtn.addEventListener('click', initGame);
        initGame();
    }

    /* ---------------- ИГРА 3: 2048 ---------------- */
    function mount2048(container) {
        container.innerHTML = `
            <div class="game-header">
                <div class="game-title">2048</div>
                <div class="game-sub">Объединяйте одинаковые числа и доберитесь до 2048</div>
            </div>
            <div class="game-rules-box">
                <strong>Как играть:</strong> сдвигайте плитки стрелками или свайпами. Две одинаковые плитки сливаются в сумму.
            </div>
            <div class="g2-stats">
                <div>Счёт: <span id="g2-score">0</span></div>
                <div>Рекорд: <span id="g2-best">0</span></div>
            </div>
            <div class="g2-board" id="g2-board"></div>
            <div class="game-status win" id="g2-status"></div>
            <button type="button" class="game-primary-btn" id="g2-restart">Новая партия</button>
        `;

        const boardEl = container.querySelector('#g2-board');
        const scoreEl = container.querySelector('#g2-score');
        const bestEl = container.querySelector('#g2-best');
        const statusEl = container.querySelector('#g2-status');
        const restartBtn = container.querySelector('#g2-restart');

        let board = [], score = 0;
        let best = Number(localStorage.getItem('tech_break_2048_best') || 0);
        let wonAnnounced = false;
        bestEl.textContent = best;

        function spawnTile() {
            const empty = [];
            for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (board[r][c] === 0) empty.push([r, c]);
            if (!empty.length) return;
            const [r, c] = empty[Math.floor(Math.random() * empty.length)];
            board[r][c] = Math.random() < 0.9 ? 2 : 4;
        }

        function initGame() {
            board = Array.from({ length: 4 }, () => Array(4).fill(0));
            score = 0; wonAnnounced = false; scoreEl.textContent = '0';
            statusEl.textContent = ''; statusEl.className = 'game-status win';
            spawnTile(); spawnTile(); render();
        }

        function slideLine(line) {
            const filtered = line.filter(v => v !== 0);
            const merged = [];
            let gained = 0;
            for (let i = 0; i < filtered.length; i++) {
                if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
                    const val = filtered[i] * 2;
                    merged.push(val); gained += val; i++;
                } else merged.push(filtered[i]);
            }
            while (merged.length < 4) merged.push(0);
            return { line: merged, gained };
        }

        function hasMovesLeft() {
            for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
                if (board[r][c] === 0) return true;
                if (c < 3 && board[r][c] === board[r][c + 1]) return true;
                if (r < 3 && board[r][c] === board[r + 1][c]) return true;
            }
            return false;
        }

        function move(dir) {
            let moved = false, addScore = 0;
            const next = board.map(row => row.slice());
            if (dir === 'left' || dir === 'right') {
                for (let r = 0; r < 4; r++) {
                    let row = next[r].slice();
                    if (dir === 'right') row.reverse();
                    const res = slideLine(row);
                    if (dir === 'right') res.line.reverse();
                    if (res.line.some((v, i) => v !== next[r][i])) moved = true;
                    next[r] = res.line; addScore += res.gained;
                }
            } else {
                for (let c = 0; c < 4; c++) {
                    let col = [next[0][c], next[1][c], next[2][c], next[3][c]];
                    if (dir === 'down') col.reverse();
                    const res = slideLine(col);
                    if (dir === 'down') res.line.reverse();
                    for (let r = 0; r < 4; r++) {
                        if (res.line[r] !== next[r][c]) moved = true;
                        next[r][c] = res.line[r];
                    }
                    addScore += res.gained;
                }
            }
            if (!moved) return;
            board = next; score += addScore; scoreEl.textContent = score;
            if (score > best) {
                best = score; bestEl.textContent = best;
                localStorage.setItem('tech_break_2048_best', String(best));
            }
            spawnTile(); render();
            if (board.some(row => row.some(v => v >= 2048)) && !wonAnnounced) {
                wonAnnounced = true;
                statusEl.textContent = '🎉 2048 собрано! Можно продолжать ради рекорда.';
            } else if (!hasMovesLeft()) {
                statusEl.textContent = 'Ходов больше нет — начните новую партию.';
                statusEl.className = 'game-status lose';
            }
        }

        function render() {
            boardEl.innerHTML = '';
            for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
                const v = board[r][c];
                const tile = document.createElement('div');
                tile.className = 'g2-tile';
                if (v > 0) { tile.dataset.v = v; tile.textContent = v; }
                boardEl.appendChild(tile);
            }
        }

        const onKey = (e) => {
            if (activeGameId !== 'g2048') return;
            if (e.key === 'ArrowUp') { e.preventDefault(); move('up'); }
            if (e.key === 'ArrowDown') { e.preventDefault(); move('down'); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); move('left'); }
            if (e.key === 'ArrowRight') { e.preventDefault(); move('right'); }
        };
        document.addEventListener('keydown', onKey);
        registerCleanup(() => document.removeEventListener('keydown', onKey));

        let sx = 0, sy = 0;
        boardEl.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
        }, { passive: true });
        boardEl.addEventListener('touchend', (e) => {
            if (!e.changedTouches || !e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 28) return;
            if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
            else move(dy > 0 ? 'down' : 'up');
        }, { passive: true });

        restartBtn.addEventListener('click', initGame);
        initGame();
    }

    /* ---------------- ИГРА 4: ЗМЕЙКА ---------------- */
    function mountSnake(container) {
        container.innerHTML = `
            <div class="game-header">
                <div class="game-title">Змейка</div>
                <div class="game-sub">Собирайте золотые точки и не врезайтесь в границы</div>
            </div>
            <div class="game-rules-box">
                <strong>Как играть:</strong> стрелки или WASD на ПК, свайпы или кнопки направления на смартфоне.
            </div>
            <div class="sn-stats">
                <div>Счёт: <span id="sn-score">0</span></div>
                <div>Рекорд: <span id="sn-best">0</span></div>
            </div>
            <div class="sn-canvas-wrap">
                <canvas id="sn-canvas" width="300" height="300"></canvas>
            </div>
            <div class="sn-pad">
                <button type="button" class="sn-pad-btn" data-dir="up">↑</button>
                <div class="sn-pad-row">
                    <button type="button" class="sn-pad-btn" data-dir="left">←</button>
                    <button type="button" class="sn-pad-btn" data-dir="down">↓</button>
                    <button type="button" class="sn-pad-btn" data-dir="right">→</button>
                </div>
            </div>
            <div class="game-status lose" id="sn-status"></div>
            <button type="button" class="game-primary-btn" id="sn-restart">Начать заново</button>
        `;

        const canvas = container.querySelector('#sn-canvas');
        const ctx = canvas.getContext('2d');
        const scoreEl = container.querySelector('#sn-score');
        const bestEl = container.querySelector('#sn-best');
        const statusEl = container.querySelector('#sn-status');
        const restartBtn = container.querySelector('#sn-restart');
        const padBtns = container.querySelectorAll('.sn-pad-btn');

        const GRID = 15, CELL = canvas.width / GRID;
        let snake = [], dir = { x: 1, y: 0 }, nextDir = { x: 1, y: 0 }, food = { x: 10, y: 7 };
        let score = 0, best = Number(localStorage.getItem('tech_break_snake_best') || 0), loop = null, gameOver = false;
        bestEl.textContent = best;
        registerCleanup(() => clearInterval(loop));

        function spawnFood() {
            const occ = new Set(snake.map(s => `${s.x},${s.y}`));
            const free = [];
            for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (!occ.has(`${x},${y}`)) free.push({ x, y });
            if (free.length) food = free[Math.floor(Math.random() * free.length)];
        }

        function setDirection(name) {
            if (gameOver) return;
            if (name === 'up' && dir.y !== 1) nextDir = { x: 0, y: -1 };
            if (name === 'down' && dir.y !== -1) nextDir = { x: 0, y: 1 };
            if (name === 'left' && dir.x !== 1) nextDir = { x: -1, y: 0 };
            if (name === 'right' && dir.x !== -1) nextDir = { x: 1, y: 0 };
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
            ctx.lineWidth = 1;
            for (let i = 1; i < GRID; i++) {
                ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, canvas.height); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(canvas.width, i * CELL); ctx.stroke();
            }
            ctx.fillStyle = '#E3C482';
            ctx.beginPath();
            ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL * 0.34, 0, Math.PI * 2);
            ctx.fill();
            snake.forEach((seg, idx) => {
                ctx.fillStyle = idx === 0 ? '#C5A059' : '#EAE6DC';
                ctx.beginPath();
                ctx.roundRect(seg.x * CELL + 2, seg.y * CELL + 2, CELL - 4, CELL - 4, 4);
                ctx.fill();
            });
        }

        function finishGame() {
            gameOver = true; clearInterval(loop); loop = null;
            statusEl.textContent = `Столкновение! Итоговый счёт: ${score}`;
        }

        function step() {
            if (gameOver) return;
            dir = nextDir;
            const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
            if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID || snake.some(s => s.x === head.x && s.y === head.y)) {
                finishGame(); return;
            }
            snake.unshift(head);
            if (head.x === food.x && head.y === food.y) {
                score++; scoreEl.textContent = score;
                if (score > best) {
                    best = score; bestEl.textContent = best;
                    localStorage.setItem('tech_break_snake_best', String(best));
                }
                spawnFood();
            } else snake.pop();
            draw();
        }

        function initGame() {
            clearInterval(loop);
            snake = [{ x: 5, y: 7 }, { x: 4, y: 7 }, { x: 3, y: 7 }];
            dir = { x: 1, y: 0 }; nextDir = { x: 1, y: 0 };
            score = 0; gameOver = false; scoreEl.textContent = '0'; statusEl.textContent = '';
            spawnFood(); draw();
            loop = setInterval(step, 145);
        }

        const onKey = (e) => {
            if (activeGameId !== 'snake') return;
            const k = e.key.toLowerCase();
            if (e.key === 'ArrowUp' || k === 'w') { e.preventDefault(); setDirection('up'); }
            if (e.key === 'ArrowDown' || k === 's') { e.preventDefault(); setDirection('down'); }
            if (e.key === 'ArrowLeft' || k === 'a') { e.preventDefault(); setDirection('left'); }
            if (e.key === 'ArrowRight' || k === 'd') { e.preventDefault(); setDirection('right'); }
        };
        document.addEventListener('keydown', onKey);
        registerCleanup(() => document.removeEventListener('keydown', onKey));

        padBtns.forEach(btn => btn.addEventListener('click', () => setDirection(btn.dataset.dir)));

        let sx = 0, sy = 0;
        canvas.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
        }, { passive: true });
        canvas.addEventListener('touchend', (e) => {
            if (!e.changedTouches || !e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
            if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? 'right' : 'left');
            else setDirection(dy > 0 ? 'down' : 'up');
        }, { passive: true });

        restartBtn.addEventListener('click', initGame);
        initGame();
    }

    /* ---------------- ИГРА 5: КРЕСТИКИ-НОЛИКИ ---------------- */
    function mountTTT(container) {
        container.innerHTML = `
            <div class="game-header">
                <div class="game-title">Крестики-нолики</div>
                <div class="game-sub">Быстрая партия на три в ряд</div>
            </div>
            <div class="game-rules-box">
                <strong>Как играть:</strong> поставьте три своих знака по горизонтали, вертикали или диагонали.
            </div>
            <div class="tt-modes">
                <button type="button" class="tt-mode-btn active" data-mode="bot">Против компьютера</button>
                <button type="button" class="tt-mode-btn" data-mode="pvp">Вдвоём</button>
            </div>
            <div class="tt-board" id="tt-board"></div>
            <div class="game-status" id="tt-status"></div>
            <button type="button" class="game-primary-btn" id="tt-restart">Новая партия</button>
        `;

        const boardEl = container.querySelector('#tt-board');
        const statusEl = container.querySelector('#tt-status');
        const restartBtn = container.querySelector('#tt-restart');
        const modeBtns = container.querySelectorAll('.tt-mode-btn');

        const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        let cells = Array(9).fill(''), turn = 'X', mode = 'bot', done = false;

        function checkWinner(arr) {
            for (const [a, b, c] of LINES) if (arr[a] && arr[a] === arr[b] && arr[a] === arr[c]) return { winner: arr[a], line: [a, b, c] };
            if (arr.every(Boolean)) return { winner: 'draw', line: [] };
            return null;
        }

        function initGame() {
            cells = Array(9).fill(''); turn = 'X'; done = false;
            statusEl.textContent = mode === 'bot' ? 'Ваш ход (X)' : 'Ходит X';
            render();
        }

        function botMove() {
            if (done) return;
            for (const [a, b, c] of LINES) {
                const vals = [cells[a], cells[b], cells[c]];
                if (vals.filter(v => v === 'O').length === 2 && vals.includes('')) { placeMark([a, b, c][vals.indexOf('')], 'O'); return; }
            }
            for (const [a, b, c] of LINES) {
                const vals = [cells[a], cells[b], cells[c]];
                if (vals.filter(v => v === 'X').length === 2 && vals.includes('')) { placeMark([a, b, c][vals.indexOf('')], 'O'); return; }
            }
            if (!cells[4]) { placeMark(4, 'O'); return; }
            const empty = cells.map((v, i) => v === '' ? i : -1).filter(i => i >= 0);
            if (empty.length) placeMark(empty[Math.floor(Math.random() * empty.length)], 'O');
        }

        function placeMark(idx, mark) {
            if (done || cells[idx]) return;
            cells[idx] = mark;
            const res = checkWinner(cells);
            if (res) {
                done = true; render(res.line);
                if (res.winner === 'draw') statusEl.textContent = 'Ничья!';
                else if (mode === 'bot') statusEl.textContent = res.winner === 'X' ? '🎉 Вы победили!' : 'Компьютер выиграл раунд';
                else statusEl.textContent = `🎉 Победил ${res.winner}!`;
                return;
            }
            turn = mark === 'X' ? 'O' : 'X';
            statusEl.textContent = mode === 'bot' ? (turn === 'X' ? 'Ваш ход (X)' : 'Ход компьютера...') : `Ходит ${turn}`;
            render();
        }

        function handleCell(idx) {
            if (done || cells[idx] || (mode === 'bot' && turn !== 'X')) return;
            placeMark(idx, turn);
            if (!done && mode === 'bot' && turn === 'O') setTimeout(botMove, 220);
        }

        function render(winLine = []) {
            boardEl.innerHTML = '';
            cells.forEach((val, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button'; btn.className = 'tt-cell';
                if (val) { btn.textContent = val; btn.classList.add(val.toLowerCase()); }
                if (winLine.includes(idx)) btn.classList.add('win');
                btn.addEventListener('click', () => handleCell(idx));
                boardEl.appendChild(btn);
            });
        }

        modeBtns.forEach(btn => btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active'); mode = btn.dataset.mode; initGame();
        }));
        restartBtn.addEventListener('click', initGame);
        initGame();
    }

    /* ---------------- ИГРА 6: НАЙДИ ПАРУ ---------------- */
    function mountMemory(container) {
        container.innerHTML = `
            <div class="game-header">
                <div class="game-title">Найди пару</div>
                <div class="game-sub">Откройте все 8 пар одинаковых символов</div>
            </div>
            <div class="game-rules-box">
                <strong>Как играть:</strong> нажимайте на карточки по две за ход. Совпавшие пары остаются открытыми.
            </div>
            <div class="mm-stats">
                <div>Ходы: <span id="mm-moves">0</span></div>
                <div>Пары: <span id="mm-pairs">0/8</span></div>
            </div>
            <div class="mm-grid" id="mm-grid"></div>
            <div class="game-status win" id="mm-status"></div>
            <button type="button" class="game-primary-btn" id="mm-restart">Перемешать заново</button>
        `;

        const gridEl = container.querySelector('#mm-grid');
        const movesEl = container.querySelector('#mm-moves');
        const pairsEl = container.querySelector('#mm-pairs');
        const statusEl = container.querySelector('#mm-status');
        const restartBtn = container.querySelector('#mm-restart');

        const SYMBOLS = ['🎛️', '💡', '🔊', '🎬', '⚙️', '📡', '🎼', '🚩'];
        let deck = [], opened = [], matchedSet = new Set(), moves = 0, lock = false;

        function initGame() {
            const items = [...SYMBOLS, ...SYMBOLS];
            for (let i = items.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [items[i], items[j]] = [items[j], items[i]];
            }
            deck = items; opened = []; matchedSet = new Set(); moves = 0; lock = false;
            movesEl.textContent = '0'; pairsEl.textContent = '0/8'; statusEl.textContent = '';
            render();
        }

        function handleCard(idx) {
            if (lock || opened.includes(idx) || matchedSet.has(idx)) return;
            opened.push(idx); render();
            if (opened.length === 2) {
                moves++; movesEl.textContent = moves;
                const [a, b] = opened;
                if (deck[a] === deck[b]) {
                    matchedSet.add(a); matchedSet.add(b);
                    pairsEl.textContent = `${matchedSet.size / 2}/8`;
                    opened = []; render();
                    if (matchedSet.size === deck.length) statusEl.textContent = `🎉 Все пары найдены за ${moves} ходов!`;
                } else {
                    lock = true;
                    setTimeout(() => { opened = []; lock = false; render(); }, 650);
                }
            }
        }

        function render() {
            gridEl.innerHTML = '';
            deck.forEach((sym, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button'; btn.className = 'mm-card';
                const isOpen = opened.includes(idx) || matchedSet.has(idx);
                btn.textContent = isOpen ? sym : '•';
                if (isOpen) btn.classList.add('open');
                if (matchedSet.has(idx)) { btn.classList.add('matched'); btn.disabled = true; }
                btn.addEventListener('click', () => handleCard(idx));
                gridEl.appendChild(btn);
            });
        }

        restartBtn.addEventListener('click', initGame);
        initGame();
    }

    trigger.addEventListener('click', openModal);
    trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
    });
    closeBtn.addEventListener('click', closeModal);
    backBtn.addEventListener('click', showMenu);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });

    renderMenuCards();
})();
