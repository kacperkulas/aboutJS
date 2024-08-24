var serverURI = "file://Volumes/lublin/_EUROCASH/EUROCASH%20FOTO/"
module.exports.getFoto = function(value){
    return value.split("/").pop().replace(".tif", "");
}

module.exports.setFoto = function(value){
    return File(serverURI + value + ".tif")
}