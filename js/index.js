/* VAR*/
let nextbtn = document.querySelector('header .slider .next'),
    prebtn = document.querySelector('header .slider .pre'),
    navcolor = document.querySelector('nav.navbar'),
    navlinks = document.querySelectorAll('nav .nav-item'),
    navimg = document.querySelector('nav.navbar img'),
    slides = document.querySelectorAll('.slide'),
    navcolors = [" rgb(251, 37, 39, 0.45) 0px 25px 20px -20px", "rgb(15, 122, 215, 0.45) 0px 25px 20px -20px", "rgb(237, 151, 33, 0.45) 0px 25px 20px -20px"],
    heightnav = navcolor.clientHeight,
    navimages = ["images/logo.png", "images/second-logo.png", "images/third-logo.png"],
    navLogo = ["images/nike-logo.png", "images/second-correct.png", "images/third-correct.png"],
    keys = document.querySelectorAll("i[data-key]"),
    exitkeys = document.querySelectorAll(".popup i.exit"),
    pops = document.querySelectorAll(".popup"),
    shoesProducts = [],
    favProducts = [],
    load = document.querySelector('.loading');
let button = document.querySelector('.buy'),
    content = document.querySelector('.content'),
    buttonFav = document.querySelector('.buy.fav'),
    contentFav = document.querySelector('.content.fav');
console.log(keys);
/* local storage */
if (localStorage.getItem('shoesProducts') == null) {
    localStorage.setItem('shoesProducts', JSON.stringify(shoesProducts));

}
else {
    shoesProducts = JSON.parse(localStorage.getItem('shoesProducts'));
}
if (localStorage.getItem('favProducts') == null) {
    localStorage.setItem('favProducts', JSON.stringify(favProducts));

}
else {
    favProducts = JSON.parse(localStorage.getItem('favProducts'));
}

