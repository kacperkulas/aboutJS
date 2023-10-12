function get(){
    return this.pageItems.itemByName("limit").contents;
};

function set(contents){
    return this.pageItems.itemByName("limit").contents = contents;
};

var ui = new Object.EMPTY("UI Data");
ui.element = "singleline";
ui.label = "Limit";

module.exports.get = get;
module.exports.set = set;
module.exports.ui = ui;