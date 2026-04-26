import Common "common";

module {
  public type Address = {
    id        : Common.AddressId;
    street    : Text;
    city      : Text;
    pincode   : Text;
    landmark  : Text;
    isDefault : Bool;
  };

  public type OrderStatus = {
    #Confirmed;
    #Preparing;
    #OnTheWay;
    #Delivered;
    #Cancelled;
  };

  public type PaymentMethod = {
    #UPI;
    #Card;
    #COD;
  };

  public type OrderItem = {
    productId   : Common.ProductId;
    productName : Text;
    price       : Float;
    quantity    : Nat;
    imageUrl    : Text;
  };

  public type Order = {
    id                    : Common.OrderId;
    userId                : Common.UserId;
    items                 : [OrderItem];
    totalAmount           : Float;
    deliveryFee           : Float;
    tax                   : Float;
    status                : OrderStatus;
    paymentMethod         : PaymentMethod;
    deliveryAddress       : Address;
    placedAt              : Common.Timestamp;
    estimatedDeliveryMins : Nat;
  };
};
