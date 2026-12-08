/* =========================================================
   Beschriftungsfreie Schemazeichnungen (SVG)
   Die gesuchte Struktur wird nur farblich hervorgehoben –
   nirgends steht ein Begriff im Bild.
   ========================================================= */

const ILLUSTRATIONS = {

  /* ---------------- Pflanzliche Zelle (Übersicht) ---------------- */
  cell: `
  <svg viewBox="0 0 640 440" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="cellCyto" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f4faec"/>
        <stop offset="1" stop-color="#e7f2db"/>
      </linearGradient>
      <linearGradient id="cellVac" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e2f3fc"/>
        <stop offset="1" stop-color="#c6e6f6"/>
      </linearGradient>
      <linearGradient id="cellChl" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6cc077"/>
        <stop offset="1" stop-color="#3c8b52"/>
      </linearGradient>
      <radialGradient id="cellNuc" cx="38%" cy="32%" r="80%">
        <stop offset="0" stop-color="#f9e8f3"/>
        <stop offset="1" stop-color="#ebc9df"/>
      </radialGradient>
    </defs>

    <!-- Zellwand -->
    <rect x="26" y="26" width="588" height="388" rx="56"
          fill="#d9e8c4" stroke="#6d9150" stroke-width="13"
          class="part-bg" data-parts="zellwand"/>

    <!-- Zellmembran -->
    <rect x="43" y="43" width="554" height="354" rx="44"
          fill="#f8fcf3" stroke="#4c9662" stroke-width="5"
          class="part-bg" data-parts="zellmembran"/>

    <!-- Zellplasma -->
    <rect x="48" y="48" width="544" height="344" rx="40" fill="url(#cellCyto)"
          class="part-bg" data-parts="zellplasma"/>

    <!-- Vakuole -->
    <g>
      <rect x="228" y="210" width="226" height="140" rx="66"
            fill="url(#cellVac)" stroke="#66b1da" stroke-width="4" data-parts="vakuole"/>
      <path d="M258 248 q 28 -20 62 -8" fill="none" stroke="#bfe4f5"
            stroke-width="6" stroke-linecap="round" data-parts="vakuole"/>
      <circle cx="402" cy="314" r="7" fill="none" stroke="#a9d8ee" stroke-width="3" data-parts="vakuole"/>
      <circle cx="372" cy="330" r="4" fill="none" stroke="#a9d8ee" stroke-width="2.5" data-parts="vakuole"/>
    </g>

    <!-- Raues ER -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M286 92 q 18 -16 36 0 t 36 0 t 36 0" stroke="#8cc593" stroke-width="10" data-parts="er raues-er"/>
      <path d="M286 92 q 18 -16 36 0 t 36 0 t 36 0" stroke="#5b9f67" stroke-width="4.5" data-parts="er raues-er"/>
      <path d="M278 116 q 18 16 36 0 t 36 0 t 36 0" stroke="#8cc593" stroke-width="10" data-parts="er raues-er"/>
      <path d="M278 116 q 18 16 36 0 t 36 0 t 36 0" stroke="#5b9f67" stroke-width="4.5" data-parts="er raues-er"/>
      <path d="M294 140 q 18 -16 36 0 t 36 0 t 36 0" stroke="#8cc593" stroke-width="10" data-parts="er raues-er"/>
      <path d="M294 140 q 18 -16 36 0 t 36 0 t 36 0" stroke="#5b9f67" stroke-width="4.5" data-parts="er raues-er"/>
    </g>
    <g fill="#3f7549">
      <circle cx="302" cy="84"  r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="330" cy="97"  r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="362" cy="86"  r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="392" cy="98"  r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="296" cy="110" r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="326" cy="123" r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="356" cy="112" r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="388" cy="124" r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="310" cy="134" r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="344" cy="146" r="3.4" data-parts="ribosomen raues-er"/>
      <circle cx="378" cy="134" r="3.4" data-parts="ribosomen raues-er"/>
    </g>

    <!-- Glattes ER -->
    <g fill="none" stroke-linecap="round">
      <path d="M292 164 q 22 -14 44 0 t 44 0" stroke="#9ed3a6" stroke-width="9" data-parts="er glattes-er"/>
      <path d="M292 164 q 22 -14 44 0 t 44 0" stroke="#74b481" stroke-width="4" data-parts="er glattes-er"/>
      <path d="M300 182 q 22 14 44 0 t 44 0" stroke="#9ed3a6" stroke-width="9" data-parts="er glattes-er"/>
      <path d="M300 182 q 22 14 44 0 t 44 0" stroke="#74b481" stroke-width="4" data-parts="er glattes-er"/>
    </g>

    <!-- Freie Ribosomen -->
    <g fill="#356a43">
      <circle cx="270" cy="64"  r="3.4" data-parts="ribosomen"/>
      <circle cx="300" cy="58"  r="3.4" data-parts="ribosomen"/>
      <circle cx="330" cy="70"  r="3.4" data-parts="ribosomen"/>
      <circle cx="360" cy="58"  r="3.4" data-parts="ribosomen"/>
      <circle cx="420" cy="66"  r="3.4" data-parts="ribosomen"/>
      <circle cx="268" cy="196" r="3.4" data-parts="ribosomen"/>
      <circle cx="300" cy="188" r="3.4" data-parts="ribosomen"/>
      <circle cx="338" cy="200" r="3.4" data-parts="ribosomen"/>
      <circle cx="372" cy="190" r="3.4" data-parts="ribosomen"/>
      <circle cx="402" cy="200" r="3.4" data-parts="ribosomen"/>
      <circle cx="438" cy="184" r="3.4" data-parts="ribosomen"/>
      <circle cx="80"  cy="210" r="3.4" data-parts="ribosomen"/>
      <circle cx="104" cy="252" r="3.4" data-parts="ribosomen"/>
      <circle cx="162" cy="236" r="3.4" data-parts="ribosomen"/>
      <circle cx="190" cy="196" r="3.4" data-parts="ribosomen"/>
      <circle cx="200" cy="362" r="3.4" data-parts="ribosomen"/>
      <circle cx="262" cy="370" r="3.4" data-parts="ribosomen"/>
      <circle cx="322" cy="372" r="3.4" data-parts="ribosomen"/>
      <circle cx="382" cy="362" r="3.4" data-parts="ribosomen"/>
      <circle cx="440" cy="366" r="3.4" data-parts="ribosomen"/>
    </g>

    <!-- Chloroplasten -->
    <g data-parts-child="chloroplast">
      <g transform="translate(122 108) rotate(-12)">
        <ellipse rx="48" ry="25" fill="url(#cellChl)" stroke="#2f6b40" stroke-width="3" data-parts="chloroplast"/>
        <g stroke="#e9f7cf" stroke-width="2.4" stroke-linecap="round" data-parts="chloroplast">
          <path d="M-32 -9 h 11 M-32 -4 h 11 M-32 1 h 11"/>
          <path d="M-8 -12 h 11 M-8 -7 h 11 M-8 -2 h 11"/>
          <path d="M17 -9 h 11 M17 -4 h 11 M17 1 h 11"/>
        </g>
      </g>
      <g transform="translate(210 84) rotate(9)">
        <ellipse rx="40" ry="21" fill="url(#cellChl)" stroke="#2f6b40" stroke-width="3" data-parts="chloroplast"/>
        <g stroke="#e9f7cf" stroke-width="2.2" stroke-linecap="round" data-parts="chloroplast">
          <path d="M-26 -7 h 9 M-26 -3 h 9 M-26 1 h 9"/>
          <path d="M-5 -10 h 9 M-5 -6 h 9 M-5 -2 h 9"/>
          <path d="M16 -7 h 9 M16 -3 h 9 M16 1 h 9"/>
        </g>
      </g>
    </g>

    <!-- Mitochondrium -->
    <g transform="translate(130 300) rotate(-10)">
      <ellipse rx="62" ry="30" fill="#ffe2cf" stroke="#d9784a" stroke-width="3.5" data-parts="mitochondrium"/>
      <path d="M-42 -14 q 11 14 0 28 M-20 -16 q 14 16 0 32 M4 -16 q 14 16 0 32 M28 -14 q 11 14 0 28"
            fill="none" stroke="#e08a5a" stroke-width="3" stroke-linecap="round" data-parts="mitochondrium"/>
    </g>

    <!-- Golgi-Apparat -->
    <g transform="translate(494 296)">
      <path d="M-42 -22 q 42 -16 84 0" fill="none" stroke="#d089a9" stroke-width="8" stroke-linecap="round" data-parts="golgi"/>
      <path d="M-36 -8 q 36 -14 72 0" fill="none" stroke="#c9799c" stroke-width="8" stroke-linecap="round" data-parts="golgi"/>
      <path d="M-30 6 q 30 -12 60 0" fill="none" stroke="#d089a9" stroke-width="8" stroke-linecap="round" data-parts="golgi"/>
      <path d="M-24 20 q 24 -10 48 0" fill="none" stroke="#c9799c" stroke-width="8" stroke-linecap="round" data-parts="golgi"/>
      <circle cx="-56" cy="8"  r="4"   fill="#e2a3bf" data-parts="golgi"/>
      <circle cx="58"  cy="-4" r="3.5" fill="#e2a3bf" data-parts="golgi"/>
      <circle cx="40"  cy="30" r="3"   fill="#e2a3bf" data-parts="golgi"/>
    </g>

    <!-- Zellkern -->
    <g transform="translate(506 138)">
      <circle r="57" fill="url(#cellNuc)" stroke="#a1638a" stroke-width="4" data-parts="zellkern"/>
      <circle r="49" fill="none" stroke="#c892b0" stroke-width="1.5" opacity=".85" data-parts="zellkern"/>
      <circle cx="12" cy="-12" r="16" fill="#94577d" data-parts="zellkern"/>
      <path d="M-32 22 q 15 -14 31 -5 t 25 4" fill="none" stroke="#b77ba0"
            stroke-width="2.5" stroke-linecap="round" opacity=".85" data-parts="zellkern"/>
    </g>

    <!-- Kernporen auf der Zellkern-Übersicht (nur Deko) -->
    <g fill="#f8fcf3" stroke="#a1638a" stroke-width="2">
      <circle cx="506" cy="81" r="4" data-parts="zellkern"/>
      <circle cx="478" cy="89" r="4" data-parts="zellkern"/>
      <circle cx="534" cy="89" r="4" data-parts="zellkern"/>
      <circle cx="506" cy="195" r="4" data-parts="zellkern"/>
      <circle cx="478" cy="187" r="4" data-parts="zellkern"/>
      <circle cx="534" cy="187" r="4" data-parts="zellkern"/>
      <circle cx="449" cy="138" r="4" data-parts="zellkern"/>
      <circle cx="563" cy="138" r="4" data-parts="zellkern"/>
    </g>
  </svg>`,

  /* ---------------- Mitochondrium (Feinbau) ---------------- */
  mito: `
  <svg viewBox="0 0 620 400" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <defs>
      <radialGradient id="mitoMatrix" cx="45%" cy="40%" r="75%">
        <stop offset="0" stop-color="#fff8f2"/>
        <stop offset="1" stop-color="#ffe2cf"/>
      </radialGradient>
    </defs>

    <ellipse cx="310" cy="200" rx="245" ry="142" fill="#fff4ec" stroke="#d9865a"
             stroke-width="9" data-parts="aeussere-membran doppelmembran"/>

    <ellipse cx="310" cy="200" rx="226" ry="124" fill="url(#mitoMatrix)" stroke="#c96f3d"
             stroke-width="4.5" data-parts="innere-membran doppelmembran"/>

    <!-- Cristae (Einstülpungen der inneren Membran) -->
    <g fill="#ffe3d1" stroke="#c96f3d" stroke-width="4.5" stroke-linejoin="round"
       data-parts-child="cristae">
      <path d="M186 98 v 54 a 16 16 0 0 0 32 0 V 98"  data-parts="cristae innere-membran"/>
      <path d="M286 82 v 66 a 16 16 0 0 0 32 0 V 82"  data-parts="cristae innere-membran"/>
      <path d="M386 96 v 56 a 16 16 0 0 0 32 0 V 96"  data-parts="cristae innere-membran"/>
      <path d="M234 314 v -54 a 16 16 0 0 1 32 0 V 314" data-parts="cristae innere-membran"/>
      <path d="M354 306 v -50 a 16 16 0 0 1 32 0 V 306" data-parts="cristae innere-membran"/>
    </g>

    <!-- Matrix-Körnchen (Deko) -->
    <g fill="#e7a97f" opacity=".7">
      <circle cx="250" cy="205" r="3.2"/>
      <circle cx="330" cy="180" r="2.6"/>
      <circle cx="300" cy="235" r="3"/>
      <circle cx="368" cy="215" r="2.4"/>
      <circle cx="220" cy="240" r="2.4"/>
    </g>
  </svg>`,

  /* ---------------- Chloroplast (Feinbau) ---------------- */
  chloro: `
  <svg viewBox="0 0 640 420" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="chlStroma" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#eaf8df"/>
        <stop offset="1" stop-color="#d2edc4"/>
      </linearGradient>
      <linearGradient id="chlDisc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4f9d59"/>
        <stop offset="1" stop-color="#347a44"/>
      </linearGradient>
    </defs>

    <ellipse cx="320" cy="210" rx="288" ry="168" fill="#f3fbec" stroke="#4d9142"
             stroke-width="9" data-parts="chloroplastenhuelle"/>
    <ellipse cx="320" cy="210" rx="270" ry="150" fill="none" stroke="#4d9142"
             stroke-width="4" data-parts="chloroplastenhuelle"/>
    <ellipse cx="320" cy="210" rx="262" ry="142" fill="url(#chlStroma)" data-parts="stroma"/>

    <!-- Thylakoid-Lamellen -->
    <g fill="none" stroke="#5aa25b" stroke-width="6" stroke-linecap="round" data-parts="thylakoid grana">
      <path d="M235 146 q 40 -18 80 0 q 40 18 80 0"/>
      <path d="M280 288 q 35 -16 70 0 q 30 14 60 0"/>
      <path d="M230 260 q 30 16 60 0"/>
    </g>

    <!-- Grana-Stapel -->
    <g fill="url(#chlDisc)" stroke="#2c6837" stroke-width="1.6">
      <!-- Stapel 1 -->
      <ellipse cx="200" cy="122" rx="39" ry="8.5" data-parts="thylakoid grana"/>
      <ellipse cx="200" cy="136" rx="39" ry="8.5" data-parts="thylakoid grana"/>
      <ellipse cx="200" cy="150" rx="39" ry="8.5" data-parts="thylakoid grana"/>
      <ellipse cx="200" cy="164" rx="39" ry="8.5" data-parts="thylakoid grana"/>
      <ellipse cx="200" cy="178" rx="39" ry="8.5" data-parts="thylakoid grana"/>
      <!-- Stapel 2 (repräsentatives Granum) -->
      <ellipse cx="320" cy="236" rx="40" ry="8.5" data-parts="thylakoid grana granum"/>
      <ellipse cx="320" cy="250" rx="40" ry="8.5" data-parts="thylakoid grana granum"/>
      <ellipse cx="320" cy="264" rx="40" ry="8.5" data-parts="thylakoid grana granum"/>
      <ellipse cx="320" cy="278" rx="40" ry="8.5" data-parts="thylakoid grana granum"/>
      <ellipse cx="320" cy="292" rx="40" ry="8.5" data-parts="thylakoid grana granum"/>
      <!-- Stapel 3 -->
      <ellipse cx="442" cy="124" rx="36" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="442" cy="137" rx="36" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="442" cy="150" rx="36" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="442" cy="163" rx="36" ry="8" data-parts="thylakoid grana"/>
      <!-- Stapel 4 -->
      <ellipse cx="222" cy="296" rx="34" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="222" cy="309" rx="34" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="222" cy="322" rx="34" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="222" cy="335" rx="34" ry="8" data-parts="thylakoid grana"/>
      <!-- Stapel 5 -->
      <ellipse cx="446" cy="276" rx="36" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="446" cy="289" rx="36" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="446" cy="302" rx="36" ry="8" data-parts="thylakoid grana"/>
      <ellipse cx="446" cy="315" rx="36" ry="8" data-parts="thylakoid grana"/>
    </g>

    <!-- Stärkekorn -->
    <g>
      <ellipse cx="304" cy="116" rx="31" ry="23" fill="#f8f4e2" stroke="#c7bd8d"
               stroke-width="3" data-parts="staerkekorn"/>
      <ellipse cx="304" cy="116" rx="20" ry="14" fill="none" stroke="#d8d0a8"
               stroke-width="2" data-parts="staerkekorn"/>
      <ellipse cx="304" cy="116" rx="9" ry="6" fill="none" stroke="#d8d0a8"
               stroke-width="1.6" data-parts="staerkekorn"/>
    </g>

    <!-- Lipidtröpfchen -->
    <g fill="#f4da8d" stroke="#c9a53d" stroke-width="2.5">
      <circle cx="524" cy="206" r="17" data-parts="lipidtroepfchen"/>
      <circle cx="158" cy="268" r="13" data-parts="lipidtroepfchen"/>
      <circle cx="366" cy="340" r="11" data-parts="lipidtroepfchen"/>
    </g>
  </svg>`,

  /* ---------------- Golgi-Apparat (Feinbau) ---------------- */
  golgi: `
  <svg viewBox="0 0 620 380" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="golgiGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f6b9d3"/>
        <stop offset="1" stop-color="#e48cb3"/>
      </linearGradient>
    </defs>

    <!-- Cisternae / Dictyosomen -->
    <g data-parts-child="dictyosom">
      <path d="M150 120 Q 310 78 470 120 Q 310 152 150 120 Z"
            fill="url(#golgiGrad)" stroke="#bd5f8a" stroke-width="3" data-parts="dictyosom golgi"/>
      <path d="M164 152 Q 310 112 456 152 Q 310 184 164 152 Z"
            fill="url(#golgiGrad)" stroke="#bd5f8a" stroke-width="3" data-parts="dictyosom golgi"/>
      <path d="M180 184 Q 310 146 440 184 Q 310 216 180 184 Z"
            fill="url(#golgiGrad)" stroke="#bd5f8a" stroke-width="3" data-parts="dictyosom golgi"/>
      <path d="M196 216 Q 310 180 424 216 Q 310 248 196 216 Z"
            fill="url(#golgiGrad)" stroke="#bd5f8a" stroke-width="3" data-parts="dictyosom golgi"/>
      <path d="M212 248 Q 310 214 408 248 Q 310 280 212 248 Z"
            fill="url(#golgiGrad)" stroke="#bd5f8a" stroke-width="3" data-parts="dictyosom golgi"/>
    </g>

    <!-- Vesikel -->
    <g fill="#f5b6d0" stroke="#c4537f" stroke-width="2.5">
      <circle cx="128" cy="138" r="11" data-parts="vesikel golgi"/>
      <circle cx="145" cy="98"  r="8"  data-parts="vesikel golgi"/>
      <circle cx="132" cy="196" r="13" data-parts="vesikel golgi"/>
      <circle cx="158" cy="252" r="9"  data-parts="vesikel golgi"/>
      <circle cx="478" cy="108" r="10" data-parts="vesikel golgi"/>
      <circle cx="502" cy="168" r="13" data-parts="vesikel golgi"/>
      <circle cx="486" cy="232" r="9"  data-parts="vesikel golgi"/>
      <circle cx="448" cy="296" r="12" data-parts="vesikel golgi"/>
      <circle cx="310" cy="312" r="10" data-parts="vesikel golgi"/>
      <circle cx="252" cy="298" r="8"  data-parts="vesikel golgi"/>
      <circle cx="282" cy="86"  r="7"  data-parts="vesikel golgi"/>
    </g>
  </svg>`,

  /* ---------------- Zellkern (Feinbau) ---------------- */
  nucleus: `
  <svg viewBox="0 0 620 460" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <defs>
      <radialGradient id="nucInner" cx="42%" cy="36%" r="80%">
        <stop offset="0" stop-color="#fdf8fc"/>
        <stop offset="1" stop-color="#f2e2ee"/>
      </radialGradient>
    </defs>

    <!-- Kernmembran (doppelt) -->
    <circle cx="310" cy="230" r="205" fill="url(#nucInner)" stroke="#b06a92"
            stroke-width="7" data-parts="kernmembran"/>
    <circle cx="310" cy="230" r="191" fill="none" stroke="#b06a92"
            stroke-width="4" data-parts="kernmembran"/>

    <!-- Euchromatin -->
    <g fill="none" stroke="#d3a4c0" stroke-width="7" stroke-linecap="round">
      <path d="M200 168 q 22 -26 44 0 t 44 0 t 44 0" data-parts="chromatin euchromatin"/>
      <path d="M248 250 q 24 -22 48 0 t 48 0" data-parts="chromatin euchromatin"/>
      <path d="M206 352 q 20 24 40 0 t 40 0" data-parts="chromatin euchromatin"/>
      <path d="M338 168 q 20 -20 40 0 t 40 0" data-parts="chromatin euchromatin"/>
      <path d="M252 386 q 24 -20 48 0 t 48 0" data-parts="chromatin euchromatin"/>
    </g>

    <!-- Heterochromatin -->
    <g fill="#8a5478">
      <circle cx="182" cy="126" r="15" data-parts="chromatin heterochromatin"/>
      <circle cx="202" cy="112" r="10" data-parts="chromatin heterochromatin"/>
      <circle cx="170" cy="146" r="8"  data-parts="chromatin heterochromatin"/>
      <circle cx="446" cy="150" r="16" data-parts="chromatin heterochromatin"/>
      <circle cx="466" cy="166" r="9"  data-parts="chromatin heterochromatin"/>
      <circle cx="466" cy="312" r="14" data-parts="chromatin heterochromatin"/>
      <circle cx="448" cy="330" r="8"  data-parts="chromatin heterochromatin"/>
      <circle cx="166" cy="326" r="13" data-parts="chromatin heterochromatin"/>
      <circle cx="186" cy="340" r="7"  data-parts="chromatin heterochromatin"/>
      <circle cx="306" cy="92"  r="11" data-parts="chromatin heterochromatin"/>
      <circle cx="324" cy="106" r="7"  data-parts="chromatin heterochromatin"/>
    </g>

    <!-- Nucleolus -->
    <g>
      <circle cx="366" cy="298" r="48" fill="#7d4a6a" stroke="#62394f"
              stroke-width="3" data-parts="nucleolus"/>
      <circle cx="352" cy="284" r="12" fill="#93607f" data-parts="nucleolus"/>
      <circle cx="380" cy="312" r="8"  fill="#93607f" data-parts="nucleolus"/>
    </g>

    <!-- Kernporen -->
    <g fill="#fdf8fc" stroke="#b06a92" stroke-width="3.5">
      <circle cx="509" cy="230" r="8" data-parts="kernporen"/>
      <circle cx="482" cy="330" r="8" data-parts="kernporen"/>
      <circle cx="410" cy="402" r="8" data-parts="kernporen"/>
      <circle cx="310" cy="429" r="8" data-parts="kernporen"/>
      <circle cx="210" cy="402" r="8" data-parts="kernporen"/>
      <circle cx="138" cy="330" r="8" data-parts="kernporen"/>
      <circle cx="111" cy="230" r="8" data-parts="kernporen"/>
      <circle cx="138" cy="130" r="8" data-parts="kernporen"/>
      <circle cx="210" cy="58"  r="8" data-parts="kernporen"/>
      <circle cx="310" cy="31"  r="8" data-parts="kernporen"/>
      <circle cx="410" cy="58"  r="8" data-parts="kernporen"/>
      <circle cx="482" cy="130" r="8" data-parts="kernporen"/>
    </g>
  </svg>`
};

/* Baut das SVG inkl. Fokus-Markierung in einen Container ein. */
function renderIllustration(key, part) {
  const svg = ILLUSTRATIONS[key] || ILLUSTRATIONS.cell;
  return `<div class="illustration ${part ? "has-focus" : ""}" data-focus="${part || ""}">
    ${svg}
    <span class="illus-badge">Schema · ohne Beschriftung</span>
  </div>`;
}

/* Hebt nach dem Einfügen ins DOM die passenden Teile hervor. */
function applyIllustrationFocus(root, part) {
  root.querySelectorAll("[data-parts]").forEach(function (el) {
    const parts = (el.getAttribute("data-parts") || "").split(/\s+/);
    el.classList.toggle("is-highlighted", !!part && parts.indexOf(part) !== -1);
  });
}

window.ILLUSTRATIONS = ILLUSTRATIONS;
window.renderIllustration = renderIllustration;
window.applyIllustrationFocus = applyIllustrationFocus;
