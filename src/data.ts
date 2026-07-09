import { CakeCategory, BusinessDetails } from "./types";
import weddingCakeImg from "./assets/images/regenerated_image_1783507941695.png";
import cheesecakeImg from "./assets/images/regenerated_image_1783576018940.png";

export const businessDetails: BusinessDetails = {
  phone: "9057270695",
  whatsappLink: "https://wa.me/919057270695?text=Hi%20Rajshree%2C%20I'd%20like%20to%20inquire%20about%20ordering%20a%20fresh%20eggless%20cake%20from%20Cakes%20n%20Creations!",
  instagram: "@cakes_n_creations18",
  instagramUrl: "https://www.instagram.com/cakes_n_creations18/",
  hours: "9:00 AM–12:00 PM & 2:00–8:00 PM",
  location: "Bari, Dholpur, Rajasthan",
  fullAddress: "Bari, Dholpur District, Rajasthan - 328021"
};

export const cakeCategories: CakeCategory[] = [
  {
    id: "birthday",
    name: "Birthday Cakes",
    price: "₹300 / 0.5 kg+",
    description: "Moist, beautifully layered, and freshly baked eggless cream & chocolate cakes customized to make your birthdays extra special.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop",
    popularFlavor: "Pineapple Bloom, Rich Black Forest, Chocolate Truffle",
    minOrder: "0.5 kg"
  },
  {
    id: "wedding",
    name: "Wedding & Anniversary Cakes",
    price: "₹800 / kg+",
    description: "Stately multi-tiered masterpieces matching your celebration theme, featuring delicate floral aesthetics and elegant styling.",
    image: weddingCakeImg,
    popularFlavor: "Red Velvet Cream Cheese, Royal Butterscotch",
    minOrder: "1.5 kg"
  },
  {
    id: "custom",
    name: "Custom Theme Cakes",
    price: "₹650 / kg+",
    description: "From playful cartoon characters and superhero designs to elegant semi-fondant works of edible art tailored perfectly to your dream.",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=800&auto=format&fit=crop",
    popularFlavor: "Belgium Chocolate Fudge, Vanilla Strawberry Twist",
    minOrder: "1.0 kg"
  },
  {
    id: "cupcakes",
    name: "Designer Cupcakes",
    price: "₹30 / pc+",
    description: "Fluffy, light, and perfectly frosted. Ideal for parties or self-indulgence, styled with elegant buttercream swirls and sprinkles.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=800&auto=format&fit=crop",
    popularFlavor: "Double Chocolate, Vanilla Buttercream, Oreo Crush",
    minOrder: "Pack of 6"
  },
  {
    id: "brownies",
    name: "Fudgy Chocolate Brownies",
    price: "₹60 / pc+",
    description: "Rich, intensely chocolatey brownies featuring a dense fudgy center, cracked top, and optional nut or caramel toppings.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop",
    popularFlavor: "Walnut Fudge, Triple Chocolate, Salted Caramel Drizzle",
    minOrder: "Pack of 4"
  },
  {
    id: "cheesecakes",
    name: "Gourmet Cheesecakes",
    price: "₹250 / 0.5 kg+",
    description: "Velvety smooth, melt-in-your-mouth cream cheesecakes with a crisp buttery biscuit crust, topped with fresh fruit compotes.",
    image: cheesecakeImg,
    popularFlavor: "Classic Blueberry, Mango Fusion, Lotus Biscoff",
    minOrder: "0.5 kg"
  }
];
