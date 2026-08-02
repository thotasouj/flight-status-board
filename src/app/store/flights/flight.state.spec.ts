import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { of } from 'rxjs';

import { FlightState } from './flight.state';
import { LoadFlights } from './flight.actions';
import { FlightService } from '../../core/services/flight';

describe('FlightState', () => {

  let store: Store;

  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [

        provideStore([FlightState]),

        {
          provide: FlightService,

          useValue: {

            getFlights: () => of([
              {
                id: 1,
                origin: 'Hyderabad',
                destination: 'Delhi',
                arrivalTime: '09:30',
                status: 'On Time'
              }
            ])

          }

        }

      ]

    });

    store = TestBed.inject(Store);

  });

  it('should load flights', async () => {

    await store.dispatch(new LoadFlights()).toPromise();

    const flights = store.selectSnapshot(FlightState.flights);

    expect(flights.length).toBe(1);

    expect(flights[0].destination).toBe('Delhi');

  });

});