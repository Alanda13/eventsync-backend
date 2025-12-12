import { z } from "zod";

export const CreateEventDTO = z.object({
  titulo: z.string().min(3),
  descricao: z.string().min(5),
  local: z.string(),
  dataInicio: z.string(),
  dataFim: z.string(),
  preco: z.number().optional(),
  tipo: z.string().refine(v => ["gratuito", "pago"].includes(v)),
  exigeAprovacao: z.boolean().optional(),
  maxInscricoes: z.number().optional().nullable(),
  nCheckinsPermitidos: z.number().optional(),
});
