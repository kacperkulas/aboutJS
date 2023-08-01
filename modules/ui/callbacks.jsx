var callbacks = new Object.EMPTY("UserInterface Callback Functions");

callbacks.window = new Object.EMPTY("Window object callbacks");
callbacks.window.onShow = function(){
    UserInterface.activeInstance.isReady = false;
};
callbacks.window.onClose = function(){
    UserInterface.activeInstance.groups.forEach(function(group){
        UserInterface.activeInstance.output.push(group.control.text)
    })
}