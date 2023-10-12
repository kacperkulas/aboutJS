function windowCB(){
    var instance = this;
    instance.window.onShow = function(){
        if(instance.ready == false){
           return instance.window.close();
        }
        instance.container.children[0].controls.active = true;
    }
    instance.window.onClose = function(){
        var chcount = instance.container.children.length
        var arr = new Array(chcount);
        arr.forEach(function(e,i){
            instance.results.push(instance.container.children[i].control.text);
        })
    }
};

function lastcontrolCB(){
    var instance = this;
    var count = instance.container.children.length-1
    instance.container.children[count].control.onDeactivate = function(){
        instance.window.close();
    }
}

function initCallbacks(){
    var target = this;
    var lineup = [
        windowCB,
        lastcontrolCB
    ]
    lineup.forEach(function(e){
        e.call(target);
    })
};

module.exports.initCallbacks = initCallbacks;