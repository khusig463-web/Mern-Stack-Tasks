const container = document.getElementById("container");

fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {

    data.products.forEach((product) => {

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}">

        <h2>${product.title}</h2>

        <p><strong>Description:</strong> ${product.description}</p>

        <p><strong>Price:</strong> $${product.price}</p>

        <p><strong>Rating:</strong> ⭐ ${product.rating}</p>

        <div class="btns">
            <button>Buy</button>
            <button>Add Cart</button>
        </div>
      `;

      container.appendChild(card);

    });

  })
  .catch((error) => {
    console.log(error);
  });