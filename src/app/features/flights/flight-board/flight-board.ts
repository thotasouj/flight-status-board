import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal
} from '@angular/core';

import { interval } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Store } from '@ngxs/store';

import { FlightState } from '../../../store/flights/flight.state';
import { LoadFlights } from '../../../store/flights/flight.actions';

import { FlightFilter } from '../flight-filter/flight-filter';
import { FlightList } from '../flight-list/flight-list';

@Component({
  selector: 'app-flight-board',
  standalone: true,
  imports: [
    FlightFilter,
    FlightList
  ],
  templateUrl: './flight-board.html',
  styleUrl: './flight-board.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlightBoard {

  private readonly store = inject(Store);
  private readonly destroyRef = inject(DestroyRef);

  readonly flights = this.store.selectSignal(FlightState.flights);
  readonly loading = this.store.selectSignal(FlightState.loading);

  readonly selectedStatus = signal('All');
  readonly destinationSearch = signal('');

  readonly filteredFlights = computed(() => {

    const status = this.selectedStatus();
    const destination = this.destinationSearch().trim().toLowerCase();

    return this.flights().filter(flight => {

      const statusMatch =
        status === 'All' ||
        flight.status === status;

      const destinationMatch =
        flight.destination
          .toLowerCase()
          .includes(destination);

      return statusMatch && destinationMatch;

    });

  });

  readonly top10Flights = computed(() =>
    this.filteredFlights().slice(0, 10)
  );

  readonly totalFlights = computed(() =>
    this.filteredFlights().length
  );

  constructor() {

    this.loadFlights();

    interval(10000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {

        this.loadFlights();

      });

  }

  private loadFlights(): void {

    this.store.dispatch(new LoadFlights());

  }

  onStatusChanged(status: string): void {

    this.selectedStatus.set(status);

  }

  onDestinationChanged(destination: string): void {

    this.destinationSearch.set(destination);

  }

}