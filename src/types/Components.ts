import { Appointment } from './Appointment';

export interface AppointmentCardProps {
  appointment: Appointment;
  onDelete: (id: string) => void;
}

export interface AppointmentListProps {
  appointments: Appointment[];
  onDelete: (id: string) => void;
}

export interface AppointmentFormProps {
  onSubmit: (appointment: Omit<Appointment, 'id'>) => void;
} 