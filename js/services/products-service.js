let productService;

class ProductService
{
    filters = {
        categoryId: "",
        minPrice: "",
        maxPrice: "",
        subCategory: ""
    };

    addCategoryFilter(value)
    {
        if(value === "0" || value === 0 || value === "" || value == null)
        {
            this.filters.categoryId = "";
            return;
        }

        this.filters.categoryId = value;
    }

    addMinPriceFilter(value)
    {
        this.filters.minPrice = value || "";
    }

    addMaxPriceFilter(value)
    {
        this.filters.maxPrice = value || "";
    }

    addSubcategoryFilter(value)
    {
        if(value === "" || value == null)
        {
            this.filters.subCategory = "";
            return;
        }

        this.filters.subCategory = value;
    }

    search()
    {
        const url = `${config.baseUrl}/products`;

        const params = {};

        if(this.filters.categoryId !== "") params.categoryId = this.filters.categoryId;
        if(this.filters.minPrice !== "") params.minPrice = this.filters.minPrice;
        if(this.filters.maxPrice !== "") params.maxPrice = this.filters.maxPrice;
        if(this.filters.subCategory !== "") params.subCategory = this.filters.subCategory;

        axios.get(url, { params }) // get products
            .then(response => {
                templateBuilder.build("product", { products: response.data }, "content")
            })
            .catch(() => {
                const data = { error: "Load products failed." };
                templateBuilder.append("error", data, "errors");
            })
    }
}

document.addEventListener("DOMContentLoaded", () => {
    productService = new ProductService();
});
