class Product {

    constructor(name, price, stock, category) {

        this.id = Date.now() + Math.random();

        this.name = name;
        this.price = Number(price);
        this.stock = Number(stock);
        this.category = category;
    }

    getStatus() {

        return this.stock <= 5
            ? "Low Stock"
            : "In Stock";
    }
}

let products = [];

const productTable =
    document.getElementById("productTable");

const searchInput =
    document.getElementById("searchInput");

document
    .getElementById("addBtn")
    .addEventListener("click", addProduct);

searchInput.addEventListener(
    "input",
    renderProducts
);

function addProduct() {

    const name =
        document.getElementById("productName")
            .value.trim();

    const price =
        document.getElementById("productPrice")
            .value;

    const stock =
        document.getElementById("productStock")
            .value;

    const category =
        document.getElementById("productCategory")
            .value;

    if (!name || !price || !stock) {
        alert("Please fill all fields");
        return;
    }

    products.push(
        new Product(
            name,
            price,
            stock,
            category
        )
    );

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productStock").value = "";

    renderProducts();
}

function deleteProduct(id) {

    products =
        products.filter(
            product => product.id !== id
        );

    renderProducts();
}

function renderProducts() {

    const keyword =
        searchInput.value.toLowerCase();

    const filteredProducts =
        products.filter(product =>
            product.name
                .toLowerCase()
                .includes(keyword)
        );

    productTable.innerHTML =
        filteredProducts.map(product => {

            const status =
                product.getStatus();

            return `
        <tr>

            <td>${product.name}</td>

            <td>₹${product.price}</td>

            <td>${product.stock}</td>

            <td>${product.category}</td>

            <td class="${status === "Low Stock"
                    ? "low-stock"
                    : "good-stock"
                }">
                ${status}
            </td>

            <td>
                <button
                    class="delete-btn"
                    onclick="deleteProduct('${product.id}')">
                    Delete
                </button>
            </td>

        </tr>
        `;

        }).join("");

    updateAnalytics();
}

function updateAnalytics() {

    document.getElementById(
        "totalProducts"
    ).textContent =
        products.length;

    const totalStock =
        products.reduce(
            (sum, product) =>
                sum + product.stock,
            0
        );

    document.getElementById(
        "totalStock"
    ).textContent =
        totalStock;

    const inventoryValue =
        products.reduce(
            (sum, product) =>
                sum + (product.price * product.stock),
            0
        );

    document.getElementById(
        "inventoryValue"
    ).textContent =
        "₹" + inventoryValue;
}

renderProducts();