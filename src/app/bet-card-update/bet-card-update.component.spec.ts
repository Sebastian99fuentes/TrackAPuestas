import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BetCardUpdateComponent } from './bet-card-update.component';

describe('BetCardUpdateComponent', () => {
  let component: BetCardUpdateComponent;
  let fixture: ComponentFixture<BetCardUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BetCardUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BetCardUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
