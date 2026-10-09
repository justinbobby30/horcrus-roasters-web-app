import { Component } from '@angular/core';
import { CompanyLogo } from '../company-logo/company-logo';
import { NavigationOptions } from './navigation-options/navigation-options';

@Component({
  imports: [CompanyLogo, NavigationOptions],
  selector: 'app-navigation-bar',
  styleUrl: './navigation-bar.scss',
  templateUrl: './navigation-bar.html',
})
export class NavigationBar {}
