import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styled from 'styled-components/native';
import { Appointment, AppointmentList } from './src/types/Appointment';
import { AppointmentForm } from './src/components/AppointmentForm';
import { AppointmentList as AppointmentListComponent } from './src/components/AppointmentList';

const Container = styled.View`
  flex: 1;
  background-color: #f5f5f5;
  padding: 20px;
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #333;
`;

export default function App() {
  const [appointments, setAppointments] = useState<AppointmentList>([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const storedAppointments = await AsyncStorage.getItem('appointments');
      if (storedAppointments) {
        setAppointments(JSON.parse(storedAppointments));
      }
    } catch (error) {
      console.error('Erro ao carregar consultas:', error);
    }
  };

  const saveAppointments = async (newAppointments: AppointmentList) => {
    try {
      await AsyncStorage.setItem('appointments', JSON.stringify(newAppointments));
    } catch (error) {
      console.error('Erro ao salvar consultas:', error);
    }
  };

  const handleAddAppointment = async (newAppointment: Omit<Appointment, 'id'>) => {
    const appointmentWithId = {
      ...newAppointment,
      id: Date.now().toString(),
    };
    const updatedAppointments = [...appointments, appointmentWithId];
    setAppointments(updatedAppointments);
    await saveAppointments(updatedAppointments);
  };

  const handleDeleteAppointment = async (id: string) => {
    const updatedAppointments = appointments.filter(app => app.id !== id);
    setAppointments(updatedAppointments);
    await saveAppointments(updatedAppointments);
  };

  return (
    <Container>
      <Title>Agenda de Consultas</Title>
      <AppointmentForm onSubmit={handleAddAppointment} />
      <AppointmentListComponent
        appointments={appointments}
        onDelete={handleDeleteAppointment}
      />
    </Container>
  );
} 