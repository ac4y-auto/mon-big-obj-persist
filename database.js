const mongoose = require('mongoose');

function connectDB() {
    return mongoose.connect('mongodb://localhost/nested-example')
      .then(() => console.log('Sikeres csatlakozás a MongoDB-hez!'))
      .catch(err => {
          console.error('Hiba a csatlakozás során:', err);
          process.exit(1);
      });
}

const Schema = mongoose.Schema;

const BuildingSchema = new Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    floors: [{ type: Schema.Types.ObjectId, ref: 'Floor' }]
});

const FloorSchema = new Schema({
    level: { type: Number, required: true },
    building: { type: Schema.Types.ObjectId, ref: 'Building', required: true },
    apartments: [{ type: Schema.Types.ObjectId, ref: 'Apartment' }]
});

const ApartmentSchema = new Schema({
    number: { type: String, required: true },
    floor: { type: Schema.Types.ObjectId, ref: 'Floor', required: true }
});

const Building = mongoose.model('Building', BuildingSchema);
const Floor = mongoose.model('Floor', FloorSchema);
const Apartment = mongoose.model('Apartment', ApartmentSchema);

module.exports = {
    mongoose,
    connectDB,
    Building,
    Floor,
    Apartment
};
