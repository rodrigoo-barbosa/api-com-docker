import { Router } from "express";
import PesquisadorController from "../controllers/PesquisadorController.js";
import PesquisadorService from "../services/PesquisadorService.js";
import { validarBody } from "../middleware/validarBody.js";
import { createSensorSchema } from "../validats/createSensorSchema.js";

const pesquisadorRouter =  Router();
const pesquisadorService = new PesquisadorService();
const pesquisadorController = new PesquisadorController(pesquisadorService)

// localhost:6060/api/sensors

pesquisadorRouter.get('/pesquisador', (req, res) => pesquisadorController.getAllPesquisadores(req, res));
pesquisadorRouter.post('/pesquisador', validarBody(createSensorSchema)  ,(req, res) => pesquisadorController.addPesquisador(req, res));
//sensorRouter.put('/sensors/:id', (req, res) => sensorController.updateSensor(req, res));
//sensorRouter.delete('/sensors/:id', (req, res) => sensorController.deleteSensor(req, res));

export default pesquisadorRouter;