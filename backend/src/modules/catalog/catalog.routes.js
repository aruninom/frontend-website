import { Router } from 'express';
import { catalogController } from './catalog.controller.js';

const router = Router();

router.get('/services', catalogController.listServices);
router.get('/services/:serviceType', catalogController.listByType);

export default router;
