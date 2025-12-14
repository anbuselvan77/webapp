// Food images - using placeholders until proper images are added
const placeholderImage = "/placeholder.svg";

// Food images
import biryani from '@/assets/food/biryani.jpg';
import butterChicken from '@/assets/food/butter-chicken.jpg';
import butterBurger from '@/assets/food/butterburger.jpg';
import cappuccino from '@/assets/food/cappuccino.jpg';
import cheeseGarlicBread from '@/assets/food/CheeseGarlicBread.jpg';
import chickenShawaya from '@/assets/food/chicken shawaya.jpg';
import chickenBurger from '@/assets/food/chicken-burger.jpg';
import chicken65 from '@/assets/food/chicken65.jpg';
import chickenBiryani from '@/assets/food/chickenbiriyani.jpg';
import chickenMandhi from '@/assets/food/chickenmandhi.jpg';
import chocolateBrownie from '@/assets/food/chocolate-brownie.jpg';
import cocaCola from '@/assets/food/CocaCola.jpg';
import eggRice from '@/assets/food/eggrice.jpg';
import hakkaNoodles from '@/assets/food/hakka-noodles.jpg';
import jamun from '@/assets/food/jamun.jpg';
import margheritaPizza from '@/assets/food/margherita-pizza.jpg';
import margheritaPizzaAlt from '@/assets/food/margheritaPizza1.jpg';
import onionRings from '@/assets/food/Onionrings.jpg';
import paneerRice from '@/assets/food/pannerrice.jpg';
import pepperoniPizza from '@/assets/food/pepperoni-pizza.jpg';
import shawarma from '@/assets/food/shawarma.jpg';
import schezwanRice from '@/assets/food/shezwanrice.jpg';
import veggieSupreme from '@/assets/food/Veggie-Supreme.jpg';
import pp13 from '@/assets/food/pp13.jpg';



// Hotel / restaurant hero images
import pizzaPalace from '@/assets/hotels/pizza-palace.jpg.jpg';
import burgerHub from '@/assets/hotels/burger-hub.jpg.jpg';
import spiceGarden from '@/assets/hotels/spice-garden.jpg.jpg';
import dragonWok from '@/assets/hotels/dragon-wok.jpg.jpg';
import sweetTreats from '@/assets/hotels/sweet-treats.jpg.jpg';
import cafeMocha from '@/assets/hotels/cafe-mocha.jpg.jpg';
import h1 from '@/assets/hotels/h1.jpeg';
import h2 from '@/assets/hotels/h2.jpg';
import h3 from '@/assets/hotels/h3.jpeg';
import h4 from '@/assets/hotels/h4.jpeg';
import h5 from '@/assets/hotels/h5.jpeg';
import h6 from '@/assets/hotels/h6.jpeg';

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  cuisine: string;
  deliveryTime: string;
  phoneNumber: string;
  address: string;
  owner: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  restaurantId: string;
}

export const restaurants: Restaurant[] = [
  {
    id: "shawok",
    name: "shawok",
    image: h1,
    rating: 4.5,
    cuisine: "Italian, Pizza",
    deliveryTime: "25-30 min",
    phoneNumber: "8075561821",
    address: "Near Law Gate LPU, Maheru, Phagwara, Punjab 144411, India.",
    owner: "-"
  },
  {
    id: "Shaheen Restauran",
    name: "Shaheen Restaurant",
    image: h2,
    rating: 4.3,
    cuisine: "American, Burgers",
    deliveryTime: "20-25 min",
    phoneNumber: "9041905063",
    address: "Near Law Gate LPU, Maheru, Phagwara, Punjab 144411, India.",
    owner: "-"
  },
  {
    id: "Kerala Cusine Hut",
    name: "Kerala Cusine Hut",
    image: h3,
    rating: 4.6,
    cuisine: "Indian, North Indian",
    deliveryTime: "30-35 min",
    phoneNumber: "8558991081",
    address: "Near Law Gate LPU, Maheru, Phagwara, Punjab 144411, India.",
    owner: "-"
  },
  {
    id: "Majlis Restaurent & Cafe",
    name: " Majlis Restaurent & Cafe",
    image: h4,
    rating: 4.4,
    cuisine: "Chinese, Asian",
    deliveryTime: "25-30 min",
    phoneNumber: "8592020511",
    address: "Near Law Gate LPU, Maheru, Phagwara, Punjab 144411, India.",
    owner: "-"
  },
  {
    id: "Flame & Flavour",
    name: " Flame & Flavour",
    image: h5,
    rating: 4.7,
    cuisine: "Desserts, Bakery",
    deliveryTime: "15-20 min",
    phoneNumber: "7505334931",
    address: " Near Law Gate LPU, Maheru, Phagwara, Punjab 144411, India.",
    owner: "-"
  },
  {
    id: "The Urban Oven",
    name: "The Urban Oven",
    image: h6,
    rating: 4.2,
    cuisine: "Cafe, Beverages",
    deliveryTime: "15-20 min",
    phoneNumber: "9657200029",
    address: "Near Law Gate LPU, Maheru, Phagwara, Punjab 144411, India.",
    owner: "-"
  }
];