if (!shoesProducts.length) {
    button.classList.add('d-none');
    content.classList.remove('d-none');
}
else {
    button.classList.remove('d-none');
    content.classList.add('d-none');

}
if (!favProducts.length) {
    buttonFav.classList.add('d-none');
    contentFav.classList.remove('d-none');
}
else {
    buttonFav.classList.remove('d-none');
    contentFav.classList.add('d-none');

}
/* FUN*/
function lisizes(sizes) {
    let size = "", i = 0;
    for (let lisize of sizes) {
        size += `<li class=" me-2  ${!i ? 'active' : ''}">${lisize}</li>`
        i++;
    }
    return size;
}
function changeimg(that) {
    let currentsrc = that.src;
    that.parentElement.parentElement.parentElement.nextElementSibling.children[0].src = currentsrc;
}
function changeimgsofli(that) {
    let currentsrc = that.dataset.src;
    that.parentElement.parentElement.parentElement.previousElementSibling.children[0].src = `images/products/${currentsrc}`;
}
function changeimgsofpro(that) {
    let currentsrc = that.src;
    that.parentElement.parentElement.parentElement.previousElementSibling.children[0].src = `${currentsrc}`;
}
/*parseFloat(item['discount'])?parseFloat(item['price'] -(item['price']*item['discount']))                            <h6 class="text-center">${parseFloat(item['discount'])?parseFloat(item['price'] -(item['price']*item['discount'])): h6(this)}</h6>*/
/* self call fun*/
//get latest product 
(function () {
    let latestproduct = document.querySelector('#Latest .products');
    for (let product of latest) {
        let li = "";
        for (let img of product['images']) {
            li += `<li class="col-3 col-md-12 mb-3 " ><img src="images/products/${img}"  onclick="changeimg(this)"  alt=""></li>`;


        }
        latestproduct.innerHTML += `  <div class="prod mb-3">
                    <div class="row mainrow">
                        <div class="col-lg-6">
                            <div class="item">
                                <div class="row">
                                    <div class="col-md-2">
                                        <ul class="list-unstyled row align-content-between  justify-content-center  h-100 imgs">
                                        ${li}
                                        </ul>
                                    </div>
                                    <div class="col-md-10   mainimg">
                                        <img src="images/products/${product['images'][0]} " alt=""  class="img-fluid">
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6 part2">
                            <div class="item">
                                <h2>${product['name']} </h2>
                                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi modi minus eum debitis
                                    in?
                                    Aliquid doloribus, omnis eveniet inventore quod delectus dolores quia illum itaque
                                    dolorem,
                                    fuga recusandae at minus eum. Dolore exercitationem hic fugiat. Eaque, inventore
                                    soluta
                                    sunt
                                    voluptates nisi esse. Reprehenderit dolorem qui, dolores asperiores fuga illo
                                    eligendi!
                                </p>
                                <h6 class="price d-flex">
                                    <strong class="me-3">Price :</strong>

                                    <p>
                                        <span class="before">
                                            <s style="color: var(--main);">120</s> <sup
                                                style="color: var(--main);">$</sup></span>
                                        <span class="after">70 <sup>$</sup></span>
                                    </p>
                                </h6>
                                <h6 class="Size d-flex">
                                    <strong class="me-3">
                                        Size :
                                    </strong>
                                    <ul class="list-unstyled d-flex size">
                                    ${lisizes(product['sizes'])}
                                    </ul>
                                </h6>
                        ${(isProductAddToCart(product['id'])) ? `<button class="btn selected" onclick="removefromcart(${product['id']}, this,'${product['sizes'][0]}')">Remove From Cart</button>
`: `                        <button class="btn" onclick="addToCart(${product['id']}, this,'${product['sizes'][0]}')">Add to Cart</button>`}
                            </div>
                        </div>
                    </div>
                </div>`

    }
    let Featuredproduct = document.querySelector('#Featured .row');
    for (let item of features) {
        let li = "", i = 0, disc = "";
        for (let img of item['images']) {

            li += `<li class=" me-2 "><i class="fa-regular fa-circle ${(!i) ? 'active' : ''}"  data-src="${img}"  onclick="changeimgsofli(this)" ></i></li>`;
            i++;

        }
        Featuredproduct.innerHTML += ` 
        <div class="col-sm-12 col-md-4 col-lg-3 mb-4  product text-center">
                    <div class="item   " >
                        <div class="dis ${(item['discount'] * 100) ? '' : 'opacity-0'}">
                                <h6 class="text-center">${item['discount'] * 100}%</h6>
                        </div>
                        <div class="save">
                            <h6 class="text-center my-5" > DOUBLE CLICK TO SAVE </h6>
                        </div>
                        <div class="head">
                            <img src="images/products/${item['images'][0]}" alt="" class="img-fluid">
                        </div>
                        <div class="body">
                            <i class="fa-solid fa-magnifying-glass mb-3 search"  data-key="product"  data-id='${item['id']}'  ></i>
                            <ul class="list-unstyled indics d-flex justify-content-center" >
                                ${li}
                            </ul>
                            <h6 class="name">${item['name']}</h6>
                            <h6 class="price d-flex justify-content-center">
                                <strong class="me-3">Price :</strong>
                                
                                <p>
                                    <span class="before">
                                        <span style="color: var(--main);" class="${(item['discount'] * 100) ? 'text-decoration-line-through' : 'text-decoration-none'}" >${item['price']}</span> <sup
                                            style="color: var(--main);">$</sup></span>
                                    <span class="after ${(item['discount'] * 100) ? '' : 'd-none'}">${parseInt(item['price'] - (item['price'] * item['discount']))} <sup>$</sup></span>
                                </p>
                            </h6>
                        </div>
                            <div class="heart" data-id=${item['id']}>
                                <i class="fa-solid fa-heart" data-key="fav"></i>
                            </div>
                    </div>
        </div>`
    }
    favProducts.forEach((id) => {
        let item = document.querySelector(`#Featured .item .heart[data-id="${id}"]`);
        if (item) {
            item.parentElement.parentElement.style.backgroundColor = "color-mix(in srgb, var(--main) 20%, transparent)";
            item.classList.add('selected');
        }
    });
let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
    let query = this.value.toLowerCase().trim();
    let products = document.querySelectorAll("#Featured .product .item");

    products.forEach(prod => {
        let name = prod.querySelector("h6.name").textContent.toLowerCase();
        prod.style.backgroundColor = "";
        if (query !== "" && name.includes(query)) {
            prod.style.backgroundColor = "rgba(0, 255, 0, 0.2)";
        }
    });
});



})();
function nextslide() {
    let currentslide = document.querySelector('header .slide.active'),
        logo = document.querySelector('head .icon'),
        sign = document.querySelector('.header img'),
        secondSign = document.querySelector('.sign'),
        nextslide = currentslide.nextElementSibling;
    if (nextslide == null) {
        nextslide = slides[0];
        // nextslide=currentslide.previousElementSibling.previousElementSibling;
    }

    let dataId = parseInt(nextslide.dataset.id),
        slidecolor = nextslide.dataset.color;
    // navimg.setAttribute('src',navimages[dataId]);
    navimg.src = navimages[dataId];
    logo.href = navimages[dataId];
    sign.src = navLogo[dataId];
    secondSign.src = navLogo[dataId];
    navcolor.style.boxShadow = navcolors[dataId];
    currentslide.classList.remove('active');
    nextslide.classList.add('active', 'show');
    document.documentElement.style.setProperty("--main", `var(${slidecolor})`);
};
function getitem(id) {
    let index = products.findIndex((item) => {
        return item.id == id
    }), product = products[index];
    return product;

}
function popprod(id) {
    let item = getitem(id),
        popproduct = document.querySelector(".popup.product .box .row");
    let im = "";
    for (let img of item['images']) {
        im += `<li><img src="images/products/${img}" alt="" class="img-fluid " onclick="changeimgsofpro(this)"></li>`
    }
    popproduct.innerHTML = `
        <div class="col-lg-6 part1 ">
                    <div class="item">
                        <div class="img-selected">
                            <img src="images/products/${item['images'][0]}" alt="" class="img-fluid"  ">

                        </div>
                        <div class="imgs-list">
                            <ul class="list-unstyled d-flex">
                            ${im}
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="col-lg-6 part2">
                    <div class="item w-100">
                        <h2>${item['name']} </h2>
                        <hr style="color:rgb(218, 203, 203);">
                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi modi minus eum debitis
                            in?
                            Aliquid doloribus, omnis eveniet inventore quod delectus dolores quia illum itaque
                            dolorem,
                        </p>
                        <h6 class="price d-flex">
                            <strong class="me-3">Price :</strong>

                            <span class="before">
                                        <span style="color: var(--main);" class="${(item['discount'] * 100) ? 'text-decoration-line-through' : 'text-decoration-none'}" >${item['price']}</span> <sup
                                            style="color: var(--main);">$</sup></span>
                            <span class="after ${(item['discount'] * 100) ? '' : 'd-none'}">${parseInt(item['price'] - (item['price'] * item['discount']))} <sup>$</sup></span>
                        </h6>
                        <h6 class="Size d-flex">
                            <strong class="me-3">
                                Size :
                            </strong>
                            <ul class="list-unstyled d-flex size">
                                ${lisizes(item['sizes'])}
                            </ul>
                        </h6>
                        ${(isProductAddToCart(item['id'])) ? `<button class="btn selected" onclick=" removefromcart(${item['id']}, this,'${item['sizes'][0]}')">Remove From Cart</button>
`: `                        <button class="btn" onclick="addToCart(${item['id']}, this,'${item['sizes'][0]}')">Add to Cart</button>`}
                    </div>
                </div>`

}
function preslide() {
    let currentslide = document.querySelector('header .slide.active'),
        logo = document.querySelector('head .icon'),
        sign = document.querySelector('.header img'),
        secondSign = document.querySelector('.sign'),
        prevslide = currentslide.previousElementSibling;
    if (prevslide == null) {
        prevslide = slides[slides.length - 1];
    }
    let dataId = parseInt(prevslide.dataset.id),
        slidecolor = prevslide.dataset.color;
    // navimg.setAttribute('src',navimages[dataId]);
    navimg.src = navimages[dataId];
    logo.href = navimages[dataId];
    sign.src = navLogo[dataId];
    secondSign.src = navLogo[dataId];
    navcolor.style.boxShadow = navcolors[dataId];
    currentslide.classList.remove('active');
    prevslide.classList.add('active', 'show');
    document.documentElement.style.setProperty("--main", `var(${slidecolor})`);

}
function addToCart(productId, that, productSize) {
    let shoesProduct = {
        id: productId
        , size: productSize
    };
    shoesProducts.push(shoesProduct);
    that.classList.add('selected');
    that.textContent = "Remove From Cart";
    console.log(shoesProduct, that, productSize);
    that.setAttribute('onclick', `removefromcart(${productId},this,'${productSize}')`);
    updateLocal();

}
function removefromcart(productId, that, productSize) {
    let indexofProductId = shoesProducts.findIndex((item) => {
        return item.id == productId
    });

    // indexofProduct=products.findIndex( (item)=>{
    //     item.id==productId;
    // }),
    // product=products[indexofProduct];
    shoesProducts.splice(indexofProductId, 1);
    console.log(shoesProducts);
    that.classList.remove('selected');
    that.textContent = "Add To Cart";
    that.setAttribute('onclick', `addToCart(${productId},this,'${productSize}')`)
    updateLocal();

}
document.querySelectorAll(".product .item").forEach(item => {
    item.addEventListener("dblclick", function () {
        let id = this.querySelector(".heart").dataset.id;
        if (favProducts.includes(+id)) {
            RemoveFromFav(+id, this);
        } else {
            addToFav(+id, this);
        }
    });
});
function removeProductFromCart(productId) {
    let indexofProduct = shoesProducts.findIndex((item) => {
        return item.id == productId;
    });
    console.log(productId);
    console.log(shoesProducts);
    shoesProducts.splice(indexofProduct, 1);
    console.log(shoesProducts);
    updateLocal();
    let productElement = document.querySelector(`.popup[data-popup="shop"] .body .row .item[data-product-id="${productId}"]`);
    productElement.remove();
    updateLocal();
    let btn = document.querySelector(`button[onclick*="removefromcart(${productId}"]`);
    if (btn) {
        btn.classList.remove('selected');
        btn.textContent = "Add to Cart";
        btn.setAttribute('onclick', `addToCart(${productId}, this, '${products[indexofProduct]['sizes'][0]}')`);
    }
}
function updateLocal() {
    localStorage.setItem('shoesProducts', JSON.stringify(shoesProducts));
    localStorage.setItem('favProducts', JSON.stringify(favProducts));
    if (!shoesProducts.length) {
        button.classList.add('d-none');
        content.classList.remove('d-none');
    }
    else {
        button.classList.remove('d-none');
        content.classList.add('d-none');

    }
    if (!favProducts.length) {
        buttonFav.classList.add('d-none');
        contentFav.classList.remove('d-none');
    }
    else {
        buttonFav.classList.remove('d-none');
        contentFav.classList.add('d-none');

    }
}
function isProductAddToCart(productId) {
    let checkProduct = shoesProducts.findIndex((item) => {
        return item.id == productId;
    })
    // if(checkProduct==-1){
    //     return false;
    // }
    // return true; 
    // ==
    return !(checkProduct == -1)
}
function showProduct() {
    let bodyShop = document.querySelector('.popup[data-popup="shop"] .body .row ');
    bodyShop.innerHTML = '';
    for (let shoesProduct of shoesProducts) {
        let indexofProduct = products.findIndex((product) => {
            return product.id == shoesProduct['id'];
        }), item = products[indexofProduct];
        console.log(item);
        bodyShop.innerHTML += `
                        <div class="col-lg-3 mb-3 ">
                            <div class="item "  data-product-id="${item['id']}">
                                <div class="container">
                                    <img src="images/products/${item['images'][0]}" alt="">
                                    <h2><abbr class="text-decoration-none" title="${item['name']}">${item['name']}</abbr></h2>
                            <h6 class="price d-flex">
                            <strong class="me-3">Price :</strong>

                            <span class="before">
                                        <span style="color: var(--main);" class="${(item['discount'] * 100) ? 'text-decoration-line-through' : 'text-decoration-none'}" >${item['price']}</span> <sup
                                            style="color: var(--main);">$</sup></span>
                            <span class="after ${(item['discount'] * 100) ? '' : 'd-none'}">${parseInt(item['price'] - (item['price'] * item['discount']))} <sup>$</sup></span>
                        </h6>
                        <h6 class="Size d-flex">
                            <strong class="me-3">
                                Size :
                            </strong>
                            <ul class="list-unstyled d-flex size">
                                ${lisizes(item['sizes'])}
                            </ul>
                        </h6>
                                    <button style="width: 100%; padding-block: 5px; margin-bottom: 5px; border-radius: 5px; transition-duration: 1s;" onclick="removeProductFromCart(${item['id']})">Remove</button>
                                </div>
                            </div>
                        </div>
        
        
        `
    }
}
function addToFav(productId, that) {
    if (!favProducts.includes(productId)) {
        favProducts.push(productId);
        updateLocal();
        showHeart(productId, that);
    }
    that.parentElement.style.backgroundColor = "color-mix(in srgb, var(--main) 20%, transparent)";
    that.classList.add('selected');
}

