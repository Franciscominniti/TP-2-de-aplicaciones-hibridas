import { Router } from "express";
import { body, param } from "express-validator";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { list, getOne, create, update, remove } from "../controllers/product.controller.js";

const router = Router();

// públicas (listar y ver)
router.get("/", list);
router.get("/:id", [param("id").isMongoId().withMessage("ID inválido"), validate], getOne);

// privadas (crear/editar/borrar)
router.post(
  "/",
  requireAuth,
  [
    body("name").isLength({ min: 2 }).withMessage("Nombre requerido"),
    body("price").isFloat({ min: 0 }).withMessage("Precio >= 0"),
    body("stock").optional().isInt({ min: 0 }).withMessage("Stock >= 0"),
    validate
  ],
  create
);

router.put(
  "/:id",
  requireAuth,
  [
    param("id").isMongoId().withMessage("ID inválido"),
    body("price").optional().isFloat({ min: 0 }),
    body("stock").optional().isInt({ min: 0 }),
    validate
  ],
  update
);

router.delete(
  "/:id",
  requireAuth,
  [param("id").isMongoId().withMessage("ID inválido"), validate],
  remove
);

export default router;
