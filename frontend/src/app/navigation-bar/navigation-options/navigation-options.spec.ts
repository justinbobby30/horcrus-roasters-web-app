import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavigationOptions } from './navigation-options';

describe('NavigationOptions', () => {
  let component: NavigationOptions;
  let fixture: ComponentFixture<NavigationOptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationOptions],
    }).compileComponents();

    fixture = TestBed.createComponent(NavigationOptions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
