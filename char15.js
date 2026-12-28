import {cast13} from './char13.js';import {makers} from './char14.js';
/* full film cast: Hero 4 (thin + buff) with the drawn people */
export const cast9=()=>{const old=globalThis.HQ;globalThis.HQ=globalThis.HQC??1;const wo=globalThis.WDT;globalThis.WDT=0;const c=cast13();const r={...c,thin:makers.D(.88,.2),buff:makers.D(1.16,1.6)};globalThis.HQ=old;globalThis.WDT=wo;return r};
