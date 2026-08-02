import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';

@Component({
  selector: 'app-flight-filter',
  standalone: true,
  templateUrl: './flight-filter.html',
  styleUrl: './flight-filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlightFilter {

  readonly selectedStatus = input('All');

  readonly destination = input('');

  readonly statusChanged = output<string>();

  readonly destinationChanged = output<string>();

  onStatusChange(event: Event) {

    const value =
      (event.target as HTMLSelectElement).value;

    this.statusChanged.emit(value);

  }

  onDestinationChange(event: Event) {

    const value =
      (event.target as HTMLInputElement).value;

    this.destinationChanged.emit(value);

  }

}