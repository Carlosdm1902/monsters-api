import express from "express";
import monsterRoutes from "./src/routes/monster.routes.js";
const app = express();
app.use(express.json());
app.use("/monsters", monsterRoutes);
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
//# sourceMappingURL=index.js.map