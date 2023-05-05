var ProjectLoader = (function(){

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

    function Project(){};

    Project.load = function(projectIdentifier){
        
    }


}())

$.bp();

module.exports = Project;