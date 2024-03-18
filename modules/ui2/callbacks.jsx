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
    }
    // instance.window.onClose = function(){
    //     instance.groups.forEach(function(g){
    //         instance.results.push(g.control.text)
    //     })
    // }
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