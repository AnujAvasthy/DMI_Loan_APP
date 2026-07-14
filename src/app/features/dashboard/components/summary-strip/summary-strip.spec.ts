import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryStrip } from './summary-strip';

describe('SummaryStrip', () => {
  let component: SummaryStrip;
  let fixture: ComponentFixture<SummaryStrip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryStrip],
    }).compileComponents();

    fixture = TestBed.createComponent(SummaryStrip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
