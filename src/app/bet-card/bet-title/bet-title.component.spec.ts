import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BetTitleComponent } from './bet-title.component';

describe('BetTitleComponent', () => {
  let component: BetTitleComponent;
  let fixture: ComponentFixture<BetTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BetTitleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BetTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
