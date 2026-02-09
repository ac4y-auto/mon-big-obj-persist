const { Building, Floor, Apartment } = require('./database');

async function cleanupDatabase() {
    console.log("Korábbi adatok törlése...");
    await Promise.all([
        Building.deleteMany({}),
        Floor.deleteMany({}),
        Apartment.deleteMany({})
    ]);
}

async function saveBuilding(buildingData) {
    console.log(`'${buildingData.name}' mentése...`);

    const building = new Building({ name: buildingData.name, address: buildingData.address });

    for (const floorData of buildingData.floors) {
        const floor = new Floor({ level: floorData.level, building: building._id });

        for (const aptData of floorData.apartments) {
            const apartment = new Apartment({ number: aptData.number, floor: floor._id });
            await apartment.save();
            floor.apartments.push(apartment._id);
        }

        await floor.save();
        building.floors.push(floor._id);
    }

    await building.save();
    console.log(`'${building.name}' sikeresen mentve, ID: ${building._id}`);
    return building._id;
}

async function loadBuilding(buildingId) {
    console.log(`\n'${buildingId}' ID-jű épület betöltése...`);

    const populatedBuilding = await Building.findById(buildingId)
        .populate({
            path: 'floors',
            populate: {
                path: 'apartments'
            }
        });

    return populatedBuilding;
}

module.exports = { saveBuilding, loadBuilding, cleanupDatabase };
