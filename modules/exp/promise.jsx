
var d = 0;
var EventLoop = (function(){
    var frames = [];
    var currentFrame = 0;
    var task = undefined;

    function work(){
       frames[currentFrame][0].call(frames[currentFrame][1], frames[currentFrame][2]);
       frames.splice(currentFrame,1);
       currentFrame++
       if(currentFrame==frames.length-1){
        currentFrame=0;
        if (d==1) $.writeln("frame: "+currentFrame+"/"+frames.length);
    };
        
    }
    
    function start(){
        task = app.idleTasks.add("EvenLoopWorker", {sleep: 1000});
        task.addEventListener("onIdle", work());
        $.writeln("started");
    };

    function stop(){
        task.eventListeners.everyItem().remove();
        task.remove();
        $.writeln("stopped");
    }

    function pushFrame(fn, thisarg, args){
        if(typeof fn !== "function"){
            return $.writeln("nope.");
        }
        else{
            var frame = [fn, thisarg, args];
            frames.push(frame);
            return $.writeln("okay.");
        }
    }

    var api = {
        start : start,
        stop : stop,
        pushFrame : pushFrame
    }
    api.__proto__ = null;
    api.toString = function(){
        return "event loop"
    };

    return api

}())

