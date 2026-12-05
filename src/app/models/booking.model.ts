export interface Booking {
  id: string;
  computerId: string;
  date: string;
}

export interface BookingRequest {
  computerId: string;
  dates: string[];
}