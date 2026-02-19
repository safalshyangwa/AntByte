import express from 'express';

const router = express.Router();

import { getService,getServiceById,postServiceData,updateServiceById,deleteServiceById } from '../controllers/service.controller.js';


router.get('/',getService);



router.get('/:id',getServiceById);


router.post('/',postServiceData);

router.put('/:id',updateServiceById);

router.delete('/:id',deleteServiceById);

export default router;