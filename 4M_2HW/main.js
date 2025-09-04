const productsContainer = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
        data.forEach((product) => {
            const div = document.createElement("div");
            div.className = "product";

            const title = document.createElement("h3");
            title.textContent = product.title;

            const btn = document.createElement("button");
            btn.textContent = "Подробнее";

            const details = document.createElement("div");
            details.className = "details";
            details.style.display = "none";

            btn.addEventListener("click", () => {
                if (details.style.display === "block") {
                    details.style.display = "none";
                    return;
                }

                fetch(`https://fakestoreapi.com/products/${product.id}`)
                    .then((res) => res.json())
                    .then((fullData) => {
                        details.innerHTML = `
                <p><strong>Цена:</strong> $${fullData.price}</p>
                <p><strong>Описание:</strong> ${fullData.description}</p>
                <img src="${fullData.image}" alt="${fullData.title}" width="100">
            `;
                        details.style.display = "block";
                    });
            });

            div.appendChild(title);
            div.appendChild(btn);
            div.appendChild(details);
            productsContainer.appendChild(div);
        });
    });
