function windowCB(){
    var instance = this;
    instance.window.onShow = function(){
        if(instance.ready == false){
           return instance.window.close();
        }
        instance.groups[0].control.active = true;
    }
    instance.window.onDeactivate = function(){
        return instance.window.close();
    };
    instance.window.addEventListener("click", function(event){if(event.detail == 2)return instance.window.close();});
};

function lastcontrolCB(){
    var instance = this;
    instance.groups.lastItem().control.onDeactivate = function(){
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