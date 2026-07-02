import express from "express";
import { prisma } from "../prismaClient.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, mobile, password } = req.body;
    const user = await prisma.users.create({
      data: {
        name: name,
        mobile: mobile,
        password: password,
      },
    });
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ message: `Error creating user ${err.message}` });
  }
});

//GET: by mobile
router.get("/:mobile", async (req, res) => {
  try {
    const mobileNumber = req.params.mobile;
    const user = await prisma.users.findFirst({
      where: { mobile: mobileNumber },
    });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: `Internal Server Error: ${err.message}` });
  }
});

//GET : All Users:
router.get("/", async (req, res) => {
  try {
    const data = await prisma.users.findMany();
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
    await prisma.users.update({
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
    await prisma.users.delete({ where: { id: id } });
    res.status(200).json({ message: "Deleted Successfully!" });
  } catch (err) {
    res.status(500).json({ message: `Internal Server Error ${err}` });
  }
});

export default router;
