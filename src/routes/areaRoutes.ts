import { Router } from "express";
import AreaController from "../controllers/AreaController.js";
import AreaService from "../services/AreaService.js";
import { validarBody } from "../middleware/validarBody.js";

const areaRouter = Router();
const areaService = new AreaService();
const areaController = new AreaController(areaService);

// localhost:6060/api/areas

areaRouter.get('/areas', (req, res) => areaController.getAllAreas(req, res));
areaRouter.post('/areas', (req, res) => areaController.addArea(req, res));
areaRouter.put('/areas/:id', (req, res) => areaController.updateArea(req, res));
areaRouter.delete('/areas/:id', (req, res) => areaController.deleteArea(req, res));

export default areaRouter;
