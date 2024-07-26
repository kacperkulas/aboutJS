function run(arg){
    if(arg == 1){
        return alert("bardzo się udao")
    }else{
        return alert("udao sie");
    }
}

var info = new Object.EMPTY("script information");
info.name = "Testowy skrypt v.01";
info.description = "jkbasdjkhadskjasdkjasdkjdjkasdjahsdasjdefnsdfnjsefe\
                    sdbsdfbndsfnmbdfsnbmfdsnmbsdfnbmsdfmnbfdsnbmdsfnmsdfnnmbsdfsdnmfsdf\
                    sdfsdfsdfsdfsdfsdfsdfsdf\
                    sdfgdghssdfgdsdfgsdfgsfvadf";

module.exports.run = run;
module.exports.info = info;