import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';

import { Flight } from '../../../core/models/flight.model';

@Component({
  selector: 'app-flight-list',
  standalone: true,
  templateUrl: './flight-list.html',
  styleUrl: './flight-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlightList {

  readonly flights = input.required<Flight[]>();

}