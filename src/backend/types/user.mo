import Common "common";
import OrderTypes "order";

module {
  public type UserProfile = {
    userId    : Common.UserId;
    name      : Text;
    email     : Text;
    phone     : Text;
    addresses : [OrderTypes.Address];
    createdAt : Common.Timestamp;
  };
};
