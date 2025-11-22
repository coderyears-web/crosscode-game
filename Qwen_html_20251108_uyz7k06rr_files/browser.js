(function(){

    var LABELS;
    if(IG_LANG == "de_DE"){
        LABELS = {
            "support" : "Unterstützt",
            "no-support" : "Nicht Unterstützt",
            "unknown" : "Unbekannt",
            "text-smartphone" : "Sorry, Steuerung ist noch nicht auf Smartphones angepasst!",
            "text-ff-old" : "Diese Firefox Version ist zu alt. Bitte aktualisieren!",
            "text-ie-old" : "Sorry, wir unterstützen nur Internet Explorer 9 oder höher!",
            "text-ie-9" : "IE9 hat Probleme mit der Soundwiedergabe. Wenn möglich, bitte auf IE10 upgraden.",
            "text-opera" : "Schlechte Canvas 2D Performanz, Probleme mit Mauseingabe. " +
                "Bitte auf Opera >= 15 upgraden.",
            "text-opera-new": "Bitte Mouse Gestures deaktivieren um Fehler in der Steuerung zu vermeiden.",
            "text-win-safari" : "Unter Windows bitte einen anderen Browser verwenden.",
            "text-unknown" : "Du kannst es versuchen, aber wir versprechen nichts!",
            "text-ready" : "Das Spiel kann losgehen!"
        }
    }
    else
    {
        LABELS = {
            "mobile": {
                "header": "No Mobile Support",
                "text": "We are sorry, but CrossCode does not work well on mobile devices. For instance, you can't move. Please give CrossCode a try on your laptop or computer."
            },
            "oldversion" : {
                "header" : "Old Browser Version",
                "text" : "The version of your browser is too old. Please update your browser before playing CrossCode."
            },
            "unsupported": {
                "header": "Unsupported Browser",
                "text": "Sorry, but your browser is known to not support CrossCode. Please try a different Browser. We recommend Chrome for the best experience."
            },
            "notyetsupported": {
                "header": "Not yet supported",
                "text": "Sorry, your browser is currently not fully supported, but we plan to add support soon! Until then, you can try CrossCode on another browser, such as Chrome or Firefox."
            },
            "untested": {
                "header": "Untested Browser",
                "text": "We don't know if your current browser supports CrossCode, so proceed at own risk. If things don't work out, you can try Chrome or Firefox."
            }
        }
    }

    window.doBrowserCheck = function(target, onConfirm){
        BrowserDetect.init();
        var browserName = BrowserDetect.browser;
        var notification = null;

        if(BrowserDetect.OS == "iOS" || BrowserDetect.OS == "Android"){
            notification = "mobile";
        }
        else{
            switch(BrowserDetect.browser){
                case "Chrome":
                    break;
                case "Firefox":
                    if(BrowserDetect.version < 31){
                        notification = "oldversion";
                    }
                    break;
                case "Explorer":
                    notification = "notyetsupported";
                    break;
                case "Opera":
                    if(BrowserDetect.version < 15)
                        notification = "oldversion";
                    break;
                case "Safari":
                    notification = "untested";
                    break;
                default:
                    notification = "untested";
                    break;
            }
        }

        if(!notification){
            onConfirm();
            return;
        }
        target.hide();
        var content = LABELS[notification];
        var box = $('<div class="browserBox"><h2></h2><p></p></div>');
        box.find("h2").text(content.header);
        box.find("p").text(content.text);
        var button = $('<a class="biggerButton">Play Anyway</a>');
        button.click(function(){
            target.hide(300);
            window.setTimeout(onConfirm, 300);
        });
        box.append(button);
        target.append(box);
        target.show(300);


    };

})();


