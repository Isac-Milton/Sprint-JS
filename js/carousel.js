//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {
    static Start(arr) {
        if (arr) {
            if (arr.length > 0) {
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function () { Carousel.Next(); }, 2000);
            }

        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static Next() {
        const carouselElemento = document.getElementById("carousel");
        const carouselTitulo = document.getElementById("carousel-title");

        if (carouselElemento && carouselTitulo) {
            const proxItem = carouselArr[Carousel._sequence];
        

        carouselElemento.innerHTML =
            ` <a href = "${proxItem.url}">
                 <img src= "img/${proxItem.image}" alt= "${proxItem.title}" style="width:100%;">
            </a>`;

        carouselTitulo.innerHTML = 
            `<a href = "${proxItem.url}">
                <p> ${proxItem.title}</p>
            </a>`;

        Carousel._sequence = (Carousel._sequence +1) %Carousel._size;
        }
    }
    constructor(image, title, url){
        this.image=image;
        this.title=title;
        this.url=url;
    }
};
