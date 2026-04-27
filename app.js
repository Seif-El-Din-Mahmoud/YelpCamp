const express = require("express");
const path = require('path');
const Campground = require('./models/campground');
const Mongoose = require('mongoose');
const ejsMate = require('ejs-mate');
const MethodOverride = require("method-override");
const { title } = require("process");
// const campground = require("./models/campground");


const mongoDBUri = 'mongodb://127.0.0.1:27017/yelpcamp';

async function connectDB() {
    try {
        await Mongoose.connect(mongoDBUri);
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('Failed to connect to MongoDB:', err);
        process.exit(1);
    }
}
connectDB();

const app = express();
app.engine("ejs", ejsMate);
app.set('view engine', "ejs");
app.set('views', path.join(__dirname, "views"));

//parse the request body so we can extract what we need
app.use(express.urlencoded({ extended: true }));

app.use(MethodOverride('_method'));


app.get('/', (req, res) => {
    res.render('home');
})

app.get('/campgrounds', async (req, res) => {
    const campgrounds = await Campground.find({});
    res.render('campgrounds/index', { campgrounds });

})

//new campground form
app.get('/campgrounds/new', (req, res) => {
    res.render('campgrounds/new');
})

//post (create a new camp)
app.post('/campgrounds', async (req, res) => {
    const campground = new Campground(req.body.campground);
    await campground.save();
    res.redirect(`/campgrounds/${campground._id}`);
})

app.get('/campgrounds/:id', async (req, res) => {
    const campground = await Campground.findById(req.params.id);
    res.render('campgrounds/show', { campground });

})

//edit camp form
app.get('/campgrounds/:id/edit', async (req, res) => {
    const campground = await Campground.findById(req.params.id);
    res.render('campgrounds/edit', { campground });

})

//edit camp action from the form
app.put('/campgrounds/:id', async (req, res) => {
    const { id } = req.params;
    const campground = await Campground.findByIdAndUpdate(id, { ...req.body.campground });
    res.redirect(`/campgrounds/${campground._id}`);
})

app.delete('/campgrounds/:id', async (req, res) => {
    const { id } = req.params
    await Campground.findByIdAndDelete(id);
    res.redirect(`/campgrounds`);
})


app.listen(3000, () => {
    console.log("LISTENING ON PORT 3000");

})