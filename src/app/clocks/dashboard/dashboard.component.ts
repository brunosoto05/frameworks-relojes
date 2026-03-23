import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TimeService } from '../../services/time.service';
import { CLOCK_OPTIONS, ClockOption } from '../clock.models';

// Lazy-load clock components
import { AnalogClockComponent } from '../analog/analog-clock.component';
import { DigitalClockComponent } from '../digital/digital-clock.component';
import { BinaryClockComponent } from '../binary/binary-clock.component';
import { RadarClockComponent } from '../radar/radar-clock.component';
import { SunMoonClockComponent } from '../sunmoon/sunmoon-clock.component';
import { WordClockComponent } from '../wordclock/word-clock.component';
import { ProgressClockComponent } from '../progress/progress-clock.component';
import { MatrixClockComponent } from '../matrix/matrix-clock.component';
import { HexClockComponent } from '../hex/hex-clock.component';
import { FlipClockComponent } from '../flip/flip-clock.component';
import { ParticleClockComponent } from '../particles/particle-clock.component';
import { TimezoneClockComponent } from '../timezone/timezone-clock.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    AnalogClockComponent, DigitalClockComponent, BinaryClockComponent,
    RadarClockComponent, SunMoonClockComponent, WordClockComponent,
    ProgressClockComponent, MatrixClockComponent, HexClockComponent,
    FlipClockComponent, ParticleClockComponent, TimezoneClockComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  clockOptions = CLOCK_OPTIONS;
  selectedClockId = signal<string>('analog');
  sliderValue = signal<number>(0);

  // Computa el tiempo reactivo del servicio
  currentTime = computed(() => this.timeService.currentTime());
  userName = computed(() => this.authService.currentUser()?.username ?? '');

  constructor(
    public authService: AuthService,
    public timeService: TimeService,
    private router: Router
  ) {}

  get selectedClock(): ClockOption {
    return this.clockOptions.find(c => c.id === this.selectedClockId()) ?? this.clockOptions[0];
  }

  onClockChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedClockId.set(select.value);
  }

  onSliderChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const val = parseInt(input.value, 10);
    this.sliderValue.set(val);
    // Offset en minutos → segundos para mejor rango de demo
    this.timeService.setOffset(val * 60);
  }

  resetTime(): void {
    this.sliderValue.set(0);
    this.timeService.setOffset(0);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  formatOffsetLabel(): string {
    const v = this.sliderValue();
    if (v === 0) return 'Tiempo actual';
    const sign = v > 0 ? '+' : '';
    const h = Math.floor(Math.abs(v) / 60);
    const m = Math.abs(v) % 60;
    if (h > 0) return `${sign}${v > 0 ? '' : '-'}${h}h ${m}m`;
    return `${sign}${v}min`;
  }
}
