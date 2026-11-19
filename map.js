var map = L.map("map", {maxZoom: 100}).setView([0, 0], 5);

const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 100,
    maxNativeZoom: 120
}).addTo(map);

const apiKey = API_KEY;
const provider = new GeoSearch.OpenStreetMapProvider();

const searchControl = new GeoSearch.SearchControl({
    provider,
    style: "button",
});

var baseLayers = {
    "OpenStreetMap": osm
}
map.addControl(searchControl);

function buttonClicked() {

    const firstParams = {
    "location.latitude": "19.43074",
    "location.longitude": "-99.14794",
    "radius_meters": "50",
    "view": "FULL_LAYERS",
    "requiredQuality": "BASE",
    "key": apiKey,
    }
    const params = new URLSearchParams(firstParams);
    
    // var url_to_geotiff_file = "https://georaster-layer-for-leaflet.s3.amazonaws.com/wind_speed_usa.tif";
    // fetch(`https://solar.googleapis.com/v1/dataLayers:get?${params}`)
    //     .then(response => response.json())
    //     .then(response => {
    //         console.log(response);
    //         updateMap(response.annualFluxUrl);
    //     });
    updateMap()
}
function updateMap(url) {
    // fetch(url + "&key=" + apiKey)
    fetch("geoTiff_get (1).tiff")
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => {
            parseGeoraster(arrayBuffer).then(georaster => {
                console.log("georaster: ", georaster)
                var layer = new GeoRasterLayer ({
                    georaster: georaster,
                    opacity: 0.7,
                    // resolution: 256
                });
                layer.addTo(map);
                map.fitBounds(layer.getBounds());

                L.control.layers()
            });
        });
    
}