import { z } from "zod";

export const STATUS_VALIDOS = [
  "Quero Jogar",
  "Jogando",
  "Zerado",
  "Abandonado",
] as const;

export const registerSchema = z.object({
  nome: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  email: z.string().trim().email("E-mail inválido").max(150),
  senha: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("E-mail inválido"),
  senha: z.string().min(1, "Informe a senha"),
});

export const createColecaoSchema = z.object({
  jogoCatalogoId: z.number().int().positive().optional().nullable(),
  titulo: z.string().trim().min(1, "Título é obrigatório").max(150),
  plataforma: z.string().trim().min(1, "Plataforma é obrigatória").max(50),
  status: z.enum(STATUS_VALIDOS),
  nota: z.number().int().min(1).max(5).optional().nullable(),
  horasJogadas: z.number().int().min(0).default(0),
});

export const updateColecaoSchema = z.object({
  titulo: z.string().trim().min(1).max(150).optional(),
  plataforma: z.string().trim().min(1).max(50).optional(),
  status: z.enum(STATUS_VALIDOS).optional(),
  nota: z.number().int().min(1).max(5).optional().nullable(),
  horasJogadas: z.number().int().min(0).optional(),
});

export const adminJogoSchema = z.object({
  titulo: z.string().trim().min(1, "Título é obrigatório").max(150),
  genero: z.string().trim().max(60).optional().nullable(),
  plataformas: z.string().trim().min(1, "Informe ao menos uma plataforma").max(150),
});
