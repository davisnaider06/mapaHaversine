// mapa-distancia-postgis/backend/src/index.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import { z } from 'zod'; // Importando Zod
import { DistanceCalculatorModel } from './model';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Definição do Schema de Validação
const CoordinateSchema = z.object({
  lat: z.number({ required_error: "Latitude é obrigatória", invalid_type_error: "Latitude deve ser um número" }),
  lng: z.number({ required_error: "Longitude é obrigatória", invalid_type_error: "Longitude deve ser um número" })
});

const CalculateDistanceSchema = z.object({
  origin: CoordinateSchema,
  destination: CoordinateSchema
});

app.post('/api/calculate-distance', async (req: Request, res: Response): Promise<void> => {
  try {
    // Validação automática com Zod
    // Se falhar, o Zod lança um erro que cairemos no catch, ou podemos usar safeParse
    const validationResult = CalculateDistanceSchema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json({ 
        error: 'Dados inválidos', 
        details: validationResult.error.format() 
      });
      return;
    }

    const { origin, destination } = validationResult.data;

    const distanceInMeters = await DistanceCalculatorModel.calculateDistance(origin, destination);

    res.json({ distance: distanceInMeters });

  } catch (error) {
    console.error('Erro no servidor:', error);
    res.status(500).json({ error: 'Erro interno ao calcular a distância.' });
  }
});

app.get('/', (_req: Request, res: Response) => {
  res.send('Backend da Calculadora de Distância está rodando.');
});

app.listen(port, () => {
  console.log(`Backend rodando em http://localhost:${port}`);
});