# PlannerUp EPFV - Frontend

Aplicativo mobile em React Native com Expo para consumir a API REST do PlannerUp EPFV e realizar operacoes CRUD de itens.

## Tecnologias

- React Native
- Expo
- Expo Go

## Como executar no Expo Go

1. Entre na pasta do projeto e instale as dependencias:

`npm install`

2. Descubra o endereco IPv4 do seu computador na rede local (`ipconfig` no PowerShell) e atualize `API_URL` no arquivo `App.js`:

`const API_URL = 'http://SEU_IPV4_AQUI:3000/itens';`

3. Inicie o servidor do Expo na rede local:

`npx expo start --lan`

4. Com o celular na mesma rede Wi-Fi do computador, abra o **Expo Go** e escaneie o QR Code exibido no terminal.
