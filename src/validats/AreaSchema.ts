import { z } from 'zod';

export const createAreaSchema = z.object({

    nome: z.preprocess(
        (val) => (val === undefined ? "": val),
        z.string()
            .min(1, "Nome é obrigatório")
            .min(3, "Mínimo de 3 caracteres")
            .max(100, "Máximo de 100 caracteres")
            .regex(/^[a-zA-Z\s]+$/, "Nome só deve conter letras e espaços")
    ),

    descricao: z.string()
        .max(500, "Máximo de 500 caracteres")
        .optional()
        .or(z.null()),

    bioma: z.enum(["Floresta", "Deserto", "Savana", "Tundra", "Aquático"], {
        message: "Bioma deve ser um dos seguintes: Floresta, Deserto, Savana, Tundra ou Aquático"
    }),

    latitude: z.preprocess(
        (val) => (val === undefined || val === "" ? null : Number(val)),
        z.number()
            .min(-90, "Latitude deve estar entre -90 e 90")
            .max(90, "Latitude deve estar entre -90 e 90")
    ),

    longitude: z.preprocess(
        (val) => (val === undefined || val === "" ? null : Number(val)),
        z.number()
            .min(-180, "Longitude deve estar entre -180 e 180")
            .max(180, "Longitude deve estar entre -180 e 180")
    ),

    largura: z.preprocess(
        (val) => (val === undefined || val === "" ? null : Number(val)),
        z.number()
            .positive("Largura deve ser um valor positivo")
    ),

    comprimento: z.preprocess(
        (val) => (val === undefined || val === "" ? null : Number(val)),
        z.number()
            .positive("Comprimento deve ser um valor positivo")
    ),

    relevo: z.string()
        .max(100, "Máximo de 100 caracteres")
        .optional()
        .or(z.null())

});
