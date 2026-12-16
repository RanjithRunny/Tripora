import { PrismaClient } from '@prisma/client';

process.env.DATABASE_URL ??= 'file:../../../data/globetales.db';
const prisma = new PrismaClient();

async function main() {
  const countryCount = await prisma.country.count();
  const japan = await prisma.country.findUnique({
    where: { slug: 'japan' },
    include: {
      cities: {
        include: { _count: { select: { dishes: true, climates: true, budgets: true } } },
      },
    },
  });

  if (countryCount !== 11) throw new Error(`Expected 11 countries, found ${countryCount}`);
  if (
    !japan ||
    japan.cities.length < 10 ||
    japan.cities.some(
      ({ slug, _count }) =>
        _count.dishes < 10 ||
        (['kyoto', 'tokyo'].includes(slug) && (_count.climates < 3 || !_count.budgets)),
    )
  )
    throw new Error('Representative Japan dataset is incomplete');

  const guides = await prisma.country.findMany({
    select: { cities: { select: { _count: { select: { dishes: true } } } } },
  });
  if (
    guides.some((c) => c.cities.length !== 10 || c.cities.some((city) => city._count.dishes !== 10))
  )
    throw new Error('Incomplete country or city menu');
  const demonstrations = await prisma.country.count({
    where: {
      verificationStatus: 'DEMONSTRATION',
      source: { slug: 'globetales-demonstration', verificationStatus: 'DEMONSTRATION' },
    },
  });

  if (demonstrations !== 11) throw new Error('Expected 11 sourced demonstration countries');
  console.log(
    JSON.stringify(
      {
        countryCount,
        cityCount: await prisma.city.count(),
        menuLinks: await prisma.cityDish.count(),
        uniqueDishes: await prisma.dish.count(),
        cityStatus: await prisma.city.groupBy({ by: ['verificationStatus'], _count: true }),
        dishStatus: await prisma.dish.groupBy({ by: ['verificationStatus'], _count: true }),
        japanCities: japan.cities.length,
        demonstrationCountries: demonstrations,
      },
      null,
      2,
    ),
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
