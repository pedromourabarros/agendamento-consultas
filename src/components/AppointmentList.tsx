import React from 'react';
import styled from 'styled-components/native';
import { AppointmentListProps } from '../types/Components';
import { AppointmentCard } from './AppointmentCard';

const ListContainer = styled.ScrollView`
  flex: 1;
`;

export const AppointmentList: React.FC<AppointmentListProps> = ({
  appointments,
  onDelete,
}) => {
  return (
    <ListContainer>
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
          onDelete={onDelete}
        />
      ))}
    </ListContainer>
  );
}; 