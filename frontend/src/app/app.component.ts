import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiState } from './core/api.service';
import { NavbarComponent } from './shared/shared.components';

@Component({
  selector: 'app-root', standalone: true, imports: [RouterOutlet, NavbarComponent],
  template: `<app-navbar />
  <main class="content">
    @if (ui.error()) { <div class="alert alert-danger alert-dismissible" role="alert">{{ ui.error() }}
      <button class="btn-close" aria-label="Close" (click)="ui.error.set('')"></button></div> }
    @if (ui.pending()) { <div class="text-muted mb-2">Loading…</div> }
    <router-outlet />
  </main>`,
})
export class AppComponent { ui = inject(UiState); }
