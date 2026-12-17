import { Router } from 'express';
import doadorRoutes from './doador.routes';
import doacaoFinanceiraRoutes from './doacao-financeira';
import doacaoItemRoutes from './doacao-itens.routes';
import muralDoadorRoutes from './mural-doador.routes';

const routes = Router();

routes.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

routes.use('/doadores', doadorRoutes);
routes.use('/doacoes-financeiras', doacaoFinanceiraRoutes);
routes.use('/doacoes-itens', doacaoItemRoutes);
routes.use('/mural', muralDoadorRoutes);

export default routes;