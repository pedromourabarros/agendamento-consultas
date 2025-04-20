import React, { useState } from 'react';
import { View, TouchableOpacity, ScrollView, Modal, SafeAreaView, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import MaskInput from 'react-native-mask-input';
import styled from 'styled-components/native';
import { AppointmentFormProps } from '../types/Components';

const windowHeight = Dimensions.get('window').height;
const windowWidth = Dimensions.get('window').width;

const SafeContainer = styled(SafeAreaView)`
  flex: 1;
  background-color: #f5f7fa;
  padding-top: 40px;
`;

const Container = styled(KeyboardAvoidingView)`
  flex: 1;
`;

const ScrollContainer = styled.ScrollView`
  flex: 1;
  padding: 0 25px;
`;

const FormContainer = styled.View`
  background-color: white;
  padding: 8px;
  margin: 8px 0;
  border-radius: 8px;
  elevation: 2;
  shadow-color: #000;
  shadow-offset: 0px 1px;
  shadow-opacity: 0.20;
  shadow-radius: 2.84px;
`;

const PageTitle = styled.Text`
  font-size: 17px;
  font-weight: bold;
  color: #2c3e50;
  margin: 8px 0;
  text-align: center;
`;

const FormTitle = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: #34495e;
  margin-bottom: 5px;
  text-align: center;
`;

const InputGroup = styled.View`
  margin-bottom: 5px;
`;

const Label = styled.Text`
  font-size: 11px;
  color: #34495e;
  margin-bottom: 1px;
  font-weight: 600;
`;

const StyledInput = styled.TextInput`
  height: 30px;
  border-width: 1px;
  border-color: #e8ecef;
  border-radius: 4px;
  padding: 0 5px;
  font-size: 11px;
  background-color: #f8fafc;
  color: #2c3e50;
`;

const StyledMaskInput = styled(MaskInput)`
  height: 30px;
  border-width: 1px;
  border-color: #e8ecef;
  border-radius: 4px;
  padding: 0 5px;
  font-size: 11px;
  background-color: #f8fafc;
  color: #2c3e50;
`;

const SelectButton = styled.TouchableOpacity`
  height: 30px;
  border-width: 1px;
  border-color: #e8ecef;
  border-radius: 4px;
  padding: 0 5px;
  justify-content: center;
  background-color: #f8fafc;
`;

const SelectButtonText = styled.Text`
  font-size: 11px;
  color: ${props => props.value ? '#2c3e50' : '#94a3b8'};
`;

const SubmitButton = styled.TouchableOpacity`
  background-color: #3498db;
  padding: 7px;
  border-radius: 4px;
  align-items: center;
  margin-top: 5px;
`;

const SubmitButtonText = styled.Text`
  color: white;
  font-weight: bold;
  font-size: 12px;
`;

const ErrorText = styled.Text`
  color: #e74c3c;
  font-size: 9px;
  margin-top: 1px;
`;

const ModalContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 20px;
`;

const ModalContent = styled.View`
  background-color: white;
  width: ${windowWidth * 0.9}px;
  height: ${windowHeight * 0.6}px;
  border-radius: 12px;
  overflow: hidden;
`;

const ModalHeader = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 10px;
  background-color: #f8fafc;
  border-bottom-width: 1px;
  border-bottom-color: #e8ecef;
`;

const ModalTitle = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: #2c3e50;
  text-align: center;
`;

const ModalCloseIcon = styled.TouchableOpacity`
  position: absolute;
  right: 10px;
  padding: 5px;
`;

const ModalCloseIconText = styled.Text`
  font-size: 20px;
  color: #94a3b8;
  font-weight: bold;
`;

const ModalScrollView = styled.ScrollView`
  flex-grow: 0;
`;

const ModalOptionsContainer = styled.View`
  padding: 8px;
`;

const ModalOption = styled.TouchableOpacity`
  padding: 10px;
  background-color: #f8fafc;
  border-radius: 6px;
  margin-bottom: 4px;
  border: 1px solid #e8ecef;
`;

const ModalOptionText = styled.Text`
  font-size: 13px;
  color: #2c3e50;
`;

const ObservationsInput = styled.TextInput`
  min-height: 45px;
  border-width: 1px;
  border-color: #e8ecef;
  border-radius: 4px;
  padding: 5px;
  font-size: 11px;
  background-color: #f8fafc;
  color: #2c3e50;
  text-align-vertical: top;
`;

const specialties = [
  'Alergologia',
  'Angiologia',
  'Cardiologia',
  'Clínica Geral',
  'Dermatologia',
  'Endocrinologia',
  'Gastroenterologia',
  'Geriatria',
  'Ginecologia',
  'Hematologia',
  'Infectologia',
  'Neurologia',
  'Nutrição',
  'Oftalmologia',
  'Oncologia',
  'Ortopedia',
  'Otorrinolaringologia',
  'Pediatria',
  'Pneumologia',
  'Psiquiatria',
  'Reumatologia',
  'Urologia'
];

const doctors = [
  'Dr. João Silva - CRM 12345',
  'Dra. Maria Santos - CRM 23456',
  'Dr. Pedro Oliveira - CRM 34567',
  'Dra. Ana Costa - CRM 45678',
  'Dr. Carlos Pereira - CRM 56789',
  'Dra. Beatriz Almeida - CRM 67890',
  'Dr. Ricardo Souza - CRM 78901',
  'Dra. Juliana Lima - CRM 89012',
  'Dr. Fernando Gomes - CRM 90123',
  'Dra. Patricia Rocha - CRM 01234',
  'Dr. Marcelo Santos - CRM 11223',
  'Dra. Luciana Costa - CRM 22334',
  'Dr. Gabriel Martins - CRM 33445',
  'Dra. Carolina Ferreira - CRM 44556',
  'Dr. Henrique Oliveira - CRM 55667'
];

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ onSubmit }) => {
  const [patientName, setPatientName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [doctor, setDoctor] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [observations, setObservations] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [showSpecialtyModal, setShowSpecialtyModal] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!patientName.trim()) {
      newErrors.patientName = 'Nome do paciente é obrigatório';
    }

    if (!date || date.length < 10) {
      newErrors.date = 'Data é obrigatória e deve estar completa';
    }

    if (!time || time.length < 5) {
      newErrors.time = 'Horário é obrigatório e deve estar completo';
    }

    if (!doctor) {
      newErrors.doctor = 'Médico é obrigatório';
    }

    if (!specialty) {
      newErrors.specialty = 'Especialidade é obrigatória';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    onSubmit({
      patientName,
      date,
      time,
      doctor,
      specialty,
      observations,
    });

    // Limpar os campos após o envio
    setPatientName('');
    setDate('');
    setTime('');
    setDoctor('');
    setSpecialty('');
    setObservations('');
    setErrors({});
  };

  return (
    <SafeContainer>
      <Container behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollContainer contentContainerStyle={{ flexGrow: 0 }}>
          <PageTitle>Agenda de Consultas</PageTitle>
          <FormContainer>
            <FormTitle>Nova Consulta</FormTitle>
            
            <InputGroup>
              <Label>Nome do Paciente</Label>
              <StyledInput
                placeholder="Digite o nome completo"
                value={patientName}
                onChangeText={setPatientName}
                placeholderTextColor="#95a5a6"
              />
              {errors.patientName && <ErrorText>{errors.patientName}</ErrorText>}
            </InputGroup>

            <InputGroup>
              <Label>Data da Consulta</Label>
              <StyledMaskInput
                placeholder="DD/MM/AAAA"
                value={date}
                onChangeText={(masked, unmasked) => setDate(masked)}
                mask={[/\d/, /\d/, '/', /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/]}
                placeholderTextColor="#95a5a6"
                keyboardType="numeric"
              />
              {errors.date && <ErrorText>{errors.date}</ErrorText>}
            </InputGroup>

            <InputGroup>
              <Label>Horário</Label>
              <StyledMaskInput
                placeholder="HH:MM"
                value={time}
                onChangeText={(masked, unmasked) => setTime(masked)}
                mask={[/[0-2]/, /[0-9]/, ':', /[0-5]/, /[0-9]/]}
                placeholderTextColor="#95a5a6"
                keyboardType="numeric"
              />
              {errors.time && <ErrorText>{errors.time}</ErrorText>}
            </InputGroup>

            <InputGroup>
              <Label>Médico</Label>
              <SelectButton onPress={() => setShowDoctorModal(true)}>
                <SelectButtonText value={doctor}>
                  {doctor || "Selecione um médico"}
                </SelectButtonText>
              </SelectButton>
              {errors.doctor && <ErrorText>{errors.doctor}</ErrorText>}
            </InputGroup>

            <InputGroup>
              <Label>Especialidade</Label>
              <SelectButton onPress={() => setShowSpecialtyModal(true)}>
                <SelectButtonText value={specialty}>
                  {specialty || "Selecione uma especialidade"}
                </SelectButtonText>
              </SelectButton>
              {errors.specialty && <ErrorText>{errors.specialty}</ErrorText>}
            </InputGroup>

            <InputGroup>
              <Label>Observações</Label>
              <ObservationsInput
                placeholder="Observações adicionais (opcional)"
                value={observations}
                onChangeText={setObservations}
                multiline
                numberOfLines={4}
                placeholderTextColor="#95a5a6"
              />
            </InputGroup>

            <SubmitButton onPress={handleSubmit}>
              <SubmitButtonText>Agendar Consulta</SubmitButtonText>
            </SubmitButton>

            {/* Modal de Seleção de Médico */}
            <Modal
              visible={showDoctorModal}
              transparent
              animationType="fade"
              onRequestClose={() => setShowDoctorModal(false)}
            >
              <ModalContainer>
                <ModalContent>
                  <ModalHeader>
                    <ModalTitle>Selecione o Médico</ModalTitle>
                    <ModalCloseIcon onPress={() => setShowDoctorModal(false)}>
                      <ModalCloseIconText>×</ModalCloseIconText>
                    </ModalCloseIcon>
                  </ModalHeader>
                  <ModalScrollView>
                    <ModalOptionsContainer>
                      {doctors.map((doc) => (
                        <ModalOption
                          key={doc}
                          onPress={() => {
                            setDoctor(doc);
                            setShowDoctorModal(false);
                          }}
                        >
                          <ModalOptionText>{doc}</ModalOptionText>
                        </ModalOption>
                      ))}
                    </ModalOptionsContainer>
                  </ModalScrollView>
                </ModalContent>
              </ModalContainer>
            </Modal>

            {/* Modal de Seleção de Especialidade */}
            <Modal
              visible={showSpecialtyModal}
              transparent
              animationType="fade"
              onRequestClose={() => setShowSpecialtyModal(false)}
            >
              <ModalContainer>
                <ModalContent>
                  <ModalHeader>
                    <ModalTitle>Selecione a Especialidade</ModalTitle>
                    <ModalCloseIcon onPress={() => setShowSpecialtyModal(false)}>
                      <ModalCloseIconText>×</ModalCloseIconText>
                    </ModalCloseIcon>
                  </ModalHeader>
                  <ModalScrollView>
                    <ModalOptionsContainer>
                      {specialties.map((spec) => (
                        <ModalOption
                          key={spec}
                          onPress={() => {
                            setSpecialty(spec);
                            setShowSpecialtyModal(false);
                          }}
                        >
                          <ModalOptionText>{spec}</ModalOptionText>
                        </ModalOption>
                      ))}
                    </ModalOptionsContainer>
                  </ModalScrollView>
                </ModalContent>
              </ModalContainer>
            </Modal>
          </FormContainer>
        </ScrollContainer>
      </Container>
    </SafeContainer>
  );
}; 