function RemoveFromFav(productId, that) {
    let indexofProduct = favProducts.indexOf(productId);
    if (indexofProduct !== -1) {
        favProducts.splice(indexofProduct, 1);
        updateLocal();
    }
    that.classList.remove('selected');
    that.parentElement.style.backgroundColor = "white";
}
function showHeart(productId, that) {
    let heart = document.querySelector(`.heart[data-id="${productId}"]`);
    setTimeout(() => {
        heart.style.opacity = "1";
        heart.style.transform = "translate(-50%, -50%) scale(1.4)";
    }, 50);

    setTimeout(() => {
        heart.style.transform = "translate(-50%, -50%) scale(2.3)";
        heart.style.opacity = "1";
    }, 700);

    setTimeout(() => {
        heart.style.opacity = "0";
    }, 1300);
    that.parentElement.style.backgroundColor = "color-mix(in srgb, var(--main) 20%, transparent)";
    // that.classList.add("selected");

}

function removeProductFromFav(productId) {
    let indexofProduct = favProducts.findIndex((item) => {
        return item == productId;
    });
    favProducts.splice(indexofProduct, 1);
    updateLocal();
    let productElement = document.querySelector(`.popup[data-popup="fav"] .body .row .item[data-product-id="${productId}"]`);
    productElement.remove();
    updateLocal();

    let productCard = document.querySelector(`.product .item .heart[data-id="${productId}"]`);
    if (productCard) {
        productCard.classList.remove("selected");
        productCard.parentElement.parentElement.style.backgroundColor = "white";
    }
    updateLocal();
}
function showFavProduct() {
    let bodyShop = document.querySelector('.popup[data-popup="fav"] .body .row ');
    bodyShop.innerHTML = '';
    for (let favProduct of favProducts) {
        let indexofProduct = products.findIndex((product) => {
            return product.id == favProduct;
        }), item = products[indexofProduct];
        console.log(item);
        bodyShop.innerHTML += `
                        <div class="col-lg-3 mb-3 ">
                            <div class="item "  data-product-id="${item['id']}">
                                <div class="container">
                                    <img src="images/products/${item['images'][0]}" alt="">
                                    <h2><abbr class="text-decoration-none" title="${item['name']}">${item['name']}</abbr></h2>
                            <h6 class="price d-flex">
                            <strong class="me-3">Price :</strong>

                            <span class="before">
                                        <span style="color: var(--main);" class="${(item['discount'] * 100) ? 'text-decoration-line-through' : 'text-decoration-none'}" >${item['price']}</span> <sup
                                            style="color: var(--main);">$</sup></span>
                            <span class="after ${(item['discount'] * 100) ? '' : 'd-none'}">${parseInt(item['price'] - (item['price'] * item['discount']))} <sup>$</sup></span>
                        </h6>
                        <h6 class="Size d-flex">
                            <strong class="me-3">
                                Size :
                            </strong>
                            <ul class="list-unstyled d-flex size">
                                ${lisizes(item['sizes'])}
                            </ul>
                        </h6>
                                    <button style="width: 100%; padding-block: 5px; margin-bottom: 5px; border-radius: 5px; transition-duration: 1s;" onclick="removeProductFromFav(${item['id']})">Remove</button>
                                </div>
                            </div>
                        </div>
        
        
        
        
        `
    }

}
let _savedScrollY = 0;
function lockBodyScroll() {
    _savedScrollY = window.scrollY || window.pageYOffset;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${_savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('noscroll');
}

function unlockBodyScroll() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.overflow = '';
    document.body.classList.remove('noscroll');
    window.scrollTo(0, _savedScrollY);
}
// function changenavcolor() {
//     let x = document.querySelector('header .slide.active .row .item.part1 a');
//     console.log(x);
//     navcolor.style.borderBottom= getComputedStyle(x).color;

