import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteHeader } from '../../shared/components/site-header/site-header';

type Service = {
  name: string;
  description: string;
  price: string;
  duration: string;
};

@Component({
  selector: 'app-landing',
  imports: [RouterLink, SiteHeader],
  templateUrl: './landing.html',
  styleUrl: './landing.scss'
})
export class Landing {
  protected readonly services: Service[] = [
    {
      name: 'Corte assinatura',
      description: 'Consultoria de visagismo, degradado preciso e finalizacao com textura.',
      price: 'R$ 55',
      duration: '45 min'
    },
    {
      name: 'Barba terapia',
      description: 'Toalha quente, desenho de contorno, navalha e hidratacao calmante.',
      price: 'R$ 45',
      duration: '35 min'
    },
    {
      name: 'Combo completo',
      description: 'Corte, barba, sobrancelha e acabamento para sair pronto da cadeira.',
      price: 'R$ 90',
      duration: '80 min'
    },
    {
      name: 'Acabamento expresso',
      description: 'Pezinho, costeleta e limpeza de nuca para manter o corte alinhado.',
      price: 'R$ 25',
      duration: '20 min'
    }
  ];

  protected readonly highlights = ['Agenda online', 'Ambiente climatizado', 'Produtos premium'];
}
