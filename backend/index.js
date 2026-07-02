import express from "express";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import itemRoutes from "./routes/itemRoutes.js";
import stockPurchaseRoutes from "./routes/stockPurchaseRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import unitRoutes from "./routes/unitRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cors());

app.use("/users", userRoutes);
app.use("/items", itemRoutes);
app.use("/stockpurchase", stockPurchaseRoutes);
app.use("/categories", categoryRoutes);
app.use("/units", unitRoutes);
app.use("/events", eventRoutes);

app.listen(PORT, () => {
  console.log(`Server running  on port ${PORT}`);
});