export const menuItems: MenuItem[] = [
  // 1. shawok (Pizza Palace items)

  {
    id: 'fd-1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with spiced chicken',
    price: 220,
    category: 'Biryani',
    image: biryani,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-2',
    name: 'Butter Chicken',
    description: 'Creamy tomato gravy with tender chicken pieces',
    price: 260,
    category: 'Curries',
    image: butterChicken,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-3',
    name: 'Butter Burger',
    description: 'Juicy burger with buttery toasted bun',
    price: 150,
    category: 'Burgers',
    image: butterBurger,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-4',
    name: 'Cappuccino',
    description: 'Hot coffee with rich foam',
    price: 90,
    category: 'Beverages',
    image: cappuccino,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-5',
    name: 'Cheese Garlic Bread',
    description: 'Toasted bread with garlic butter and cheese',
    price: 120,
    category: 'Sides',
    image: cheeseGarlicBread,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-6',
    name: 'Chicken Shawaya',
    description: 'Middle Eastern style grilled chicken',
    price: 240,
    category: 'Grill',
    image: chickenShawaya,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-7',
    name: 'Chicken Burger',
    description: 'Crispy chicken patty with fresh veggies',
    price: 170,
    category: 'Burgers',
    image: chickenBurger,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-8',
    name: 'Chicken 65',
    description: 'Spicy deep-fried chicken starter',
    price: 180,
    category: 'Starters',
    image: chicken65,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-9',
    name: 'Chicken Dum Biryani',
    description: 'Slow-cooked chicken biryani with rich spices',
    price: 240,
    category: 'Biryani',
    image: chickenBiryani,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-10',
    name: 'Chicken Mandhi',
    description: 'Traditional Arabian rice with roasted chicken',
    price: 280,
    category: 'Mandhi',
    image: chickenMandhi,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-11',
    name: 'Chocolate Brownie',
    description: 'Soft chocolate brownie dessert',
    price: 100,
    category: 'Desserts',
    image: chocolateBrownie,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-12',
    name: 'Coca Cola',
    description: 'Chilled soft drink',
    price: 50,
    category: 'Beverages',
    image: cocaCola,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-13',
    name: 'Egg Fried Rice',
    description: 'Wok tossed rice with eggs and spices',
    price: 140,
    category: 'Rice',
    image: eggRice,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-14',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with veggies',
    price: 150,
    category: 'Noodles',
    image: hakkaNoodles,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-15',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid sweet soaked in sugar syrup',
    price: 70,
    category: 'Desserts',
    image: jamun,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-16',
    name: 'Margherita Pizza',
    description: 'Classic pizza with mozzarella and tomato',
    price: 299,
    category: 'Pizzas',
    image: margheritaPizza,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-17',
    name: 'Margherita Pizza (Cheese Burst)',
    description: 'Extra cheese loaded pizza',
    price: 349,
    category: 'Pizzas',
    image: margheritaPizzaAlt,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-18',
    name: 'Onion Rings',
    description: 'Crispy fried onion rings',
    price: 110,
    category: 'Sides',
    image: onionRings,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-19',
    name: 'Paneer Fried Rice',
    description: 'Rice tossed with paneer and spices',
    price: 160,
    category: 'Rice',
    image: paneerRice,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-20',
    name: 'Pepperoni Pizza',
    description: 'Pepperoni and cheese loaded pizza',
    price: 399,
    category: 'Pizzas',
    image: pepperoniPizza,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-21',
    name: 'Chicken Shawarma',
    description: 'Juicy chicken wrapped with garlic sauce',
    price: 130,
    category: 'Shawarma',
    image: shawarma,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-22',
    name: 'Schezwan Fried Rice',
    description: 'Spicy schezwan-style fried rice',
    price: 150,
    category: 'Rice',
    image: schezwanRice,
    restaurantId: 'shawok'
  },
  {
    id: 'fd-23',
    name: 'Veggie Supreme Pizza',
    description: 'Loaded vegetable pizza',
    price: 349,
    category: 'Pizzas',
    image: veggieSupreme,
    restaurantId: 'shawok'
  },


  // 2. Shaheen Restaurant (Burger Hub items)
   {
    id: 'fd-1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with spiced chicken',
    price: 220,
    category: 'Biryani',
    image: biryani,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-2',
    name: 'Butter Chicken',
    description: 'Creamy tomato gravy with tender chicken pieces',
    price: 260,
    category: 'Curries',
    image: butterChicken,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-3',
    name: 'Butter Burger',
    description: 'Juicy burger with buttery toasted bun',
    price: 150,
    category: 'Burgers',
    image: butterBurger,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-4',
    name: 'Cappuccino',
    description: 'Hot coffee with rich foam',
    price: 90,
    category: 'Beverages',
    image: cappuccino,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-5',
    name: 'Cheese Garlic Bread',
    description: 'Toasted bread with garlic butter and cheese',
    price: 120,
    category: 'Sides',
    image: cheeseGarlicBread,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-6',
    name: 'Chicken Shawaya',
    description: 'Middle Eastern style grilled chicken',
    price: 240,
    category: 'Grill',
    image: chickenShawaya,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-7',
    name: 'Chicken Burger',
    description: 'Crispy chicken patty with fresh veggies',
    price: 170,
    category: 'Burgers',
    image: chickenBurger,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-8',
    name: 'Chicken 65',
    description: 'Spicy deep-fried chicken starter',
    price: 180,
    category: 'Starters',
    image: chicken65,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-9',
    name: 'Chicken Dum Biryani',
    description: 'Slow-cooked chicken biryani with rich spices',
    price: 240,
    category: 'Biryani',
    image: chickenBiryani,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-10',
    name: 'Chicken Mandhi',
    description: 'Traditional Arabian rice with roasted chicken',
    price: 280,
    category: 'Mandhi',
    image: chickenMandhi,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-11',
    name: 'Chocolate Brownie',
    description: 'Soft chocolate brownie dessert',
    price: 100,
    category: 'Desserts',
    image: chocolateBrownie,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-12',
    name: 'Coca Cola',
    description: 'Chilled soft drink',
    price: 50,
    category: 'Beverages',
    image: cocaCola,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-13',
    name: 'Egg Fried Rice',
    description: 'Wok tossed rice with eggs and spices',
    price: 140,
    category: 'Rice',
    image: eggRice,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-14',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with veggies',
    price: 150,
    category: 'Noodles',
    image: hakkaNoodles,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-15',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid sweet soaked in sugar syrup',
    price: 70,
    category: 'Desserts',
    image: jamun,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-16',
    name: 'Margherita Pizza',
    description: 'Classic pizza with mozzarella and tomato',
    price: 299,
    category: 'Pizzas',
    image: margheritaPizza,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-17',
    name: 'Margherita Pizza (Cheese Burst)',
    description: 'Extra cheese loaded pizza',
    price: 349,
    category: 'Pizzas',
    image: margheritaPizzaAlt,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-18',
    name: 'Onion Rings',
    description: 'Crispy fried onion rings',
    price: 110,
    category: 'Sides',
    image: onionRings,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-19',
    name: 'Paneer Fried Rice',
    description: 'Rice tossed with paneer and spices',
    price: 160,
    category: 'Rice',
    image: paneerRice,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-20',
    name: 'Pepperoni Pizza',
    description: 'Pepperoni and cheese loaded pizza',
    price: 399,
    category: 'Pizzas',
    image: pepperoniPizza,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-21',
    name: 'Chicken Shawarma',
    description: 'Juicy chicken wrapped with garlic sauce',
    price: 130,
    category: 'Shawarma',
    image: shawarma,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-22',
    name: 'Schezwan Fried Rice',
    description: 'Spicy schezwan-style fried rice',
    price: 150,
    category: 'Rice',
    image: schezwanRice,
    restaurantId: 'Shaheen Restauran'
  },
  {
    id: 'fd-23',
    name: 'Veggie Supreme Pizza',
    description: 'Loaded vegetable pizza',
    price: 349,
    category: 'Pizzas',
    image: veggieSupreme,
    restaurantId: 'Shaheen Restauran'
  },


  // 3. Kerala Cusine Hut (Spice Garden items)
   {
    id: 'fd-1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with spiced chicken',
    price: 220,
    category: 'Biryani',
    image: biryani,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-2',
    name: 'Butter Chicken',
    description: 'Creamy tomato gravy with tender chicken pieces',
    price: 260,
    category: 'Curries',
    image: butterChicken,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-3',
    name: 'Butter Burger',
    description: 'Juicy burger with buttery toasted bun',
    price: 150,
    category: 'Burgers',
    image: butterBurger,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-4',
    name: 'Cappuccino',
    description: 'Hot coffee with rich foam',
    price: 90,
    category: 'Beverages',
    image: cappuccino,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-5',
    name: 'Cheese Garlic Bread',
    description: 'Toasted bread with garlic butter and cheese',
    price: 120,
    category: 'Sides',
    image: cheeseGarlicBread,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-6',
    name: 'Chicken Shawaya',
    description: 'Middle Eastern style grilled chicken',
    price: 240,
    category: 'Grill',
    image: chickenShawaya,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-7',
    name: 'Chicken Burger',
    description: 'Crispy chicken patty with fresh veggies',
    price: 170,
    category: 'Burgers',
    image: chickenBurger,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-8',
    name: 'Chicken 65',
    description: 'Spicy deep-fried chicken starter',
    price: 180,
    category: 'Starters',
    image: chicken65,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-9',
    name: 'Chicken Dum Biryani',
    description: 'Slow-cooked chicken biryani with rich spices',
    price: 240,
    category: 'Biryani',
    image: chickenBiryani,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-10',
    name: 'Chicken Mandhi',
    description: 'Traditional Arabian rice with roasted chicken',
    price: 280,
    category: 'Mandhi',
    image: chickenMandhi,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-11',
    name: 'Chocolate Brownie',
    description: 'Soft chocolate brownie dessert',
    price: 100,
    category: 'Desserts',
    image: chocolateBrownie,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-12',
    name: 'Coca Cola',
    description: 'Chilled soft drink',
    price: 50,
    category: 'Beverages',
    image: cocaCola,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-13',
    name: 'Egg Fried Rice',
    description: 'Wok tossed rice with eggs and spices',
    price: 140,
    category: 'Rice',
    image: eggRice,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-14',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with veggies',
    price: 150,
    category: 'Noodles',
    image: hakkaNoodles,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-15',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid sweet soaked in sugar syrup',
    price: 70,
    category: 'Desserts',
    image: jamun,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-16',
    name: 'Margherita Pizza',
    description: 'Classic pizza with mozzarella and tomato',
    price: 299,
    category: 'Pizzas',
    image: margheritaPizza,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-17',
    name: 'Margherita Pizza (Cheese Burst)',
    description: 'Extra cheese loaded pizza',
    price: 349,
    category: 'Pizzas',
    image: margheritaPizzaAlt,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-18',
    name: 'Onion Rings',
    description: 'Crispy fried onion rings',
    price: 110,
    category: 'Sides',
    image: onionRings,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-19',
    name: 'Paneer Fried Rice',
    description: 'Rice tossed with paneer and spices',
    price: 160,
    category: 'Rice',
    image: paneerRice,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-20',
    name: 'Pepperoni Pizza',
    description: 'Pepperoni and cheese loaded pizza',
    price: 399,
    category: 'Pizzas',
    image: pepperoniPizza,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-21',
    name: 'Chicken Shawarma',
    description: 'Juicy chicken wrapped with garlic sauce',
    price: 130,
    category: 'Shawarma',
    image: shawarma,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-22',
    name: 'Schezwan Fried Rice',
    description: 'Spicy schezwan-style fried rice',
    price: 150,
    category: 'Rice',
    image: schezwanRice,
    restaurantId: 'Kerala Cusine Hut'
  },
  {
    id: 'fd-23',
    name: 'Veggie Supreme Pizza',
    description: 'Loaded vegetable pizza',
    price: 349,
    category: 'Pizzas',
    image: veggieSupreme,
    restaurantId: 'Kerala Cusine Hut'
  },


  // 4. Majlis Restaurent & Cafe (Dragon Wok items)
   {
    id: 'fd-1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with spiced chicken',
    price: 220,
    category: 'Biryani',
    image: biryani,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-2',
    name: 'Butter Chicken',
    description: 'Creamy tomato gravy with tender chicken pieces',
    price: 260,
    category: 'Curries',
    image: butterChicken,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-3',
    name: 'Butter Burger',
    description: 'Juicy burger with buttery toasted bun',
    price: 150,
    category: 'Burgers',
    image: butterBurger,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-4',
    name: 'Cappuccino',
    description: 'Hot coffee with rich foam',
    price: 90,
    category: 'Beverages',
    image: cappuccino,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-5',
    name: 'Cheese Garlic Bread',
    description: 'Toasted bread with garlic butter and cheese',
    price: 120,
    category: 'Sides',
    image: cheeseGarlicBread,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-6',
    name: 'Chicken Shawaya',
    description: 'Middle Eastern style grilled chicken',
    price: 240,
    category: 'Grill',
    image: chickenShawaya,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-7',
    name: 'Chicken Burger',
    description: 'Crispy chicken patty with fresh veggies',
    price: 170,
    category: 'Burgers',
    image: chickenBurger,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-8',
    name: 'Chicken 65',
    description: 'Spicy deep-fried chicken starter',
    price: 180,
    category: 'Starters',
    image: chicken65,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-9',
    name: 'Chicken Dum Biryani',
    description: 'Slow-cooked chicken biryani with rich spices',
    price: 240,
    category: 'Biryani',
    image: chickenBiryani,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-10',
    name: 'Chicken Mandhi',
    description: 'Traditional Arabian rice with roasted chicken',
    price: 280,
    category: 'Mandhi',
    image: chickenMandhi,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-11',
    name: 'Chocolate Brownie',
    description: 'Soft chocolate brownie dessert',
    price: 100,
    category: 'Desserts',
    image: chocolateBrownie,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-12',
    name: 'Coca Cola',
    description: 'Chilled soft drink',
    price: 50,
    category: 'Beverages',
    image: cocaCola,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-13',
    name: 'Egg Fried Rice',
    description: 'Wok tossed rice with eggs and spices',
    price: 140,
    category: 'Rice',
    image: eggRice,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-14',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with veggies',
    price: 150,
    category: 'Noodles',
    image: hakkaNoodles,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-15',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid sweet soaked in sugar syrup',
    price: 70,
    category: 'Desserts',
    image: jamun,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-16',
    name: 'Margherita Pizza',
    description: 'Classic pizza with mozzarella and tomato',
    price: 299,
    category: 'Pizzas',
    image: margheritaPizza,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-17',
    name: 'Margherita Pizza (Cheese Burst)',
    description: 'Extra cheese loaded pizza',
    price: 349,
    category: 'Pizzas',
    image: margheritaPizzaAlt,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-18',
    name: 'Onion Rings',
    description: 'Crispy fried onion rings',
    price: 110,
    category: 'Sides',
    image: onionRings,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-19',
    name: 'Paneer Fried Rice',
    description: 'Rice tossed with paneer and spices',
    price: 160,
    category: 'Rice',
    image: paneerRice,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-20',
    name: 'Pepperoni Pizza',
    description: 'Pepperoni and cheese loaded pizza',
    price: 399,
    category: 'Pizzas',
    image: pepperoniPizza,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-21',
    name: 'Chicken Shawarma',
    description: 'Juicy chicken wrapped with garlic sauce',
    price: 130,
    category: 'Shawarma',
    image: shawarma,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-22',
    name: 'Schezwan Fried Rice',
    description: 'Spicy schezwan-style fried rice',
    price: 150,
    category: 'Rice',
    image: schezwanRice,
    restaurantId: 'Majlis Restaurent & Cafe'
  },
  {
    id: 'fd-23',
    name: 'Veggie Supreme Pizza',
    description: 'Loaded vegetable pizza',
    price: 349,
    category: 'Pizzas',
    image: veggieSupreme,
    restaurantId: 'Majlis Restaurent & Cafe'
  },


  // 5. Flame & Flavour (Sweet Treats items)
  {
    id: 'fd-1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with spiced chicken',
    price: 220,
    category: 'Biryani',
    image: biryani,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-2',
    name: 'Butter Chicken',
    description: 'Creamy tomato gravy with tender chicken pieces',
    price: 260,
    category: 'Curries',
    image: butterChicken,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-3',
    name: 'Butter Burger',
    description: 'Juicy burger with buttery toasted bun',
    price: 150,
    category: 'Burgers',
    image: butterBurger,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-4',
    name: 'Cappuccino',
    description: 'Hot coffee with rich foam',
    price: 90,
    category: 'Beverages',
    image: cappuccino,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-5',
    name: 'Cheese Garlic Bread',
    description: 'Toasted bread with garlic butter and cheese',
    price: 120,
    category: 'Sides',
    image: cheeseGarlicBread,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-6',
    name: 'Chicken Shawaya',
    description: 'Middle Eastern style grilled chicken',
    price: 240,
    category: 'Grill',
    image: chickenShawaya,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-7',
    name: 'Chicken Burger',
    description: 'Crispy chicken patty with fresh veggies',
    price: 170,
    category: 'Burgers',
    image: chickenBurger,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-8',
    name: 'Chicken 65',
    description: 'Spicy deep-fried chicken starter',
    price: 180,
    category: 'Starters',
    image: chicken65,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-9',
    name: 'Chicken Dum Biryani',
    description: 'Slow-cooked chicken biryani with rich spices',
    price: 240,
    category: 'Biryani',
    image: chickenBiryani,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-10',
    name: 'Chicken Mandhi',
    description: 'Traditional Arabian rice with roasted chicken',
    price: 280,
    category: 'Mandhi',
    image: chickenMandhi,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-11',
    name: 'Chocolate Brownie',
    description: 'Soft chocolate brownie dessert',
    price: 100,
    category: 'Desserts',
    image: chocolateBrownie,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-12',
    name: 'Coca Cola',
    description: 'Chilled soft drink',
    price: 50,
    category: 'Beverages',
    image: cocaCola,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-13',
    name: 'Egg Fried Rice',
    description: 'Wok tossed rice with eggs and spices',
    price: 140,
    category: 'Rice',
    image: eggRice,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-14',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with veggies',
    price: 150,
    category: 'Noodles',
    image: hakkaNoodles,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-15',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid sweet soaked in sugar syrup',
    price: 70,
    category: 'Desserts',
    image: jamun,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-16',
    name: 'Margherita Pizza',
    description: 'Classic pizza with mozzarella and tomato',
    price: 299,
    category: 'Pizzas',
    image: margheritaPizza,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-17',
    name: 'Margherita Pizza (Cheese Burst)',
    description: 'Extra cheese loaded pizza',
    price: 349,
    category: 'Pizzas',
    image: margheritaPizzaAlt,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-18',
    name: 'Onion Rings',
    description: 'Crispy fried onion rings',
    price: 110,
    category: 'Sides',
    image: onionRings,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-19',
    name: 'Paneer Fried Rice',
    description: 'Rice tossed with paneer and spices',
    price: 160,
    category: 'Rice',
    image: paneerRice,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-20',
    name: 'Pepperoni Pizza',
    description: 'Pepperoni and cheese loaded pizza',
    price: 399,
    category: 'Pizzas',
    image: pepperoniPizza,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-21',
    name: 'Chicken Shawarma',
    description: 'Juicy chicken wrapped with garlic sauce',
    price: 130,
    category: 'Shawarma',
    image: shawarma,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-22',
    name: 'Schezwan Fried Rice',
    description: 'Spicy schezwan-style fried rice',
    price: 150,
    category: 'Rice',
    image: schezwanRice,
    restaurantId: 'Flame & Flavour'
  },
  {
    id: 'fd-23',
    name: 'Veggie Supreme Pizza',
    description: 'Loaded vegetable pizza',
    price: 349,
    category: 'Pizzas',
    image: veggieSupreme,
    restaurantId: 'Flame & Flavour'
  },


  // 6. The Urban Oven (Cafe Mocha items)
   {
    id: 'fd-1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with spiced chicken',
    price: 220,
    category: 'Biryani',
    image: biryani,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-2',
    name: 'Butter Chicken',
    description: 'Creamy tomato gravy with tender chicken pieces',
    price: 260,
    category: 'Curries',
    image: butterChicken,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-3',
    name: 'Butter Burger',
    description: 'Juicy burger with buttery toasted bun',
    price: 150,
    category: 'Burgers',
    image: butterBurger,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-4',
    name: 'Cappuccino',
    description: 'Hot coffee with rich foam',
    price: 90,
    category: 'Beverages',
    image: cappuccino,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-5',
    name: 'Cheese Garlic Bread',
    description: 'Toasted bread with garlic butter and cheese',
    price: 120,
    category: 'Sides',
    image: cheeseGarlicBread,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-6',
    name: 'Chicken Shawaya',
    description: 'Middle Eastern style grilled chicken',
    price: 240,
    category: 'Grill',
    image: chickenShawaya,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-7',
    name: 'Chicken Burger',
    description: 'Crispy chicken patty with fresh veggies',
    price: 170,
    category: 'Burgers',
    image: chickenBurger,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-8',
    name: 'Chicken 65',
    description: 'Spicy deep-fried chicken starter',
    price: 180,
    category: 'Starters',
    image: chicken65,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-9',
    name: 'Chicken Dum Biryani',
    description: 'Slow-cooked chicken biryani with rich spices',
    price: 240,
    category: 'Biryani',
    image: chickenBiryani,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-10',
    name: 'Chicken Mandhi',
    description: 'Traditional Arabian rice with roasted chicken',
    price: 280,
    category: 'Mandhi',
    image: chickenMandhi,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-11',
    name: 'Chocolate Brownie',
    description: 'Soft chocolate brownie dessert',
    price: 100,
    category: 'Desserts',
    image: chocolateBrownie,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-12',
    name: 'Coca Cola',
    description: 'Chilled soft drink',
    price: 50,
    category: 'Beverages',
    image: cocaCola,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-13',
    name: 'Egg Fried Rice',
    description: 'Wok tossed rice with eggs and spices',
    price: 140,
    category: 'Rice',
    image: eggRice,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-14',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with veggies',
    price: 150,
    category: 'Noodles',
    image: hakkaNoodles,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-15',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid sweet soaked in sugar syrup',
    price: 70,
    category: 'Desserts',
    image: jamun,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-16',
    name: 'Margherita Pizza',
    description: 'Classic pizza with mozzarella and tomato',
    price: 299,
    category: 'Pizzas',
    image: margheritaPizza,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-17',
    name: 'Margherita Pizza (Cheese Burst)',
    description: 'Extra cheese loaded pizza',
    price: 349,
    category: 'Pizzas',
    image: margheritaPizzaAlt,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-18',
    name: 'Onion Rings',
    description: 'Crispy fried onion rings',
    price: 110,
    category: 'Sides',
    image: onionRings,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-19',
    name: 'Paneer Fried Rice',
    description: 'Rice tossed with paneer and spices',
    price: 160,
    category: 'Rice',
    image: paneerRice,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-20',
    name: 'Pepperoni Pizza',
    description: 'Pepperoni and cheese loaded pizza',
    price: 399,
    category: 'Pizzas',
    image: pepperoniPizza,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-21',
    name: 'Chicken Shawarma',
    description: 'Juicy chicken wrapped with garlic sauce',
    price: 130,
    category: 'Shawarma',
    image: shawarma,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-22',
    name: 'Schezwan Fried Rice',
    description: 'Spicy schezwan-style fried rice',
    price: 150,
    category: 'Rice',
    image: schezwanRice,
    restaurantId: 'The Urban Oven'
  },
  {
    id: 'fd-23',
    name: 'Veggie Supreme Pizza',
    description: 'Loaded vegetable pizza',
    price: 349,
    category: 'Pizzas',
    image: veggieSupreme,
    restaurantId: 'The Urban Oven'
  }

];

export const getRestaurantById = (id: string): Restaurant | undefined => {
  return restaurants.find(r => r.id === id);
};

export const getMenuByRestaurant = (restaurantId: string): MenuItem[] => {
  return menuItems.filter(item => item.restaurantId === restaurantId);
};

export const getCategoriesByRestaurant = (restaurantId: string): string[] => {
  const items = getMenuByRestaurant(restaurantId);
  const categories = [...new Set(items.map(item => item.category))];
  return ['All', ...categories];
};
