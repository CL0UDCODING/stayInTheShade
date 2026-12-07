import { maplibreGL } from "https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/dist/leaflet-maplibre-gl.mjs";
import { OpenStreetMapProvider, GeoSearchControl } from "geosearch";
import { API_KEY } from "./config.js";
import "georaster";
import "georaster-layer"

const apiKey = API_KEY;
const provider = new OpenStreetMapProvider();
const searchControl = new GeoSearchControl({
    provider,
    style: "button",
    autoComplete: false
});

var map = L.map("map", {
    maxBounds: [[180, -Infinity], [-180, Infinity]],
    maxBoundsViscosity: 1,
    minZoom: 1,
    zoomSnap: 0
  }).setView([38.912753, -77.032194], 3);
var gl = maplibreGL({
  style: 'https://tiles.openfreemap.org/styles/bright',
}).addTo(map);
var opacitySet = 0.5;
var layer;
var latlng = new L.LatLng(19.43074, -99.14794)
var marker = new L.Marker().addTo(map);
var radius;
onMapClick(latlng)


map.addControl(searchControl);

slider = new L.control()


document.getElementById("submitButton").addEventListener("click", buttonClicked);
document.getElementById("opacity").addEventListener("input", updateOpacity);

function updateOpacity() {
    opacitySet = document.getElementById("opacity").value;

    if (layer) {
        layer.setOpacity(opacitySet);
    }
}

map.on('click', onMapClick);

function onMapClick(e) {
    marker.setLatLng(e.latlng);
}

function buttonClicked() {

    const firstParams = {
    "location.latitude": lat,
    "location.longitude": long,
    "radius_meters": "50",
    "view": "FULL_LAYERS",
    "requiredQuality": "BASE",
    "key": apiKey,
    }
    const params = new URLSearchParams(firstParams);
    
    var url_to_geotiff_file = "https://georaster-layer-for-leaflet.s3.amazonaws.com/wind_speed_usa.tif";
    fetch(`https://solar.googleapis.com/v1/dataLayers:get?${params}`)
        .then(response => response.json())
        .then(response => {
            console.log(response);
            updateMap(response.annualFluxUrl);
        });
    // updateMap()
}
function updateMap(url) {
    fetch(url + "&key=" + apiKey)
    // fetch("geoTiff_get (1).tiff")
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => {
            parseGeoraster(arrayBuffer).then(georaster => {
                console.log("georaster: ", georaster)
                // layer.remove();
                layer = new GeoRasterLayer ({
                    georaster: georaster,
                    opacity: opacitySet
                });
                layer.addTo(map);
                map.fitBounds(layer.getBounds());
            });
        });
    
}