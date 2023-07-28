strategy.name = "Test Strategy";
// strategy.ui.controls = "multiline";
// strategy.ui.lines = 3;
// strategy.ui.label = "testLabel";
// strategy.ui.help = "test control element help string";
strategy.conditions = new Array;
strategy.conditions[0] = 'pageitem.name == "test";';
strategy.conditions[1] = 'pageitem instanceof TextFrame;';

strategy.contentGetter = function(){
    return this.contents.toUnicode();
};

strategy.contentSetter = function(content){
    this.contents = content;
    return
};


