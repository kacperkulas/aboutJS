function HIDListener() {
    this.listener;
    this.key = null;
    this.alt = false;
    this.ctrl = false;
    this.shift = false;
    this.meta = false;
    // this.mPos = [];
};

HIDListener.prototype = new Object.EMPTY("Human Interface Device listener");

HIDListener.prototype.update = function () {
    with (ScriptUI.environment.keyboardState) {
        this.key = keyName;
        this.alt = altKey;
        this.ctrl = ctrlKey;
        this.shift = shiftKey;
        this.meta = metaKey;
    }
    $.writeln(Object.data(this));
};
HIDListener.prototype.assess = function (predicate) {
    this.update();
    // if (!!predicate == false) {
    //     predicate = "undefined";
    // };

    // if (typeof predicate != "string") {
    //     return;
    // };
    var hid = this;
    var toCheck = [predicate.toLowerCase().split(/\,|\+|\ /gmi)].flatten();
    var result = toCheck.map(function (test) {
        switch (test) {
            case "shift":
                return hid.shift
            case "meta":
                return hid.meta
            case "alt":
                return hid.alt
            case "ctrl":
                return hid.ctrl
            default:
                return hid.key.toLowerCase().includes(test);
        }
    }).unique();

    if (result.length == 1) {
        return result[0];
    } else {
        return result[0] && result[1]
    }
}

module.exports = new HIDListener;



