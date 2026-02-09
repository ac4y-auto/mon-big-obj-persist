const { connectDB, mongoose } = require('./database');
const { saveBuilding, loadBuilding, cleanupDatabase } = require('./handlers');
const { buildingData } = require('./test-data');

async function main() {
    try {
        await connectDB();

        // 1. Tiszta lappal indulunk
        await cleanupDatabase();

        // 2. Elmentjük az épületet a teszt adatokból
        const savedBuildingId = await saveBuilding(buildingData);

        // 3. Visszatöltjük ugyanazt az épületet az ID alapján
        const loadedBuilding = await loadBuilding(savedBuildingId);

        console.log("\n--- Teljes, beágyazott épület adatszerkezet betöltve ---");
        console.log(JSON.stringify(loadedBuilding, null, 2));

    } catch (error) {
        console.error("Hiba történt a fő folyamat során:", error);
    } finally {
        // Lezárjuk a kapcsolatot
        mongoose.connection.close().then(() => console.log("\nAdatbázis kapcsolat lezárva."));
    }
}

// Futtassuk a fő logikát
main();
