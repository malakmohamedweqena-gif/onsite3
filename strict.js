function toggleMenu() {
            var menu = document.getElementById('navMenu');
            menu.classList.toggle('active');
        }

        var items = document.querySelectorAll('#allItemsdiv .offer-item');
        var index = 0;

        function show(number) {
            for (var i = 0; i < items.length; i++) {
                if (i === number) {
                    items[i].style.display = 'block';
                }
                else {
                    items[i].style.display = 'none';
                }
            }
        }
        function next() {
            index = index + 1;
            if (index >= items.length) {
                index = 0;
            }
            show(index);
        }
        function previous() {
            index = index - 1;
            if (index < 0) {
                index = items.length - 1;
            }
            show(index);
        }
        show(index);
        setInterval(next, 5000);
         const menuItems = [
  {
    name: "LASAL CHEESE",
    price: "$18.00",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi totam ex voluptatibus corrupti quos ad porro est nulla assumenda iure.",
    image: "./food1.png",
  },
  {
    name: "JUMBO CRAB SHRIMP",
    price: "$24.00",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam quae quam, quia placeat laboriosam excepturi officia quidem. Explicabo, pariatur provident.",
    image: "./food2.png",
  },
  {
    name: "COCKTAIL JUICE",
    price: "$12.00",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Impedit saepe similique dolores, ratione blanditiis accusamus tempora dignissimos molestiae debitis rem.",
    image: "./food3.png",
  },
  {
    name: "CAPO STEAK",
    price: "$60.00",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat omnis ducimus, nam laudantium dolore amet in saepe mollitia molestias.",
    image: "./food4.png",
  },
  {
    name: "ORGANIC FRUIT SALAD",
    price: "$8.00",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores cum natus placeat asperiores consequuntur dignissimos, facilis perferendis ex aut labore.",
    image: "./food5.png",
  },
  {
    name: "CHEESE PIZZA",
    price: "$18.00",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga similique nam eligendi expedita maiores minus laborum, vero unde repellendus dignissimos?",
    image: "./food6.png",
  },
  {
    name: "KOFTA MEAT",
    price: "$40.00",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur dolores qui molestias? Doloribus voluptates ullam recusandae unde, amet facilis deserunt.",
    image: "./food7.jpeg",
  },
  {
    name: "SPANISH PIES",
    price: "$14.00",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat quisquam a inventore voluptate harum ipsum ullam accusamus cum id. Distinctio.",
    image: "./food8.jpeg",
  },
  {
    name: "CHEESE TOST",
    price: "$6.00",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima excepturi adipisci, soluta rerum nobis ipsam laborum quam dolores maiores ad!",
    image: "./food9.jpeg",
  },
  {
    name: "FRUIT SALAD",
    price: "$14.00",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias in ut quos labore sint quod blanditiis temporibus dolor laboriosam fugit!",
    image: "./food10.jpeg",
  },
  {
    name: "CHICKEN SHAWARMA",
    price: "$20.00",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt molestiae officia reiciendis possimus non tempora similique? Dicta at deserunt totam.",
    image: "./food11.jpeg",
  },
  {
    name: "MEGA CHEESE PIZZA",
    price: "$30.00",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis similique esse facere ex laborum sequi saepe quos vel optio ratione?",
    image: "./food12.jpeg",
  },
];

function renderMenu() {
  const menuRoot = document.getElementById("menu");
  if (!menuRoot) return;

  const title = document.createElement("h1");
  title.textContent = "Our Special Menu";

  const subTitle = document.createElement("h5");
  subTitle.textContent = "Order two and get third for free";

  const grid = document.createElement("div");
  grid.className = "menu-grid";

  menuItems.forEach((item) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;

    const info = document.createElement("div");
    info.className = "menu-info";

    const heading = document.createElement("h6");
    heading.innerHTML = `${item.name} <span class="price">${item.price}</span>`;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    info.appendChild(heading);
    info.appendChild(desc);

    menuItem.appendChild(img);
    menuItem.appendChild(info);

    grid.appendChild(menuItem);
  });

  const center = document.createElement("div");
  center.className = "menu-center";

  const button = document.createElement("button");
  button.textContent = "EXPLORE FULL MENU";

  center.appendChild(button);

  menuRoot.appendChild(title);
  menuRoot.appendChild(subTitle);
  menuRoot.appendChild(grid);
  menuRoot.appendChild(center);
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenu();

});
        
        window.onload = function() {
  const BtnClose = document.getElementById("close");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  const BoxContainer = document.getElementById("boxContainer");
  const boxItem = document.getElementById("boxItem");
  const Images = document.querySelectorAll(".img-gallery img");

  const imagesArr = Array.from(Images);
  let currentIndex = 0;

  function showImage(index) {
    boxItem.style.backgroundImage = "url('" + imagesArr[index].src + "')";
  }

  
  imagesArr.forEach((img, index) => {
    img.addEventListener("click", () => {
      BoxContainer.style.display = "flex";
      currentIndex = index;
      showImage(currentIndex);
    });
  });

  
  BtnClose.addEventListener("click", () => {
    BoxContainer.style.display = "none";
  });

  nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex === imagesArr.length) currentIndex = 0;
    showImage(currentIndex);
  });


  prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) currentIndex = imagesArr.length - 1;
    showImage(currentIndex);
  });

  
  BoxContainer.addEventListener("click", (event) => {
    if (event.target === BoxContainer) {
      BoxContainer.style.display = "none";
    }
  });
};
