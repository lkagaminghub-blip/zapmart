import ProductTypes "../types/product";
import Common       "../types/common";
import ProductLib   "../lib/product";

mixin (products : ProductLib.ProductStore) {
  public query func getProducts() : async [ProductTypes.Product] {
    ProductLib.getAll(products)
  };

  public query func getProductsByCategory(category : ProductTypes.Category) : async [ProductTypes.Product] {
    ProductLib.getByCategory(products, category)
  };

  public query func searchProducts(term : Text) : async [ProductTypes.Product] {
    ProductLib.search(products, term)
  };

  public query func getProductById(id : Common.ProductId) : async ?ProductTypes.Product {
    ProductLib.getById(products, id)
  };
};
