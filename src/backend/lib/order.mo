import Map        "mo:core/Map";
import List       "mo:core/List";
import Time       "mo:core/Time";
import Int        "mo:core/Int";
import Array      "mo:core/Array";
import OrderTypes "../types/order";
import Common     "../types/common";

module {
  public type OrderStore = Map.Map<Common.UserId, List.List<OrderTypes.Order>>;

  public func placeOrder(
    store           : OrderStore,
    userId          : Common.UserId,
    items           : [OrderTypes.OrderItem],
    totalAmount     : Float,
    deliveryFee     : Float,
    tax             : Float,
    paymentMethod   : OrderTypes.PaymentMethod,
    deliveryAddress : OrderTypes.Address,
  ) : OrderTypes.Order {
    let now = Time.now();
    let orderId = "ord-" # userId # "-" # now.toText();
    let order : OrderTypes.Order = {
      id                    = orderId;
      userId                = userId;
      items                 = items;
      totalAmount           = totalAmount;
      deliveryFee           = deliveryFee;
      tax                   = tax;
      status                = #Confirmed;
      paymentMethod         = paymentMethod;
      deliveryAddress       = deliveryAddress;
      placedAt              = now;
      estimatedDeliveryMins = 10;
    };
    switch (store.get(userId)) {
      case (?list) { list.add(order) };
      case null    {
        let list = List.empty<OrderTypes.Order>();
        list.add(order);
        store.add(userId, list);
      };
    };
    order
  };

  public func getOrders(store : OrderStore, userId : Common.UserId) : [OrderTypes.Order] {
    switch (store.get(userId)) {
      case (?list) {
        let arr = list.toArray();
        arr.sort<OrderTypes.Order>(func(a, b) {
          if (a.placedAt > b.placedAt) { #less }
          else if (a.placedAt < b.placedAt) { #greater }
          else { #equal }
        })
      };
      case null { [] };
    }
  };

  public func getOrderById(store : OrderStore, userId : Common.UserId, orderId : Common.OrderId) : ?OrderTypes.Order {
    switch (store.get(userId)) {
      case (?list) { list.find(func(o) { o.id == orderId }) };
      case null    { null };
    }
  };
};
