# Aplicação de Previsão do Tempo

Uma aplicação React moderna para consultar a previsão do tempo de qualquer cidade do mundo, desenvolvida com Tailwind CSS e utilizando a API gratuita Open-Meteo.

## Funcionalidades

- 🌤️ **Previsão atual**: Temperatura, umidade, velocidade do vento e condições climáticas
- 📅 **Previsão de 3 dias**: Temperaturas máximas e mínimas dos próximos dias
- 🔍 **Busca por cidade**: Digite o nome de qualquer cidade para obter a previsão
- 📍 **Localização atual**: Use sua localização atual para obter a previsão local
- 📱 **Design responsivo**: Interface adaptada para desktop e mobile
- 🎨 **Interface moderna**: Design limpo e intuitivo com Tailwind CSS

## Tecnologias Utilizadas

- **React 19**: Biblioteca JavaScript para construção da interface
- **Tailwind CSS**: Framework CSS para estilização
- **Lucide React**: Ícones modernos e elegantes
- **Open-Meteo API**: API gratuita de previsão do tempo
- **Vite**: Ferramenta de build rápida e moderna

## API Utilizada

Esta aplicação utiliza a **Open-Meteo API**, uma API gratuita e open-source que fornece:

- Dados meteorológicos precisos
- Sem necessidade de chave de API
- Uso gratuito para projetos não-comerciais
- Cobertura global

### Endpoints utilizados:

- **Geocoding**: `https://geocoding-api.open-meteo.com/v1/search` - Para buscar coordenadas das cidades
- **Weather**: `https://api.open-meteo.com/v1/forecast` - Para obter dados meteorológicos

## Funcionalidades Implementadas

### Busca por Cidade
- Digite o nome de qualquer cidade
- Sistema de geocodificação para encontrar coordenadas
- Suporte a cidades internacionais

### Localização Atual
- Botão para usar a localização atual do usuário
- Utiliza a API de Geolocalização do navegador
- Fallback para busca manual caso não seja possível obter a localização

### Exibição de Dados
- **Temperatura atual** com ícone representativo
- **Condições climáticas** traduzidas para português
- **Vento** e **umidade** em tempo real
- **Previsão de 3 dias** com temperaturas máximas e mínimas

### Interface Responsiva
- Design adaptado para diferentes tamanhos de tela
- Ícones intuitivos para cada condição climática
- Cores e gradientes que representam as condições do tempo

## Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## Créditos

- **Open-Meteo**: Dados meteorológicos gratuitos
- **Lucide**: Ícones elegantes e modernos
- **Tailwind CSS**: Framework CSS utilitário

