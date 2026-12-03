# PlannerUp EPFV - Frontend

Aplicativo mobile em React Native com Expo para consumir a API do PlannerUp EPFV.

## Como executar no Expo Go

1. Instale as dependencias:
   npm install

2. Verifique o IPv4 do computador na rede local (ipconfig no Windows) e ajuste API_URL no arquivo App.js:
   const API_URL = 'http://SEU_IPV4_AQUI:3000/itens';

3. Inicie o Expo:
   npx expo start --lan

4. Abra no Expo Go no celular (mesma rede Wi-Fi do PC) e escaneie o QR Code.