// }
window.addEventListener("DOMContentLoaded", function () {
    let currentslide = document.querySelector('header .slide.active');
    currentslide.classList.add('show');
    load.classList.add('hide');
    setTimeout(function () {
        load.classList.add('d-none');

    }, 2000);

});
navlinks.forEach(function (navLink) {
    navLink.addEventListener('click', function (e) {
        e.preventDefault();
        let link = document.querySelector('nav .nav-item.active'),
            idnav = navLink.children[0].getAttribute('href'),
            currentsec = document.querySelector(`${idnav}`),
            top = currentsec?.offsetTop - heightnav;
        window.scrollTo({
            top: top,
            left: 0
        });
        link.classList.remove('active');
        navLink.classList.add('active');
    })
});
window.addEventListener('scroll', function () {
    let topwin = this.window.scrollY,
        secs = ["Home", "Latest", "Featured"];
    for (let sec of secs) {
        let secid = document.querySelector(`#${sec}`).id;
        // tophome = this.document.querySelector(`#${sec}`).offsetTop,
        //     bottomhome = this.document.querySelector(`#${sec}`).offsetTop + document.querySelector(`#${sec}`).clientHeight;
        let element = document.querySelector(`#${sec}`),
            rect = element.getBoundingClientRect(),
            tophome = rect.top,
            bottomhome = rect.bottom;
        if (topwin >= tophome && topwin <= bottomhome) {
            document.querySelector('nav .nav-item.active').classList.remove("active");
            this.document.querySelector(`nav .nav-link[href="#${secid}"]`).parentElement.classList.add("active");
        }
    }

});
document.querySelector('.buy').addEventListener('click', function () {

})
/* SLIDER*/
nextbtn.addEventListener('click', nextslide);
prebtn.addEventListener('click', preslide);
document.addEventListener("keydown", function (e) {
    if (e.key == "ArrowRight") {
        let currentslide = document.querySelector('header .slide.active'),
            logo = document.querySelector('head .icon'),
            sign = document.querySelector('.header img'),
            secondSign = document.querySelector('.sign'),
            nextslide = currentslide.nextElementSibling;
        if (nextslide == null) {
            nextslide = slides[0];
            // nextslide=currentslide.previousElementSibling.previousElementSibling;
        }

        let dataId = parseInt(nextslide.dataset.id),
            slidecolor = nextslide.dataset.color;
        // navimg.setAttribute('src',navimages[dataId]);
        navimg.src = navimages[dataId];
        logo.href = navimages[dataId];
        sign.src = navLogo[dataId];
        secondSign.src = navLogo[dataId];
        navcolor.style.boxShadow = navcolors[dataId];
        currentslide.classList.remove('active');
        nextslide.classList.add('active', 'show');
        document.documentElement.style.setProperty("--main", `var(${slidecolor})`);

    }
    if (e.key == "ArrowLeft") {
        let currentslide = document.querySelector('header .slide.active'),
            logo = document.querySelector('head .icon'),
            sign = document.querySelector('.header img'),
            secondSign = document.querySelector('.sign'),
            prevslide = currentslide.previousElementSibling;
        if (prevslide == null) {
            prevslide = slides[slides.length - 1];
        }
        let dataId = parseInt(prevslide.dataset.id),
            slidecolor = prevslide.dataset.color;
        // navimg.setAttribute('src',navimages[dataId]);
        navimg.src = navimages[dataId];
        logo.href = navimages[dataId];
        sign.src = navLogo[dataId];
        secondSign.src = navLogo[dataId];
        navcolor.style.boxShadow = navcolors[dataId];
        currentslide.classList.remove('active');
        prevslide.classList.add('active', 'show');
        document.documentElement.style.setProperty("--main", `var(${slidecolor})`);
    }
});
keys = document.querySelectorAll("i[data-key]");
/* pops*/
for (let key1 of keys) {
    key1.addEventListener('click', function (e) {
        e.preventDefault();

        let name = key1.dataset.key,
            id = key1.dataset.id,
            popup = document.querySelector(`.popup[data-popup="${name}"]`);

        console.log(name, popup);
        popup.classList.add("active");
        setTimeout(() => popup.classList.add("show"), 100);

        if (name === "product") popprod(id);
        else if (name === "shop") showProduct();
        else if (name === "fav") showFavProduct();
        lockBodyScroll();
    });
}

for (let exitkey of exitkeys) {
    exitkey.addEventListener('click', function () {
        let popup = exitkey.closest('.popup');
        popup.classList.remove("show");
        setTimeout(() => popup.classList.remove("active"), 500);

        unlockBodyScroll();
    });
}

for (let popkey of pops) {
    popkey.addEventListener('click', function (e) {
        if (e.target === popkey) {
            popkey.classList.remove("show");
            setTimeout(() => popkey.classList.remove("active"), 500);
            document.body.classList.remove("noscroll");
        }
        unlockBodyScroll();
    });
}
