import { inject } from '@angular/core';

import {
  Action,
  Selector,
  State,
  StateContext
} from '@ngxs/store';

import { tap } from 'rxjs';

import { Flight } from '../../core/models/flight.model';
import { FlightService } from '../../core/services/flight';

import { LoadFlights } from './flight.actions';
import { FlightStateModel } from './flight.state.model';

@State<FlightStateModel>({
  name: 'flights',

  defaults: {
    flights: [],
    loading: false
  }
})
export class FlightState {

  private readonly flightService = inject(FlightService);

  @Selector()
  static flights(state: FlightStateModel): Flight[] {
    return state.flights;
  }

  @Selector()
  static loading(state: FlightStateModel): boolean {
    return state.loading;
  }

  @Action(LoadFlights)
  loadFlights(ctx: StateContext<FlightStateModel>) {

    ctx.patchState({
      loading: true
    });

    return this.flightService.getFlights().pipe(

      tap(flights => {

        const sortedFlights = [...flights].sort((a, b) =>

    new Date(a.arrivalTime).getTime() -
    new Date(b.arrivalTime).getTime()

  );

        ctx.patchState({

          flights,

          loading: false

        });

      })

    );

  }

}