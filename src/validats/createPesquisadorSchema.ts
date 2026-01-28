
import { z } from 'zod';

export const createPesquisadorSchema = z.object({

    nome: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .min(1, "Nome é obrigatório")
            .min(3, "Mínimo de 3 caracteres")
            .max(255, "Máximo de 255 caracteres")
            .regex(/^[a-zA-Z\s]+$/, "Nome deve conter apenas letras e espaços")
    ),

    senha: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .min(1, "Senha é obrigatória")
            .min(6, "Mínimo de 6 caracteres")
            .max(255, "Máximo de 255 caracteres")
    ),

    especialidade: z.preprocess(
        (val) => (val === undefined || val === "" ? null : val),
        z.string()
            .max(255, "Máximo de 255 caracteres")
            .nullable()
            .optional()
    ),

    email: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .min(1, "Email é obrigatório")
            .email("Email deve ser válido")
            .max(255, "Máximo de 255 caracteres")
    ),

    titulacao: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .min(1, "Titulação é obrigatória")
            .max(255, "Máximo de 255 caracteres")
    ),

    matricula: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .min(1, "Matrícula é obrigatória")
            .max(255, "Máximo de 255 caracteres")
    ),

    linhaPesquisar: z.preprocess(
        (val) => (val === undefined || val === "" ? null : val),
        z.string()
            .max(255, "Máximo de 255 caracteres")
            .nullable()
            .optional()
    ),

    dataNascimento: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .min(1, "Data de nascimento é obrigatória")
            .refine((val) => {
                const date = new Date(val);
                return !isNaN(date.getTime());
            }, "Data de nascimento deve estar em formato ISO 8601 (YYYY-MM-DD)")
    )
    
})
