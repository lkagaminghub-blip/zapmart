import UserTypes  "../types/user";
import OrderTypes "../types/order";
import Common     "../types/common";
import UserLib    "../lib/user";

mixin (users : UserLib.UserStore) {
  public shared ({ caller }) func getUserProfile() : async ?UserTypes.UserProfile {
    UserLib.getProfile(users, caller.toText())
  };

  public shared ({ caller }) func updateUserProfile(name : Text, email : Text, phone : Text) : async UserTypes.UserProfile {
    UserLib.upsertProfile(users, caller.toText(), name, email, phone)
  };

  public shared ({ caller }) func addAddress(address : OrderTypes.Address) : async UserTypes.UserProfile {
    UserLib.addAddress(users, caller.toText(), address)
  };

  public shared ({ caller }) func updateAddress(address : OrderTypes.Address) : async UserTypes.UserProfile {
    UserLib.updateAddress(users, caller.toText(), address)
  };

  public shared ({ caller }) func deleteAddress(addressId : Common.AddressId) : async UserTypes.UserProfile {
    UserLib.deleteAddress(users, caller.toText(), addressId)
  };
};
