import React from 'react';
import styled from 'styled-components/native';
import { AppointmentCardProps } from '../types/Components';

const CardContainer = styled.View`
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 15px;
  elevation: 3;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 3.84px;
`;

const CardHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const CardTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

const CardDate = styled.Text`
  font-size: 14px;
  color: #666;
`;

const CardContent = styled.View`
  margin-bottom: 15px;
`;

const CardRow = styled.View`
  flex-direction: row;
  margin-bottom: 8px;
`;

const CardLabel = styled.Text`
  font-size: 14px;
  color: #666;
  width: 100px;
`;

const CardValue = styled.Text`
  font-size: 14px;
  color: #333;
  flex: 1;
`;

const CardObservations = styled.View`
  margin-top: 15px;
  padding-top: 15px;
  border-top-width: 1px;
  border-top-color: #eee;
`;

const ObservationsLabel = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: #666;
  margin-bottom: 5px;
`;

const ObservationsText = styled.Text`
  font-size: 14px;
  color: #333;
`;

const DeleteButton = styled.TouchableOpacity`
  background-color: #dc3545;
  padding: 12px;
  border-radius: 8px;
  align-items: center;
  margin-top: 15px;
`;

const DeleteButtonText = styled.Text`
  color: white;
  font-weight: bold;
  font-size: 14px;
`;

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  onDelete,
}) => {
  return (
    <CardContainer>
      <CardHeader>
        <CardTitle>{appointment.patientName}</CardTitle>
        <CardDate>{appointment.date}</CardDate>
      </CardHeader>

      <CardContent>
        <CardRow>
          <CardLabel>Horário:</CardLabel>
          <CardValue>{appointment.time}</CardValue>
        </CardRow>
        <CardRow>
          <CardLabel>Médico:</CardLabel>
          <CardValue>{appointment.doctor}</CardValue>
        </CardRow>
        <CardRow>
          <CardLabel>Especialidade:</CardLabel>
          <CardValue>{appointment.specialty}</CardValue>
        </CardRow>
      </CardContent>

      {appointment.observations && (
        <CardObservations>
          <ObservationsLabel>Observações:</ObservationsLabel>
          <ObservationsText>{appointment.observations}</ObservationsText>
        </CardObservations>
      )}

      <DeleteButton onPress={() => onDelete(appointment.id)}>
        <DeleteButtonText>Cancelar Consulta</DeleteButtonText>
      </DeleteButton>
    </CardContainer>
  );
}; 