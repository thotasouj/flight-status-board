import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightBoard } from './flight-board';

describe('FlightBoard', () => {
  let component: FlightBoard;
  let fixture: ComponentFixture<FlightBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightBoard],
    }).compileComponents();

    fixture = TestBed.createComponent(FlightBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
