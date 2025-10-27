let kosztBazowy = 50;

let kosztPorcji = 15;

let liczbaPorcji = 8;

let kosztCalkowity = kosztBazowy;

let dodatek =kosztPorcji * liczbaPorcji;

kosztCalkowity += dodatek;

let rabat = 0.9;
let rabat2 = kosztCalkowity * (rabat / 100);
kosztCalkowity -=rabat2 ;



let doplataTransport = 25;

kosztCalkowity += doplataTransport;



let podatek = 0.77;
let podatek1 =1 + (podatek / 100);
kosztCalkowity *= podatek1;



console.log("Koszt końcowy:", kosztCalkowity.toFixed(2));