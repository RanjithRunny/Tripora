import { z } from 'zod';
import type { Prisma } from '@prisma/client';

// Unreviewed layout fixtures only. City order and menus are illustrative.
const samples = z
  .array(z.tuple([z.string(), z.string(), z.string()]))
  .length(11)
  .parse([
    [
      'japan',
      'Kyoto:Fushimi Inari|Tokyo:Ueno Park|Osaka:Dotonbori|Nara:Nara Park|Hiroshima:Peace Memorial Park|Sapporo:Odori Park|Kanazawa:Kenrokuen|Kobe:Harborland|Yokohama:Minato Mirai|Fukuoka:Ohori Park',
      'Ramen|Kaiseki|Yakitori|Soba|Udon|Tempura|Okonomiyaki|Onigiri|Sushi|Mochi',
    ],
    [
      'india',
      'Jaipur:Hawa Mahal|Varanasi:Assi Ghat|Delhi:Red Fort|Mumbai:Marine Drive|Agra:Taj Mahal|Kochi:Fort Kochi|Kolkata:Victoria Memorial|Chennai:Marina Beach|Hyderabad:Charminar|Udaipur:Lake Pichola',
      'Masala Dosa|Chole Bhature|Biryani|Idli|Samosa|Dal Makhani|Pav Bhaji|Paneer Tikka|Aloo Paratha|Jalebi',
    ],
    [
      'china',
      'Beijing:Summer Palace|Shanghai:The Bund|Chengdu:People’s Park|Xian:City Wall|Hangzhou:West Lake|Suzhou:Humble Administrator’s Garden|Guangzhou:Canton Tower|Guilin:Elephant Trunk Hill|Shenzhen:Lianhuashan Park|Nanjing:Xuanwu Lake',
      'Xiaolongbao|Mapo Tofu|Peking Duck|Wontons|Baozi|Chow Mein|Hot Pot|Jiaozi|Scallion Pancakes|Tangyuan',
    ],
    [
      'united-kingdom',
      'London:Tate Modern|Edinburgh:Royal Mile|Bath:Roman Baths|York:York Minster|Liverpool:Royal Albert Dock|Manchester:John Rylands Library|Oxford:Radcliffe Camera|Cardiff:Cardiff Castle|Belfast:Titanic Belfast|Glasgow:Kelvingrove',
      'Fish and Chips|Sunday Roast|Cullen Skink|Welsh Rarebit|Cornish Pasty|Scones|Sticky Toffee Pudding|Shepherds Pie|Crumpets|Bangers and Mash',
    ],
    [
      'italy',
      'Rome:Colosseum|Florence:Uffizi|Venice:Rialto Bridge|Milan:Duomo|Naples:Castel Nuovo|Turin:Mole Antonelliana|Bologna:Piazza Maggiore|Verona:Arena|Palermo:Teatro Massimo|Genoa:Porto Antico',
      'Pasta Fresca|Risotto|Pizza Margherita|Arancini|Ribollita|Carbonara|Gnocchi|Focaccia|Cannoli|Tiramisu',
    ],
    [
      'united-states',
      'New York:Central Park|San Francisco:Golden Gate Park|Chicago:Millennium Park|Boston:Freedom Trail|Seattle:Pike Place Market|New Orleans:Jackson Square|Miami:South Beach|Los Angeles:Griffith Observatory|Washington:National Mall|Philadelphia:Liberty Bell',
      'Bagels|Gumbo|Clam Chowder|Deep Dish Pizza|Barbecue Ribs|Lobster Roll|Key Lime Pie|Cornbread|Mac and Cheese|Apple Pie',
    ],
    [
      'switzerland',
      'Zurich:Lake Zurich|Lucerne:Chapel Bridge|Bern:Zytglogge|Geneva:Jet d’Eau|Basel:Kunstmuseum|Lausanne:Olympic Museum|Lugano:Parco Ciani|Interlaken:Hohematte|Montreux:Lakeside promenade|St Gallen:Abbey Library',
      'Fondue|Raclette|Rosti|Birchermuesli|Zopf|Basler Leckerli|Malakoff|Capuns|Nusstorte|Alplermagronen',
    ],
    [
      'malaysia',
      'Kuala Lumpur:Petronas Towers|George Town:Armenian Street|Melaka:Jonker Street|Ipoh:Concubine Lane|Kuching:Waterfront|Kota Kinabalu:Signal Hill|Johor Bahru:Sultan Abu Bakar Mosque|Shah Alam:Blue Mosque|Miri:Canada Hill|Kuala Terengganu:Crystal Mosque',
      'Nasi Lemak|Char Kway Teow|Satay|Laksa|Roti Canai|Mee Goreng|Rendang|Cendol|Nasi Kerabu|Apam Balik',
    ],
    [
      'united-arab-emirates',
      'Dubai:Dubai Creek|Abu Dhabi:Louvre Abu Dhabi|Sharjah:Heart of Sharjah|Ajman:Ajman Museum|Al Ain:Al Ain Oasis|Fujairah:Fujairah Fort|Ras Al Khaimah:Dhayah Fort|Khor Fakkan:Amphitheatre|Umm Al Quwain:Old Town|Kalba:Mangroves',
      'Machboos|Harees|Luqaimat|Balaleet|Thareed|Chebab|Regag|Madrouba|Khameer|Saloona',
    ],
    [
      'australia',
      'Sydney:Opera House|Melbourne:Queen Victoria Market|Brisbane:South Bank|Perth:Kings Park|Adelaide:Central Market|Hobart:Salamanca Place|Darwin:Mindil Beach|Canberra:National Gallery|Cairns:Esplanade|Gold Coast:Burleigh Heads',
      'Meat Pie|Lamington|Anzac Biscuit|Barramundi|Sausage Roll|Prawn Roll|Fairy Bread|Damper|Vanilla Slice|Chicken Parma',
    ],
    [
      'new-zealand',
      'Auckland:Sky Tower|Queenstown:Lake Wakatipu|Wellington:Te Papa|Christchurch:Botanic Gardens|Rotorua:Government Gardens|Dunedin:Railway Station|Napier:Marine Parade|Hamilton:Hamilton Gardens|Nelson:Queens Gardens|Tauranga:Mount Maunganui',
      'Hangi|Pavlova|Hokey Pokey Ice Cream|Whitebait Fritter|Kumara Chips|Cheese Rolls|Green Lipped Mussels|Lolly Cake|Mince and Cheese Pie|Roast Lamb',
    ],
  ]);
