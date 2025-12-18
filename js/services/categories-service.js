let categoryService;

class CategoryService
{
    getAllCategories(callback)
    {
        const url = `${config.baseUrl}/categories`;

        axios.get(url) // get categories
            .then(response => {
                if(callback) callback(response.data);
            })
            .catch(() => {
                const data = { error: "Load categories failed." };
                templateBuilder.append("error", data, "errors");
            })
    }
}

document.addEventListener("DOMContentLoaded", () => {
    categoryService = new CategoryService();
});
