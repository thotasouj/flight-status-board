import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { FlightService } from './flight';

describe('FlightService', () => {

  let service: FlightService;
  let httpMock: HttpTestingController;

  beforeEach(() => {

    TestBed.configureTestingModule({

      providers: [
        FlightService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]

    });

    service = TestBed.inject(FlightService);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {

    httpMock.verify();

  });

  it('should load flights from assets', () => {

    const mockFlights = [

      {
        id: 1,
        origin: 'Hyderabad',
        destination: 'Delhi',
        arrivalTime: '09:30',
        status: 'On Time'
      }

    ];

    service.getFlights().subscribe(flights => {

      expect(flights.length).toBe(1);
      expect(flights[0].destination).toBe('Delhi');

    });

    const request = httpMock.expectOne('/flights.json');

    expect(request.request.method).toBe('GET');

    request.flush(mockFlights);

  });

});