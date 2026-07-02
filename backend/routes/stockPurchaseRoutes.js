import express from "express";
import { prisma } from "../prismaClient.js";

const router = express.Router();

router.post("/orders", async (req, res) => {
  try {
    const data = req.body;
    await prisma.orders.create({
      data: {
        date: new Date(data.date),
        user_id: Number(data.user_id),
      },
    });
    res.status(200).json({ message: "Order Saved Successfully!" });
  } catch (err) {
    res.status(500).json({ message: `Iternal Server Error, ${err}` });
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await prisma.stockpurchases.findMany({
      include: {
        order: {
          include: {
            user: true,
          },
        },
        item: true,
      },
    });
    const formattedData = data.map((item) => {
      if (item.order && item.order.date) {
        return {
          ...item,
          order: {
            ...item.order,
            date: new Date(item.order.date).toISOString().split("T")[0],
          },
        };
      }
      return item;
    });
    console.log("formattedData", formattedData);
    if (formattedData.length > 0) {
      console.log(formattedData[0].order?.user);
    }
    res.status(200).json(formattedData);
  } catch (err) {
    console.error("Prisma Query Failed:", err);
    res.status(500).json({ message: `Internal Server Error!` });
  }
});

router.post("/", async (req, res) => {
  try {
    const { date, user_id, rows } = req.body;

    if (!date || !user_id || !rows || rows.length === 0) {
      return res
        .status(400)
        .json({ message: "Invalid payload parameters sent." });
    }

    const newTransaction = await prisma.orders.create({
      data: {
        date: new Date(date),
        user_id: Number(user_id),
        stockpurchases: {
          create: rows.map((row) => ({
            item_id: Number(row.item_id),
            unit: row.unit,
            quantity: parseFloat(row.quantity),
            rate: parseFloat(row.rate),
            total: parseFloat(row.total),
          })),
        },
      },
    });

    res
      .status(200)
      .json({ message: "Saved Successfully!", data: newTransaction });
  } catch (err) {
    console.error("Database Transaction Error:", err);
    res.status(500).json({ message: "Internal Server Error!" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.stockpurchases.delete({
      where: {
        id: Number(id),
      },
    });
    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    console.error("Database Delete Error:", err);
    res.status(500).json({ message: "Internal Server Error!" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { date, user_id, rows } = req.body;

    if (!id || isNaN(id) || !rows || rows.length === 0) {
      return res
        .status(400)
        .json({ message: "Bad Request: Missing or invalid update fields." });
    }

    const rowData = rows[0];

    await prisma.stockpurchases.update({
      where: {
        id: id,
      },
      data: {
        order: {
          update: {
            date: new Date(date),
            user_id: Number(user_id),
          },
        },

        item: {
          connect: {
            id: Number(rowData.item_id),
          },
        },
        unit: rowData.unit,
        quantity: parseFloat(rowData.quantity),
        rate: parseFloat(rowData.rate),
        total: parseFloat(rowData.total),
      },
    });

    res.status(200).json({ message: "Updated Successfully!" });
  } catch (err) {
    console.error("Prisma Row Update Failed:", err);
    res.status(500).json({ message: "Internal Server Error!" });
  }
});

export default router;
