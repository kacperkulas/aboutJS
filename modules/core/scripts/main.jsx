module.exports.cache = {};
module.exports.cache.__proto__ = null;
module.exports.cache.toString = function () {
    return "[scripts Cache]"
};

var _scriptPaths = [
    aboutScript.config.folders.projects,
    aboutScript.config.folders.local
];


function _getIdentifiers() {
    var _projects = Folder(aboutScript.config.folders.projects).getFiles().map(function (e, i, t) { return e.name });
    var _scripts = _projects.map(function (e, i, t) { return Folder(aboutScript.config.folders.projects + "/" + e + "/scripts").getFiles().map(function (e, i, t) { return e.name }) });
    var _identifiers = [];
    for (var a = 0; a < _projects.length; a++) {
        var _projectScripts = _scripts[a].map(function (e, i, t) { return _projects[a] + "/" + e });
        _identifiers.push.apply(_identifiers, _projectScripts);
    };

    return _identifiers;
}

module.exports.load = function (scriptIdentifier) {
    var file, bFileExists, fileContent;
    if (!(scriptIdentifier in module.exports.cache)) {
        if (scriptIdentifier.split("/").length == 2) {
            var _s = scriptIdentifier.split("/")
            var _path = aboutScript.config.folders.projects + "/" + _s[0] + "/scripts/" + _s[1] + "/main.jsx";
            file = File(_path);
            if (file.exists == false) {
                aboutScript.log("ScriptError - main.jsx does not exist in " + scriptIdentifier);
                throw new Error("ScriptError - main.jsx does not exist in " + scriptIdentifier);
            };
            file.open("r");
            fileContent = file.read();
            file.close();
        }
        else {
            for (var i = 0; i < _scriptPaths.length; i++) {
                file = File(_scriptPaths[i] + "/" + scriptIdentifier + "/main.jsx");
                if (file.exists == false) {
                    if (i == 0) {
                        file = File(_scriptPaths[i] + "/" + scriptIdentifier + ".jsx");
                        if (file.exists == false) {
                            continue;
                        };
                    }
                    if (i == _scriptPaths.length - 1) {
                        file = File(scriptIdentifier);
                        if (file.exists == false) {
                            aboutScript.log("ScriptError - required script could not be loaded: " + scriptIdentifier);
                            throw new Error("ScriptError - required script could not be loaded: " + scriptIdentifier);
                        }
                    }
                continue;
                };
                file.open("r");
                fileContent = file.read();
                file.close();
                break;
            }
        }  
        var script = new Script();
        var scriptWrapper = Function("module, run, script", fileContent);
        module.exports.cache[scriptIdentifier] = script;
        scriptWrapper(module, script.run, script, fileContent);
        script.file = file;
        script.toString = function(){return scriptIdentifier};
    }
    return module.exports.cache[scriptIdentifier];
};

module.exports.loadAll = function(){
    var _toLoad = _getIdentifiers();
    _toLoad.forEach(function(e,i,t){module.exports.load(e)});
    return;
};

function Script() {
    this.name = "";
    this.project = "";
    this.parameters = [];
    this.enabled = true;
    this.shortcut = {
        shiftKey: true,
        ctrlKey: true,
        altKey: true,
        keyName: ""
    };
    this.shortcut.__proto__ = null;
    this.shortcut.toString = function () {
        var _shift, _ctrl, _alt, _key;
        (this.shiftKey) ? _shift = "Shift +" : _shift = "";
        (this.ctrlKey) ? _ctrl = "Ctrl +" : _ctrl = "";
        (this.altKey) ? _alt = "Alt +" : _alt = "";
        _key = this.keyName.toUpperCase();
        return _ctrl + _shift + _alt + _key;
    }
    this.file = "";
    this.run = "";
};

function scriptComboListener(){



}

function getKeyboardState(_evnt) {
    _evnt.parent.sleep = 100;
    var _shift, _ctrl, _alt, _key, _env, _combo;
    _env = ScriptUI.environment.keyboardState;
    (_env.shiftKey == true) ? _shift = "Shift+" : _shift = "";
    (_env.ctrlKey == true) ? _ctrl = "Ctrl+" : _ctrl = "";
    (_env.altKey == true) ? _alt = "Alt+" : _alt = "";
    _key = _env.keyName;

    _combo = _shift + _ctrl + _alt + _key;

    if (combos.hasOwnProperty(_combo)) {
        _evnt.parent.sleep = 500;
        $.writeln(combos[_combo]);
    }

};
