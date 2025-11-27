# Backend - API de Cálculo de Distância PostGIS

Este é o servidor backend desenvolvido com Node.js, Express e TypeScript. Ele fornece endpoints para calcular a distância geodésica entre dois pontos usando PostGIS e para buscar dados de rota do Google Maps.

## Funcionalidades

* **Endpoint `/api/calculate-distance` (POST):**
    * Recebe um JSON com `{ origin: {lat, lng}, destination: {lat, lng} }`.
    * Consulta o banco de dados PostgreSQL (com PostGIS) para calcular a distância geodésica (`ST_Distance`) entre os pontos.
    * Retorna um JSON com `{ distance: number }` (distância em metros).
* **Endpoint `/api/google-maps` (POST):**
    * Recebe um JSON com `{ origin: {lat, lng}, destination: {lat, lng} }`.
    * Atua como um proxy seguro para a API Google Distance Matrix.
    * Usa a API Key armazenada no arquivo `.env`.
    * Retorna um JSON com `{ distance: string, duration: string }` vindo do Google Maps.

## Configuração

1.  **Banco de Dados:**
    * Certifique-se de ter o PostgreSQL instalado.
    * Crie um banco de dados (ex: `geolocalizacao`).
    * Conecte-se ao banco criado via `psql` e ative a extensão PostGIS: `CREATE EXTENSION postgis;`.
    * Ajuste as credenciais de conexão (usuário, senha, nome do banco, porta) no arquivo `src/database.ts`.

2.  **Variáveis de Ambiente:**
    * Crie um arquivo `.env` na raiz desta pasta (`backend/.env`).
    * Adicione sua chave da Google Distance Matrix API:
        ```
        GOOGLE_MAPS_API_KEY=SUA_CHAVE_AQUI
        ```

3.  **Instalar Dependências:**
    ```bash
    npm install
    ```

## Execução

Para iniciar o servidor em modo de desenvolvimento (com recarregamento automático):

```bash
npm run dev