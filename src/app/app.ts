import { Component } from '@angular/core';
import { FlightBoard } from './features/flights/flight-board/flight-board';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FlightBoard],
  template: `<app-flight-board />`
})
export class App {}