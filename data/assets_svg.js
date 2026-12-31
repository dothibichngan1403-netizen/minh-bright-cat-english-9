/* =====================================================================
   data/assets_svg.js — SVG nội tuyến 100% offline cho Minh's Bright Cat & English Desk
   Bao gồm: 4 giống Mèo, Cô gái lớp 9 pastel tùy biến, Góc bàn học mơ ước, Banner Hướng dẫn & 5 mẫu Lá rơi
   ===================================================================== */
window.MINH_SVG = (function () {
  'use strict';

  const LEAF_SVGS = [
    `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 8 5 17 11 26c4 3 8 3 11 0 6-9 2-18-6-23z" fill="#7BE0C3" stroke="#1FB58D" stroke-width="1.2"/><path d="M16 6v20M16 14l-4-3M16 19l4-3" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/></svg>`,
    `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M26 6C15 5 6 12 6 24c12 1 20-7 20-18z" fill="#FAD96D" stroke="#E5A21E" stroke-width="1.2"/><path d="M8 22L23 9M14 17l-1-4M17 14l4 1" stroke="#FFF9E0" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/></svg>`,
    `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4c-5 4-9 10-8 16 1 5 5 8 8 8s7-3 8-8c1-6-3-12-8-16z" fill="#FFA8BE" stroke="#F25C78" stroke-width="1.1"/><path d="M16 7v19M16 14l-3-2M16 19l3-2" stroke="#FFF5F7" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/></svg>`,
    `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l3 7 7-2-3 6 5 4-7 2 1 5-6-3-6 3 1-5-7-2 5-4-3-6 7 2z" fill="#FFB296" stroke="#E06D4C" stroke-width="1.1" stroke-linejoin="round"/><path d="M16 12v14" stroke="#FFF5EE" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4c8 5 11 14 6 22-3 3-9 3-12 0C5 18 8 9 16 4z" fill="#B6DCFF" stroke="#4D94DB" stroke-width="1.1"/><path d="M16 8v17M16 16l-3-2M16 20l3-2" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/></svg>`
  ];

  const CAT_PALETTES = {
    cream: { body: '#FFF8EE', shade: '#F7E1C4', earIn: '#FFB3C6', patchA: '', patchB: '', stripe: '', cheek: '#FFA8BC', nose: '#F25C78' },
    calico: { body: '#FFFBF4', shade: '#F2E5D5', earIn: '#FFB3C6', patchA: '#F5B076', patchB: '#7C8BA1', stripe: '', cheek: '#FFA8BC', nose: '#F25C78' },
    bsh: { body: '#DCE3EC', shade: '#BAC5D4', earIn: '#F5B7C5', patchA: '#FFFFFF', patchB: '', stripe: '', cheek: '#FFA8BC', nose: '#E8738E' },
    tabby: { body: '#FFE59E', shade: '#E8C06A', earIn: '#FFB3C6', patchA: '', patchB: '', stripe: '#C98A2B', cheek: '#FF9EB5', nose: '#E8657E' }
  };

  function catAccessorySvg(accessory) {
    if (accessory === 'bow') {
      return `
        <g transform="translate(60, 84)">
          <path d="M0 0 L-13 -7 L-13 7 Z" fill="#F25C78" stroke="#162B49" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M0 0 L13 -7 L13 7 Z" fill="#F25C78" stroke="#162B49" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="0" cy="0" r="4.2" fill="#FFD166" stroke="#162B49" stroke-width="1.6"/>
        </g>`;
    }
    if (accessory === 'scarf') {
      return `
        <g>
          <path d="M35 80 Q60 92 85 80 L83 89 Q60 99 37 89 Z" fill="#1FB58D" stroke="#162B49" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M68 86 L76 105 L64 103 L60 88 Z" fill="#35CFA5" stroke="#162B49" stroke-width="1.8" stroke-linejoin="round"/>
        </g>`;
    }
    if (accessory === 'glasses') {
      return `
        <g>
          <rect x="33" y="79" width="54" height="7" rx="3.5" fill="#F25C78" stroke="#162B49" stroke-width="1.6"/>
          <circle cx="60" cy="87" r="5.5" fill="#F5B72F" stroke="#162B49" stroke-width="1.6"/>
          <circle cx="46" cy="54" r="10.5" fill="rgba(255,255,255,0.28)" stroke="#162B49" stroke-width="2.1"/>
          <circle cx="74" cy="54" r="10.5" fill="rgba(255,255,255,0.28)" stroke="#162B49" stroke-width="2.1"/>
          <path d="M56.5 54 Q60 51 63.5 54" fill="none" stroke="#162B49" stroke-width="2"/>
          <path d="M35.5 53 L28 50 M84.5 53 L92 50" stroke="#162B49" stroke-width="1.8" stroke-linecap="round"/>
        </g>`;
    }
    // default: bell collar
    return `
      <g>
        <path d="M37 80 Q60 90 83 80" fill="none" stroke="#F25C78" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M37 80 Q60 90 83 80" fill="none" stroke="#162B49" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="60" cy="87" r="6.5" fill="#F5B72F" stroke="#162B49" stroke-width="1.8"/>
        <circle cx="60" cy="88.5" r="2" fill="#162B49"/>
        <path d="M56.5 84.5 A3 3 0 0 1 60 83" fill="none" stroke="#FFF9E0" stroke-width="1.4" stroke-linecap="round"/>
      </g>`;
  }

  function renderCat(breed = 'cream', accessory = 'bell', mood = 'wave', size = 140) {
    const p = CAT_PALETTES[breed] || CAT_PALETTES.cream;
    const isSleep = mood === 'sleep';
    const isPet = mood === 'pet';
    const isCheer = mood === 'cheer';
    const isHint = mood === 'hint';

    let eyes = '';
    if (isSleep) {
      eyes = `
        <path d="M40 55 Q46 59 52 55" fill="none" stroke="#162B49" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M68 55 Q74 59 80 55" fill="none" stroke="#162B49" stroke-width="2.6" stroke-linecap="round"/>`;
    } else if (isPet || isCheer) {
      eyes = `
        <path d="M40 56 Q46 49 52 56" fill="none" stroke="#162B49" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M68 56 Q74 49 80 56" fill="none" stroke="#162B49" stroke-width="2.8" stroke-linecap="round"/>`;
    } else {
      eyes = `
        <circle cx="46" cy="54" r="5.6" fill="#162B49"/>
        <circle cx="44" cy="51.8" r="2.1" fill="#FFFFFF"/>
        <circle cx="48" cy="56" r="1" fill="#FFFFFF"/>
        <circle cx="74" cy="54" r="5.6" fill="#162B49"/>
        <circle cx="72" cy="51.8" r="2.1" fill="#FFFFFF"/>
        <circle cx="76" cy="56" r="1" fill="#FFFFFF"/>`;
    }

    const patches = breed === 'calico'
      ? `<path d="M27 42 Q34 26 48 30 Q43 44 27 42 Z" fill="${p.patchA}"/><path d="M74 30 Q89 29 93 43 Q78 46 74 30 Z" fill="${p.patchB}"/>`
      : breed === 'bsh'
        ? `<ellipse cx="60" cy="96" rx="14" ry="12" fill="#FFFFFF" opacity="0.9"/>`
        : breed === 'tabby'
          ? `<path d="M52 29 L55 39 M60 27 L60 39 M68 29 L65 39 M28 52 L35 54 M92 52 L85 54" stroke="${p.stripe}" stroke-width="3" stroke-linecap="round"/>`
          : `<ellipse cx="60" cy="31" rx="11" ry="4" fill="${p.shade}" opacity="0.65"/>`;

    const extraMood = isSleep
      ? `<g class="cat-zzz" fill="#7C3AED" font-family="Inter,sans-serif" font-weight="800"><text x="88" y="34" font-size="11">Z</text><text x="97" y="23" font-size="14">z</text><text x="106" y="14" font-size="10">z</text></g>`
      : (isPet || isCheer)
        ? `<g class="cat-hearts" fill="#F25C78"><path d="M20 28 C16 22 23 17 26 23 C29 17 36 22 32 28 L26 34 Z"/><path d="M88 22 C85 17 91 13 93 18 C95 13 101 17 98 22 L93 27 Z" fill="#F5B72F"/></g>`
        : isHint
          ? `<text x="94" y="30" font-size="22" font-weight="800" fill="#7C3AED" font-family="Inter,sans-serif">?</text>`
          : `<circle cx="96" cy="24" r="3.5" fill="#F5B72F" opacity="0.85"/>`;

    const paws = isCheer
      ? `<ellipse cx="30" cy="74" rx="7.5" ry="9" transform="rotate(-25 30 74)" fill="${p.body}" stroke="#162B49" stroke-width="2"/>
         <ellipse cx="90" cy="74" rx="7.5" ry="9" transform="rotate(25 90 74)" fill="${p.body}" stroke="#162B49" stroke-width="2"/>`
      : `<ellipse cx="47" cy="109" rx="8" ry="5.5" fill="${p.body}" stroke="#162B49" stroke-width="2"/>
         <ellipse cx="73" cy="109" rx="8" ry="5.5" fill="${p.body}" stroke="#162B49" stroke-width="2"/>`;

    return `
      <svg class="cat-svg cat-mood-${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Bé Mèo đồng hành">
        <ellipse cx="60" cy="112" rx="34" ry="6" fill="rgba(22,43,73,0.1)"/>
        <path class="cat-tail" d="M82 96 Q106 94 103 74 Q100 66 94 71" fill="none" stroke="${p.body}" stroke-width="11" stroke-linecap="round"/>
        <path class="cat-tail" d="M82 96 Q106 94 103 74 Q100 66 94 71" fill="none" stroke="#162B49" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="60" cy="95" rx="25" ry="18" fill="${p.body}" stroke="#162B49" stroke-width="2.2"/>
        ${paws}
        <g class="cat-head">
          <polygon points="29,48 31,18 52,32" fill="${p.body}" stroke="#162B49" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="91,48 89,18 68,32" fill="${p.body}" stroke="#162B49" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="34,43 35,25 48,34" fill="${p.earIn}"/>
          <polygon points="86,43 85,25 72,34" fill="${p.earIn}"/>
          <ellipse cx="60" cy="55" rx="35" ry="29" fill="${p.body}" stroke="#162B49" stroke-width="2.2"/>
          ${patches}
          <ellipse cx="36" cy="63" rx="6.8" ry="4.4" fill="${p.cheek}" opacity="0.72"/>
          <ellipse cx="84" cy="63" rx="6.8" ry="4.4" fill="${p.cheek}" opacity="0.72"/>
          ${eyes}
          <polygon points="57.5,61 62.5,61 60,65" fill="${p.nose}"/>
          <path d="M53 66 Q56.5 70.5 60 66 Q63.5 70.5 67 66" fill="none" stroke="#162B49" stroke-width="2" stroke-linecap="round"/>
          <path d="M21 57 L33 59 M22 64 L33 62.5 M99 57 L87 59 M98 64 L87 62.5" stroke="#162B49" stroke-width="1.6" stroke-linecap="round"/>
          ${catAccessorySvg(accessory)}
        </g>
        ${extraMood}
      </svg>`;
  }

  function renderGirl(hair = 'ponytail', outfit = 'cardigan', accessory = 'cat_ears', mood = 'happy', size = 180) {
    const hairColor = '#2E3A59';
    const hairHi = '#4A5A82';
    const skin = '#FFE7D6';

    let hairBack = '';
    let hairFront = '';
    if (hair === 'bob_flower') {
      hairBack = `<path d="M40 50 Q38 98 46 106 L114 106 Q122 98 120 50 Z" fill="${hairColor}" stroke="#162B49" stroke-width="2"/>`;
      hairFront = `<path d="M46 58 Q58 34 80 34 Q102 34 114 58 Q104 49 92 52 Q80 42 68 52 Q56 49 46 58 Z" fill="${hairColor}"/>
        <circle cx="106" cy="54" r="6" fill="#FFD166" stroke="#162B49" stroke-width="1.4"/>
        <circle cx="106" cy="54" r="2.2" fill="#F25C78"/>`;
    } else if (hair === 'braids') {
      hairBack = `
        <path d="M45 55 Q42 84 48 118" fill="none" stroke="${hairColor}" stroke-width="14" stroke-linecap="round"/>
        <path d="M115 55 Q118 84 112 118" fill="none" stroke="${hairColor}" stroke-width="14" stroke-linecap="round"/>
        <circle cx="48" cy="112" r="4.5" fill="#F25C78"/><circle cx="112" cy="112" r="4.5" fill="#F25C78"/>`;
      hairFront = `<path d="M46 60 Q58 33 80 33 Q102 33 114 60 Q100 47 80 51 Q60 47 46 60 Z" fill="${hairColor}"/>`;
    } else {
      // ponytail
      hairBack = `
        <path d="M108 42 Q132 45 126 88 Q121 98 116 90 Q117 65 104 54 Z" fill="${hairColor}" stroke="#162B49" stroke-width="1.8"/>
        <circle cx="110" cy="45" r="5" fill="#F25C78"/>
        <path d="M110 45 L118 37 L119 46 Z" fill="#F25C78"/>`;
      hairFront = `<path d="M44 62 Q48 30 80 30 Q112 30 116 62 Q103 48 90 52 Q80 42 70 52 Q57 48 44 62 Z" fill="${hairColor}"/>
        <path d="M62 38 Q80 32 98 38" fill="none" stroke="${hairHi}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`;
    }

    let bodySvg = '';
    if (outfit === 'uniform') {
      bodySvg = `
        <path d="M45 102 L115 102 L123 166 L37 166 Z" fill="#FFFFFF" stroke="#162B49" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M55 102 L80 124 L105 102" fill="#1D3E6E" stroke="#162B49" stroke-width="1.8"/>
        <path d="M72 118 L80 123 L88 118 L85 135 L80 128 L75 135 Z" fill="#F25C78" stroke="#162B49" stroke-width="1.4"/>`;
    } else if (outfit === 'hoodie_cat') {
      bodySvg = `
        <path d="M42 102 L118 102 L126 166 L34 166 Z" fill="#B9A6F5" stroke="#162B49" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M58 102 Q80 114 102 102" fill="none" stroke="#162B49" stroke-width="1.8"/>
        <circle cx="80" cy="134" r="10" fill="#FFFDF9" stroke="#162B49" stroke-width="1.5"/>
        <polygon points="72,128 73,121 79,125" fill="#FFFDF9" stroke="#162B49" stroke-width="1.3"/>
        <polygon points="88,128 87,121 81,125" fill="#FFFDF9" stroke="#162B49" stroke-width="1.3"/>
        <circle cx="77" cy="133" r="1.4" fill="#162B49"/><circle cx="83" cy="133" r="1.4" fill="#162B49"/>`;
    } else if (outfit === 'overalls') {
      bodySvg = `
        <path d="M44 102 L116 102 L124 166 L36 166 Z" fill="#FFFDF9" stroke="#162B49" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M56 120 L104 120 L114 166 L46 166 Z" fill="#7BE0C3" stroke="#162B49" stroke-width="2"/>
        <rect x="57" y="102" width="8" height="22" fill="#7BE0C3" stroke="#162B49" stroke-width="1.6"/>
        <rect x="95" y="102" width="8" height="22" fill="#7BE0C3" stroke="#162B49" stroke-width="1.6"/>
        <circle cx="61" cy="123" r="2.6" fill="#F5B72F"/><circle cx="99" cy="123" r="2.6" fill="#F5B72F"/>`;
    } else {
      // cardigan butter yellow
      bodySvg = `
        <path d="M42 102 L118 102 L125 166 L35 166 Z" fill="#FFE38A" stroke="#162B49" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M68 102 L80 124 L92 102 Z" fill="#FFFFFF" stroke="#162B49" stroke-width="1.6"/>
        <line x1="80" y1="124" x2="80" y2="165" stroke="#162B49" stroke-width="1.8"/>
        <circle cx="80" cy="134" r="2.4" fill="#F25C78"/><circle cx="80" cy="147" r="2.4" fill="#F25C78"/>`;
    }

    let accSvg = '';
    if (accessory === 'cat_ears') {
      accSvg = `
        <path d="M47 45 Q80 26 113 45" fill="none" stroke="#F25C78" stroke-width="4" stroke-linecap="round"/>
        <polygon points="51,40 53,21 67,33" fill="#FFFDF9" stroke="#162B49" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="109,40 107,21 93,33" fill="#FFFDF9" stroke="#162B49" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="54,37 55,26 63,33" fill="#FFB3C6"/>
        <polygon points="106,37 105,26 97,33" fill="#FFB3C6"/>`;
    } else if (accessory === 'ribbon') {
      accSvg = `
        <g transform="translate(80, 32)">
          <path d="M0 0 L-18 -9 L-16 8 Z" fill="#F25C78" stroke="#162B49" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M0 0 L18 -9 L16 8 Z" fill="#F25C78" stroke="#162B49" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="0" cy="0" r="5" fill="#FFD166" stroke="#162B49" stroke-width="1.6"/>
        </g>`;
    } else if (accessory === 'round_glasses') {
      accSvg = `
        <g>
          <circle cx="67" cy="69" r="9.5" fill="rgba(255,255,255,0.22)" stroke="#162B49" stroke-width="2.1"/>
          <circle cx="93" cy="69" r="9.5" fill="rgba(255,255,255,0.22)" stroke="#162B49" stroke-width="2.1"/>
          <line x1="76.5" y1="69" x2="83.5" y2="69" stroke="#162B49" stroke-width="2"/>
        </g>`;
    } else if (accessory === 'headphones') {
      accSvg = `
        <g>
          <path d="M43 66 Q43 24 80 24 Q117 24 117 66" fill="none" stroke="#4D94DB" stroke-width="6.5" stroke-linecap="round"/>
          <rect x="37" y="59" width="12" height="21" rx="6" fill="#70B5FF" stroke="#162B49" stroke-width="2"/>
          <rect x="111" y="59" width="12" height="21" rx="6" fill="#70B5FF" stroke="#162B49" stroke-width="2"/>
        </g>`;
    }

    const smile = mood === 'sleepy'
      ? `<path d="M76 82 Q80 84 84 82" fill="none" stroke="#162B49" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="M73 80 Q80 87 87 80" fill="none" stroke="#162B49" stroke-width="2.2" stroke-linecap="round"/>`;

    return `
      <svg class="girl-svg" width="${size}" height="${size}" viewBox="0 0 160 175" role="img" aria-label="Avatar Bùi Ngọc Minh">
        ${hairBack}
        <rect x="72" y="92" width="16" height="16" rx="6" fill="${skin}" stroke="#162B49" stroke-width="2"/>
        ${bodySvg}
        <ellipse cx="80" cy="68" rx="34" ry="30" fill="${skin}" stroke="#162B49" stroke-width="2.2"/>
        <ellipse cx="56" cy="77" rx="7" ry="4.2" fill="#FFB3C6" opacity="0.72"/>
        <ellipse cx="104" cy="77" rx="7" ry="4.2" fill="#FFB3C6" opacity="0.72"/>
        <circle cx="67" cy="69" r="5" fill="#162B49"/>
        <circle cx="65.2" cy="67" r="1.9" fill="#FFFFFF"/>
        <circle cx="93" cy="69" r="5" fill="#162B49"/>
        <circle cx="91.2" cy="67" r="1.9" fill="#FFFFFF"/>
        ${smile}
        ${hairFront}
        ${accSvg}
      </svg>`;
  }

  function renderStudyDesk(state, timePeriod = 'morning', catMood = 'wave') {
    const placed = new Set(state.placedItems || []);
    const lampOn = state.lampOn !== false;
    const isNight = timePeriod === 'night';
    const skyColors = isNight
      ? { a: '#1B2D52', b: '#2F4375', wall: '#E8E3F2', sun: '#FFF3B0' }
      : timePeriod === 'afternoon'
        ? { a: '#FFD4A8', b: '#FFECC2', wall: '#FFF5E8', sun: '#FFB703' }
        : { a: '#9CD8FF', b: '#DFF4FF', wall: '#FFF9F0', sun: '#FFD166' };

    const skyDecor = isNight
      ? `<circle cx="388" cy="78" r="24" fill="#FFF3B0"/><circle cx="398" cy="70" r="20" fill="${skyColors.a}"/>
         <circle cx="290" cy="68" r="2.5" fill="#FFF"/><circle cx="330" cy="96" r="2" fill="#FFF"/><circle cx="435" cy="115" r="2.6" fill="#FFF"/><circle cx="458" cy="64" r="2" fill="#FFF"/>`
      : `<circle cx="412" cy="78" r="26" fill="${skyColors.sun}" opacity="0.92"/>
         <g fill="#FFFFFF" opacity="0.88">
           <ellipse cx="305" cy="86" rx="28" ry="12"/><ellipse cx="322" cy="78" rx="18" ry="12"/>
           <ellipse cx="445" cy="112" rx="24" ry="10"/>
         </g>`;

    const lampGlow = (placed.has('cat_lamp') && lampOn)
      ? `<polygon points="168,200 100,295 255,295" fill="url(#lampGlowGrad)" opacity="${isNight ? '0.68' : '0.32'}"/>`
      : '';

    const fairyLights = placed.has('fairy_lights')
      ? `<g class="desk-clickable" data-desk-action="toggle-lamp">
           <path d="M210 38 Q365 86 520 38 Q630 72 745 40" fill="none" stroke="#B89B72" stroke-width="1.8"/>
           ${[240, 285, 330, 380, 430, 480, 540, 595, 650, 705].map((x, i) =>
             `<circle cx="${x}" cy="${i % 2 === 0 ? 58 : 66}" r="5.5" fill="${i % 3 === 0 ? '#FFD166' : i % 3 === 1 ? '#FFB3C6' : '#7BE0C3'}" class="fairy-bulb"/>`
           ).join('')}
         </g>`
      : '';

    const washiBoard = placed.has('washi_board')
      ? `<g transform="translate(555,82)" class="desk-clickable" data-desk-action="open-journal">
           <rect width="160" height="106" rx="12" fill="#FFFDF9" stroke="#D9C6B0" stroke-width="3"/>
           <rect x="16" y="16" width="52" height="44" rx="4" fill="#FFF6D6"/>
           <rect x="50" y="10" width="22" height="8" rx="2" fill="#F25C78" opacity="0.7" transform="rotate(-8 61 14)"/>
           <text x="23" y="34" font-size="9" font-weight="700" fill="#162B49">5 min</text>
           <text x="23" y="47" font-size="8" fill="#485C75">English!</text>
           <rect x="82" y="20" width="60" height="36" rx="4" fill="#E4F4FF"/>
           <text x="90" y="41" font-size="8.5" font-weight="700" fill="#1D5FD6">You got it</text>
           <rect x="28" y="68" width="98" height="24" rx="4" fill="#F0E9FF"/>
           <text x="36" y="84" font-size="8.5" font-weight="700" fill="#7C3AED">Minh ♥ Mochi</text>
         </g>`
      : '';

    const catLamp = placed.has('cat_lamp')
      ? `<g class="desk-clickable" data-desk-action="toggle-lamp" transform="translate(116,162)">
           <rect x="26" y="108" width="54" height="12" rx="6" fill="#F2D7B6" stroke="#162B49" stroke-width="2"/>
           <path d="M53 108 L53 60" stroke="#162B49" stroke-width="4" stroke-linecap="round"/>
           <polygon points="34,62 36,34 49,47" fill="${lampOn ? '#FFE699' : '#E8E3DC'}" stroke="#162B49" stroke-width="2"/>
           <polygon points="72,62 70,34 57,47" fill="${lampOn ? '#FFE699' : '#E8E3DC'}" stroke="#162B49" stroke-width="2"/>
           <ellipse cx="53" cy="60" rx="22" ry="16" fill="${lampOn ? '#FFF3BD' : '#EAE6E1'}" stroke="#162B49" stroke-width="2"/>
           <circle cx="46" cy="59" r="2.2" fill="#162B49"/><circle cx="60" cy="59" r="2.2" fill="#162B49"/>
           <path d="M50 64 Q53 67 56 64" fill="none" stroke="#162B49" stroke-width="1.6"/>
         </g>`
      : '';

    const tulips = placed.has('tulips')
      ? `<g transform="translate(46,196)">
           <path d="M24 84 L20 34 M30 84 L32 24 M36 84 L42 38" stroke="#1FB58D" stroke-width="3" stroke-linecap="round"/>
           <ellipse cx="19" cy="28" rx="7" ry="10" fill="#F25C78" stroke="#162B49" stroke-width="1.6"/>
           <ellipse cx="32" cy="18" rx="7.5" ry="11" fill="#FF8FA3" stroke="#162B49" stroke-width="1.6"/>
           <ellipse cx="43" cy="32" rx="6.5" ry="9" fill="#FFD166" stroke="#162B49" stroke-width="1.6"/>
           <path d="M16 58 L44 58 L40 88 Q30 92 20 88 Z" fill="#FFFFFF" stroke="#162B49" stroke-width="2"/>
         </g>`
      : '';

    const succulent = placed.has('succulent')
      ? `<g transform="translate(226,230)">
           <ellipse cx="22" cy="22" rx="8" ry="12" fill="#1FB58D" stroke="#162B49" stroke-width="1.4" transform="rotate(-24 22 22)"/>
           <ellipse cx="36" cy="22" rx="8" ry="12" fill="#35CFA5" stroke="#162B49" stroke-width="1.4" transform="rotate(24 36 22)"/>
           <ellipse cx="29" cy="18" rx="8" ry="12" fill="#7BE0C3" stroke="#162B49" stroke-width="1.4"/>
           <path d="M12 30 L46 30 L41 52 Q29 56 17 52 Z" fill="#FFCFDF" stroke="#162B49" stroke-width="1.8"/>
         </g>`
      : '';

    const rainbowPens = placed.has('rainbow_pens')
      ? `<g transform="translate(288,220)">
           <rect x="10" y="6" width="6" height="32" rx="2" fill="#F25C78" transform="rotate(-14 13 22)"/>
           <rect x="20" y="2" width="6" height="34" rx="2" fill="#F5B72F"/>
           <rect x="30" y="8" width="6" height="30" rx="2" fill="#1FB58D" transform="rotate(14 33 22)"/>
           <rect x="6" y="28" width="34" height="34" rx="7" fill="#E4F4FF" stroke="#162B49" stroke-width="1.8"/>
           <circle cx="23" cy="45" r="5" fill="#70B5FF"/>
         </g>`
      : '';

    const bulletJournal = placed.has('bullet_journal')
      ? `<g class="desk-clickable" data-desk-action="open-journal" transform="translate(362,256)">
           <polygon points="0,20 76,6 150,20 74,38" fill="#FFFDF9" stroke="#162B49" stroke-width="2" stroke-linejoin="round"/>
           <line x1="75" y1="6" x2="74" y2="38" stroke="#F25C78" stroke-width="2"/>
           <line x1="22" y1="20" x2="60" y2="14" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round"/>
           <line x1="88" y1="15" x2="128" y2="21" stroke="#C4B5FD" stroke-width="2.2" stroke-linecap="round"/>
           <line x1="30" y1="26" x2="64" y2="21" stroke="#93C5FD" stroke-width="2" stroke-linecap="round"/>
         </g>`
      : '';

    const peachTea = placed.has('peach_tea')
      ? `<g transform="translate(534,234)">
           <line x1="22" y1="2" x2="29" y2="48" stroke="#F25C78" stroke-width="3.5" stroke-linecap="round"/>
           <path d="M8 18 L40 18 L36 52 Q24 56 12 52 Z" fill="#FFE0A6" stroke="#162B49" stroke-width="2"/>
           <ellipse cx="24" cy="18" rx="16" ry="5" fill="#FFFDF9" stroke="#162B49" stroke-width="1.8"/>
           <circle cx="19" cy="44" r="3" fill="#4A2C2A"/><circle cx="29" cy="45" r="3" fill="#4A2C2A"/>
         </g>`
      : '';

    const filmCamera = placed.has('film_camera')
      ? `<g transform="translate(585,244)">
           <rect x="0" y="10" width="54" height="34" rx="8" fill="#FDE2EA" stroke="#162B49" stroke-width="2"/>
           <rect x="14" y="4" width="18" height="8" rx="3" fill="#F25C78" stroke="#162B49" stroke-width="1.6"/>
           <circle cx="29" cy="27" r="11" fill="#162B49"/><circle cx="29" cy="27" r="6.5" fill="#93C5FD"/>
           <circle cx="44" cy="18" r="3" fill="#FFD166"/>
         </g>`
      : '';

    const lofiPlayer = placed.has('lofi_player')
      ? `<g class="desk-clickable" data-desk-action="toggle-audio" transform="translate(652,226)">
           <rect x="0" y="10" width="74" height="48" rx="10" fill="#F0E9FF" stroke="#162B49" stroke-width="2"/>
           <circle cx="24" cy="34" r="13" fill="#162B49"/>
           <circle cx="24" cy="34" r="4.5" fill="#FFD166"/>
           <rect x="46" y="20" width="18" height="10" rx="3" fill="#1FB58D"/>
           <circle cx="51" cy="42" r="4" fill="#F25C78"/><circle cx="62" cy="42" r="4" fill="#70B5FF"/>
           <path d="M56 10 L62 -4" stroke="#7C3AED" stroke-width="2.5" stroke-linecap="round"/>
           <circle cx="62" cy="-5" r="3.5" fill="#F25C78"/>
         </g>`
      : '';

    const catCushion = placed.has('cat_cushion')
      ? `<ellipse cx="752" cy="285" rx="58" ry="19" fill="#FFD9E4" stroke="#162B49" stroke-width="2"/>
         <ellipse cx="752" cy="282" rx="44" ry="11" fill="#FFF0F4"/>`
      : '';

    const catScratcher = placed.has('cat_scratcher')
      ? `<g transform="translate(754,312)">
           <rect x="14" y="0" width="18" height="72" rx="6" fill="#E8C794" stroke="#162B49" stroke-width="2"/>
           <line x1="15" y1="16" x2="31" y2="16" stroke="#C99E64" stroke-width="2"/>
           <line x1="15" y1="32" x2="31" y2="32" stroke="#C99E64" stroke-width="2"/>
           <line x1="15" y1="48" x2="31" y2="48" stroke="#C99E64" stroke-width="2"/>
           <ellipse cx="23" cy="72" rx="34" ry="10" fill="#B6EADA" stroke="#162B49" stroke-width="2"/>
           <circle cx="23" cy="-2" r="8" fill="#F25C78" stroke="#162B49" stroke-width="1.8"/>
         </g>`
      : '';

    return `
      <svg class="study-desk-svg" viewBox="0 0 840 400" role="img" aria-label="Góc bàn học tập mơ ước của Bùi Ngọc Minh và Bé Mèo">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyColors.a}"/>
            <stop offset="100%" stop-color="${skyColors.b}"/>
          </linearGradient>
          <linearGradient id="lampGlowGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stop-color="#FFE699" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#FFE699" stop-opacity="0"/>
          </linearGradient>
        </defs>

        <!-- Wall & Floor -->
        <rect width="840" height="310" fill="${skyColors.wall}"/>
        <rect y="310" width="840" height="90" fill="#F5E6D3"/>
        <line x1="0" y1="310" x2="840" y2="310" stroke="#DFC6AA" stroke-width="3"/>

        <!-- Window -->
        <rect x="242" y="34" width="268" height="196" rx="16" fill="url(#skyGrad)" stroke="#FFFFFF" stroke-width="10"/>
        <rect x="242" y="34" width="268" height="196" rx="16" fill="none" stroke="#162B49" stroke-width="2.2"/>
        ${skyDecor}
        <!-- Falling leaves inside window -->
        <ellipse cx="295" cy="145" rx="7" ry="4" fill="#FFA8BE" transform="rotate(-28 295 145)" opacity="0.88"/>
        <ellipse cx="430" cy="170" rx="6.5" ry="3.5" fill="#7BE0C3" transform="rotate(32 430 170)" opacity="0.9"/>
        <ellipse cx="355" cy="195" rx="6" ry="3.5" fill="#FFD166" transform="rotate(-15 355 195)" opacity="0.9"/>
        <line x1="376" y1="34" x2="376" y2="230" stroke="#FFFFFF" stroke-width="7"/>
        <line x1="242" y1="138" x2="510" y2="138" stroke="#FFFFFF" stroke-width="7"/>

        <!-- Soft pastel curtains -->
        <path d="M220 26 Q258 100 228 238 L212 238 Q226 112 212 26 Z" fill="#FFD9E4" opacity="0.88" stroke="#162B49" stroke-width="1.5"/>
        <path d="M532 26 Q494 100 524 238 L540 238 Q526 112 540 26 Z" fill="#FFD9E4" opacity="0.88" stroke="#162B49" stroke-width="1.5"/>

        ${fairyLights}
        ${washiBoard}

        <!-- Desk top & legs -->
        <rect x="18" y="276" width="804" height="28" rx="12" fill="#FFF3E0" stroke="#162B49" stroke-width="2.4"/>
        <rect x="44" y="304" width="22" height="90" rx="5" fill="#E8CFB0" stroke="#162B49" stroke-width="2"/>
        <rect x="774" y="304" width="22" height="90" rx="5" fill="#E8CFB0" stroke="#162B49" stroke-width="2"/>
        <rect x="120" y="304" width="160" height="44" rx="6" fill="#FCECD7" stroke="#162B49" stroke-width="1.8"/>
        <rect x="184" y="322" width="32" height="7" rx="3.5" fill="#F25C78"/>

        ${lampGlow}
        ${tulips}
        ${catLamp}
        ${succulent}
        ${rainbowPens}
        ${bulletJournal}
        ${peachTea}
        ${filmCamera}
        ${lofiPlayer}
        ${catCushion}

        <!-- Minh avatar sitting behind desk -->
        <g transform="translate(348,142) scale(0.84)" class="desk-clickable" data-desk-action="open-avatar">
          ${renderGirl(state.girl.hair, state.girl.outfit, state.girl.accessory, 'happy', 150).replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')}
        </g>

        <!-- Cat companion sitting right on the desk -->
        <g transform="translate(694,168) scale(0.95)" class="desk-clickable cat-desk-hitbox" data-desk-action="pet-cat">
          <title>Chạm để xoa đầu ${state.cat.name}!</title>
          ${renderCat(state.cat.breed, state.cat.accessory, catMood, 120).replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')}
        </g>

        ${catScratcher}

        <!-- Subtle floating badge -->
        <g transform="translate(26,22)">
          <rect width="162" height="32" rx="16" fill="#FFFFFF" stroke="#E8E1EE" stroke-width="1.6"/>
          <text x="81" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#162B49" font-family="Manrope,sans-serif">Chạm Mèo &amp; Đồ Vật!</text>
        </g>
      </svg>`;
  }

  function renderGuideCatBanner() {
    return `
      <svg class="guide-banner-svg" viewBox="0 0 360 140" role="img" aria-label="Bé Mèo Mochi cầm bảng hướng dẫn">
        <rect x="12" y="16" width="336" height="108" rx="22" fill="#FFF6D6" stroke="#F5B72F" stroke-width="2.5"/>
        <circle cx="315" cy="40" r="14" fill="#FFE7ED"/>
        <circle cx="46" cy="100" r="10" fill="#E1F8F0"/>
        <g transform="translate(18,16) scale(0.9)">
          ${renderCat('cream', 'bow', 'cheer', 120).replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')}
        </g>
        <g transform="translate(130,30)">
          <rect width="208" height="80" rx="14" fill="#FFFFFF" stroke="#162B49" stroke-width="2"/>
          <text x="104" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#F25C78" font-family="Manrope,sans-serif">BẢNG HƯỚNG DẪN 1 PHÚT</text>
          <text x="104" y="55" text-anchor="middle" font-size="10.8" font-weight="600" fill="#162B49" font-family="Manrope,sans-serif">5 phút mỗi ngày • Minh &amp; Mochi</text>
        </g>
      </svg>`;
  }

  return {
    LEAF_SVGS,
    renderCat,
    renderGirl,
    renderStudyDesk,
    renderGuideCatBanner
  };
})();
