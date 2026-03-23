import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TimeService {
  // Tiempo actual como signal reactivo
  currentTime = signal<Date>(new Date());

  // Offset en segundos aplicado por el slider de demostración
  private offsetSeconds = signal<number>(0);

  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.startClock();
  }

  private startClock(): void {
    this.intervalId = setInterval(() => {
      const now = new Date();
      now.setSeconds(now.getSeconds() + this.offsetSeconds());
      this.currentTime.set(now);
    }, 1000);
  }

  /** Aplica un offset en segundos para demostración */
  setOffset(seconds: number): void {
    this.offsetSeconds.set(seconds);
    // Actualiza inmediatamente sin esperar el tick
    const now = new Date();
    now.setSeconds(now.getSeconds() + seconds);
    this.currentTime.set(now);
  }

  getOffset(): number {
    return this.offsetSeconds();
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }
}
