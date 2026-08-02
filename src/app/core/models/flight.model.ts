export type FlightStatus = 'On Time' | 'Delayed' | 'Cancelled';

export interface Flight {
  id: number;
  origin: string;
  destination: string;
  arrivalTime: string;
  status: FlightStatus;
}