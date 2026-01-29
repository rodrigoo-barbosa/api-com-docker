import type { Request, Response } from "express";
import type AreaService from "../services/AreaService.js";


export default class AreaController {

    private areaService: AreaService;

    constructor(areaService: AreaService) {
        this.areaService = areaService;
    }

    public async getAllAreas(req: Request, res: Response) {

        const areas = await this.areaService.getAllAreas();
        res.status(200).json(areas);

    }

    public async addArea(req: Request, res: Response) {

            const body = req.body;
            const area = await this.areaService.addArea(body);
            res.status(201).json(area);

    }


    public async updateArea(req: Request, res: Response) {
            const { id } = req.params;
            const body = req.body;
            const area = await this.areaService.updateArea(id as string, body);
            res.status(200).json(area);
    }

    public async deleteArea(req: Request, res: Response) {
            const { id } = req.params;
            await this.areaService.deleteArea(id as string);
            res.status(204).json({ status: "Area deletada" })
    }
}
