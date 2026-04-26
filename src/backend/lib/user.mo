import Map        "mo:core/Map";
import Array      "mo:core/Array";
import Time       "mo:core/Time";
import Int        "mo:core/Int";
import UserTypes  "../types/user";
import OrderTypes "../types/order";
import Common     "../types/common";

module {
  public type UserStore = Map.Map<Common.UserId, UserTypes.UserProfile>;

  public func getProfile(store : UserStore, userId : Common.UserId) : ?UserTypes.UserProfile {
    store.get(userId)
  };

  public func upsertProfile(store : UserStore, userId : Common.UserId, name : Text, email : Text, phone : Text) : UserTypes.UserProfile {
    let existing = store.get(userId);
    let profile : UserTypes.UserProfile = switch (existing) {
      case (?p) { { p with name; email; phone } };
      case null  { { userId; name; email; phone; addresses = []; createdAt = Time.now() } };
    };
    store.add(userId, profile);
    profile
  };

  public func addAddress(store : UserStore, userId : Common.UserId, address : OrderTypes.Address) : UserTypes.UserProfile {
    let profile = switch (store.get(userId)) {
      case (?p) { p };
      case null  { { userId; name = ""; email = ""; phone = ""; addresses = []; createdAt = Time.now() } };
    };
    let addressId = "addr-" # userId # "-" # Time.now().toText();
    let newAddr : OrderTypes.Address = { address with id = addressId };
    let updated : UserTypes.UserProfile = { profile with addresses = profile.addresses.concat<OrderTypes.Address>([newAddr]) };
    store.add(userId, updated);
    updated
  };

  public func updateAddress(store : UserStore, userId : Common.UserId, address : OrderTypes.Address) : UserTypes.UserProfile {
    let profile = switch (store.get(userId)) {
      case (?p) { p };
      case null  { Runtime.trap("User not found") };
    };
    let newAddresses = profile.addresses.map(
      func(a) { if (a.id == address.id) { address } else { a } }
    );
    let updated : UserTypes.UserProfile = { profile with addresses = newAddresses };
    store.add(userId, updated);
    updated
  };

  public func deleteAddress(store : UserStore, userId : Common.UserId, addressId : Common.AddressId) : UserTypes.UserProfile {
    let profile = switch (store.get(userId)) {
      case (?p) { p };
      case null  { Runtime.trap("User not found") };
    };
    let newAddresses = profile.addresses.filter(func(a) { a.id != addressId });
    let updated : UserTypes.UserProfile = { profile with addresses = newAddresses };
    store.add(userId, updated);
    updated
  };
};
