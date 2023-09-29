var callbacks = new Object.EMPTY("UserInterface Callback Functions");
callbacks.window = new Object.EMPTY("Window object callbacks");
callbacks.control = new Object.EMPTY("Control object callbacks");
callbacks.container = new Object.EMPTY("Container object callbacks");



callbacks.window.onShow = function(){
    if(UserInterface.activeInstance.groups.length == 0 && UserInterface.activeInstance.isReady == false){
        UserInterface.activeInstance.build();
    }
    UserInterface.activeInstance.isReady = false;
    UserInterface.activeInstance.groups.firstItem().control.active = true;    
};

callbacks.window.onClose = function(){
    UserInterface.activeInstance.groups.forEach(function(group){
        UserInterface.activeInstance.output.push(group.control.text)
    })
    UserInterface.activeInstance.clear();
};

callbacks.control.lastControlOnDeactivate = function(){
    UserInterface.activeInstance.window.close();
};

callbacks.container.onShow = function(){
    var name;
    if(typeof UserInterface.activeInstance.panelname == "string" && UserInterface.activeInstance.panelname.length <= 40){
        name = UserInterface.activeInstance.panelname;
    }else{
        name = "Edititng " + UserInterface.activeInstance.controls.length + " PageItems:";
    }

    UserInterface.activeInstance.container.text = name;
}

module.exports = callbacks;