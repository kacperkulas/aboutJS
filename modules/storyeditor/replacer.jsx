var _storage = new Object.Empty("text replacer storage");
var _rules;

function anchorPoint(){

}

module.exports.parse = function parse(container, textProperty, ruleset){
    if(!!ruleset){
        _rules = require.local("storyeditor/repl/default.json")
    }else{
        _rules = require.local(__local+"/"+ruleset+".json");
    }

    var processedString = container[textProperty];

    
}