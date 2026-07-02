import express from "express";
import { prisma } from "../prismaClient.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { event_date, event_time, title, menus, expected_count, eventitems } =
    req.body;

  try {
    const result = await prisma.eventDetails.create({
      data: {
        event_date: new Date(event_date),
        event_time: event_time,
        title: title,
        menus: menus,
        expected_count: expected_count,
        eventitems: {
          create: eventitems.map((row) => ({
            item: row.item,
            quantity: row.quantity,
            unit: row.unit,
            category: row.category,
          })),
        },
      },
    });

    res.status(201).json({ message: "Saved successfully!", data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: `Database Save Failure: ${err.message}` });
  }
});

router.get("/", async (req, res) => {
  try {
    const events = await prisma.eventDetails.findMany({
      include: {
        eventitems: true,
      },
      orderBy: {
        event_date: "desc",
      },
    });
    res.status(200).json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({ error: "Failed to fetch event records" });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const event = await prisma.eventDetails.findUnique({
      where: { id: parseInt(id) },
      include: { eventitems: true },
    });
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.status(200).json(event);
  } catch (error) {
    console.error("Error fetching event details:", error);
    res.status(500).json({ error: "Failed to fetch event data" });
  }
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { event_date, event_time, title, menus, expected_count, eventitems } =
    req.body;

  try {
    const updatedEvent = await prisma.$transaction(async (tx) => {
      await tx.eventItems.deleteMany({
        where: { event_id: parseInt(id) },
      });

      const mainEvent = await tx.eventDetails.update({
        where: { id: parseInt(id) },
        data: {
          event_date: new Date(event_date),
          event_time,
          title,
          menus,
          expected_count,
          eventitems: {
            create: eventitems.map((item) => ({
              item: item.item,
              quantity: item.quantity,
              unit: item.unit,
              category: item.category,
            })),
          },
        },
        include: { eventitems: true },
      });

      return mainEvent;
    });

    res.status(200).json(updatedEvent);
  } catch (error) {
    console.error("Error updating event:", error);
    res.status(500).json({ error: "Failed to update transaction" });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.eventDetails.delete({
      where: { id: parseInt(id) },
    });
    res
      .status(200)
      .json({ message: "Event and related items deleted successfully" });
  } catch (error) {
    console.error("Error deleting event:", error);
    res.status(500).json({ error: "Failed to remove event record" });
  }
});

export default router;