const slugify = (name: string) => name.toLowerCase().replaceAll(' ', '-');
const ten = z.array(z.string().min(1)).length(10);
export async function seedDestinations(db: Prisma.TransactionClient, sourceId: string) {
  const demo = { verificationStatus: 'DEMONSTRATION', sourceId } as const;
  for (const [countrySlug, places, menu] of samples) {
    const country = await db.country.findUniqueOrThrow({ where: { slug: countrySlug } });
    if (country.sourceId !== sourceId || country.verificationStatus !== 'DEMONSTRATION') continue;
    const dishes = await Promise.all(
      ten.parse(menu.split('|')).map((name) => {
        const slug = slugify(name);
        return db.dish.upsert({
          where: { slug },
          update: {},
          create: {
            ...demo,
            slug,
            name,
            description: 'An illustrative selection from the ' + country.name + ' tasting list.',
          },
        });
      }),
    );
    for (const [index, place] of ten.parse(places.split('|')).entries()) {
      const [name, landmark] = z
        .tuple([z.string().min(1), z.string().min(1)])
        .parse(place.split(':'));
      const key = { countryId: country.id, slug: slugify(name) };
      const city = await db.city.upsert({
        where: { countryId_slug: key },
        update: {},
        create: {
          ...demo,
          ...key,
          name,
          summary:
            'Start a sample day in ' +
            name +
            ' at ' +
            landmark +
            ', then leave time for a neighbourhood walk and a shared meal.',
        },
      });
      if (city.sourceId !== sourceId || city.verificationStatus !== 'DEMONSTRATION') continue;
      if (countrySlug === 'japan' && index < 2) {
        const more =
          city.slug === 'kyoto' ? ['Nishiki Market', 'Arashiyama'] : ['Senso-ji', 'Shinjuku Gyoen'];
        for (const [i, spot] of more.entries()) {
          const rank = i + 3;
          await db.attraction.upsert({
            where: { cityId_rank: { cityId: city.id, rank } },
            update: {},
            create: {
              ...demo,
              cityId: city.id,
              rank,
              name: spot,
              description: i
                ? 'Leave the afternoon free to explore on foot.'
                : 'Consider a morning visit and a break for lunch.',
            },
          });
        }
      }
      const existing = await db.cityDish.findMany({ where: { cityId: city.id } });
      const links = dishes
        .map((_, i) => ({
          cityId: city.id,
          dishId: dishes[(i + (index < 2 ? 0 : index)) % 10]!.id,
          rank: i + 1,
          isFeatured: i === 0,
        }))
        .filter((link) => !existing.some((e) => e.dishId === link.dishId || e.rank === link.rank));
      if (links.length) await db.cityDish.createMany({ data: links });
      await db.attraction.upsert({
        where: { cityId_rank: { cityId: city.id, rank: 2 } },
        update: {},
        create: {
          ...demo,
          cityId: city.id,
          rank: 2,
          name: landmark,
          description: 'Check opening times and access before building your route.',
        },
      });
    }
  }
}
