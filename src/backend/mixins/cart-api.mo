import CartTypes "../types/cart";
import CartLib   "../lib/cart";

mixin (carts : CartLib.CartStore) {
  public shared ({ caller }) func getCart() : async CartTypes.Cart {
    CartLib.getCart(carts, caller.toText())
  };

  public shared ({ caller }) func updateCart(items : [CartTypes.CartItem]) : async () {
    CartLib.updateCart(carts, caller.toText(), items)
  };

  public shared ({ caller }) func clearCart() : async () {
    CartLib.clearCart(carts, caller.toText())
  };
};
