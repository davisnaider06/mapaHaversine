Este arquivo instrui sobre como rodar a interface React e conectá-la à API.

```markdown
# Frontend - Mapa de Cálculo de Distância

Esta é a aplicação frontend desenvolvida com React e TypeScript, utilizando a biblioteca Leaflet para exibição do mapa interativo.

## Funcionalidades

* Exibe um mapa interativo (Leaflet) centralizado em Jacareí-SP.
* Permite ao usuário clicar no mapa para definir um ponto de origem e um ponto de destino.
* Permite ao usuário selecionar uma velocidade média pré-definida (caminhando, bicicleta, carro) ou inserir uma velocidade personalizada para o cálculo de tempo.
* Envia as coordenadas para o backend para obter a distância calculada via PostGIS.
* Exibe um quadro comparativo com os resultados dos três modelos matemáticos: **PostGIS (Elipsoidal)**, **Haversine (Esférico)** e **Euclidiano (Plano)**, além do tempo estimado para o cálculo do PostGIS.
* Oferece um botão para limpar a seleção.
* Oferece um botão para abrir a rota real no Google Maps em uma nova aba para comparação visual.

## Configuração

1. **Variáveis de Ambiente:**
    * Crie um arquivo chamado `.env` na raiz desta pasta (`frontend/.env`).
    * Especifique a URL onde a API do backend está rodando. Exemplo:
      ```env
      REACT_APP_API_URL=http://localhost:3001
      ```
    * **Nota:** Se você mudar a porta do backend, lembre-se de atualizar este arquivo. É necessário reiniciar o servidor frontend após alterar o arquivo `.env`.

2. **Instalar Dependências:**
    ```bash
    npm install
    ```

## Scripts Disponíveis

No diretório do projeto, você pode executar:

### `npm start`

Executa o aplicativo no modo de desenvolvimento.\
Abra [http://localhost:3000](http://localhost:3000) para visualizá-lo no navegador.

A página será recarregada se você fizer edições.\
Você também verá quaisquer erros de lint no console.

### `npm run build`

Compila o aplicativo para produção na pasta `build`.\
Ele agrupa corretamente o React no modo de produção e otimiza a compilação para o melhor desempenho.

A compilação é minificada e os nomes dos arquivos incluem os hashes.\
Seu aplicativo está pronto para ser implantado!