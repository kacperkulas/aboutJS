var filedata = aboutJS.utils.readFile(File.openDialog());
var arr = filedata.split("\n").map(function(e){return e.split("\t")});
arr.forEach(function(e,i,t){
    if(!!(e[1])==false && i != 0){
        t[i-1][11]=e[11];
        t[i-1][12]=e[12];
        arr.remove(i);
    }
})
