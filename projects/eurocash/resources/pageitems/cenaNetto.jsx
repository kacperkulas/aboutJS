var definitions = {};

definitions.reklama = {
    name: "cenaNetto",
    constructor: TextFrame,
    parent: {
        name: "cenowkaReklama",
        constructor: Group,
        pageItems:{
            count:{
                max: 3,
                min: 2 
            },
            names:{

            }
        }
    }
    pageItems: {
        count: 2,
        names:[""]
    }
};

definitions.modul = {
    name: "cenaNetto",
    constructor: TextFrame,
    parent
}


module.exports.itemValidator = function () {

}

module.exports.itemSelector = function () {

}

module.exports.itemReplacer = function () {

}

module.exports.itemConstructor = function () {

}