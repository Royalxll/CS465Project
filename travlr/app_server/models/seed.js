const mongoose = require('mongoose');
const Trip = require('./travlr');
const trips = require('../../data/trips.json');

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

async function seedDatabase() {
    try {
        await mongoose.connect(dbURI);
        console.log('Connected to MongoDB');

        await Trip.deleteMany({});
        console.log('Existing trips removed');

        await Trip.insertMany(trips);
        console.log(`${trips.length} trips added successfully`);
    } catch (err) {
        console.error('Error seeding database:', err);
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();