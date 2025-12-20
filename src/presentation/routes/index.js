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
router.post("/auth/register", AuthController.register);
router.post("/auth/login", AuthController.login);

router.get("/events", EventController.list);

// cria evento por id
router.get("/events/:id", EventController.findById);

router.post("/events", authMiddleware, EventController.create);
// atualizar evento
router.put("/events/:id", authMiddleware, EventController.update);

router.post(
  "/events/:eventoId/register",
  authMiddleware,
  RegistrationController.register
);
router.get(
  "/events/:eventoId/registrations",
  authMiddleware,
  RegistrationController.list
);
router.put(
  "/registrations/:id/approve",
  authMiddleware,
  RegistrationController.approve
);
router.put(
  "/registrations/:id/reject",
  authMiddleware,
  RegistrationController.reject
);
router.get(
  "/registrations/:id/certificate",
  authMiddleware,
  CertificateController.generate
);
router.get(
  "/certificates/:codigo",
  CertificateController.download
);
router.post(
  "/events/:id/review",
  authMiddleware,
  ReviewController.create
);
router.get(
  "/events/:id/reviews",
  ReviewController.list
);
router.post(
  "/friends/:id",
  authMiddleware,
  FriendshipController.send
);
router.put(
  "/friends/:id/accept",
  authMiddleware,
  FriendshipController.accept
);
router.put(
  "/friends/:id/reject",
  authMiddleware,
  FriendshipController.reject
);
router.get(
  "/friends",
  authMiddleware,
  FriendshipController.listFriends
);
router.get(
  "/friends/pending",
  authMiddleware,
  FriendshipController.listPending
);
router.post(
  "/messages/:id",
  authMiddleware,
  MessageController.send
);
router.get(
  "/messages/:id",
  authMiddleware,
  MessageController.list
);
router.post(
  "/ranking/add",
  authMiddleware,
  RankingController.addPoints
);
router.get(
  "/ranking",
  RankingController.ranking
);
router.get(
  "/ranking/top10",
  RankingController.top10
);
router.get(
  "/ranking/me",
  authMiddleware,
  RankingController.myPosition
);
router.get(
  "/registrations/me",
  authMiddleware,
  RegistrationController.listMyRegistrations
);
router.put(
  "/registrations/:id/confirm-payment",
  authMiddleware,
  RegistrationController.confirmPayment
);
