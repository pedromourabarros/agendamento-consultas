# Projeto Agenda de Consultas Médicas - CP2 Mobile

**Aluno:** Pedro Moura Barros  
**RM:** 550260

## Sobre meu Projeto

Desenvolvi este aplicativo de agendamento de consultas médicas usando React Native e Expo. Meu foco principal foi criar uma interface fácil de usar e que funcione bem tanto em iOS quanto em Android.

## O que meu app faz

### Agendamento
- Criei um formulário simples e rápido para marcar consultas
- Coloquei máscaras nos campos de data e hora pra facilitar o preenchimento
- Os médicos e especialidades são escolhidos em janelas separadas pra não poluir a tela
- Adicionei validação dos campos pra evitar erros
- Tem um espaço pra observações caso precise anotar algo importante

### Especialidades
- Incluí as 22 especialidades mais comuns
- Dá pra achar fácil porque está em ordem alfabética
- A lista abre em uma janela separada bem organizada

### Médicos
- Cadastrei 15 médicos diferentes com CRM
- Fiz uma lista fácil de selecionar
- Coloquei nome completo e CRM de cada um

## Melhorias que fiz no projeto

### Visual
1. **Layout**
   - Ajustei o tamanho de tudo pra caber melhor na tela
   - Organizei os espaços entre os campos
   - Deixei o formulário mais compacto

2. **Aparência**
   - Escolhi fontes que dão pra ler bem
   - Usei cores que combinam entre si
   - Arredondei as bordas pra ficar mais moderno

3. **Janelas de Seleção**
   - Coloquei no meio da tela
   - Ajustei o tamanho pra mostrar mais opções
   - Adicionei animações suaves

### Como Funciona
1. **Validação**
   - Campos de data e hora já vêm com formato certo
   - Avisa na hora se algo está errado
   - Mensagens de erro bem claras

2. **Facilidade de Uso**
   - Reduzi o número de cliques necessários
   - Fiz uma navegação mais intuitiva
   - O app responde bem aos toques

### Parte Técnica
1. **Desempenho**
   - Otimizei os componentes
   - Melhorei o gerenciamento de dados
   - Reaproveitei código onde possível

2. **Adaptação às Telas**
   - Funciona bem em qualquer tamanho de tela
   - Se adapta quando vira o celular
   - Testei em iOS e Android

## Tecnologias que usei
- React Native
- Expo
- Styled Components
- React Native Mask Input
- TypeScript

## Como está organizado

```
src/
  ├── components/
  │   ├── AppointmentCard.tsx
  │   ├── AppointmentForm.tsx
  │   └── AppointmentList.tsx
  └── types/
      ├── Appointment.ts
      └── Components.ts
```

## Como rodar o projeto

1. Faça o clone do repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode o projeto:
   ```bash
   npm start
   ```