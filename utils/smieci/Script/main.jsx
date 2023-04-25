var _paths = [
    aboutScript.config.folders.projects,
    aboutScript.config.folders.local
]

function Script(){
    this.name = "";
    this.project = "";
    this.parameters = [];
    this.enabled = true;
    this.shortcut = {
        shiftKey : true,
        ctrlKey : true,
        altKey : true,
        keyName : ""
    };
    this.shortcut.__proto__ = null;
    this.shortcut.toString = function(){
        var _shift, _ctrl, _alt, _key;
        (this.shiftKey) ? _shift = "Shift +" : _shift = "";
        (this.ctrlKey) ? _ctrl = "Ctrl +" : _ctrl = "";
        (this.altKey) ? _alt = "Alt +" : _alt = "";
        return _ctrl + _shift + _alt + this.keyName;
    }
    this.file = "";
    this.main = "";
};

Script.prototype.fetch = function(specifier){
    for(var i = 0; i < _paths.length; i++){
        var _scriptFile = File(_paths[i] + "/" + specifier + "/main.jsx");
        var _exists = _scriptFile.exists;
        if(!_exists){
            if(i == _paths.length-1){
                var _scriptFile = File(specifier);
                var _ex
            }
        }

    }
}

Script.prototype.run = function(){
    
    return app.doScript(
        
    )
}