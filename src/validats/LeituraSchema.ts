import { z } from 'zod';

export const createLeituraSchema = z.object({

    umidade: z.preprocess(
        (val) => (val === undefined || val === "" ? null : Number(val)),
        z.number()
            .min(0, "Umidade não pode ser menor que 0")
            .max(100, "Umidade não pode ser maior que 100")
    ),

    temperatura: z.preprocess(
        (val) => (val === undefined || val === "" ? null : Number(val)),
        z.number()
            .min(-50, "Temperatura não pode ser menor que -50°C")
            .max(60, "Temperatura não pode ser maior que 60°C")
    ),

    dataHora: z.string()
        .datetime()
        .optional()
        .or(z.null())
});
