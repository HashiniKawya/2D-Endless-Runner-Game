var rs = new Audio("assets/audio/run.mp3");
    rs.loop = true;
var js = new Audio("assets/audio/jump.mp3");
var ds = new Audio("assets/audio/dead.mp3");

function key(event){
    if(event.which == 13){
        if(rw == 0){
         fid = f();
         fw = setInterval(move,100);
         rw = setInterval(run,100);
         rs.play();
         bw = setInterval(back,100);
         sw = setInterval(score,100);
        }
    }

    if(event.which == 32){
        if(jw == 0){
            clearInterval(rw);
            rs.pause();
            jw = setInterval(jump,100);
            js.play();

            rw = -1;
        }
        
    }
}

var fid = 0;

var fw = 0;

var p = 1000;

function f(){
 for (var y =0; y<10; y++){

    var a = document.createElement("img");
    a.src = "assets/images/flame.gif";
    a.className = "f";
    a.style.marginLeft = p + "px";

    if(y<=5){
        p = p + 700;
    }

    if(y>=6){
        p = p + 450;
    }

    a.id = "d" +y;
    document.getElementById("b").appendChild(a);
 }
}

function move(){
    for (var y =0; y<10; y++){

    var z= getComputedStyle(document.getElementById("d"+y));
    var w= parseInt(z.marginLeft) - 20;
    document.getElementById("d" +y).style.marginLeft = w + "px";
    document.getElementById("startBox").style.visibility = "hidden";
        //60 - 160
        //300
        if(w>=60 & w<=160){
           if(mt > 300){
                clearInterval(rw);
                    rs.pause();
                clearInterval(jw);
                    jw = -1;
                clearInterval(fw);
                clearInterval(bw);
                clearInterval(sw); 
                dw = setInterval(dead,100);   
                    ds.play();
           }
        }
    }
}

var img = document.getElementById("boy");

var rw = 0;

var r = 1;

function run(){

    r = r + 1;
        if(r==9){
        r=1;
        }  
   img.src = "assets/images/Run ("+r+").png";
         
}

var jw = 0;

var j = 1;

var mt = 390;

function jump(){
    
    if(j <= 6){
        mt = mt - 30;
    }

    if(j >= 7){
        mt = mt + 30;
    }

    img.style.marginTop = mt + "px";
    
    j = j + 1;
    if (j == 13){
        j = 1 ;

        clearInterval(jw);
        rw = setInterval(run,100);
        rs.play();
        jw = 0;

        if(fid == 0){
            fid = f();
        }

        if(fw == 0){
            fw = setInterval(move,100);
        }

        if(bw == 0){
            bw = setInterval(back,100);
        }

        if(sw == 0){
            sw = setInterval(score,100);
        }

    }
    img.src = "assets/images/Jump ("+j+").png";
}

var bw = 0;

var b = 0;

function back(){
    b = b - 20;
    document.getElementById("b").style.backgroundPositionX = b + "px";
}

var sw = 0;

var u = 0;

function score(){
    u = u + 5;
    document.getElementById("score").innerHTML = u;
}

var dw = 0;

var d = 1;

function dead(){
    d = d + 1;
    if(d==11){
        d = 10;

       img.style.marginTop = "390px"; 

       document.getElementById("end").style.visibility = "visible";
       document.getElementById("endscore").innerHTML = u;
    }
    img.src = "assets/images/Dead ("+d+").png";
} 

var boxMarginLeft = 0;

function createBox(){
    for (var i=0; i<20; i++){
        var box = document.createElement("div");
        box.className="box";
        box.id="box" +i;

        if(i<10){
            boxMarginLeft = boxMarginLeft +800;
        }
        if(i>=10){
            boxMarginLeft = boxMarginLeft +500;
        }

        box.style.marginLeft = boxMarginLeft + "px";
        document.getElementById("b").appendChild(box);
    }
    
}

var idleImageNumber = 1;
var idleWorkerNumber = 0;

idleWorkerNumber = setInterval(idle,100); 

function re(){
    location.reload();
}

function idle(){
    idleImageNumber = idleImageNumber +1;
    if(idleImageNumber==11){
        idleImageNumber=1;
    }

    document.getElementById("idleBoy").src = "assets/images/Idle ("+idleImageNumber+").png";
}


