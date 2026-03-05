import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Cheeseburger',
    price: 8.99,
    category: 'Burgers',
    image: '🍔',
    ingredients: ['Bun', 'Patty', 'Cheese', 'Lettuce', 'Tomato', 'Onions', 'Pickles']
  },
  {
    id: '2',
    name: 'Bacon Burger',
    price: 10.99,
    category: 'Burgers',
    image: '🍔',
    ingredients: ['Bun', 'Patty', 'Cheese', 'Bacon', 'Lettuce', 'Tomato', 'Onions']
  },
  {
    id: '3',
    name: 'Double Burger',
    price: 11.99,
    category: 'Burgers',
    image: '🍔',
    ingredients: ['Bun', 'Patty', 'Patty', 'Cheese', 'Lettuce', 'Tomato', 'Onions']
  },
  {
    id: '4',
    name: 'Chicken Sandwich',
    price: 7.99,
    category: 'Chicken',
    image: '🍗',
    ingredients: ['Bun', 'Chicken', 'Lettuce', 'Tomato', 'Mayo']
  },
  {
    id: '5',
    name: 'Crispy Chicken',
    price: 8.99,
    category: 'Chicken',
    image: '🍗',
    ingredients: ['Bun', 'Crispy Chicken', 'Pickles', 'Mayo']
  },
  {
    id: '6',
    name: 'Grilled Chicken',
    price: 8.99,
    category: 'Chicken',
    image: '🍗',
    ingredients: ['Bun', 'Grilled Chicken', 'Lettuce', 'Tomato', 'Onions']
  },
  {
    id: '7',
    name: 'French Fries',
    price: 3.49,
    category: 'Sides',
    image: '🍟',
    ingredients: ['Potatoes', 'Salt']
  },
  {
    id: '8',
    name: 'Chicken Nuggets',
    price: 5.99,
    category: 'Sides',
    image: '🍗',
    ingredients: ['Chicken Nuggets']
  },
  {
    id: '9',
    name: 'Combo Meal',
    price: 12.99,
    category: 'Combos',
    image: '🍔',
    ingredients: ['Burger', 'Fries', 'Drink']
  },
  {
    id: '10',
    name: 'Chicken Combo',
    price: 11.99,
    category: 'Combos',
    image: '🍗',
    ingredients: ['Chicken Sandwich', 'Fries', 'Drink']
  },
  {
    id: '11',
    name: 'Soft Drink',
    price: 2.49,
    category: 'Drinks',
    image: '🥤',
    ingredients: ['Beverage']
  },
  {
    id: '12',
    name: 'Milkshake',
    price: 4.99,
    category: 'Drinks',
    image: '🥛',
    ingredients: ['Milkshake']
  }
];

export const categories = ['Burgers', 'Chicken', 'Sides', 'Combos', 'Drinks'];
