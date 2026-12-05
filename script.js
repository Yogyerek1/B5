const buttons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const targetId = button.dataset.target;

        buttons.forEach((btn) => btn.classList.remove('active-btn'));
        button.classList.add('active-btn');

        pages.forEach((page) => page.classList.remove('active-page'));
        document.getElementById(targetId).classList.add('active-page');
    });
});

function hangIndit(id){
    let audio= document.getElementById(id);
    if(audio){
        audio.currentTime=0;
        audio.play();
    }
}
function hangMegallit(id){
    let audio= document.getElementById(id);
    if(audio){
        audio.pause();
        audio.currentTime=0;
    }
}

function infoMegnyit(csoport) {
    let ablak = window.open("", "_blank", "width=400,height=220,top=250,left=650");
    let cim = "";
    let leiras = "";

    if (csoport === "huros") {
        cim = "HÚROS HANGSZEREK";
        leiras = "Olyan hangszerek, amelyeknél a hangot kifeszített húrok rezgése hozza létre pengetéssel, vonóval vagy kalapácsokkal.";
    } else if (csoport === "vonos") {
        cim = "VONÓS HANGSZEREK";
        leiras = "A húros hangszerek azon csoportja, amelyeket vonóval szólaltatnak meg.";
    }else if (csoport === "uto") {
        cim = "ÜTŐHANGSZEREK";
        leiras = "Olyan hangszerek, amelyeknél a hangot a hangszer megütésével, rázásával vagy összekoccintásával állítják elő.";
    }else if(csoport === "fuvos"){
        cim="FÚVÓS HANGSZEREK";
        leiras= "Olyan hangszerek, amelyekben a hangot a hangszer belsejébe fújt levegőoszlop rezgése hozza létre.";
    }

    ablak.document.write(`
        <html>
        <head><title>Hangszerek - Alapadatok</title></head>
        <body style="background-color:#fbf89b; font-family:Arial; text-align:center; padding:20px;">
            <h3 style="color:#467a2e;">${cim}</h3>
            <p>${leiras}</p>
        </body>
        </html>
    `);
}