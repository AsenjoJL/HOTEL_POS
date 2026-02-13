import type { Category, MenuItem } from './types.ts'

export const categories: Category[] = [
  { id: 'meals', name: 'Meals' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'snacks', name: 'Snacks' },
  { id: 'spa', name: 'Spa' },
]

export const menuItems: MenuItem[] = [
  { id: 'm1', name: 'Grilled Salmon', price: 680, categoryId: 'meals' },
  { id: 'm2', name: 'Beef Tapa Rice Bowl', price: 420, categoryId: 'meals' },
  { id: 'm3', name: 'bacon/sausage', price: 320, categoryId: 'meals'},
  { id: 'm4', name: 'pasta with meat sauce', price: 350, categoryId: 'meals'},
  { id: 'm5', name: 'Crispy fried chicken with rice/fries', price: 420, categoryId: 'meals'},
  { id: 'm6', name: 'Vegan Buddha Bowl', price: 390, categoryId: 'meals' },


  { id: 'd1', name: 'House Blend Coffee', price: 160, categoryId: 'drinks' },
  { id: 'd2', name: 'Calamansi Cooler', price: 140, categoryId: 'drinks' },
  { id: 'd3', name: 'Craft Lager', price: 210, categoryId: 'drinks' },
  { id: 'd4', name: 'Ice Coffee', price: 150, categoryId: 'drinks'},
  { id: 'd5', name: 'Margarita', price: 500, categoryId: 'drinks'},
  { id: 'd6', name: 'Whiskey Sour', price: 600, categoryId: 'drinks'},
  { id: 'd7', name: 'Mojito', price: 650, categoryId: 'drinks'},
  { id: 'd8', name: 'Martini', price: 700, categoryId: 'drinks'},
  { id: 'd9', name: 'Manhattan', price: 750, categoryId: 'drinks'},


  { id: 's1', name: 'Truffle Fries', price: 260, categoryId: 'snacks' },
  { id: 's2', name: 'Club Sandwich', price: 320, categoryId: 'snacks' },
  { id: 's3', name: 'Gourmet Popcorn Trio', price: 360, categoryId: 'snacks'},
  { id: 's4', name: 'Dried fruit and Cheese Platter', price: 380, categoryId: 'snacks'},
  { id: 's5', name: 'Mini Pretzels with Artisanal Mustard', price: 340, categoryId: 'snacks'},
  { id: 's6', name: 'Savory Mini Scene Scone Assortment', price: 390, categoryId: 'snacks'},


  { id: 'sp1', name: 'Signature Massage', price: 1500, categoryId: 'spa' },
  { id: 'sp2', name: 'Thai Massage', price: 1000, categoryId: 'spa'},
  { id: 'sp3', name: 'Sweddish Massage', price: 1300, categoryId: 'spa'},
  { id: 'sp4', name: 'Foot Massage', price: 1200, categoryId: 'spa'},
  { id: 'sp5', name: 'Hot Stone Massage', price: 1800, categoryId: 'spa'},
  { id: 'sp6', name: 'Ventosa Cupping Massage Theraphy', price: 2000, categoryId: 'spa'}
]

