const {getJson} = require("serpapi")

getJson({
    engine : "google",
    q: "cafe",
    location : "Ludhiana , Punjab , India",
    google_domain : "google.co.in",
    hl : "en",
    gl : "in",
    api_key :"YOUR_API_KEY"
},(Json) => {
    console.log(Json)
})