module.exports.get = function () {
    if (this.hasOwnProperty("contents") != true) {
        return ""
    }
    var _cnt = this.contents;
    for (var r in replacements) {
        _cnt = _cnt.replace(new RegExp(replacements[r], "gmi"), r);
    }
    return _cnt
};
module.exports.set = function (content) {
    var _updated = content;
    for (var r in replacements) {
        _updated = _updated.replace(new RegExp(r, "gmi"), replacements[r]);
    }
    this.contents = _updated;
    return
};

var ui = new Object.EMPTY("UI Comp");
ui.type = "multiline";
ui.label = "contents";

module.exports.ui = ui;

var replacements = {
    "]": "różne rodzaje",
    "\\": "\n",
}