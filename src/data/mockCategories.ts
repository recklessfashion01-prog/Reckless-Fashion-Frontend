import { Category } from '../types/product';

export const mockCategories: Category[] = [
  {
    id: 'cat-tshirts',
    name: 'T-SHIRTS',
    slug: 't-shirts',
    description: 'Heavyweight 320 GSM boxy cuts with drop shoulders and raw distress details.',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80',
    itemCount: 8,
    isActive: true,
  },
  {
    id: 'cat-hoodies',
    name: 'HOODIES',
    slug: 'hoodies',
    description: '450 GSM French Terry oversized fleece hoodies with custom raw wash and metal hardware.',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80',
    itemCount: 6,
    isActive: true,
  },
  {
    id: 'cat-pants',
    name: 'PANTS',
    slug: 'pants',
    description: 'Heavy tactical multi-pocket cargo pants and wide-leg heavyweight denim.',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80',
    itemCount: 5,
    isActive: true,
  },
  {
    id: 'cat-jackets',
    name: 'JACKETS',
    slug: 'jackets',
    description: 'Reversible MA-1 bombers, heavyweight workwear canvas jackets and leather varsity pieces.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80',
    itemCount: 4,
    isActive: true,
  },
  {
    id: 'cat-accessories',
    name: 'ACCESSORIES',
    slug: 'accessories',
    description: '925 silver chains, distressed balaclavas, structural caps and tactical sling bags.',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80',
    itemCount: 7,
    isActive: true,
  },
];
