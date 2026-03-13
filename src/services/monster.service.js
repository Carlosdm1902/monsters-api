const API = "https://www.dnd5eapi.co/api/monsters";
export async function getMonsters() {
    const res = await fetch(API);
    const data = await res.json();
    const first40 = data.results.slice(0, 40);
    const details = await Promise.all(first40.map((m) => fetch(`${API}/${m.index}`).then(r => r.json())));
    return details.map((m) => ({
        index: m.index,
        name: m.name,
        size: m.size,
        type: m.type,
        alignment: m.alignment,
        cr: m.challenge_rating,
        ac: Array.isArray(m.armor_class)
            ? m.armor_class[0].value
            : m.armor_class,
        hp: m.hit_points,
        speed: Math.max(...Object.values(m.speed).map((s) => parseInt(s))),
        stats: {
            str: m.strength,
            dex: m.dexterity,
            con: m.constitution,
            int: m.intelligence,
            wis: m.wisdom,
            cha: m.charisma
        },
        immuneCount: m.damage_immunities.length,
        resistCount: m.damage_resistances.length,
        vulnCount: m.damage_vulnerabilities.length,
        hasLegendary: m.legendary_actions?.length > 0
    }));
}
//# sourceMappingURL=monster.service.js.map