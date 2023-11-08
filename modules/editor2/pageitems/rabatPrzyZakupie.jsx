module.exports.get = function () {
    return this.contents;
};

module.exports.set = function (content) {
    try {
        this.contents = content + ((content.includes(" %")) ? "" : " %");
    }catch(err){
        this.contents = "XX %";
    }    
}

module.exports.ui = new Object.EMPTY("UIComponent data");
    module.exports.ui.label = "Rabat"
    module.exports.ui.type = "singleline"
    ////////////////////////////////////