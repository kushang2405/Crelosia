/**
 * Crelosia — Editorial Vector SVG Illustration Library
 * Styled after clean flat-vector & modern line-art editorial illustrations.
 * Every stroke and fill dynamically inherits :root CSS variables.
 */
(function () {
  const DEFS_DOTS = `
    <pattern id="dotGridPattern" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.6" fill="rgb(var(--c-plum) / 0.22)" />
    </pattern>
    <pattern id="hatchPattern" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="10" stroke="rgb(var(--c-plum) / 0.16)" stroke-width="2" />
    </pattern>
    <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="var(--color-primary)" />
      <stop offset="100%" stop-color="var(--color-accent)" />
    </linearGradient>
  `;

  const ILLUSTRATIONS = {
    /* 1. Reference-1 Style: Clinic Coordinator + Browser Dashboard + Floating Card + Gears */
    'hero-platform': `
      <svg viewBox="0 0 560 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Crelosia unified clinic dashboard illustration">
        <defs>${DEFS_DOTS}</defs>
        <!-- Decorative geometric background layers -->
        <rect x="30" y="34" width="90" height="90" rx="14" fill="url(#dotGridPattern)" />
        <rect x="155" y="28" width="320" height="240" rx="14" fill="rgb(var(--c-lilac) / 0.65)" stroke="rgb(var(--c-plum) / 0.2)" stroke-width="1.5" />

        <!-- Main Browser Window -->
        <rect x="132" y="48" width="318" height="236" rx="16" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <rect x="150" y="66" width="282" height="24" rx="7" fill="rgb(var(--c-lilac) / 0.55)" stroke="rgb(var(--c-line))" stroke-width="1.4" />
        <circle cx="400" cy="78" r="3.5" fill="rgb(var(--c-plum) / 0.25)" />
        <circle cx="412" cy="78" r="3.5" fill="rgb(var(--c-plum) / 0.45)" />
        <circle cx="424" cy="78" r="3.5" class="svg-fill-coral" />

        <!-- Dashboard Grid Cards inside Browser -->
        <rect x="150" y="102" width="84" height="62" rx="10" class="svg-fill-tint" />
        <path d="M162 148 L180 124 L196 142 L208 130 L224 148" class="svg-stroke-surface svg-stroke-primary" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="216" cy="116" r="5" class="svg-fill-surface" />

        <rect x="246" y="102" width="84" height="62" rx="10" class="svg-fill-tint" />
        <path d="M262 134 H312 M262 145 H298" class="svg-stroke-primary" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="272" cy="118" r="6" class="svg-fill-coral" />
        <rect x="284" y="114" width="30" height="8" rx="4" class="svg-fill-surface" />

        <!-- Wireframe drop-slot -->
        <rect x="342" y="102" width="88" height="62" rx="10" class="svg-fill-canvas svg-stroke-ink" stroke-width="1.6" stroke-dasharray="5 4" />

        <!-- Bottom data lines in browser -->
        <rect x="150" y="176" width="84" height="86" rx="10" fill="rgb(var(--c-lilac) / 0.4)" />
        <path d="M164 196 H220 M164 210 H212 M164 224 H204 M164 238 H216" stroke="rgb(var(--c-muted) / 0.55)" stroke-width="2.2" stroke-linecap="round" />

        <rect x="246" y="176" width="84" height="86" rx="10" fill="rgb(var(--c-lilac) / 0.4)" />
        <path d="M260 196 H316 M260 210 H305 M260 224 H312 M260 238 H292" stroke="rgb(var(--c-muted) / 0.55)" stroke-width="2.2" stroke-linecap="round" />

        <!-- Floating Dragged Card + Cursor (Animated) -->
        <g class="anim-float">
          <rect x="352" y="128" width="118" height="80" rx="12" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <rect x="364" y="142" width="94" height="40" rx="8" fill="url(#brandGrad)" opacity="0.16" />
          <path d="M374 166 L388 166 L394 152 L402 174 L408 162 L446 162" class="svg-stroke-coral anim-pulse-svg" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M366 194 H438" stroke="rgb(var(--c-ink) / 0.35)" stroke-width="2.5" stroke-linecap="round" />
        </g>
        <g class="anim-cursor">
          <path d="M396 206 L406 238 L414 226 L427 224 Z" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" stroke-linejoin="round" />
        </g>

        <!-- Spinning Gears (Right) -->
        <g class="anim-spin" transform="translate(466, 286)">
          <circle cx="0" cy="0" r="24" class="svg-fill-primary" />
          <circle cx="0" cy="0" r="9" class="svg-fill-surface" />
          <g class="svg-fill-primary">
            <rect x="-5" y="-31" width="10" height="9" rx="2" />
            <rect x="-5" y="22" width="10" height="9" rx="2" />
            <rect x="-31" y="-5" width="9" height="10" rx="2" />
            <rect x="22" y="-5" width="9" height="10" rx="2" />
            <rect x="-5" y="-31" width="10" height="9" rx="2" transform="rotate(45)" />
            <rect x="-5" y="-31" width="10" height="9" rx="2" transform="rotate(135)" />
            <rect x="-5" y="-31" width="10" height="9" rx="2" transform="rotate(225)" />
            <rect x="-5" y="-31" width="10" height="9" rx="2" transform="rotate(315)" />
          </g>
        </g>
        <g class="anim-spin-rev" transform="translate(508, 240)">
          <circle cx="0" cy="0" r="15" class="svg-fill-tint svg-stroke-primary" stroke-width="2" />
          <circle cx="0" cy="0" r="5" class="svg-fill-surface svg-stroke-primary" stroke-width="1.5" />
          <g class="svg-fill-primary">
            <rect x="-3" y="-20" width="6" height="6" rx="1.5" />
            <rect x="-3" y="14" width="6" height="6" rx="1.5" />
            <rect x="-20" y="-3" width="6" height="6" rx="1.5" />
            <rect x="14" y="-3" width="6" height="6" rx="1.5" />
          </g>
        </g>

        <!-- Character: Clinic Coordinator at Laptop -->
        <!-- Hair back -->
        <path d="M108 178 C84 176 70 202 74 226 C77 242 54 252 50 272 C46 292 64 304 82 298 L124 222 Z" class="svg-fill-ink" />
        <!-- Torso Sweater -->
        <path d="M88 242 C72 262 66 304 68 342 H178 C178 302 164 254 142 238 Z" fill="url(#brandGrad)" />
        <!-- Collar -->
        <path d="M108 238 L122 252 L136 236 L124 228 Z" class="svg-fill-surface svg-stroke-ink" stroke-width="1.8" stroke-linejoin="round" />
        <!-- Head & Neck -->
        <rect x="116" y="218" width="14" height="18" rx="6" class="svg-fill-surface svg-stroke-ink" stroke-width="1.8" />
        <circle cx="122" cy="198" r="22" class="svg-fill-surface svg-stroke-ink" stroke-width="2" />
        <path d="M100 194 C104 176 130 172 142 186 C132 192 120 186 112 196 C108 202 102 200 100 194 Z" class="svg-fill-ink" />
        <!-- Left Raised Presenting Arm -->
        <path d="M148 258 C172 258 192 246 210 226" stroke="var(--color-primary)" stroke-width="18" stroke-linecap="round" />
        <path d="M206 226 C214 218 228 214 236 216 C238 222 224 232 214 234 Z" class="svg-fill-surface svg-stroke-ink" stroke-width="1.8" />
        <!-- Right Typing Arm -->
        <path d="M92 276 C96 294 110 302 128 298" stroke="var(--color-accent)" stroke-width="16" stroke-linecap="round" />
        <circle cx="132" cy="296" r="7" class="svg-fill-surface svg-stroke-ink" stroke-width="1.8" />

        <!-- Laptop -->
        <path d="M148 342 L170 282 H244 L222 342 Z" class="svg-fill-ink" />
        <rect x="118" y="336" width="108" height="7" rx="3.5" class="svg-fill-ink" />

        <!-- Coffee Cup & Books on Desk -->
        <path d="M276 312 H316 C316 330 306 338 296 338 C286 338 276 330 276 312 Z" class="svg-fill-surface svg-stroke-ink" stroke-width="2" />
        <path d="M268 340 H324" class="svg-stroke-ink" stroke-width="2.2" stroke-linecap="round" />

        <rect x="374" y="324" width="66" height="10" rx="3" class="svg-fill-surface svg-stroke-ink" stroke-width="1.8" />
        <rect x="380" y="312" width="58" height="10" rx="3" class="svg-fill-tint svg-stroke-ink" stroke-width="1.8" />

        <!-- Desk Baseline -->
        <line x1="36" y1="344" x2="524" y2="344" class="svg-stroke-ink" stroke-width="2.2" stroke-linecap="round" />
      </svg>
    `,

    /* 2. Reference-2 Style: Lightbulb + Lab OCR + Floating Chart Cards + Dot Matrix */
    'lab-ocr': `
      <svg viewBox="0 0 540 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Automated lab OCR and clinical insight illustration">
        <defs>${DEFS_DOTS}</defs>
        <!-- Backdrop Accent Shape -->
        <rect x="24" y="24" width="492" height="352" rx="28" fill="rgb(var(--c-lilac) / 0.55)" />
        <rect x="36" y="48" width="56" height="120" fill="url(#dotGridPattern)" />
        <rect x="390" y="245" width="110" height="110" fill="url(#hatchPattern)" />

        <!-- Animated Dashed Flow Curve -->
        <path d="M84 300 C95 210 175 180 212 220 C235 245 190 250 185 215 C180 175 270 86 435 126" class="svg-stroke-ink anim-dash" stroke-width="2.4" stroke-linecap="round" fill="none" />

        <!-- Floating Chart Card (Center) -->
        <g class="anim-float-rev">
          <rect x="172" y="74" width="158" height="104" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.4" />
          <polygon points="251,98 282,150 220,150" class="svg-fill-tint svg-stroke-primary" stroke-width="2.4" stroke-linejoin="round" />
        </g>

        <!-- Floating Landscape / Report Image Card (Right) -->
        <g class="anim-float">
          <rect x="318" y="156" width="166" height="116" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.4" />
          <circle cx="442" cy="192" r="14" class="svg-fill-coral" />
          <path d="M320 242 C356 212 384 236 420 214 C446 198 466 218 482 226" class="svg-stroke-primary" stroke-width="2.5" stroke-linecap="round" fill="none" />
        </g>

        <!-- Glowing Lightbulb Held by Specialist -->
        <g class="anim-glow">
          <circle cx="130" cy="96" r="52" class="svg-fill-surface svg-stroke-ink" stroke-width="2.6" />
          <path d="M108 100 C114 82 126 112 132 96 C138 82 146 108 154 96" class="svg-stroke-coral" stroke-width="3" stroke-linecap="round" />
          <rect x="114" y="146" width="32" height="22" rx="6" class="svg-fill-tint svg-stroke-ink" stroke-width="2.4" />
          <line x1="114" y1="154" x2="146" y2="154" class="svg-stroke-ink" stroke-width="2" />
          <line x1="114" y1="162" x2="146" y2="162" class="svg-stroke-ink" stroke-width="2" />
          <!-- Rays -->
          <line x1="130" y1="28" x2="130" y2="38" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
          <line x1="68" y1="54" x2="84" y2="66" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
          <line x1="192" y1="54" x2="176" y2="66" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
          <line x1="56" y1="128" x2="76" y2="116" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <!-- Character: Lab Specialist -->
        <path d="M126 190 C130 232 162 268 232 266 L262 214 L302 222 C338 232 362 276 346 332 H214 C216 306 218 292 218 292 C142 292 106 244 102 192 Z" class="svg-fill-ink" />
        <!-- Hand holding bulb -->
        <path d="M104 190 C96 178 90 172 94 166 C100 162 110 172 114 176 L138 176 C144 178 144 186 136 190 Z" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <!-- Hair & Head with glasses -->
        <path d="M250 154 C248 134 282 130 302 146 C318 160 308 182 320 198 C332 212 324 236 298 232 C276 228 262 208 262 184 Z" class="svg-fill-tint svg-stroke-ink" stroke-width="2.2" />
        <circle cx="272" cy="176" r="22" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <circle cx="260" cy="175" r="10" fill="rgb(var(--c-lilac) / 0.85)" class="svg-stroke-ink" stroke-width="2" />
        <circle cx="279" cy="175" r="10" fill="rgb(var(--c-lilac) / 0.85)" class="svg-stroke-ink" stroke-width="2" />
        <path d="M266 190 C270 194 276 194 280 189" class="svg-stroke-ink" stroke-width="2" stroke-linecap="round" />
        <!-- Coral Collar -->
        <path d="M258 214 C250 222 256 232 268 228 C274 234 286 232 288 222 C286 214 272 212 258 214 Z" class="svg-fill-coral svg-stroke-ink" stroke-width="2" />

        <!-- Bottom Document Card -->
        <rect x="64" y="302" width="218" height="62" rx="10" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <line x1="88" y1="320" x2="236" y2="320" class="svg-stroke-primary" stroke-width="2.5" stroke-linecap="round" />
        <line x1="88" y1="334" x2="218" y2="334" stroke="rgb(var(--c-muted) / 0.65)" stroke-width="2.2" stroke-linecap="round" />
        <line x1="88" y1="348" x2="196" y2="348" stroke="rgb(var(--c-muted) / 0.65)" stroke-width="2.2" stroke-linecap="round" />

        <!-- Geometric 3x3 Dots -->
        <g class="svg-fill-ink">
          <circle cx="432" cy="296" r="3" /><circle cx="452" cy="296" r="3" /><circle cx="472" cy="296" r="3" />
          <circle cx="432" cy="316" r="3" /><circle cx="452" cy="316" r="3" /><circle cx="472" cy="316" r="3" />
        </g>
      </svg>
    `,

    /* 3. Pet & Patient EMR Records */
    'emr-records': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Pet and owner electronic medical records illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="340" y="30" width="140" height="140" fill="url(#dotGridPattern)" />
        <rect x="62" y="42" width="380" height="270" rx="22" fill="rgb(var(--c-lilac) / 0.52)" stroke="rgb(var(--c-plum) / 0.2)" stroke-width="1.5" />

        <!-- Main EMR Card -->
        <rect x="92" y="64" width="320" height="226" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <rect x="114" y="86" width="82" height="82" rx="16" fill="url(#brandGrad)" opacity="0.16" />
        <!-- Paw Icon -->
        <g class="svg-fill-primary" transform="translate(155, 130)">
          <ellipse cx="0" cy="8" rx="14" ry="11" />
          <circle cx="-15" cy="-7" r="5.5" />
          <circle cx="-5" cy="-14" r="5.5" />
          <circle cx="7" cy="-14" r="5.5" />
          <circle cx="16" cy="-6" r="5.5" />
        </g>

        <rect x="214" y="90" width="130" height="14" rx="7" class="svg-fill-ink" opacity="0.85" />
        <rect x="214" y="114" width="94" height="10" rx="5" fill="rgb(var(--c-muted) / 0.55)" />
        <rect x="214" y="136" width="64" height="22" rx="11" class="svg-fill-tint svg-stroke-primary" stroke-width="1.5" />
        <rect x="288" y="136" width="76" height="22" rx="11" fill="rgb(var(--c-coral) / 0.18)" stroke="rgb(var(--c-coral))" stroke-width="1.5" />

        <!-- Vitals Wave Card inside EMR -->
        <rect x="114" y="186" width="276" height="78" rx="14" class="svg-fill-canvas svg-stroke-ink" stroke-width="1.8" />
        <path d="M132 228 H172 L184 202 L198 250 L210 218 L220 228 H372" class="svg-stroke-coral anim-pulse-svg" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Floating Vaccination Badge -->
        <g class="anim-float">
          <rect x="364" y="210" width="140" height="86" rx="16" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <circle cx="394" cy="242" r="14" class="svg-fill-primary" />
          <path d="M388 242 L392 246 L401 237" stroke="rgb(var(--c-white))" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M418 236 H482 M418 250 H466" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />
          <rect x="380" y="268" width="108" height="12" rx="6" class="svg-fill-tint" />
        </g>

        <!-- Floating Owner Badge -->
        <g class="anim-float-rev">
          <rect x="32" y="220" width="132" height="74" rx="14" class="svg-fill-surface svg-stroke-ink" stroke-width="2" />
          <circle cx="62" cy="257" r="16" class="svg-fill-tint svg-stroke-primary" stroke-width="2" />
          <circle cx="62" cy="252" r="5" class="svg-fill-primary" />
          <path d="M52 267 C54 261 70 261 72 267" class="svg-fill-primary" />
          <path d="M88 248 H144 M88 264 H130" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />
        </g>
      </svg>
    `,

    /* 4. Pharmacy & Billing */
    'pharmacy-billing': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Pharmacy inventory and GST billing illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="44" y="34" width="120" height="90" fill="url(#hatchPattern)" />
        <rect x="370" y="246" width="120" height="90" fill="url(#dotGridPattern)" />

        <!-- Invoice Sheet (Center) -->
        <rect x="148" y="48" width="234" height="284" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.4" />
        <rect x="172" y="74" width="90" height="24" rx="8" fill="url(#brandGrad)" />
        <rect x="282" y="78" width="74" height="14" rx="7" class="svg-fill-tint" />
        <line x1="172" y1="120" x2="358" y2="120" stroke="rgb(var(--c-line))" stroke-width="2" />

        <rect x="172" y="140" width="186" height="30" rx="8" class="svg-fill-canvas" />
        <rect x="172" y="182" width="186" height="30" rx="8" class="svg-fill-canvas" />
        <rect x="172" y="224" width="186" height="30" rx="8" class="svg-fill-canvas" />
        <path d="M186 155 H280 M186 197 H260 M186 239 H292" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="338" cy="155" r="6" class="svg-fill-coral" />
        <circle cx="338" cy="197" r="6" class="svg-fill-primary" />
        <circle cx="338" cy="239" r="6" class="svg-fill-primary" />

        <rect x="234" y="274" width="124" height="36" rx="10" class="svg-fill-tint svg-stroke-primary" stroke-width="2" />

        <!-- Floating Rx Pill Bottle Card -->
        <g class="anim-float">
          <rect x="48" y="140" width="130" height="142" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
          <rect x="86" y="164" width="54" height="16" rx="4" class="svg-fill-ink" />
          <rect x="80" y="180" width="66" height="76" rx="12" class="svg-fill-tint svg-stroke-primary" stroke-width="2" />
          <path d="M113 202 V234 M97 218 H129" class="svg-stroke-coral" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- Spinning Stock Gear + Paid Badge -->
        <g class="anim-float-rev">
          <rect x="348" y="98" width="144" height="78" rx="16" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <circle cx="380" cy="137" r="15" class="svg-fill-coral" />
          <path d="M373 137 L378 142 L388 132" stroke="rgb(var(--c-white))" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M406 130 H470 M406 144 H452" class="svg-stroke-ink" stroke-width="2.6" stroke-linecap="round" />
        </g>
        <g class="anim-spin" transform="translate(432, 250)">
          <circle cx="0" cy="0" r="22" class="svg-fill-primary" />
          <circle cx="0" cy="0" r="8" class="svg-fill-surface" />
          <g class="svg-fill-primary">
            <rect x="-4" y="-28" width="8" height="8" rx="2" />
            <rect x="-4" y="20" width="8" height="8" rx="2" />
            <rect x="-28" y="-4" width="8" height="8" rx="2" />
            <rect x="20" y="-4" width="8" height="8" rx="2" />
            <rect x="-4" y="-28" width="8" height="8" rx="2" transform="rotate(45)" />
            <rect x="-4" y="-28" width="8" height="8" rx="2" transform="rotate(135)" />
          </g>
        </g>
      </svg>
    `,

    /* 5. Grooming & Boarding Studio */
    'grooming-boarding': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Pet grooming and boarding suites illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="36" y="42" width="468" height="296" rx="28" fill="rgb(var(--c-lilac) / 0.45)" />
        <rect x="58" y="64" width="90" height="90" fill="url(#dotGridPattern)" />

        <!-- Boarding Suite House Card -->
        <rect x="96" y="88" width="210" height="214" rx="20" class="svg-fill-surface svg-stroke-ink" stroke-width="2.4" />
        <path d="M132 174 L201 120 L270 174" class="svg-stroke-primary" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="148" y="170" width="106" height="94" rx="12" class="svg-fill-tint svg-stroke-ink" stroke-width="2" />
        <path d="M180 264 V224 C180 212 222 212 222 224 V264" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
        <circle cx="201" cy="192" r="9" class="svg-fill-coral" />

        <!-- Floating Grooming Card -->
        <g class="anim-float">
          <rect x="278" y="64" width="204" height="122" rx="18" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <circle cx="322" cy="112" r="22" fill="url(#brandGrad)" opacity="0.18" />
          <!-- Stylized Spark / Bubbles -->
          <circle cx="316" cy="116" r="10" class="svg-stroke-primary" stroke-width="2.4" />
          <circle cx="332" cy="102" r="6" class="svg-fill-coral" />
          <path d="M362 102 H456 M362 120 H434 M362 138 H446" class="svg-stroke-ink" stroke-width="2.6" stroke-linecap="round" />
          <rect x="304" y="152" width="152" height="16" rx="8" class="svg-fill-tint" />
        </g>

        <!-- Floating Calendar Status Card -->
        <g class="anim-float-rev">
          <rect x="290" y="212" width="184" height="106" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
          <rect x="312" y="232" width="140" height="20" rx="6" class="svg-fill-primary" />
          <circle cx="332" cy="280" r="12" class="svg-fill-tint svg-stroke-primary" stroke-width="2" />
          <path d="M327 280 L331 284 L338 276" class="svg-stroke-primary" stroke-width="2.4" stroke-linecap="round" />
          <path d="M356 274 H444 M356 288 H420" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />
        </g>
      </svg>
    `,

    /* 6. WhatsApp Cloud Reminders */
    'whatsapp-reminders': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Automated WhatsApp clinic reminders illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="320" y="34" width="140" height="140" fill="url(#dotGridPattern)" />
        <path d="M88 260 C120 120 260 60 440 130" class="svg-stroke-primary anim-dash" stroke-width="2.5" fill="none" />

        <!-- Smartphone Frame -->
        <rect x="176" y="38" width="188" height="306" rx="28" class="svg-fill-surface svg-stroke-ink" stroke-width="2.6" />
        <rect x="242" y="52" width="56" height="7" rx="3.5" class="svg-fill-ink" opacity="0.3" />

        <!-- Header Bar -->
        <rect x="192" y="74" width="156" height="44" rx="12" fill="url(#brandGrad)" />
        <circle cx="216" cy="96" r="11" class="svg-fill-surface" />
        <rect x="236" y="88" width="84" height="7" rx="3.5" class="svg-fill-surface" />
        <rect x="236" y="100" width="54" height="5" rx="2.5" class="svg-fill-surface" opacity="0.7" />

        <!-- Chat Bubbles -->
        <rect x="194" y="134" width="124" height="48" rx="12" class="svg-fill-tint svg-stroke-primary" stroke-width="1.6" />
        <path d="M210 152 H296 M210 166 H274" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />

        <rect x="220" y="196" width="126" height="46" rx="12" fill="rgb(var(--c-coral) / 0.16)" stroke="rgb(var(--c-coral))" stroke-width="1.6" />
        <path d="M236 214 H326 M236 228 H302" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />

        <rect x="194" y="256" width="132" height="54" rx="12" class="svg-fill-canvas svg-stroke-ink" stroke-width="1.8" />
        <circle cx="216" cy="283" r="10" class="svg-fill-primary" />
        <path d="M212 283 L215 286 L221 280" stroke="rgb(var(--c-white))" stroke-width="2.2" stroke-linecap="round" />
        <path d="M234 277 H306 M234 291 H284" class="svg-stroke-ink" stroke-width="2.2" stroke-linecap="round" />

        <!-- Floating Bell & Pulse Badges -->
        <g class="anim-float">
          <rect x="52" y="114" width="106" height="86" rx="18" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <circle cx="105" cy="146" r="18" class="svg-fill-coral" />
          <path d="M98 148 C98 140 112 140 112 148 L115 154 H95 Z" class="svg-fill-surface" />
          <path d="M74 180 H136" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <g class="anim-float-rev">
          <rect x="388" y="206" width="114" height="82" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
          <path d="M406 248 H426 L432 232 L440 264 L446 244 H484" class="svg-stroke-coral anim-pulse-svg" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        </g>
      </svg>
    `,

    /* 7. Multi-Branch & RBAC Network */
    'multi-branch': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Multi-branch clinic management network illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="38" y="32" width="464" height="316" rx="28" fill="rgb(var(--c-lilac) / 0.42)" />
        <rect x="404" y="48" width="76" height="76" fill="url(#dotGridPattern)" />

        <!-- Connecting Dashed Curves -->
        <path d="M270 144 C200 164 156 188 130 226" class="svg-stroke-primary anim-dash" stroke-width="2.4" fill="none" />
        <path d="M270 144 V224" class="svg-stroke-primary anim-dash" stroke-width="2.4" fill="none" />
        <path d="M270 144 C340 164 384 188 410 226" class="svg-stroke-primary anim-dash" stroke-width="2.4" fill="none" />

        <!-- Central Hub Card -->
        <g class="anim-float">
          <rect x="176" y="48" width="188" height="96" rx="20" class="svg-fill-surface svg-stroke-primary" stroke-width="2.4" />
          <rect x="196" y="68" width="46" height="46" rx="12" fill="url(#brandGrad)" />
          <path d="M208 91 H230 M219 80 V102" stroke="rgb(var(--c-white))" stroke-width="4" stroke-linecap="round" />
          <path d="M256 80 H338 M256 96 H316 M256 112 H328" class="svg-stroke-ink" stroke-width="2.6" stroke-linecap="round" />
        </g>

        <!-- Branch Cards (3) -->
        <rect x="52" y="224" width="134" height="104" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <rect x="70" y="244" width="98" height="16" rx="8" class="svg-fill-tint" />
        <circle cx="84" cy="284" r="10" class="svg-fill-primary" />
        <path d="M104 280 H164 M104 294 H146" class="svg-stroke-ink" stroke-width="2.3" stroke-linecap="round" />

        <rect x="203" y="224" width="134" height="104" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <rect x="221" y="244" width="98" height="16" rx="8" fill="rgb(var(--c-coral) / 0.22)" />
        <circle cx="235" cy="284" r="10" class="svg-fill-coral" />
        <path d="M255 280 H315 M255 294 H296" class="svg-stroke-ink" stroke-width="2.3" stroke-linecap="round" />

        <rect x="354" y="224" width="134" height="104" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
        <rect x="372" y="244" width="98" height="16" rx="8" class="svg-fill-tint" />
        <circle cx="386" cy="284" r="10" class="svg-fill-accent" />
        <path d="M406 280 H466 M406 294 H448" class="svg-stroke-ink" stroke-width="2.3" stroke-linecap="round" />
      </svg>
    `,

    /* 8. Analytics & Clinic Growth */
    'analytics-growth': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Clinic revenue and operational analytics illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="44" y="42" width="120" height="90" fill="url(#dotGridPattern)" />
        <rect x="380" y="236" width="110" height="100" fill="url(#hatchPattern)" />

        <!-- Main Chart Window -->
        <rect x="92" y="54" width="356" height="252" rx="22" class="svg-fill-surface svg-stroke-ink" stroke-width="2.4" />
        <rect x="116" y="76" width="140" height="16" rx="8" class="svg-fill-tint" />
        <circle cx="404" cy="84" r="6" class="svg-fill-coral" />
        <circle cx="424" cy="84" r="6" class="svg-fill-primary" />

        <!-- Bar Chart -->
        <rect x="128" y="206" width="34" height="70" rx="8" class="svg-fill-tint" />
        <rect x="178" y="176" width="34" height="100" rx="8" fill="rgb(var(--c-iris) / 0.35)" />
        <rect x="228" y="152" width="34" height="124" rx="8" class="svg-fill-tint" />
        <rect x="278" y="128" width="34" height="148" rx="8" fill="url(#brandGrad)" />
        <rect x="328" y="160" width="34" height="116" rx="8" class="svg-fill-tint" />
        <rect x="378" y="106" width="34" height="170" rx="8" class="svg-fill-coral" />

        <!-- Trend Curve -->
        <path d="M138 194 C180 170 220 140 295 118 C345 104 375 130 402 92" class="svg-stroke-ink" stroke-width="3" stroke-linecap="round" fill="none" />
        <circle cx="402" cy="92" r="7" class="svg-fill-surface svg-stroke-ink" stroke-width="2.5" />

        <!-- Floating KPI Pill -->
        <g class="anim-float">
          <rect x="36" y="220" width="144" height="84" rx="16" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <circle cx="68" cy="262" r="16" fill="url(#brandGrad)" />
          <path d="M62 266 L68 256 L74 266" stroke="rgb(var(--c-white))" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M96 254 H158 M96 270 H140" class="svg-stroke-ink" stroke-width="2.6" stroke-linecap="round" />
        </g>

        <!-- Spinning Gear -->
        <g class="anim-spin" transform="translate(460, 114)">
          <circle cx="0" cy="0" r="20" class="svg-fill-primary" />
          <circle cx="0" cy="0" r="7" class="svg-fill-surface" />
          <g class="svg-fill-primary">
            <rect x="-4" y="-25" width="8" height="7" rx="2" />
            <rect x="-4" y="18" width="8" height="7" rx="2" />
            <rect x="-25" y="-4" width="7" height="8" rx="2" />
            <rect x="18" y="-4" width="7" height="8" rx="2" />
          </g>
        </g>
      </svg>
    `,

    /* 9. Clinic Team & Mission */
    'clinic-team': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Crelosia veterinary and clinic team illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="34" y="34" width="472" height="312" rx="28" fill="rgb(var(--c-lilac) / 0.5)" />
        <rect x="52" y="54" width="86" height="86" fill="url(#dotGridPattern)" />

        <!-- Shared Cloud Board -->
        <rect x="108" y="64" width="324" height="176" rx="20" class="svg-fill-surface svg-stroke-ink" stroke-width="2.4" />
        <!-- Crelosia Shield Mark Center -->
        <g transform="translate(230, 92)">
          <rect x="0" y="0" width="80" height="80" rx="20" fill="url(#brandGrad)" />
          <path d="M55 26 L40 17 L20 28.5 L20 51.5 L40 63 L55 54" stroke="rgb(var(--c-white))" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M31 40 H37 L41 31 L46 49 L49 40 H60" class="svg-stroke-coral anim-pulse-svg" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        </g>
        <path d="M164 196 H376 M198 214 H342" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" opacity="0.45" />

        <!-- 3 Team Member Cards -->
        <g class="anim-float">
          <rect x="64" y="218" width="124" height="106" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
          <circle cx="126" cy="256" r="20" class="svg-fill-tint svg-stroke-primary" stroke-width="2" />
          <circle cx="126" cy="250" r="7" class="svg-fill-primary" />
          <path d="M112 269 C116 261 136 261 140 269" class="svg-fill-primary" />
          <path d="M92 294 H160" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <g class="anim-float-rev">
          <rect x="208" y="232" width="124" height="106" rx="18" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <circle cx="270" cy="270" r="20" fill="rgb(var(--c-coral) / 0.2)" stroke="rgb(var(--c-coral))" stroke-width="2" />
          <circle cx="270" cy="264" r="7" class="svg-fill-coral" />
          <path d="M256 283 C260 275 280 275 284 283" class="svg-fill-coral" />
          <path d="M236 308 H304" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <g class="anim-float">
          <rect x="352" y="218" width="124" height="106" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
          <circle cx="414" cy="256" r="20" class="svg-fill-tint svg-stroke-accent" stroke-width="2" />
          <circle cx="414" cy="250" r="7" class="svg-fill-accent" />
          <path d="M400 269 C404 261 424 261 428 269" class="svg-fill-accent" />
          <path d="M380 294 H448" class="svg-stroke-ink" stroke-width="2.5" stroke-linecap="round" />
        </g>
      </svg>
    `,

    /* 10. Contact & Demo Support */
    'contact-support': `
      <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" class="illus-svg" role="img" aria-label="Crelosia clinic onboarding and live demo support illustration">
        <defs>${DEFS_DOTS}</defs>
        <rect x="36" y="40" width="90" height="90" fill="url(#dotGridPattern)" />
        <rect x="394" y="242" width="100" height="90" fill="url(#hatchPattern)" />

        <!-- Support Browser Frame -->
        <rect x="116" y="54" width="320" height="236" rx="20" class="svg-fill-surface svg-stroke-ink" stroke-width="2.4" />
        <rect x="138" y="76" width="276" height="28" rx="8" fill="rgb(var(--c-lilac) / 0.6)" />

        <!-- Chat & Calendar Slots inside Frame -->
        <rect x="138" y="120" width="130" height="72" rx="12" class="svg-fill-tint svg-stroke-primary" stroke-width="1.8" />
        <path d="M156 144 H244 M156 160 H226 M156 174 H210" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />

        <rect x="282" y="120" width="132" height="72" rx="12" class="svg-fill-canvas svg-stroke-ink" stroke-width="1.8" />
        <rect x="298" y="136" width="44" height="18" rx="6" class="svg-fill-primary" />
        <rect x="350" y="136" width="48" height="18" rx="6" class="svg-fill-coral" />
        <rect x="298" y="162" width="100" height="16" rx="6" class="svg-fill-tint" />

        <rect x="138" y="206" width="276" height="60" rx="12" class="svg-fill-canvas svg-stroke-ink" stroke-width="1.8" />
        <circle cx="168" cy="236" r="14" class="svg-fill-primary" />
        <path d="M162 236 L166 240 L175 231" stroke="rgb(var(--c-white))" stroke-width="2.5" stroke-linecap="round" />
        <path d="M194 230 H376 M194 244 H322" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />

        <!-- Floating Live Chat Bubble -->
        <g class="anim-float">
          <rect x="372" y="132" width="128" height="86" rx="18" class="svg-fill-surface svg-stroke-primary" stroke-width="2.2" />
          <circle cx="412" cy="175" r="5" class="svg-fill-primary" />
          <circle cx="436" cy="175" r="5" class="svg-fill-accent" />
          <circle cx="460" cy="175" r="5" class="svg-fill-coral" />
        </g>

        <!-- Specialist Avatar Card -->
        <g class="anim-float-rev">
          <rect x="44" y="196" width="138" height="122" rx="18" class="svg-fill-surface svg-stroke-ink" stroke-width="2.2" />
          <circle cx="113" cy="242" r="24" fill="url(#brandGrad)" opacity="0.18" />
          <circle cx="113" cy="242" r="16" class="svg-fill-surface svg-stroke-ink" stroke-width="2" />
          <path d="M95 242 C95 228 131 228 131 242" class="svg-stroke-primary" stroke-width="3" fill="none" />
          <circle cx="94" cy="244" r="4" class="svg-fill-coral" />
          <circle cx="132" cy="244" r="4" class="svg-fill-coral" />
          <path d="M78 282 H148 M90 296 H136" class="svg-stroke-ink" stroke-width="2.4" stroke-linecap="round" />
        </g>
      </svg>
    `,
  };

  function mountIllustrations() {
    document.querySelectorAll('[data-illus]').forEach(function (el) {
      const key = el.getAttribute('data-illus');
      if (key && ILLUSTRATIONS[key]) {
        el.innerHTML = ILLUSTRATIONS[key];
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountIllustrations);
  } else {
    mountIllustrations();
  }
})();
