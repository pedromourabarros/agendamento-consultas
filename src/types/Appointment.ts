export interface Appointment {
  id: string;
  patientName: string;
  date: string;
  time: string;
  doctor: string;
  specialty: string;
  observations?: string;
}

export type AppointmentList = Appointment[]; 