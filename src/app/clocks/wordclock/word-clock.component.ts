import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-word-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="word-wrap">
      <div class="clock-label">RELOJ DE PALABRAS</div>
      <div class="word-grid">
        @for (word of allWords; track word.id) {
          <span
            class="word"
            [class.lit]="isLit(word.id)"
            [class.lit-h]="isLit(word.id) && word.type === 'h'"
            [class.lit-m]="isLit(word.id) && word.type === 'm'"
            [class.lit-s]="isLit(word.id) && word.type === 's'"
            [class.lit-base]="isLit(word.id) && word.type === 'base'"
          >{{ word.text }}</span>
        }
      </div>
      <div class="word-digital">
        <span class="wd-h">{{ h() }}</span>:
        <span class="wd-m">{{ m() }}</span>:
        <span class="wd-s">{{ s() }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./word-clock.component.scss']
})
export class WordClockComponent {
  @Input() time: Date = new Date();

  h = computed(() => String(this.time.getHours()).padStart(2,'0'));
  m = computed(() => String(this.time.getMinutes()).padStart(2,'0'));
  s = computed(() => String(this.time.getSeconds()).padStart(2,'0'));

  readonly allWords = [
    // Base words (always lit)
    { id: 'es',    text: 'ES',       type: 'base' },
    { id: 'la',    text: 'LA',       type: 'base' },
    { id: 'las',   text: 'LAS',      type: 'base' },
    // Hours
    { id: 'una',   text: 'UNA',      type: 'h' },
    { id: 'dos',   text: 'DOS',      type: 'h' },
    { id: 'tres',  text: 'TRES',     type: 'h' },
    { id: 'cuatro',text: 'CUATRO',   type: 'h' },
    { id: 'cinco', text: 'CINCO',    type: 'h' },
    { id: 'seis',  text: 'SEIS',     type: 'h' },
    { id: 'siete', text: 'SIETE',    type: 'h' },
    { id: 'ocho',  text: 'OCHO',     type: 'h' },
    { id: 'nueve', text: 'NUEVE',    type: 'h' },
    { id: 'diez',  text: 'DIEZ',     type: 'h' },
    { id: 'once',  text: 'ONCE',     type: 'h' },
    { id: 'doce',  text: 'DOCE',     type: 'h' },
    // Minutes
    { id: 'y',     text: 'Y',        type: 'm' },
    { id: 'menos', text: 'MENOS',    type: 'm' },
    { id: 'en',    text: 'EN',       type: 'm' },
    { id: 'punto', text: 'PUNTO',    type: 'm' },
    { id: 'cinco_m',text: 'CINCO',   type: 'm' },
    { id: 'diez_m', text: 'DIEZ',    type: 'm' },
    { id: 'cuarto', text: 'CUARTO',  type: 'm' },
    { id: 'veinte', text: 'VEINTE',  type: 'm' },
    { id: 'veinticinco', text: 'VEINTICINCO', type: 'm' },
    { id: 'media',  text: 'MEDIA',   type: 'm' },
    // Seconds
    { id: 's_00', text: '00s', type: 's' },
    { id: 's_15', text: '15s', type: 's' },
    { id: 's_30', text: '30s', type: 's' },
    { id: 's_45', text: '45s', type: 's' },
    // AM/PM
    { id: 'am', text: 'AM', type: 'base' },
    { id: 'pm', text: 'PM', type: 'base' },
  ];

  get litIds(): Set<string> {
    const H = this.time.getHours();
    const M = this.time.getMinutes();
    const S = this.time.getSeconds();
    const lit = new Set<string>();

    // Base
    lit.add('es');
    if (H === 1 || (H === 13 && M === 0)) lit.add('la');
    else lit.add('las');

    // Hour word
    const hourMap: Record<number, string> = {
      1:  'una',  2: 'dos',   3: 'tres',  4: 'cuatro',
      5:  'cinco', 6: 'seis', 7: 'siete', 8: 'ocho',
      9:  'nueve', 10: 'diez', 11: 'once', 12: 'doce'
    };
    let h12 = H % 12 || 12;
    if (M >= 35) { h12 = (h12 % 12) + 1; } // advance hour for "menos"
    lit.add(hourMap[h12] ?? 'doce');

    // Minute phrase
    const rounded = Math.round(M / 5) * 5;
    if (M === 0 || rounded === 0 || rounded === 60) { lit.add('punto'); }
    else if (rounded === 5)  { lit.add('y'); lit.add('cinco_m'); }
    else if (rounded === 10) { lit.add('y'); lit.add('diez_m'); }
    else if (rounded === 15) { lit.add('y'); lit.add('cuarto'); }
    else if (rounded === 20) { lit.add('y'); lit.add('veinte'); }
    else if (rounded === 25) { lit.add('y'); lit.add('veinticinco'); }
    else if (rounded === 30) { lit.add('y'); lit.add('media'); }
    else if (rounded === 35) { lit.add('menos'); lit.add('veinticinco'); }
    else if (rounded === 40) { lit.add('menos'); lit.add('veinte'); }
    else if (rounded === 45) { lit.add('menos'); lit.add('cuarto'); }
    else if (rounded === 50) { lit.add('menos'); lit.add('diez_m'); }
    else if (rounded === 55) { lit.add('menos'); lit.add('cinco_m'); }

    // Seconds quadrant
    if (S < 15) lit.add('s_00');
    else if (S < 30) lit.add('s_15');
    else if (S < 45) lit.add('s_30');
    else lit.add('s_45');

    // AM/PM
    lit.add(H < 12 ? 'am' : 'pm');

    return lit;
  }

  isLit(id: string): boolean {
    return this.litIds.has(id);
  }
}
