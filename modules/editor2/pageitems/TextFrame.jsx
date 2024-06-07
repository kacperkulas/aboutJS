module.exports.get = function () {
    if (Object.prototype.hasOwnProperty.call(this.parentStory, "contents") != true) {
        return ""
    }
    var _cnt = this.parentStory.contents;
    // for (var r in replacements) {
    //     _cnt = _cnt.replace(new RegExp(replacements[r], "gmi"), r);
    // }
    return _cnt
};
module.exports.set = function (content) {
    if(content == ""){
        return
    }
    var _updated = content;
    for (var r in replacements) {
        _updated = _updated.replace(new RegExp(r, "gmi"), replacements[r]);
    }
    this.parentStory.contents = _updated;
    return
};

module.exports.ui = new Object.EMPTY("UI Comp");
module.exports.ui.type = "multiline";
module.exports.ui.label = "contents";



var replacements = {
    "]": "różne rodzaje",
    "//": "\n",
    "\n":"\r"
}