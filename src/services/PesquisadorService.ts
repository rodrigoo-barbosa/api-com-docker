import { Pesquisador } from './../entities/Pesquisador.js';
import { read, write } from '../utils/sensorFile.js';
import { AppError } from '../errors/AppError.js';
import { appDataSource } from '../database/appDataSource.js';
import  { Sensor } from '../entities/Sensor.js';


class PesquisadorService {
    private fileName = 'pesquisador.json';
    private pesquisadorMemoria: Pesquisador[] = []
    private pesquisadorRepository = appDataSource.getRepository(Pesquisador)


    public async getAllPesquisadores(): Promise<Pesquisador[]> {
        return await this.pesquisadorRepository.find();
    }


    // Criar uma função que recupera um sensor pelo seu ID

    public async addPesquisador(body: unknown): Promise<Pesquisador> {

        const {  nome, senha, especialidade, email, titulacao, matricula, linhaPesquisar, dataNascimento} = body as Pesquisador;

        // validations 
        if(!nome || !matricula) {
            throw new Error("Missing required pesquisador fields");
        }
        const pesquisadorExiste = await this.pesquisadorRepository.findOne({ where: { matricula } })
        if(pesquisadorExiste) {
            throw new AppError(400, "Pesquisador já cadastrado!");
        }
        const novoPesquisador = await this.pesquisadorRepository.create({
            nome,
            senha,
            especialidade: especialidade || "",
            email,
            titulacao,
            matricula,
            linhaPesquisar: linhaPesquisar || "",
            dataNascimento,
        
        })
        await this.pesquisadorRepository.save(novoPesquisador);
        return novoPesquisador;
    }
 
    public async updatePesquisador(id: string, body: Pesquisador) {

        // Recupera
        const pesquisadorExiste = await this.pesquisadorRepository.findOneBy({ id })  
        
        if(!pesquisadorExiste) {
            throw new AppError(400, "Pesquisador não foi encontrado!");
        }

        const update = await this.pesquisadorRepository.create(body);
        const pesquisadorUpdate = await this.pesquisadorRepository.merge(pesquisadorExiste, update);

        await this.pesquisadorRepository.save(pesquisadorUpdate);
        return pesquisadorUpdate;

    }

    public async deletePesquisador(id: string) {

        const pesquisador = await this.pesquisadorRepository.findOneBy({ id});

        if (!pesquisador) {
            throw new AppError(400, "Pesquisador não encontrado");
        }

        await this.pesquisadorRepository.remove(pesquisador);


    }

}

export default PesquisadorService;