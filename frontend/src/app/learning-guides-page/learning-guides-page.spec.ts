import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LearningGuidesPage } from './learning-guides-page';

describe('LearningGuidesPage', () => {
  let component: LearningGuidesPage;
  let fixture: ComponentFixture<LearningGuidesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearningGuidesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(LearningGuidesPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
