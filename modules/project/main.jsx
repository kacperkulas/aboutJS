var Project = (function(){

    var Message = {
        INVALID_IDENTIFIER : function(projectIdentifier){$.writeln("Invalid project identifier: " + projectIdentifier)},
        REGISTERED : function(id){$.writeln("Project registered in aboutJS.projects: "+id)}
    }

    var isValidIdentifier = function(identifier){
        try{
            aboutJs.require.resolve("/projects/" + identifier);
        }
        catch(e){
            return false;
        }
        return true;
    }

    function Project(){
        this.name = "";
        this.path = "";
        this.scripts = [];
        this.resources = "";    
    };

    Project.prototype.__proto__ = null;
        
    Project.prototype.toString = function(){
        return "[project " + this.name.charAt(0).toLocaleUpperCase()+this.name.substring(1) + "]";
    };
    
    Project.prototype.loadResources = function(){
        var JSON = aboutJS.require("JSON");
        var resources = File(this.resources);
        var isResourceFileValid = resources.open("r");
        if(!isResourceFileValid){
            return aboutJS.log("Could not load project resource file: ", this.name);
        }
        var resourceData = resources.read();
        resources.close();
    
        this.resources = JSON.parse(resourceData, aboutJS.utils.reviver);
        this.scripts = this.resources.scripts;
        
        $.writeln(this.name + " : Project resources loaded successfully.");
        return delete this.loadResources;
    };
    
    Project.prototype.openFolder = function(){
        return File(this.path).execute();
    };

    Project.prototype.__proto__

    ////////////////////////// STATIC METHODS ///////////////////////////////////

    Project.subscribe = function(projectIdentifier){
        
        if(isValidIdentifier(projectIdentifier)){
            aboutJS.config.user.projects.push(projectIdentifier);
            aboutJS.config.save();
            return aboutJS.log("Subscribed to project: ", projectIdentifier);
        }

        return Message.INVALID_IDENTIFIER(projectIdentifier);
    };

    Project.unsubscribe = function(projectIdentifier){
        aboutJS.require("polyfills");
        if(aboutJS.config.user.projects.includes(projectIdentifier)){
            var _ind = aboutJS.config.user.projects.indexOf(projectIdentifier);
            aboutJS.config.user.projects.splice(_ind, 1);
            aboutJS.config.save();
            return aboutJS.log("Unsubscribed from project: ", projectIdentifier);
        };
        return Message.INVALID_IDENTIFIER(projectIdentifier);
    }

    Project.register = function(projectIdentifier){

        if(isValidIdentifier(projectIdentifier) && aboutJS.projects[projectIdentifier] === undefined){
            var _proj = aboutJS.projects[projectIdentifier] = new Project();
            _proj.path = aboutJS.require.resolve("/projects/"+projectIdentifier);
            _proj.name = projectIdentifier;
            _proj.loadResources();
            return Message.REGISTERED(projectIdentifier);
        }
        return Message.INVALID_IDENTIFIER(projectIdentifier);
    }

    return Project;

}())

module.exports = Project;