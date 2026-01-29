import { read, write } from '../utils/sensorFile.js';
import { AppError } from '../errors/AppError.js';
import { appDataSource } from '../database/appDataSource.js';
import { Leitura as Area } from '../entities/AreaModel.js';


class AreaService {
    private fileName = 'area.json';
    private areasMemoria: Area[] = []
    private areaRepository = appDataSource.getRepository(Area)


    public async getAllAreas(): Promise<Area[]> {
        return await this.areaRepository.find();
    }


    // Criar uma função que recupera uma área pelo seu ID

    public async addArea(body: unknown): Promise<Area> {

        const {  nome, descricao, bioma, latitude, longitude, largura, comprimento, relevo } = body as Area;

        // validations 
        if(!nome || !bioma || !latitude || !longitude || !largura || !comprimento ) {
            throw new Error("Missing required area fields");
        }
        const novaArea = await this.areaRepository.create({
            nome,
            descricao,
            bioma,
            latitude,
            longitude,
            largura,
            comprimento,
            relevo
        })
        await this.areaRepository.save(novaArea);
        return novaArea;
    }
 
    public async updateArea(id: string, body: Area) {

        // Recupera
        const areaExiste = await this.areaRepository.findOneBy({ id })  
        
        if(!areaExiste) {
            throw new AppError(400, "Area não foi encontrada!");
        }

        const update = await this.areaRepository.create(body);
        const areaUpdate = await this.areaRepository.merge(areaExiste, update);

        await this.areaRepository.save(areaUpdate);
        return areaUpdate;

    }

    public async deleteArea(id: string) {

        const area = await this.areaRepository.findOneBy({ id});

        if (!area) {
            throw new AppError(400, "Area não encontrada");
        }

        await this.areaRepository.remove(area);


    }

}

export default AreaService;