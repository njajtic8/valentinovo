let tekst = document.getElementById("tekst");
let gumb_da = document.getElementById("gumb_da");
let gumb_ne = document.getElementById("gumb_ne");
let kontenjer = document.getElementsByClassName("kontenjer")
let slike = document.getElementById("slika");
let tekstovi = ""
let brojac = 0;

function randomRazmijesti(){
    let vrijednost = Math.random()*100 + 10;
    return vrijednost;
}

gumb_da.addEventListener("mouseover", ()=>{
    let pomak = randomRazmijesti();
    if(brojac == 0){
    tekst.innerHTML = "Nemoj odmah stisnuti DA";
    kontenjer[0].style.position = "relative";
    kontenjer[0].style.left = pomak + "%";
    brojac++;
    console.log(pomak);
    console.log(brojac);
    }

   else if(brojac != 3){
            let pomak = randomRazmijesti();

         tekst.innerHTML = "Još malo razmišljaj";
    kontenjer[0].style.position = "relative";
    kontenjer[0].style.right = pomak + "%";
    kontenjer[0].style.top = pomak + "%";
    console.log(pomak);
    console.log(brojac);
    brojac++;
    }

    
});

gumb_da.addEventListener("click", ()=>{
    let pomak = randomRazmijesti();
    if(brojac == 3){
        tekst.innerHTML = "Znao sam da češ pristati. Vidimo se. Tvoj Nikola";
        slika.src = "slike/kraj.webp"
            kontenjer[0].style.position = "relative";
    kontenjer[0].style.left = pomak + "%";
    kontenjer[0].style.top = pomak + "%";
    gumb_da.style.display = "none";
    gumb_ne.style.display = "none";
    }
});

gumb_ne.addEventListener("mouseover", ()=>{
    let pomak = randomRazmijesti();
    if(brojac == 1){
        tekst.innerHTML = "NISAM OČEKIVAO DA ČEŠ STISNUTI NE!!\n RAZOČARAN SAM";
        slika.src = "slike/macka.webp"
            kontenjer[0].style.position = "relative";
    kontenjer[0].style.left = pomak + "%";
    kontenjer[0].style.top = pomak + "%";
     console.log(pomak);
        console.log(brojac);   
    brojac++;
       
    }

    else if(brojac == 2){
        let pomak = randomRazmijesti();
        tekst.innerHTML = "NEGO DA TE OPET PITAM";
        slika.src = "slike/pocetna.png"
            kontenjer[0].style.position = "relative";
    kontenjer[0].style.left = pomak + "%";
    kontenjer[0].style.top = pomak + "%";
     console.log(pomak);
        console.log(brojac);    
    brojac++;
        
    }

    

})

