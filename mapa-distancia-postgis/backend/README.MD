# Backend - API de Cálculo de Distância PostGIS

Este é o servidor backend desenvolvido com Node.js, Express e TypeScript. Ele fornece um endpoint seguro para calcular a distância geodésica entre dois pontos usando a extensão espacial PostGIS do PostgreSQL.

## Funcionalidades

* **Endpoint `/api/calculate-distance` (POST):**
    * Recebe um JSON com `{ origin: {lat, lng}, destination: {lat, lng} }`.
    * Os dados de entrada são validados utilizando a biblioteca **Zod** para garantir a integridade das coordenadas (latitude e longitude devem ser números válidos).
    * Consulta o banco de dados PostgreSQL (com PostGIS) para calcular a distância geodésica precisa (`ST_Distance` com tipo `geography`) entre os pontos.
    * Retorna um JSON com `{ distance: number }` (distância em metros).

## Configuração

1.  **Banco de Dados:**
    * Certifique-se de ter o **PostgreSQL** instalado e rodando.
    * Crie um banco de dados para o projeto (ex: `geolocalizacao`).
    * Conecte-se ao banco criado (via `psql` ou interface gráfica) e ative a extensão PostGIS executando o comando SQL:
      ```sql
      CREATE EXTENSION postgis;
      ```

2.  **Variáveis de Ambiente:**
    * Crie um arquivo chamado `.env` na raiz desta pasta (`backend/.env`).
    * Adicione a porta do servidor e a string de conexão completa do seu banco de dados PostgreSQL:
        ```env
        # Configurações do Servidor
        PORT=3001

        # Configuração do Banco de Dados (String de Conexão)
        # Formato: postgres://Usuario:Senha@Host:Porta/NomeDoBanco
        DATABASE_URL=postgres://seu_usuario:sua_senha@localhost:5432/geolocalizacao
        ```
    * **Nota:** Substitua os valores pelos dados reais da sua instalação do PostgreSQL.

3.  **Instalar Dependências:**
    ```bash
    npm install
    ```

## Execução

Para iniciar o servidor em modo de desenvolvimento (com recarregamento automático usando `ts-node-dev`):

```bash
npm run dev