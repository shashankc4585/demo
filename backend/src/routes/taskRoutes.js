import express from "express";
import { prisma } from "../prisma.js";
import { auth } from "../middleware/auth.js";
import { isAdmin } from "../middleware/isAdmin.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const tasks = await prisma.task.findMany({
    where: { userId: req.user.id }
  });
  res.json(tasks);
});

router.post("/", auth, async (req, res) => {
  const task = await prisma.task.create({
    data: {
      title: req.body.title,
      userId: req.user.id
    }
  });
  res.json(task);
});

router.delete("/:id", auth, isAdmin, async (req, res) => {
  await prisma.task.delete({
    where: { id: Number(req.params.id) }
  });
  res.json({ message: "Deleted" });
});

export default router;