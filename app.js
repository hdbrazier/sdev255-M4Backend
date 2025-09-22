// setup 
const express = require("express")
var cors = require('cors')
// activate variable
const app = express()
app.use(cors())
const router = express.Router()



// making an api using routes
router.get("/songs", function(req, res){
    const songs = [
    {
        title: "Uptown Funk",
        artist: "Bruno Mars",
        popularity: 10,
        releaseDate: new Date(2011, 9, 22),
        genre: ["funk", "boogie"]
    },
    {
        title: "Happy",
        artist: "Pharrell Williams",
        popularity: 10,
        releaseDate: new Date(2013, 11, 21),
        genre: ["funk", "new soul"]

    },
    {
        title: "We Found Love",
        artist: "Rihanna",
        popularity: 10,
        releaseDate: new Date(2011, 11, 21),
        genre: ["electro house"]

    }
];

    res.json(songs)
})

// all request use api
app.use("/api", router)
app.listen(3000)