import Common "common";

module {
  public type Category = {
    #FruitsVeggies;
    #Dairy;
    #Snacks;
    #Beverages;
    #PersonalCare;
    #Other;
  };

  public type Product = {
    id          : Common.ProductId;
    name        : Text;
    description : Text;
    category    : Category;
    price       : Float;
    originalPrice : Float;
    discountPercent : Nat;
    imageUrl    : Text;
    inStock     : Bool;
    brand       : Text;
    unit        : Text;
  };
};
