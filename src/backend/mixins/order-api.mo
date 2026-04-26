import OrderTypes "../types/order";
import Common     "../types/common";
import OrderLib   "../lib/order";

mixin (orders : OrderLib.OrderStore) {
  public shared ({ caller }) func placeOrder(
    items           : [OrderTypes.OrderItem],
    totalAmount     : Float,
    deliveryFee     : Float,
    tax             : Float,
    paymentMethod   : OrderTypes.PaymentMethod,
    deliveryAddress : OrderTypes.Address,
  ) : async OrderTypes.Order {
    OrderLib.placeOrder(orders, caller.toText(), items, totalAmount, deliveryFee, tax, paymentMethod, deliveryAddress)
  };

  public shared ({ caller }) func getOrders() : async [OrderTypes.Order] {
    OrderLib.getOrders(orders, caller.toText())
  };

  public shared ({ caller }) func getOrderById(orderId : Common.OrderId) : async ?OrderTypes.Order {
    OrderLib.getOrderById(orders, caller.toText(), orderId)
  };
};
