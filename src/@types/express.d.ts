import { CargoUsuario } from '../models/MuralDoador';

declare global {
  namespace Express {
    interface Request {
      usuario?: {
        id: string;
        email: string;
        cargo: CargoUsuario;
      };
    }
  }
}
