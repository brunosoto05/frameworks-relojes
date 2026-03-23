import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seven-seg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg class="seg-svg" viewBox="0 0 40 70" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="2" width="28" height="6" rx="3"
        [attr.fill]="isOn(0) ? activeColor : offColor" [attr.filter]="isOn(0) ? 'url(#glow)' : 'none'"/>
      <rect x="2" y="6" width="6" height="26" rx="3"
        [attr.fill]="isOn(5) ? activeColor : offColor" [attr.filter]="isOn(5) ? 'url(#glow)' : 'none'"/>
      <rect x="32" y="6" width="6" height="26" rx="3"
        [attr.fill]="isOn(1) ? activeColor : offColor" [attr.filter]="isOn(1) ? 'url(#glow)' : 'none'"/>
      <rect x="6" y="32" width="28" height="6" rx="3"
        [attr.fill]="isOn(6) ? activeColor : offColor" [attr.filter]="isOn(6) ? 'url(#glow)' : 'none'"/>
      <rect x="2" y="38" width="6" height="26" rx="3"
        [attr.fill]="isOn(4) ? activeColor : offColor" [attr.filter]="isOn(4) ? 'url(#glow)' : 'none'"/>
      <rect x="32" y="38" width="6" height="26" rx="3"
        [attr.fill]="isOn(2) ? activeColor : offColor" [attr.filter]="isOn(2) ? 'url(#glow)' : 'none'"/>
      <rect x="6" y="62" width="28" height="6" rx="3"
        [attr.fill]="isOn(3) ? activeColor : offColor" [attr.filter]="isOn(3) ? 'url(#glow)' : 'none'"/>
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
    </svg>
  `,
  styles: ['.seg-svg { width: 40px; height: 70px; }']
})
export class SevenSegComponent {
  @Input() digit: number = 0;
  @Input() color: 'cyan' | 'white' | 'magenta' = 'cyan';
  private readonly SEGMENTS: boolean[][] = [
    [true,  true,  true,  true,  true,  true,  false],
    [false, true,  true,  false, false, false, false],
    [true,  true,  false, true,  true,  false, true],
    [true,  true,  true,  true,  false, false, true],
    [false, true,  true,  false, false, true,  true],
    [true,  false, true,  true,  false, true,  true],
    [true,  false, true,  true,  true,  true,  true],
    [true,  true,  true,  false, false, false, false],
    [true,  true,  true,  true,  true,  true,  true],
    [true,  true,  true,  true,  false, true,  true],
  ];
  get activeColor(): string {
    return { cyan: '#00e5ff', white: '#ffffff', magenta: '#ff00aa' }[this.color];
  }
  get offColor(): string { return 'rgba(255,255,255,0.04)'; }
  isOn(seg: number): boolean { return this.SEGMENTS[this.digit]?.[seg] ?? false; }
}

@Component({
  selector: 'app-digital-clock',
  standalone: true,
  imports: [CommonModule, SevenSegComponent],
  template: `
    <div class="digital-wrap">
      <div class="lcd-label">DIGITAL LCD — 7 SEGMENTOS</div>
      <div class="lcd-screen">
        <div class="lcd-bg"></div>
        <div class="lcd-display">
          <app-seven-seg [digit]="h1()" color="cyan"></app-seven-seg>
          <app-seven-seg [digit]="h2()" color="cyan"></app-seven-seg>
          <div class="sep">:</div>
          <app-seven-seg [digit]="m1()" color="white"></app-seven-seg>
          <app-seven-seg [digit]="m2()" color="white"></app-seven-seg>
          <div class="sep small">:</div>
          <app-seven-seg [digit]="s1()" color="magenta"></app-seven-seg>
          <app-seven-seg [digit]="s2()" color="magenta"></app-seven-seg>
        </div>
        <div class="lcd-labels">
          <span>HH</span><span>MM</span><span>SS</span>
        </div>
        <div class="lcd-date">{{ date() }}</div>
        <div class="scanlines"></div>
      </div>
    </div>
  `,
  styleUrls: ['./digital-clock.component.scss']
})
export class DigitalClockComponent {
  @Input() time: Date = new Date();
  h1 = computed(() => Math.floor(this.time.getHours() / 10));
  h2 = computed(() => this.time.getHours() % 10);
  m1 = computed(() => Math.floor(this.time.getMinutes() / 10));
  m2 = computed(() => this.time.getMinutes() % 10);
  s1 = computed(() => Math.floor(this.time.getSeconds() / 10));
  s2 = computed(() => this.time.getSeconds() % 10);
  date = computed(() => {
    const d = this.time;
    const days = ['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'];
    const months = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
    return `${days[d.getDay()]} ${String(d.getDate()).padStart(2,'0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
  });
}