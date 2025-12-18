let cartService;

class ShoppingCartService {

    cart = {
        items: [],
        total: 0
    };

    // auth headers
    getHeaders()
    {
        if (!userService.isLoggedIn())
        {
            return null;
        }

        return userService.getHeaders();
    }

    // load cart api
    loadCart()
    {
        const url = `${config.baseUrl}/cart`;
        const headers = this.getHeaders();

        if (!headers)
        {
            this.cart = { items: [], total: 0 };
            this.updateCartDisplay();
            return Promise.resolve();
        }

        return axios.get(url, { headers })
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
            })
            .catch(error => {
                const data = { error: "Load cart failed." };
                templateBuilder.append("error", data, "errors");
            });
    }

    // add product api
    addToCart(productId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;
        const headers = this.getHeaders();

        if (!headers)
        {
            const data = { error: "Please login to add to cart." };
            templateBuilder.append("error", data, "errors");
            return;
        }

        axios.post(url, {}, { headers })
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
            })
            .catch(error => {
                const data = { error: "Add to cart failed." };
                templateBuilder.append("error", data, "errors");
            });
    }

    // clear cart api
    clearCart()
    {
        const url = `${config.baseUrl}/cart`;
        const headers = this.getHeaders();

        if (!headers)
        {
            this.cart = { items: [], total: 0 };
            this.updateCartDisplay();
            this.loadCartPage();
            return;
        }

        axios.delete(url, { headers })
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
                this.loadCartPage();
            })
            .catch(error => {
                const data = { error: "Empty cart failed." };
                templateBuilder.append("error", data, "errors");
            });
    }

    // set cart state
    setCart(data)
    {
        this.cart = {
            items: [],
            total: 0
        };

        this.cart.total = data.total || 0;

        if (data.items)
        {
            for (const [key, value] of Object.entries(data.items))
            {
                this.cart.items.push(value);
            }
        }
    }

    // render cart page
    loadCartPage()
    {
        const main = document.getElementById("main");
        main.innerHTML = "";

        // left column
        let left = document.createElement("div");
        left.classList = "filter-box";
        main.appendChild(left);

        // right column
        const contentDiv = document.createElement("div");
        contentDiv.id = "content";
        contentDiv.classList.add("content-form");
        main.appendChild(contentDiv);

        // header row
        const cartHeader = document.createElement("div");
        cartHeader.classList.add("cart-header");

        const h1 = document.createElement("h1");
        h1.innerText = "Cart";
        cartHeader.appendChild(h1);

        const clearBtn = document.createElement("button");
        clearBtn.classList.add("btn");
        clearBtn.classList.add("btn-danger");
        clearBtn.innerText = "Clear";
        clearBtn.addEventListener("click", () => this.clearCart());
        cartHeader.appendChild(clearBtn);

        contentDiv.appendChild(cartHeader);

        // cart items
        if (this.cart.items.length === 0)
        {
            const empty = document.createElement("p");
            empty.innerText = "Your cart is empty.";
            contentDiv.appendChild(empty);
        }
        else
        {
            this.cart.items.forEach(item => {
                this.buildItem(item, contentDiv);
            });
        }

        // total row
        const totalDiv = document.createElement("div");
        totalDiv.style.marginTop = "12px";
        totalDiv.style.fontWeight = "600";
        totalDiv.innerText = `Total: $${Number(this.cart.total || 0).toFixed(2)}`;
        contentDiv.appendChild(totalDiv);

        // checkout ui
        this.buildCheckout(contentDiv);
    }

    // render cart item
    buildItem(item, parent)
    {
        let outerDiv = document.createElement("div");
        outerDiv.classList.add("cart-item");

        let titleDiv = document.createElement("div");
        outerDiv.appendChild(titleDiv);

        let h4 = document.createElement("h4");
        h4.innerText = item.product.name;
        titleDiv.appendChild(h4);

        let photoDiv = document.createElement("div");
        photoDiv.classList.add("photo");

        let img = document.createElement("img");
        img.src = `/images/products/${item.product.imageUrl}`;
        img.addEventListener("click", () => {
            showImageDetailForm(item.product.name, img.src);
        });
        photoDiv.appendChild(img);

        let priceH4 = document.createElement("h4");
        priceH4.classList.add("price");
        priceH4.innerText = `$${item.product.price}`;
        photoDiv.appendChild(priceH4);

        outerDiv.appendChild(photoDiv);

        let descriptionDiv = document.createElement("div");
        descriptionDiv.innerText = item.product.description;
        outerDiv.appendChild(descriptionDiv);

        let quantityDiv = document.createElement("div");
        quantityDiv.innerText = `Quantity: ${item.quantity}`;
        outerDiv.appendChild(quantityDiv);

        parent.appendChild(outerDiv);
    }

    // checkout section
    buildCheckout(parent)
    {
        const wrap = document.createElement("div");
        wrap.style.marginTop = "18px";
        parent.appendChild(wrap);

        const title = document.createElement("h3");
        title.innerText = "Checkout";
        wrap.appendChild(title);

        if (!userService.isLoggedIn())
        {
            const msg = document.createElement("p");
            msg.innerText = "Login required to checkout.";
            wrap.appendChild(msg);
            return;
        }

        if (this.cart.items.length === 0)
        {
            const msg = document.createElement("p");
            msg.innerText = "Add items before checkout.";
            wrap.appendChild(msg);
            return;
        }

        // form element
        const form = document.createElement("form");
        form.id = "checkout-form";
        wrap.appendChild(form);

        // name input
        const nameLabel = document.createElement("label");
        nameLabel.innerText = "Name";
        form.appendChild(nameLabel);

        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.required = true;
        nameInput.classList.add("form-control");
        nameInput.style.marginBottom = "10px";
        form.appendChild(nameInput);

        // phone input
        const phoneLabel = document.createElement("label");
        phoneLabel.innerText = "Phone Number";
        form.appendChild(phoneLabel);

        const phoneInput = document.createElement("input");
        phoneInput.type = "tel";
        phoneInput.required = true;
        phoneInput.classList.add("form-control");
        phoneInput.style.marginBottom = "10px";
        form.appendChild(phoneInput);

        // payment select
        const payLabel = document.createElement("label");
        payLabel.innerText = "Payment";
        form.appendChild(payLabel);

        const paySelect = document.createElement("select");
        paySelect.classList.add("form-select");
        paySelect.style.marginBottom = "12px";

        const optCash = document.createElement("option");
        optCash.value = "Cash";
        optCash.innerText = "Cash";
        paySelect.appendChild(optCash);

        const optCard = document.createElement("option");
        optCard.value = "Card";
        optCard.innerText = "Card";
        paySelect.appendChild(optCard);

        form.appendChild(paySelect);

        // submit button
        const submitBtn = document.createElement("button");
        submitBtn.type = "submit";
        submitBtn.classList.add("btn");
        submitBtn.classList.add("btn-success");
        submitBtn.innerText = "Place Order";
        form.appendChild(submitBtn);

        // receipt area
        const receipt = document.createElement("div");
        receipt.style.marginTop = "14px";
        wrap.appendChild(receipt);

        // submit handler
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const lines = this.cart.items
                .map(i => `${i.quantity}x ${i.product.name}`)
                .join(", ");

            receipt.innerHTML = "";
            const msg = document.createElement("p");
            msg.style.fontWeight = "600";
            msg.innerText = `Thank you for your purchase of ${lines}.`;
            receipt.appendChild(msg);

            const meta = document.createElement("p");
            meta.innerText = `Name: ${nameInput.value} | Phone: ${phoneInput.value} | Payment: ${paySelect.value} | Total: $${Number(this.cart.total || 0).toFixed(2)}`;
            receipt.appendChild(meta);
        });
    }

    // cart badge ui
    updateCartDisplay()
    {
        try
        {
            const itemCount = this.cart.items.length;
            const cartControl = document.getElementById("cart-items");
            cartControl.innerText = itemCount;
        }
        catch (e)
        {

        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if (userService.isLoggedIn())
    {
        cartService.loadCart();
    }
});
