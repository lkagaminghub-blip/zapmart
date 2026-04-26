import Map        "mo:core/Map";
import List       "mo:core/List";
import ProductLib "lib/product";
import CartLib    "lib/cart";
import OrderLib   "lib/order";
import UserLib    "lib/user";
import ProductApi "mixins/product-api";
import CartApi    "mixins/cart-api";
import OrderApi   "mixins/order-api";
import UserApi    "mixins/user-api";

actor {
  let products : ProductLib.ProductStore = List.empty();
  let carts    : CartLib.CartStore       = Map.empty();
  let orders   : OrderLib.OrderStore     = Map.empty();
  let users    : UserLib.UserStore       = Map.empty();

  ProductLib.seedProducts(products);

  include ProductApi(products);
  include CartApi(carts);
  include OrderApi(orders);
  include UserApi(users);
};
