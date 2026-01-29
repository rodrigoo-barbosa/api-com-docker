import { read, write } from '../utils/sensorFile.js';
import { AppError } from '../errors/AppError.js';
import { appDataSource } from '../database/appDataSource.js';
import { Leitura } from '../entities/LeituraModel.js';


class LeituraService {
    private fileName = 'leitura.json';
    private leiturasMemoria: Leitura[] = []
    private leituraRepository = appDataSource.getRepository(Leitura)


    public async getAllLeituras(): Promise<Leitura[]> {
        return await this.leituraRepository.find();
    }


    // Criar uma função que recupera uma leitura pelo seu ID

    public async addLeitura(body: unknown): Promise<Leitura> {

        const { umidade, temperatura, dataHora } = body as Leitura;

        // validations 
        if(!umidade || !temperatura) {
            throw new Error("Missing required leitura fields");
        }
        const leituraExiste = await this.leituraRepository.findOne({ where: { umidade } })
        if(leituraExiste) {
            throw new AppError(400, "Leitura já cadastrada!");
        }
        const novaLeitura = await this.leituraRepository.create({
            umidade,
            temperatura,
            dataHora
        })
        await this.leituraRepository.save(novaLeitura);
        return novaLeitura;
    }
 
    public async updateLeitura(id: string, body: Leitura) {

        // Recupera
        const leituraExiste = await this.leituraRepository.findOneBy({ id })  
        
        if(!leituraExiste) {
            throw new AppError(400, "Leitura não foi encontrada!");
        }

        const update = await this.leituraRepository.create(body);
        const leituraUpdate = await this.leituraRepository.merge(leituraExiste, update);

        await this.leituraRepository.save(leituraUpdate);
        return leituraUpdate;

    }

    public async deleteLeitura(id: string) {

        const leitura = await this.leituraRepository.findOneBy({ id});

        if (!leitura) {
            throw new AppError(400, "Leitura não encontrada");
        }

        await this.leituraRepository.remove(leitura);


    }

}

export default LeituraService;