import { Router } from "express";
import { getMonsters } from "../services/monster.service.js";
const router = Router();
// endpoint 1
router.get("/", async (req, res) => {
    const monsters = await getMonsters();
    res.json(monsters);
});
// endpoint 2 (filter)
router.get("/strong", async (req, res) => {
    const monsters = await getMonsters();
    const strong = monsters.filter(m => m.cr >= 5 && m.hp >= 80);
    res.json(strong);
});
// endpoint 3 (reduce)
router.get("/types", async (req, res) => {
    const monsters = await getMonsters();
    const grouped = monsters.reduce((acc, m) => {
        if (!acc[m.type]) {
            acc[m.type] = {
                count: 0,
                totalCR: 0,
                maxHP: 0
            };
        }
        acc[m.type].count++;
        acc[m.type].totalCR += m.cr;
        acc[m.type].maxHP = Math.max(acc[m.type].maxHP, m.hp);
        return acc;
    }, {});
    res.json(grouped);
});
export default router;
//# sourceMappingURL=monster.routes.js.map