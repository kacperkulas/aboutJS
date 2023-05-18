aboutJS.require("polyfills");
var JSON = aboutJS.require("JSON");

function Project(){};

Project.prototype.__proto__=null;
Project.prototype.toString = function(){
    return this.name + " Project";
};

Project.open = function(identifier){
    aboutJS.currentProject = new Project();
    var __project = aboutJS.currentProject;
    __project.identifier = identifier;
    var __projectdir = File(aboutJS.require.resolve("/projects/"+identifier+"/project.json")).parent.fullName;
    var projectSchema = JSON.parse(aboutJS.utils.readFile(__projectdir+"/project.json"));
    Object.entries(projectSchema).forEach(function(e,i,t){
        var k = e[0];
        var v = e[1];

        switch(v.constructor.name){
            case "Object":
                if(k === "frameworkInternals"){return};
                if(v.hasOwnProperty("__path")){
                    Object.assign(v, getFromFolder(v.__path));
                    delete v.__path;
                }
                v.__proto__ = null;
                v.toString = function(){return projectSchema.frameworkInternals["__"+k]};
                __project[k]=v;
                return;
            default:
                __project[k]=v;
                return;
        }
    })
   
    return __project;
}

function getFromFolder(path){
    var JSON = aboutJS.require("JSON");
    var _fullname = this.__projectdir+path; //FIXME __projectdir nie jest zefiniowany
    $.writeln(_fullname);
    var _files = Folder(_fullname).getFiles();
    var _strategy = path.split("/").pop();
    var _rtrnObj = aboutJS.utils.emptyObject("contents");
    switch(_strategy){
        case "libraries":
            _files.forEach(function(e){
                if(app.libraries.itemByName(e.name).isValid == false){
                    var lib = app.libraries.add(e);
                }else{
                    var lib = app.libraries.itemByName(e.name);
                }
                var propname = e.name.split("_")[1].split(".")[0];
                _rtrnObj[propname] = lib;
            })
            return _rtrnObj;
        case "pageitems":
            var names = _files.map(function(e){
                return e.name.split(".")[0];
            }).unique();
            names.forEach(function(e){
                _rtrnObj[e] = aboutJS.utils.emptyObject(e+" Constructor Resources");
                _rtrnObj[e].schema = JSON.parse(_fullname+"/"+e+".schema");
                _rtrnObj[e].methods = aboutJS.require(_fullname+"/"+e+".methods");

            })
            return _rtrnObj;
    }
}


module.exports.Project = Project;


