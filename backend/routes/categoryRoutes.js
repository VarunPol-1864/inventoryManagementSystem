import express from "express";
import { prisma } from "../prismaClient.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    const user = await prisma.categories.create({
      data: {
        name: name,
      },
    });
    res.status(201).json({ message: "Unit added successfully" });
  } catch (err) {
    res.status(500).json({ message: `Error adding unit ${err.message}` });
  }
});

//GET : All Categories:
router.get("/", async (req, res) => {
  try {
    const data = await prisma.categories.findMany();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: `Internal Server Error ${err}` });
  }
});

//PUT:
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, mobile } = req.body;
    await prisma.categories.update({
      where: { id: id },
      data: { name: name, mobile: mobile },
    });
    res.status(200).json({ message: "Updated Successfuly!" });
  } catch (err) {
    res.status(500).json({ message: `Internal server Error! ${err}` });
  }
});

//DELETE:
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.categories.delete({ where: { id: id } });
    res.status(200).json({ message: "Deleted Successfully!" });
  } catch (err) {
    res.status(500).json({ message: `Internal Server Error ${err}` });
  }
});

export default router;
