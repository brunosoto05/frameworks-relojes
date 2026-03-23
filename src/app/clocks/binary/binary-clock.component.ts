import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-binary-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="binary-wrap">
      <div class="clock-label">RELOJ BINARIO — BCD</div>

      <div class="binary-grid">
        <!-- Column headers -->
        <div class="col-headers">
          @for (col of columns; track col.label) {
            <div class="col-header">{{ col.label }}</div>
          }
        </div>

        <!-- Row bit indicators (8 4 2 1) -->
        <div class="bit-labels">
          @for (bit of [8,4,2,1]; track bit) {
            <div class="bit-label">{{ bit }}</div>
          }
        </div>

        <!-- The LED matrix -->
        <div class="led-matrix">
          @for (col of columns; track col.label) {
            <div class="led-col">
              @for (row of [3,2,1,0]; track row) {
                <div
                  class="led"
                  [class.on]="isBitOn(col.value, row)"
                  [class.color-h]="col.type === 'h'"
                  [class.color-m]="col.type === 'm'"
                  [class.color-s]="col.type === 's'"
                  [class.unused]="!col.bits[row]"
                >
                  <div class="led-inner"></div>
                </div>
              }
            </div>
          }
        </div>

        <!-- Decimal readout -->
        <div class="decimal-row">
          @for (col of columns; track col.label) {
            <div class="dec-val" [class.active]="col.value > 0">
              {{ col.value }}
            </div>
          }
        </div>
      </div>

      <!-- Full time readout -->
      <div class="time-text">
        <span class="t-h">{{ h() }}</span>
        <span class="sep">:</span>
        <span class="t-m">{{ m() }}</span>
        <span class="sep">:</span>
        <span class="t-s">{{ s() }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./binary-clock.component.scss']
})
export class BinaryClockComponent {
  @Input() time: Date = new Date();

  h = computed(() => String(this.time.getHours()).padStart(2, '0'));
  m = computed(() => String(this.time.getMinutes()).padStart(2, '0'));
  s = computed(() => String(this.time.getSeconds()).padStart(2, '0'));

  // BCD columns: tens of hours, units of hours, tens of mins, units of mins, tens of secs, units of secs
  get columns() {
    const H = this.time.getHours();
    const M = this.time.getMinutes();
    const S = this.time.getSeconds();
    const h1 = Math.floor(H / 10); // 0-2
    const h2 = H % 10;             // 0-9
    const m1 = Math.floor(M / 10); // 0-5
    const m2 = M % 10;             // 0-9
    const s1 = Math.floor(S / 10); // 0-5
    const s2 = S % 10;             // 0-9
    return [
      { label: 'H₁', value: h1, type: 'h', bits: [false, false, true, true] },  // max 2: needs bits 1,0
      { label: 'H₂', value: h2, type: 'h', bits: [true,  true,  true, true] },  // max 9: needs 4 bits
      { label: 'M₁', value: m1, type: 'm', bits: [false, true,  true, true] },  // max 5
      { label: 'M₂', value: m2, type: 'm', bits: [true,  true,  true, true] },  // max 9
      { label: 'S₁', value: s1, type: 's', bits: [false, true,  true, true] },  // max 5
      { label: 'S₂', value: s2, type: 's', bits: [true,  true,  true, true] },  // max 9
    ];
  }

  isBitOn(value: number, bitPos: number): boolean {
    return ((value >> bitPos) & 1) === 1;
  }
}
