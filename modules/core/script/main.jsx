function Script(identifier) {

    this.name = "";
    this.description = "";
    this.file = getFile(identifier);
    this.main = null;
    this.args = [];
    this.result = null;

    if (!!identifier == true) {
        var scriptModule = require.local(this.file.fullName);
        this.main = scriptModule.main;
        this.name = this.file.fullName.split("/").lastItem();
        this.description = scriptModule.description;
        this.name = scriptModule.name;
    }

};

Script.prototype = new Object.EMPTY("[object Script]")
Script.prototype.run = function () {
    if (typeof this.main != "function") {
        return ["function main@", this.name, "is not a function"].join(" ");
    }
    if (typeof this.main == "undefined") {
        return ["function main@", this.name, "is undefined"].join(" ");
    }

    this.args = Array.prototype.slice.call(arguments);
    this.result = app.doScript(this.main, ScriptLanguage.JAVASCRIPT, this.args, UndoModes.FAST_ENTIRE_SCRIPT, "Skrypt: "+this.name);
    return this.result;
}

function resolveScriptId(id) {
    var spath;
    try {
        spath = require.resolve(id)
        return spath;
    } catch (err) {
        try {
            var name = id;
            if (id.indexOf(".jsx") == -1) {
                name += ".jsx";
            }
            if (id.indexOf("scripts/") == -1) {
                name = "scripts/" + name;
            }
            spath = require.resolve(name);
            return spath;
        } catch (errr) {
            return null;//throw errr;
        }
    }

}

function getFile(id) {
    var path = resolveScriptId(id);
    if (File(path).exists) {
        return File(path);
    } else {
        return null;
    }
};

