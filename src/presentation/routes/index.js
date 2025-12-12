import { Router } from "express";
import { AuthController } from "../controllers/AuthController.js";
import { authMiddleware } from "../middlewares/auth.js";
import { EventController } from "../controllers/EventController.js";
import { RegistrationController } from "../controllers/RegistrationController.js";
import { CertificateController } from "../controllers/CertificateController.js";
import { ReviewController } from "../controllers/ReviewController.js";
import { FriendshipController } from "../controllers/FriendshipController.js";
import { MessageController } from "../controllers/MessageController.js";
import { RankingController } from "../controllers/RankingController.js";

export const router = Router();

// AUTH
router.post("/auth/register", AuthController.register);
router.post("/auth/login", AuthController.login);
// Eventos públicos
router.get("/events", EventController.list);
// Eventos do organizador
router.post("/events", authMiddleware, EventController.create);
router.put("/events/:id", authMiddleware, EventController.update);
// Inscrever no evento
router.post("/events/:eventoId/register", authMiddleware, RegistrationController.register);
// Listar inscrições do evento (organizador)
router.get("/events/:eventoId/registrations", authMiddleware, RegistrationController.list);
// Aprovar
router.put("/registrations/:id/approve", authMiddleware, RegistrationController.approve);
// Recusar
router.put("/registrations/:id/reject", authMiddleware, RegistrationController.reject);
// Gerar certificado
router.get("/registrations/:id/certificate", authMiddleware, CertificateController.generate);
// Baixar certificado
router.get("/certificates/:codigo", CertificateController.download);
// Criar avaliação
router.post("/events/:id/review", authMiddleware, ReviewController.create);
// Listar avaliações do evento
router.get("/events/:id/reviews", ReviewController.list);
// enviar solicitação de amizade
router.post("/friends/:id", authMiddleware, FriendshipController.send);
// aceitar solicitação
router.put("/friends/:id/accept", authMiddleware, FriendshipController.accept);
// recusar solicitação
router.put("/friends/:id/reject", authMiddleware, FriendshipController.reject);
// listar amigos
router.get("/friends", authMiddleware, FriendshipController.listFriends);
// listar solicitações pendentes
router.get("/friends/pending", authMiddleware, FriendshipController.listPending);
// enviar mensagem para amigo
router.post("/messages/:id", authMiddleware, MessageController.send);
// listar conversa com amigo
router.get("/messages/:id", authMiddleware, MessageController.list);
// adicionar pontos (teste)
router.post("/ranking/add", authMiddleware, RankingController.addPoints);
// ranking geral
router.get("/ranking", RankingController.ranking);
// top 10
router.get("/ranking/top10", RankingController.top10);
// minha posição
router.get("/ranking/me", authMiddleware, RankingController.myPosition);