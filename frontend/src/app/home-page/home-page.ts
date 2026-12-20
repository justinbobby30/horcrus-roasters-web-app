import { Component } from '@angular/core';
import { HeroCard } from '../hero-card/hero-card';

@Component({
  imports: [HeroCard],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export default class HomePage {}
