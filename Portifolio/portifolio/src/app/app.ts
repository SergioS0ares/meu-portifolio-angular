import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import * as D from './dados';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly D = D;
  protected readonly lang = signal<D.Lang>('pt');
  protected readonly ano = new Date().getFullYear();

  protected tx(v: D.Txt): string { return v[this.lang()]; }

  protected trocarIdioma(): void {
    const novo: D.Lang = this.lang() === 'pt' ? 'en' : 'pt';
    this.lang.set(novo);
    document.documentElement.lang = novo === 'pt' ? 'pt-BR' : 'en';
    document.title = novo === 'pt' ? 'Sérgio Soares · desenvolvedor de software' : 'Sérgio Soares · software developer';
  }

  protected repo(r: string): string { return r.includes('/') ? 'https://github.com/' + r : D.LINKS.github + '/' + r; }
}
