import { z } from 'zod';
import type { Dish } from '@globetales/database';

const text = z.string().trim().min(1);
const evidence = z.object({
  sourceUrl: z.url({ protocol: /^https$/ }),
  reviewedAt: z.iso.date(),
  verificationStatus: z.literal('VERIFIED'),
});
export const profileSchema = z.strictObject({
  localName: text.optional(),
  origin: text.optional(),
  significance: text.optional(),
  ingredients: z.array(text).default([]),
  dietary: text.optional(),
  allergens: evidence.extend({ text }).optional(),
  price: evidence
    .extend({
      citySlug: z.string().regex(/^[a-z0-9-]+$/),
      amountMinor: z.number().int().positive().max(2147483647),
      currencyCode: z.string().regex(/^[A-Z]{3}$/),
    })
    .optional(),
  verificationStatus: z.literal('DEMONSTRATION'),
});

// Editorial examples are only attached to demonstration dishes. No safety or price evidence is seeded.
const samples: Record<string, z.output<typeof profileSchema>> = {};
for (const [slug, localName, origin, significance, ingredients, dietary] of [
  [
    'ramen',
    'ラーメン',
    'Japan · Chinese noodle influences',
    'A counter seat offers a close look at the rhythm of a noodle shop, from draining noodles to finishing the bowl.',
    'Wheat noodles,broth,spring onions,seasoning',
    'Broth and toppings vary. Ask about the stock and sauces.',
  ],
  [
    'soba',
    'そば',
    'Japan',
    'A chilled serving puts the texture of the noodles at the centre of the meal.',
    'Buckwheat flour,water,dipping sauce',
    'Flours and dipping sauces vary by kitchen.',
  ],
  [
    'sushi',
    '寿司',
    'Japan',
    'A shared platter invites diners to compare different toppings and preparations.',
    'Seasoned rice,seaweed,assorted toppings',
    'Ask about fillings, sauces and how each piece is prepared.',
  ],
  [
    'kaiseki',
    '懐石',
    'Japan',
    'A sequence of small courses highlights seasonality and the choice of serving vessels.',
    'Seasonal produce,rice,stock',
    'Menus change with the season.',
  ],
  [
    'yakitori',
    '焼き鳥',
    'Japan',
    'A counter grill turns the timing of each skewer into part of the meal.',
    'Chicken,salt,seasoning',
    'Ask about glazes and shared grills.',
  ],
  [
    'udon',
    'うどん',
    'Japan',
    'Thick noodles can be the starting point for a simple lunch.',
    'Wheat flour,water,salt',
    'Check the stock and toppings.',
  ],
  [
    'tempura',
    '天ぷら',
    'Japan',
    'Small batches bring different vegetables and seafood to the table.',
    'Batter,vegetables,oil',
    'Ask about batter and shared frying oil.',
  ],
  [
    'onigiri',
    'おにぎり',
    'Japan',
    'A hand-shaped portion of rice lends itself to a packed lunch.',
    'Rice,seaweed,fillings',
    'Check each filling individually.',
  ],
  [
    'okonomiyaki',
    'お好み焼き',
    'Japan',
    'A shared griddle makes cooking part of the gathering.',
    'Cabbage,batter,sauce',
    'Toppings and sauces vary.',
  ],
  [
    'mochi',
    '餅',
    'Japan',
    'A rice cake can feature in both celebratory meals and everyday sweets.',
    'Glutinous rice,water',
    'Fillings vary.',
  ],
  [
    'masala-dosa',
    'ಮಸಾಲೆ ದೋಸೆ',
    'Southern India',
    'A crisp folded dosa makes a contrast with the soft filling and accompanying chutneys.',
    'Rice,black gram,potatoes,spices',
    'Ask about cooking fats and chutneys.',
  ],
  [
    'carbonara',
    'Spaghetti alla carbonara',
    'Rome, Italy',
    'This pasta dish offers a starting point for exploring Roman cooking and the technique of coating noodles with sauce.',
    'Pasta,egg,cheese,guanciale,black pepper',
    'Recipes differ. Confirm the pasta and sauce ingredients.',
  ],
  [
    'pizza-margherita',
    'Pizza Margherita',
    'Naples, Italy',
    'A simple topping draws attention to the dough and the work of the pizzaiolo.',
    'Dough,tomato,mozzarella,basil',
    'Ask about dough, cheese and the preparation surface.',
  ],
  [
    'xiaolongbao',
    '小笼包',
    'Eastern China',
    'Sharing a steamer of dumplings brings the meal to the middle of the table.',
    'Dumpling wrappers,stock,seasoned filling',
    'Ask about stock and fillings.',
  ],
] as const) {
  samples[slug] = profileSchema.parse({
    localName,
    origin,
    significance,
    ingredients: ingredients.split(','),
    dietary,
    verificationStatus: 'DEMONSTRATION',
  });
}
export function dishProfile(row: Pick<Dish, 'slug' | 'verificationStatus'>) {
  return row.verificationStatus === 'DEMONSTRATION' && Object.hasOwn(samples, row.slug)
    ? samples[row.slug]
    : null;
}
