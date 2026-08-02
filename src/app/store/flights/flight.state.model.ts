import { Flight } from '../../core/models/flight.model';

export interface FlightStateModel {

  flights: Flight[];

  loading: boolean;

}