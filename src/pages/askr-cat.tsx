function CatEyes() {
  return (
    <g class="askr-cat__eyes">
      <circle cx="43" cy="75" r="9" fill="var(--cat-iris)" />
      <circle cx="77" cy="75" r="9" fill="var(--cat-iris)" />
      <g stroke="none" fill="var(--cat-ink)">
        <ellipse cx="44" cy="75" rx="5.5" ry="7" />
        <ellipse cx="76" cy="75" rx="5.5" ry="7" />
        <circle cx="46" cy="72" r="2" fill="white" />
        <circle cx="78" cy="72" r="2" fill="white" />
      </g>
    </g>
  );
}

export function AskrCat({ awake }: { awake: boolean }) {
  return (
    <svg
      class="askr-cat"
      data-pose={awake ? 'awake' : 'asleep'}
      role="img"
      aria-label={awake ? 'Askr is awake' : 'Askr is asleep'}
      width="230"
      height="136"
      viewBox="0 0 230 136"
      fill="none"
    >
      <g
        stroke="var(--cat-ink)"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2.2"
      >
        <path
          d="M22 118q58 4 182-1"
          stroke="var(--cat-shadow)"
          stroke-width="1.4"
        />
        <path
          fill="var(--cat-fur)"
          d="M166 93c27 19 48 1 42-14-3-8 7-12 11-4 11 23-13 47-52 38z"
        />
        <path
          d="M206 93l9 6m-18 2 5 9m-17-7 1 10"
          stroke="var(--cat-markings)"
          stroke-width="5"
        />
        <path
          fill="var(--cat-fur)"
          d="M138 110q26-22 44-14 15 8 5 17-6 5-45 2z"
        />
        <path d="M181 108q4 3 2 7m-9-6q3 2 2 6" stroke-width="1.5" />
        <path
          fill="var(--cat-flannel)"
          d="M70 66q55-49 103-9 17 14 20 40-37-1-43 18H80z"
        />
        <path
          d="M98 51q26 21 19 60m2-65q26 18 22 65m0-64q25 16 24 51m-5-46q19 14 21 40"
          stroke="var(--cat-stripe)"
          stroke-width="9"
        />
        <path fill="var(--cat-collar)" d="M82 62q26 22 17 51l-14 1-15-48z" />
        <path
          fill="var(--cat-cream)"
          d="M90 93q13 4 24 9 10-4 17 4 6 11-9 11H77z"
        />
        <path d="M126 110q2 2 1 6m-7-6q2 3 1 6" stroke-width="1.5" />
        <path fill="var(--cat-flannel)" d="M94 75q17 6 22 23l-15 17-21-6z" />
        <path
          d="M92 96l12-12m-6 22 13-14"
          stroke="var(--cat-stripe)"
          stroke-width="6"
        />
        <path fill="var(--cat-cream)" d="M42 102L56 77L87 86L91 112H52Z" />
        <g class="askr-cat__head">
          <path
            fill="var(--cat-face)"
            d="M24 69C20 57 15 31 23 30Q30 29 47 47Q60 44 73 47C84 36 93 28 97 30Q104 33 96 69C110 96 86 112 60 112S10 96 24 69Z"
          />
          <path
            fill="var(--cat-pink)"
            stroke="none"
            d="M25 67Q16 27 25 33Q36 40 39 53Q31 57 25 67M95 67Q104 27 95 33Q84 40 81 53Q89 57 95 67"
          />
          <path d="M32 48q6 2 7 6l-5-1m54-5q-6 2-7 6l5-1" stroke-width="1.25" />
          <path
            fill="var(--cat-markings)"
            stroke="none"
            d="M26 32Q39 39 47 48L49 56Q37 40 26 32M94 32Q81 39 73 48L71 56Q83 40 94 32M47 48l8 14-3-15ZM73 48l-8 14 3-15Z"
          />
          <path
            fill="var(--cat-markings)"
            stroke="none"
            d="M56 47h8l-4 16ZM24 70l10 2-12 3ZM21 80q9 3 16 1-6 5-16 4ZM22 90l16-3-13 8ZM96 70l-10 2 12 3ZM99 80q-9 3-16 1 6 5 16 4ZM98 90l-16-3 13 8Z"
          />
          <path
            fill="var(--cat-cream)"
            stroke="none"
            d="M60 83Q41 81 39 92l4-2q0 9 7 12l-6-1q7 10 16 10t16-10l-6 1q7-3 7-12l4 2Q79 81 60 83"
          />
          <CatEyes />
          <path
            class="askr-cat__lids"
            d="M34 75q8 9 17 0m18 0q8 9 17 0"
            stroke-width="2.6"
          />
          <path
            fill="var(--cat-pink)"
            d="M54 85c0-3 12-3 12 0q0 2-6 5-6-3-6-5Z"
            stroke-width="1.5"
          />
          <path d="M60 90v2q-2 6-8 3m8-3q2 6 8 3" stroke-width="1.6" />
          <path
            d="M47 89Q25 85 11 87m35 5q-20 0-33 6m34-3q-16 4-24 11m50-17q22-4 36-2m-35 5q20 0 33 6m-34-3q16 4 24 11"
            stroke-width="1.1"
          />
        </g>
        <path
          fill="var(--cat-cream)"
          d="M38 117q-7-12 8-13l20 2q8 1 6 11zm36 0q-2-12 10-13 19-1 16 13z"
        />
        <path d="M46 112v5m7-5v5m29-5v5m7-5v5" stroke-width="1.4" />
        <path
          class="askr-cat__rays"
          d="M111 27l2-7m7 10 7-6m-23 1-2-5"
          stroke="var(--cat-shadow)"
        />
      </g>
    </svg>
  );
}
