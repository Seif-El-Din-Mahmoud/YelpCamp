const mongoDBUri = 'mongodb://127.0.0.1:27017/yelpcamp';
const mongoose = require('mongoose');
const Campground = require('../models/campground');
const cities = require('./cities');
const { places, descriptors } = require('./seedhelpers');

async function connectDB() {
    try {
        await mongoose.connect(mongoDBUri);
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('Failed to connect to MongoDB:', err);
        process.exit(1);
    }
}
connectDB();

const randomArray = function (arr) {
    return arr[Math.floor(Math.random() * arr.length)]
}


const seedDB = async () => {
    //delete old entries
    await Campground.deleteMany({});
    //create 40 seeds
    for (let i = 0; i < 40; i++) {
        //random num 0<1000 from cities as we have 1000 of them
        const randomnum = Math.floor(Math.random() * 1000);
        //create a new campground and set location
        const price = Math.floor(Math.random() * 100) + 0.99;
        const camp = new Campground({
            location: `${cities[randomnum].city}, ${cities[randomnum].state}`,
            title: `${randomArray(descriptors)} ${randomArray(places)}`,
            image: `https://picsum.photos/400?random=${Math.random()}`,
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut atque nisi cumque nulla architecto incidunt quisquam asperiores expedita consectetur iusto deserunt magnam reiciendis illo vel reprehenderit, eaque sunt, sed animi?",
            price: price
        })

        await camp.save();
    }

}

seedDB().then(() => {
    mongoose.connection.close();
}); 