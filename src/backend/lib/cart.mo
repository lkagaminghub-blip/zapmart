import Map      "mo:core/Map";
import Time     "mo:core/Time";
import CartTypes "../types/cart";
import Common    "../types/common";

module {
  public type CartStore = Map.Map<Common.UserId, CartTypes.Cart>;

  public func getCart(store : CartStore, userId : Common.UserId) : CartTypes.Cart {
    switch (store.get(userId)) {
      case (?cart) { cart };
      case null    {
        let empty : CartTypes.Cart = { userId; items = []; updatedAt = Time.now() };
        store.add(userId, empty);
        empty
      };
    }
  };

  public func updateCart(store : CartStore, userId : Common.UserId, items : [CartTypes.CartItem]) {
    let cart : CartTypes.Cart = { userId; items; updatedAt = Time.now() };
    store.add(userId, cart);
  };

  public func clearCart(store : CartStore, userId : Common.UserId) {
    let cart : CartTypes.Cart = { userId; items = []; updatedAt = Time.now() };
    store.add(userId, cart);
  };
};
