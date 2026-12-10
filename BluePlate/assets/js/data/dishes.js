const dishes = [
  {
    id: "f1", name: "Truffle Mushroom Pizza", restaurant: "The Pizza Atelier", category: "pizza",
    price: 349, oldPrice: 399, rating: 4.9, badge: "Fan favourite",
    description: "Creamy truffle sauce, roasted mushrooms, mozzarella and fresh herbs.",
    image: "assets/images/food/pizza.jpg", vegetarian: true, prep: "25 min", spicy: "Mild"
  },
  {
    id: "f2", name: "Classic Smash Burger", restaurant: "Burger Society", category: "burger",
    price: 249, oldPrice: 299, rating: 4.8, badge: "Bestseller",
    description: "Double smashed patty, cheddar, pickles and our signature house sauce.",
    image: "assets/images/food/burger.jpg", vegetarian: false, prep: "20 min", spicy: "Mild"
  },
  {
    id: "f3", name: "Royal Chicken Biryani", restaurant: "Spice Route Kitchen", category: "indian",
    price: 289, oldPrice: null, rating: 4.8, badge: "Kitchen special",
    description: "Aromatic basmati rice, slow-cooked chicken and fragrant whole spices.",
    image: "assets/images/food/biryani.jpg", vegetarian: false, prep: "30 min", spicy: "Medium"
  },
  {
    id: "f4", name: "Creamy Pesto Pasta", restaurant: "The Pizza Atelier", category: "pizza",
    price: 279, oldPrice: null, rating: 4.7, badge: "Made fresh",
    description: "Penne tossed in basil pesto, parmesan and a silky cream sauce.",
    image: "assets/images/food/pesto-pasta.jpg", vegetarian: true, prep: "20 min", spicy: "Mild"
  },
  {
    id: "f5", name: "Crispy Chilli Paneer", restaurant: "Wok & Roll", category: "asian",
    price: 229, oldPrice: 259, rating: 4.7, badge: "Crowd pleaser",
    description: "Golden paneer bites tossed with peppers in a sweet chilli glaze.",
    image: "assets/images/food/chilli-paneer.jpg", vegetarian: true, prep: "20 min", spicy: "Hot"
  },
  {
    id: "f6", name: "Avocado Power Bowl", restaurant: "Green Fork", category: "healthy",
    price: 269, oldPrice: null, rating: 4.6, badge: "Feel-good food",
    description: "Avocado, grains, crunchy greens, cherry tomatoes and lemon dressing.",
    image: "assets/images/food/salad.jpg", vegetarian: true, prep: "15 min", spicy: "Mild"
  },
  {
    id: "f7", name: "Chocolate Fudge Cake", restaurant: "Sugar Theory", category: "dessert",
    price: 179, oldPrice: null, rating: 4.9, badge: "Sweet finish",
    description: "Rich chocolate sponge layered with dark chocolate ganache.",
    image: "assets/images/food/chocolate-cake.jpg", vegetarian: true, prep: "10 min", spicy: "None"
  },
  {
    id: "f8", name: "Korean Fire Noodles", restaurant: "Wok & Roll", category: "asian",
    price: 239, oldPrice: 269, rating: 4.6, badge: "A little heat",
    description: "Chewy noodles with gochujang glaze, sesame and crisp vegetables.",
    image: "assets/images/food/noodles.jpg", vegetarian: true, prep: "18 min", spicy: "Hot"
  },
  {
    id: "f9", name: "Margherita Bella", restaurant: "The Pizza Atelier", category: "pizza",
    price: 299, oldPrice: null, rating: 4.7, badge: "Classic choice",
    description: "San Marzano tomato, fresh mozzarella, basil and olive oil.",
    image: "assets/images/food/pizza.jpg", vegetarian: true, prep: "22 min", spicy: "Mild"
  },
  {
    id: "f10", name: "BBQ Chicken Burger", restaurant: "Burger Society", category: "burger",
    price: 279, oldPrice: null, rating: 4.7, badge: "Smoky favourite",
    description: "Grilled chicken, smoky barbecue glaze, lettuce and onion relish.",
    image: "assets/images/food/burger.jpg", vegetarian: false, prep: "22 min", spicy: "Mild"
  },
  {
    id: "f11", name: "Paneer Butter Masala", restaurant: "Spice Route Kitchen", category: "indian",
    price: 259, oldPrice: null, rating: 4.8, badge: "Comfort food",
    description: "Soft paneer in a velvety tomato and cashew gravy with warm spices.",
    image: "assets/images/food/paneer-curry.jpg", vegetarian: true, prep: "25 min", spicy: "Medium"
  },
  {
    id: "f12", name: "Tandoori Chicken Tikka", restaurant: "Spice Route Kitchen", category: "indian",
    price: 319, oldPrice: 349, rating: 4.8, badge: "Tandoor fresh",
    description: "Charred chicken pieces marinated with yoghurt and aromatic spices.",
    image: "assets/images/food/chicken-tikka.jpg", vegetarian: false, prep: "25 min", spicy: "Hot"
  },
  {
    id: "f13", name: "Veg Hakka Noodles", restaurant: "Wok & Roll", category: "asian",
    price: 199, oldPrice: null, rating: 4.5, badge: "Wok tossed",
    description: "Noodles tossed over a hot wok with crisp vegetables and soy seasoning.",
    image: "assets/images/food/noodles.jpg", vegetarian: true, prep: "18 min", spicy: "Medium"
  },
  {
    id: "f14", name: "Sesame Crunch Salad", restaurant: "Green Fork", category: "healthy",
    price: 219, oldPrice: null, rating: 4.5, badge: "Light & bright",
    description: "Fresh greens, cucumber, carrot, sesame crunch and ginger dressing.",
    image: "assets/images/food/salad.jpg", vegetarian: true, prep: "12 min", spicy: "Mild"
  },
  {
    id: "f15", name: "Blueberry Cheesecake", restaurant: "Sugar Theory", category: "dessert",
    price: 199, oldPrice: null, rating: 4.8, badge: "Sweet favourite",
    description: "Creamy baked cheesecake with a bright blueberry compote.",
    image: "assets/images/food/blueberry-cheesecake.jpg", vegetarian: true, prep: "10 min", spicy: "None"
  },
  {
    id: "f16", name: "Strawberry Thick Shake", restaurant: "Sugar Theory", category: "dessert",
    price: 149, oldPrice: null, rating: 4.6, badge: "Chilled treat",
    description: "A rich, chilled strawberry shake blended with creamy vanilla.",
    image: "assets/images/food/strawberry-shake.jpg", vegetarian: true, prep: "8 min", spicy: "None"
  },
  {
    id: "f17", name: "Roasted Garlic Pizza", restaurant: "The Pizza Atelier", category: "pizza",
    price: 329, oldPrice: 359, rating: 4.8, badge: "New favourite",
    description: "Slow-roasted garlic, mozzarella, sweet peppers and a crisp stone-baked base.",
    image: "assets/images/food/pizza.jpg", vegetarian: true, prep: "24 min", spicy: "Mild"
  },
  {
    id: "f18", name: "Peri Peri Paneer Burger", restaurant: "Burger Society", category: "burger",
    price: 229, oldPrice: null, rating: 4.6, badge: "A little heat",
    description: "Crisp paneer, peri peri mayo, lettuce and onions in a toasted bun.",
    image: "assets/images/food/peri-peri-paneer-burger.jpg", vegetarian: true, prep: "19 min", spicy: "Hot"
  },
  {
    id: "f19", name: "Dal Makhani & Butter Naan", restaurant: "Spice Route Kitchen", category: "indian",
    price: 279, oldPrice: null, rating: 4.7, badge: "Comfort classic",
    description: "Slow-simmered black lentils with cream, served with soft butter naan.",
    image: "assets/images/food/dal-naan.jpg", vegetarian: true, prep: "28 min", spicy: "Medium"
  },
  {
    id: "f20", name: "Crispy Sesame Tofu Bowl", restaurant: "Wok & Roll", category: "asian",
    price: 259, oldPrice: null, rating: 4.7, badge: "Plant powered",
    description: "Crispy tofu, steamed rice, pickled vegetables and a sesame-soy glaze.",
    image: "assets/images/food/sesame-tofu-bowl.jpg", vegetarian: true, prep: "17 min", spicy: "Mild"
  },
  {
    id: "f21", name: "Berry Breakfast Bowl", restaurant: "Green Fork", category: "healthy",
    price: 239, oldPrice: null, rating: 4.5, badge: "Fresh start",
    description: "Greek yoghurt, seasonal berries, granola, chia and a touch of honey.",
    image: "assets/images/food/breakfast-bowl.jpg", vegetarian: true, prep: "10 min", spicy: "None"
  },
  {
    id: "f22", name: "Classic Tiramisu Cup", restaurant: "Sugar Theory", category: "dessert",
    price: 189, oldPrice: null, rating: 4.8, badge: "Italian indulgence",
    description: "Coffee-soaked sponge, silky mascarpone cream and a cocoa finish.",
    image: "assets/images/food/tiramisu.jpg", vegetarian: true, prep: "8 min", spicy: "None"
  },
  {
    id: "f23", name: "Crispy Masala Dosa", restaurant: "Spice Route Kitchen", category: "indian",
    price: 199, oldPrice: 229, rating: 4.7, badge: "South Indian classic",
    description: "Golden rice-lentil crepe stuffed with spiced potato, served with coconut chutney and sambar.",
    image: "assets/images/food/masala-dosa.jpg", vegetarian: true, prep: "20 min", spicy: "Medium"
  },
  {
    id: "f24", name: "Tandoori Paneer Skewers", restaurant: "Spice Route Kitchen", category: "indian",
    price: 269, oldPrice: null, rating: 4.6, badge: "Grill favourite",
    description: "Charred paneer cubes marinated in tandoori spices with peppers and onions, fresh off the grill.",
    image: "assets/images/food/paneer-skewers.jpg", vegetarian: true, prep: "22 min", spicy: "Medium"
  }
];

