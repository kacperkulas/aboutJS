//loadorder:0
Date.prototype.now = function(){
    return new Date().getTime();
};

Date.log = function log(){
    var D,Y,M,d,h,m,s,ms;
    D = new Date();
    Y = D.getFullYear();
    M = D.getMonth()+1;
    d = D.getDate();
    h = D.getHours();
    m = D.getMinutes();
    s = D.getSeconds();
    ms = D.getMilliseconds();
    (s<10) ? s="0"+s.toString() : s=s;
    var result = [Y,M,d].join("/") + "\t" + [h,m,s].join(":") + "." + ms.toString();
    return result
}


