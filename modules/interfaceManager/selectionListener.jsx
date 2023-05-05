var SelectionListener = (function(){


    function start(){}
}())

"Hi Joonass, thank you for your very detailed answer, this absolutely guides me into the right direction.\
One thing I am still struggling is the fact that under Windows the modifier.altKey works with PS CC2014 (and i guess with any older version), but does not work with PS CC2019 (and i suppose any version later than PS CC2014). Apparently you tested it with success in CC2019 and MacOS.\
I could live with using modifier.ctrlKey instead of altKey, as this seems to work in any PS version, but sadly my \"real world\" dialogs contain a lot of edittext fields. Now if one of them has the input focus and i hit one of the shortcut keys (e.g. \"Ctrl-B\"), then the correct .onClick() handler is triggered, but also one weird character is added to the edittext when running in PS CC2014. In contrast with PS CC2019 everything is OK."