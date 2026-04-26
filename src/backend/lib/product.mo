import List        "mo:core/List";
import Text        "mo:core/Text";
import ProductTypes "../types/product";
import Common       "../types/common";

module {
  public type ProductStore = List.List<ProductTypes.Product>;

  public func getAll(store : ProductStore) : [ProductTypes.Product] {
    store.toArray()
  };

  public func getByCategory(store : ProductStore, category : ProductTypes.Category) : [ProductTypes.Product] {
    store.filter(func(p) { p.category == category }).toArray()
  };

  public func search(store : ProductStore, term : Text) : [ProductTypes.Product] {
    let lower = term.toLower();
    store.filter(func(p) {
      p.name.toLower().contains(#text lower) or
      p.brand.toLower().contains(#text lower) or
      p.description.toLower().contains(#text lower)
    }).toArray()
  };

  public func getById(store : ProductStore, id : Common.ProductId) : ?ProductTypes.Product {
    store.find(func(p) { p.id == id })
  };

  public func seedProducts(store : ProductStore) {
    let data : [(Text, Text, Text, ProductTypes.Category, Float, Float, Nat, Text, Text, Text)] = [
      // id, name, description, category, price, origPrice, disc%, brand, unit, img
      ("p001", "Fresh Apples",       "Crisp red apples from Himachal Pradesh",         #FruitsVeggies, 120.0, 150.0, 20, "FarmFresh",    "1 kg",   "https://picsum.photos/seed/apples/300/300"),
      ("p002", "Bananas",            "Sweet ripe Cavendish bananas",                   #FruitsVeggies,  40.0,  55.0, 27, "NaturaBest",   "6 pcs",  "https://picsum.photos/seed/bananas/300/300"),
      ("p003", "Baby Spinach",       "Tender fresh spinach leaves",                    #FruitsVeggies,  35.0,  50.0, 30, "GreenHarvest", "250 g",  "https://picsum.photos/seed/spinach/300/300"),
      ("p004", "Tomatoes",           "Farm-fresh plump tomatoes",                      #FruitsVeggies,  30.0,  40.0, 25, "FarmFresh",    "500 g",  "https://picsum.photos/seed/tomatoes/300/300"),
      ("p005", "Oranges",            "Juicy Nagpur oranges packed with Vitamin C",     #FruitsVeggies,  80.0, 100.0, 20, "CitrusFarm",   "4 pcs",  "https://picsum.photos/seed/oranges/300/300"),
      ("p006", "Alphonso Mangoes",   "Premium Devgad Alphonso mangoes",                #FruitsVeggies, 299.0, 399.0, 25, "MangoKing",    "6 pcs",  "https://picsum.photos/seed/mangoes/300/300"),
      ("p007", "Full Cream Milk",    "Rich and creamy pasteurised full cream milk",    #Dairy,          68.0,  75.0, 10, "Amul",         "1 L",    "https://picsum.photos/seed/milk/300/300"),
      ("p008", "Paneer",             "Fresh soft paneer made from cow milk",           #Dairy,          85.0, 100.0, 15, "Mother Dairy", "200 g",  "https://picsum.photos/seed/paneer/300/300"),
      ("p009", "Greek Yogurt",       "Thick creamy Greek-style yogurt",                #Dairy,          65.0,  80.0, 19, "Epigamia",     "400 g",  "https://picsum.photos/seed/yogurt/300/300"),
      ("p010", "Butter",             "Creamy salted table butter",                     #Dairy,          55.0,  60.0, 10, "Amul",         "100 g",  "https://picsum.photos/seed/butter/300/300"),
      ("p011", "Processed Cheese",   "Mild processed cheese slices",                   #Dairy,          99.0, 120.0, 18, "Britannia",    "200 g",  "https://picsum.photos/seed/cheese/300/300"),
      ("p012", "Farm Eggs",          "Cage-free brown eggs",                           #Dairy,          84.0,  99.0, 15, "Country Chick","12 pcs", "https://picsum.photos/seed/eggs/300/300"),
      ("p013", "Salted Chips",       "Crispy thin potato chips lightly salted",        #Snacks,         20.0,  30.0, 33, "Lays",         "30 g",   "https://picsum.photos/seed/chips/300/300"),
      ("p014", "Marie Biscuits",     "Classic light and crispy Marie biscuits",        #Snacks,         25.0,  35.0, 29, "Parle",        "200 g",  "https://picsum.photos/seed/biscuits/300/300"),
      ("p015", "Butter Popcorn",     "Movie-style butter flavoured popcorn",           #Snacks,         50.0,  65.0, 23, "Act II",       "80 g",   "https://picsum.photos/seed/popcorn/300/300"),
      ("p016", "Aloo Bhujia Namkeen","Spicy fried aloo bhujia namkeen",               #Snacks,         45.0,  55.0, 18, "Haldirams",    "200 g",  "https://picsum.photos/seed/namkeen/300/300"),
      ("p017", "Dark Chocolate",     "Rich 70% cocoa dark chocolate",                  #Snacks,         99.0, 130.0, 24, "Lindt",        "100 g",  "https://picsum.photos/seed/chocolate/300/300"),
      ("p018", "Packaged Water",     "Pure mineral water",                             #Beverages,      20.0,  25.0, 20, "Bisleri",      "1 L",    "https://picsum.photos/seed/water/300/300"),
      ("p019", "Mixed Fruit Juice",  "No added sugar mixed fruit juice",               #Beverages,      90.0, 110.0, 18, "Real",         "1 L",    "https://picsum.photos/seed/juice/300/300"),
      ("p020", "Cola",               "Classic cola soft drink",                        #Beverages,      40.0,  50.0, 20, "Pepsi",        "600 mL", "https://picsum.photos/seed/cola/300/300"),
      ("p021", "Energy Drink",       "Carbonated energy drink with taurine",           #Beverages,      99.0, 120.0, 18, "Red Bull",     "250 mL", "https://picsum.photos/seed/energy/300/300"),
      ("p022", "Green Tea",          "Antioxidant-rich green tea bags",                #Beverages,      85.0, 100.0, 15, "Tetley",       "25 bags","https://picsum.photos/seed/greentea/300/300"),
      ("p023", "Instant Coffee",     "Rich aroma instant coffee powder",               #Beverages,     210.0, 250.0, 16, "Nescafe",      "50 g",   "https://picsum.photos/seed/coffee/300/300"),
      ("p024", "Shampoo",            "Nourishing shampoo for damaged hair",            #PersonalCare,  179.0, 220.0, 19, "Dove",         "180 mL", "https://picsum.photos/seed/shampoo/300/300"),
      ("p025", "Bathing Soap",       "Moisturising soap with aloe vera",               #PersonalCare,   45.0,  55.0, 18, "Dettol",       "100 g",  "https://picsum.photos/seed/soap/300/300"),
      ("p026", "Toothpaste",         "Whitening fluoride toothpaste",                  #PersonalCare,   85.0, 100.0, 15, "Colgate",      "150 g",  "https://picsum.photos/seed/toothpaste/300/300"),
      ("p027", "Face Moisturiser",   "SPF 15 daily moisturiser for all skin types",   #PersonalCare,  249.0, 320.0, 22, "Nivea",        "50 mL",  "https://picsum.photos/seed/moisturiser/300/300"),
      ("p028", "Basmati Rice",       "Long-grain aged basmati rice",                   #Other,         199.0, 250.0, 20, "India Gate",   "1 kg",   "https://picsum.photos/seed/rice/300/300"),
      ("p029", "Whole Wheat Flour",  "Stone-ground whole wheat atta",                  #Other,         250.0, 300.0, 17, "Aashirvaad",   "5 kg",   "https://picsum.photos/seed/flour/300/300"),
      ("p030", "Toor Dal",           "Premium split pigeon peas",                      #Other,         140.0, 175.0, 20, "Tata Sampann", "500 g",  "https://picsum.photos/seed/dal/300/300"),
      ("p031", "Sunflower Oil",      "Refined sunflower cooking oil",                  #Other,         145.0, 175.0, 17, "Fortune",      "1 L",    "https://picsum.photos/seed/oil/300/300"),
      ("p032", "Iodised Salt",       "Free-flowing iodised sea salt",                  #Other,          20.0,  25.0, 20, "Tata",         "1 kg",   "https://picsum.photos/seed/salt/300/300"),
    ];

    for ((id, name, desc, cat, price, origPrice, disc, brand, unit, img) in data.vals()) {
      store.add({
        id              = id;
        name            = name;
        description     = desc;
        category        = cat;
        price           = price;
        originalPrice   = origPrice;
        discountPercent = disc;
        imageUrl        = img;
        inStock         = true;
        brand           = brand;
        unit            = unit;
      });
    };
  };
};
