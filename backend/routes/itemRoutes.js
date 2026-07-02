import express from "express";
import { prisma } from "../prismaClient.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    await prisma.items.create({
      data: {
        name: data.name,
        category_id: data.category_id,
        unit_id: data.unit_id,
      },
    });
    res.status(201).json({ message: "Item Added Succesfully!" });
  } catch (err) {
    res.status(500).json({ message: `Error adding Item ${err.message}` });
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await prisma.items.findMany({
      include: {
        category: true,
        unit: true,
      },
    });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: `Internal Server Error ${err.message}` });
  }
});

router.get("/AllItems", async (req, res) => {
  try {
    const data = await prisma.items.findMany({
      include: {
        unit: true,
      },
    });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: `Internal Server Error ${err.message}` });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await prisma.items.delete({ where: { id: Number(id) } });
  res.json({ message: "Deleted" });
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    await prisma.items.update({
      where: { id: id },
      data: {
        name: data.name,
        category_id: Number(data.category_id),
        unit_id: Number(data.unit_id),
      },
    });
    res.status(200).json({ message: "Item Updated Successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Iternal Server Error!" });
  }
});

export default router;
