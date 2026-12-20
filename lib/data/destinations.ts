// Single source of truth for destinations used across the site.

export type DestinationPhotoCredit = {
  src: string
  title: string
  author: string
  license: string
  licenseUrl?: string
  page: string
}

export type Destination = {
  id: number
  name: string
  category: string
  image?: string
  imageCredit?: DestinationPhotoCredit
  duration: string
  groupSize: string
  price: string
  description: string
  highlights: string[]
  isFavorite: boolean
  type?: string
  distance?: string
  coordinates?: { lat: number; lng: number }
  mapCategory?: 'natural' | 'cultural' | 'wildlife' | 'adventure'
  isPopular?: boolean
}

const baseDestinations: Destination[] = [
  // Natural Sites
  {
    id: 1,
    name: 'Netarhat',
    category: 'Natural Sites',
    duration: '2-3 days',
    groupSize: '2-6 people',
    price: '₹8,500',
    description: 'Known as the "Queen of Chotanagpur", Netarhat offers breathtaking sunrise views and cool climate.',
    highlights: ['Sunrise Point', 'Mughal Garden', 'Pine Forest', 'Local Tribes'],
    isFavorite: false
  },
  {
    id: 2,
    name: 'Hirni Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-4 people',
    price: '₹3,200',
    description: 'A 37-metre waterfall on the Ramgarha River, ringed by dense sal forest in West Singhbhum district.',
    highlights: ['Waterfall View', 'Forest Walk', 'Nature Photography', 'Picnic Spot'],
    isFavorite: true
  },
  {
    id: 3,
    name: 'Dassam Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-6 people',
    price: '₹2,800',
    description: 'A spectacular 144-foot waterfall surrounded by lush greenery and natural pools.',
    highlights: ['Waterfall View', 'Natural Pools', 'Swimming', 'Nature Walk'],
    isFavorite: false
  },
  {
    id: 4,
    name: 'Jonha Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-5 people',
    price: '₹2,500',
    description: 'Also known as Gautamdhara, this beautiful waterfall is surrounded by dense forests.',
    highlights: ['Waterfall View', 'Forest Trail', 'Photography', 'Peaceful Environment'],
    isFavorite: false
  },
  {
    id: 5,
    name: 'Hundru Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-6 people',
    price: '₹3,000',
    description: 'One of the most popular waterfalls in Jharkhand, cascading from a height of 320 feet.',
    highlights: ['Waterfall View', 'Adventure Sports', 'Nature Photography', 'Picnic'],
    isFavorite: false
  },
  {
    id: 6,
    name: 'Panchghagh Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-4 people',
    price: '₹2,200',
    description: 'Five streams cascading down rocky cliffs creating a mesmerizing natural spectacle.',
    highlights: ['Five Streams', 'Rocky Cliffs', 'Nature Walk', 'Photography'],
    isFavorite: false
  },
  {
    id: 7,
    name: 'Lodh Falls',
    category: 'Natural Sites',
    duration: '1-2 days',
    groupSize: '1-5 people',
    price: '₹3,500',
    description: 'The highest waterfall in Jharkhand, plunging from a height of 469 feet.',
    highlights: ['Highest Waterfall', 'Adventure Trek', 'Nature Photography', 'Camping'],
    isFavorite: false
  },
  {
    id: 8,
    name: 'Parasnath Hills',
    category: 'Natural Sites',
    duration: '2-3 days',
    groupSize: '2-8 people',
    price: '₹6,500',
    description: 'Sacred hills with ancient temples and panoramic views of the surrounding landscape.',
    highlights: ['Sacred Temples', 'Panoramic Views', 'Trekking', 'Spiritual Experience'],
    isFavorite: false
  },
  {
    id: 9,
    name: 'Rajrappa Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-6 people',
    price: '₹2,800',
    description: 'A beautiful waterfall with a temple dedicated to Goddess Chhinnamasta.',
    highlights: ['Sacred Temple', 'Waterfall View', 'Religious Significance', 'Nature Walk'],
    isFavorite: false
  },
  {
    id: 10,
    name: 'Sita Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-4 people',
    price: '₹2,000',
    description: 'A serene waterfall surrounded by dense forests, perfect for a peaceful retreat.',
    highlights: ['Serene Environment', 'Forest Trail', 'Photography', 'Peaceful Retreat'],
    isFavorite: false
  },
  {
    id: 11,
    name: 'Usri Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-5 people',
    price: '₹2,300',
    description: 'A picturesque waterfall with natural pools, ideal for swimming and relaxation.',
    highlights: ['Natural Pools', 'Swimming', 'Relaxation', 'Nature Photography'],
    isFavorite: false
  },
  {
    id: 12,
    name: 'Mirchaiya Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-4 people',
    price: '₹1,800',
    description: 'A hidden gem waterfall surrounded by lush greenery and wildlife.',
    highlights: ['Hidden Gem', 'Wildlife Spotting', 'Nature Walk', 'Photography'],
    isFavorite: false
  },

  // Cultural Heritage
  {
    id: 13,
    name: 'Ranchi',
    category: 'Cultural Heritage',
    duration: '3-5 days',
    groupSize: '1-10 people',
    price: '₹6,500',
    description: 'The capital city blending modern amenities with rich cultural heritage and natural beauty.',
    highlights: ['Rock Garden', 'Jagannath Temple', 'Birsa Zoological Park', 'Local Markets'],
    isFavorite: false
  },
  {
    id: 14,
    name: 'Jamshedpur',
    category: 'Cultural Heritage',
    duration: '2-4 days',
    groupSize: '1-8 people',
    price: '₹5,800',
    description: 'The steel city with beautiful parks, temples, and industrial heritage.',
    highlights: ['Jubilee Park', 'Tata Steel Museum', 'Dimna Lake', 'Bhimbandh Wildlife Sanctuary'],
    isFavorite: false
  },
  {
    id: 15,
    name: 'Deoghar',
    category: 'Cultural Heritage',
    duration: '2-3 days',
    groupSize: '2-10 people',
    price: '₹4,500',
    description: 'A sacred city known for the famous Baidyanath Temple and spiritual significance.',
    highlights: ['Baidyanath Temple', 'Shivganga', 'Nandan Pahar', 'Spiritual Experience'],
    isFavorite: false
  },
  {
    id: 16,
    name: 'Bokaro',
    category: 'Cultural Heritage',
    duration: '2-3 days',
    groupSize: '1-6 people',
    price: '₹4,200',
    description: 'A planned city with modern infrastructure and cultural attractions.',
    highlights: ['City Park', 'Jagannath Temple', 'Bokaro Steel Plant', 'Local Culture'],
    isFavorite: false
  },
  {
    id: 17,
    name: 'Dhanbad',
    category: 'Cultural Heritage',
    duration: '2-3 days',
    groupSize: '1-6 people',
    price: '₹3,800',
    description: 'Known as the coal capital of India with rich mining heritage and cultural sites.',
    highlights: ['Coal Heritage', 'Maithon Dam', 'Panchet Dam', 'Local Markets'],
    isFavorite: false
  },
  {
    id: 18,
    name: 'Hazaribagh',
    category: 'Cultural Heritage',
    duration: '2-4 days',
    groupSize: '1-8 people',
    price: '₹5,200',
    description: 'A historic city with ancient temples, lakes, and cultural heritage.',
    highlights: ['Ancient Temples', 'Hazaribagh Lake', 'Canary Hill', 'Cultural Heritage'],
    isFavorite: false
  },
  {
    id: 19,
    name: 'Giridih',
    category: 'Cultural Heritage',
    duration: '2-3 days',
    groupSize: '1-6 people',
    price: '₹3,500',
    description: 'A city known for its religious significance and natural beauty.',
    highlights: ['Religious Sites', 'Natural Beauty', 'Local Culture', 'Temples'],
    isFavorite: false
  },
  {
    id: 20,
    name: 'Koderma',
    category: 'Cultural Heritage',
    duration: '1-2 days',
    groupSize: '1-4 people',
    price: '₹2,800',
    description: 'Known for mica mining and historical significance.',
    highlights: ['Mica Heritage', 'Historical Sites', 'Local Culture', 'Mining History'],
    isFavorite: false
  },
  {
    id: 21,
    name: 'Chatra',
    category: 'Cultural Heritage',
    duration: '1-2 days',
    groupSize: '1-5 people',
    price: '₹2,500',
    description: 'A district with rich cultural heritage and natural attractions.',
    highlights: ['Cultural Heritage', 'Natural Attractions', 'Local Traditions', 'Historical Sites'],
    isFavorite: false
  },
  {
    id: 22,
    name: 'Palamu',
    category: 'Cultural Heritage',
    duration: '2-3 days',
    groupSize: '1-6 people',
    price: '₹3,200',
    description: 'Known for its historical forts and cultural significance.',
    highlights: ['Historical Forts', 'Cultural Significance', 'Local Heritage', 'Traditional Arts'],
    isFavorite: false
  },

  // Wildlife
  {
    id: 23,
    name: 'Hazaribagh National Park',
    category: 'Wildlife',
    duration: '2-4 days',
    groupSize: '2-8 people',
    price: '₹12,000',
    description: 'Home to diverse wildlife including tigers, leopards, and over 200 bird species.',
    highlights: ['Safari Rides', 'Bird Watching', 'Nature Trails', 'Wildlife Photography'],
    isFavorite: false
  },
  {
    id: 24,
    name: 'Betla National Park',
    category: 'Wildlife',
    duration: '3-5 days',
    groupSize: '2-10 people',
    price: '₹15,000',
    description: 'One of the first national parks in India, home to tigers, elephants, and diverse flora.',
    highlights: ['Tiger Spotting', 'Elephant Safari', 'Jungle Stay', 'Nature Photography'],
    isFavorite: false
  },
  {
    id: 25,
    name: 'Dalma Wildlife Sanctuary',
    category: 'Wildlife',
    duration: '1-2 days',
    groupSize: '1-6 people',
    price: '₹4,500',
    description: 'A sanctuary known for its elephant population and scenic beauty.',
    highlights: ['Elephant Spotting', 'Nature Trails', 'Scenic Beauty', 'Wildlife Photography'],
    isFavorite: false
  },
  {
    id: 26,
    name: 'Palamau Tiger Reserve',
    category: 'Wildlife',
    duration: '2-4 days',
    groupSize: '2-8 people',
    price: '₹10,500',
    description: 'A tiger reserve with rich biodiversity and ancient forts.',
    highlights: ['Tiger Reserve', 'Ancient Forts', 'Biodiversity', 'Jungle Safari'],
    isFavorite: false
  },
  {
    id: 27,
    name: 'Topchanchi Wildlife Sanctuary',
    category: 'Wildlife',
    duration: '1-2 days',
    groupSize: '1-5 people',
    price: '₹3,200',
    description: 'A small but diverse sanctuary with various bird species and wildlife.',
    highlights: ['Bird Watching', 'Wildlife Spotting', 'Nature Walk', 'Photography'],
    isFavorite: false
  },
  {
    id: 28,
    name: 'Mahuadanr Wolf Sanctuary',
    category: 'Wildlife',
    duration: '1-2 days',
    groupSize: '1-6 people',
    price: '₹3,800',
    description: 'The only wolf sanctuary in India, home to the endangered Indian wolf.',
    highlights: ['Wolf Spotting', 'Endangered Species', 'Nature Conservation', 'Wildlife Photography'],
    isFavorite: false
  },
  {
    id: 29,
    name: 'Birsa Zoological Park',
    category: 'Wildlife',
    duration: '1 day',
    groupSize: '1-8 people',
    price: '₹1,500',
    description: 'A well-maintained zoo with various animal species and educational programs.',
    highlights: ['Animal Encounters', 'Educational Programs', 'Family Friendly', 'Conservation'],
    isFavorite: false
  },
  {
    id: 30,
    name: 'Bhimbandh Wildlife Sanctuary',
    category: 'Wildlife',
    duration: '2-3 days',
    groupSize: '1-6 people',
    price: '₹5,500',
    description: 'A sanctuary known for its hot springs and diverse wildlife.',
    highlights: ['Hot Springs', 'Wildlife Spotting', 'Nature Trails', 'Relaxation'],
    isFavorite: false
  },

  // Adventure
  {
    id: 31,
    name: 'Patratu Valley',
    category: 'Adventure',
    duration: '2-3 days',
    groupSize: '2-8 people',
    price: '₹7,500',
    description: 'A picturesque valley perfect for adventure activities and nature lovers.',
    highlights: ['Rock Climbing', 'Trekking', 'Camping', 'Nature Photography'],
    isFavorite: false
  },
  {
    id: 32,
    name: 'McCluskieganj',
    category: 'Adventure',
    duration: '2-3 days',
    groupSize: '2-6 people',
    price: '₹6,200',
    description: 'A hill station with colonial heritage and adventure opportunities.',
    highlights: ['Colonial Heritage', 'Trekking', 'Nature Walk', 'Historical Sites'],
    isFavorite: false
  },
  {
    id: 33,
    name: 'Maluti Temples',
    category: 'Cultural Heritage',
    duration: '1 day',
    groupSize: '1-6 people',
    price: '₹2,800',
    description: 'A cluster of 72 terracotta temples in Dumka district, built about 500 years ago by the kings of the Basanta Roy dynasty.',
    highlights: ['Terracotta Temples', 'Temple Architecture', 'Heritage Walk', 'Photography'],
    isFavorite: false
  },
  {
    id: 34,
    name: 'Dimna Lake',
    category: 'Adventure',
    duration: '1-2 days',
    groupSize: '1-8 people',
    price: '₹4,200',
    description: 'A beautiful lake surrounded by hills, perfect for water sports and adventure.',
    highlights: ['Water Sports', 'Boating', 'Fishing', 'Nature Photography'],
    isFavorite: false
  },
  {
    id: 35,
    name: 'Ghatshila',
    category: 'Adventure',
    duration: '2-3 days',
    groupSize: '2-6 people',
    price: '₹5,800',
    description: 'A scenic town with waterfalls and adventure opportunities.',
    highlights: ['Waterfall Trekking', 'Nature Photography', 'Local Culture', 'Adventure Sports'],
    isFavorite: false
  },
  {
    id: 36,
    name: 'Maithon Dam',
    category: 'Adventure',
    duration: '1-2 days',
    groupSize: '1-6 people',
    price: '₹3,500',
    description: 'A large dam with water sports and adventure activities.',
    highlights: ['Water Sports', 'Boating', 'Fishing', 'Dam Tour'],
    isFavorite: false
  },
  {
    id: 37,
    name: 'Panchet Dam',
    category: 'Adventure',
    duration: '1-2 days',
    groupSize: '1-5 people',
    price: '₹3,200',
    description: 'Another beautiful dam with recreational activities and scenic views.',
    highlights: ['Scenic Views', 'Water Activities', 'Photography', 'Relaxation'],
    isFavorite: false
  },
  {
    id: 38,
    name: 'Tilaiya Dam',
    category: 'Adventure',
    duration: '1-2 days',
    groupSize: '1-5 people',
    price: '₹2,800',
    description: 'A peaceful dam with water sports and nature activities.',
    highlights: ['Water Sports', 'Nature Activities', 'Peaceful Environment', 'Photography'],
    isFavorite: false
  },
  {
    id: 39,
    name: 'Konar Dam',
    category: 'Adventure',
    duration: '1 day',
    groupSize: '1-4 people',
    price: '₹2,500',
    description: 'A small but beautiful dam with recreational facilities.',
    highlights: ['Recreational Facilities', 'Water Activities', 'Nature Walk', 'Picnic'],
    isFavorite: false
  },
  {
    id: 40,
    name: 'Kanke Dam',
    category: 'Adventure',
    duration: '1 day',
    groupSize: '1-6 people',
    price: '₹2,200',
    description: 'A popular picnic spot with water activities and scenic beauty.',
    highlights: ['Picnic Spot', 'Water Activities', 'Scenic Beauty', 'Family Friendly'],
    isFavorite: false
  },
  {
    id: 41,
    name: 'Getalsud Dam',
    category: 'Adventure',
    duration: '1 day',
    groupSize: '1-5 people',
    price: '₹2,000',
    description: 'A serene dam with fishing and boating opportunities.',
    highlights: ['Fishing', 'Boating', 'Serene Environment', 'Nature Photography'],
    isFavorite: false
  },
  {
    id: 42,
    name: 'Chandil Dam',
    category: 'Adventure',
    duration: '1-2 days',
    groupSize: '1-6 people',
    price: '₹3,000',
    description: 'A beautiful dam with water sports and adventure activities.',
    highlights: ['Water Sports', 'Adventure Activities', 'Scenic Views', 'Nature Walk'],
    isFavorite: false
  },
  {
    id: 43,
    name: 'Bhatinda Falls',
    category: 'Natural Sites',
    duration: '1 day',
    groupSize: '1-4 people',
    price: '₹2,200',
    description: 'A rocky cascade near Moonidih in Dhanbad district, where the Katri River flows over large boulders.',
    highlights: ['Rocky Cascade', 'Picnic Spot', 'Photography', 'Monsoon Views'],
    isFavorite: false
  },
  {
    id: 44,
    name: 'Khandoli Dam',
    category: 'Adventure',
    duration: '1-2 days',
    groupSize: '1-6 people',
    price: '₹2,800',
    description: 'A popular destination for water sports and adventure activities.',
    highlights: ['Water Sports', 'Adventure Activities', 'Nature Photography', 'Boating'],
    isFavorite: false
  },
  {
    id: 45,
    name: 'Mandar Hills',
    category: 'Adventure',
    duration: '2-3 days',
    groupSize: '2-8 people',
    price: '₹5,500',
    description: 'Sacred hills with trekking opportunities and spiritual significance.',
    highlights: ['Trekking', 'Spiritual Significance', 'Sacred Temples', 'Nature Photography'],
    isFavorite: false
  },
  {
    id: 46,
    name: 'Jagannath Temple',
    category: 'Cultural Heritage',
    duration: '1 day',
    groupSize: '1-4 people',
    price: '₹1,500',
    description: 'Ancient temple in Ranchi with beautiful architecture and spiritual significance.',
    highlights: ['Temple Architecture', 'Morning Prayers', 'Local Festivals', 'Cultural Tours'],
    isFavorite: false
  }
]

// Extra fields used by the map and destination list components
const destinationExtras: Record<string, Partial<Destination>> = {
  Netarhat: {
    type: 'Hill Station',
    coordinates: { lat: 23.5, lng: 84.2 },
    distance: '120 km from Ranchi',
    mapCategory: 'natural',
    isPopular: true,
  },
  'Hirni Falls': {
    type: 'Waterfall',
    coordinates: { lat: 22.8667, lng: 85.3333 },
    distance: '70 km from Ranchi',
    mapCategory: 'natural',
    isPopular: false,
  },
  'Dassam Falls': {
    type: 'Waterfall',
    coordinates: { lat: 23.4, lng: 85.5 },
    distance: '40 km from Ranchi',
    mapCategory: 'natural',
    isPopular: false,
  },
  'Jagannath Temple': {
    type: 'Temple',
    coordinates: { lat: 23.3, lng: 85.3 },
    distance: 'In Ranchi',
    mapCategory: 'cultural',
    isPopular: false,
  },
  'Hazaribagh National Park': {
    type: 'Wildlife Sanctuary',
    coordinates: { lat: 23.9, lng: 85.4 },
    distance: '95 km from Ranchi',
    mapCategory: 'wildlife',
    isPopular: true,
  },
  'Palamau Tiger Reserve': {
    type: 'Wildlife Reserve',
    coordinates: { lat: 24.0, lng: 84.0 },
    distance: '180 km from Ranchi',
    mapCategory: 'wildlife',
    isPopular: true,
  },
}

// Real photos of Jharkhand destinations from Wikimedia Commons (see public/images/destinations/CREDITS.md).
// Destinations without a verified free photo have no image and show a plain placeholder.
const destinationPhotos: Record<string, DestinationPhotoCredit> = {
  "Netarhat": {
    src: "/images/destinations/netarhat.jpg",
    title: "File:Pine trees of Netarhat Hill station.jpg",
    author: "Flashthomsom",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    page: "https://commons.wikimedia.org/wiki/File:Pine_trees_of_Netarhat_Hill_station.jpg",
  },
  "Dassam Falls": {
    src: "/images/destinations/dassam-falls.jpg",
    title: "File:Dassam falls.jpg",
    author: "Samratbit",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Dassam_falls.jpg",
  },
  "Jonha Falls": {
    src: "/images/destinations/jonha-falls.jpg",
    title: "File:Jonha falls.jpg",
    author: "Binayrungta at English Wikipedia",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Jonha_falls.jpg",
  },
  "Hundru Falls": {
    src: "/images/destinations/hundru-falls.jpg",
    title: "File:Hundru Falls, Jharkhand, India 4.jpg",
    author: "Kingshuk Mondal",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Hundru_Falls,_Jharkhand,_India_4.jpg",
  },
  "Panchghagh Falls": {
    src: "/images/destinations/panchghagh-falls.jpg",
    title: "File:Panchghagh falls.jpg",
    author: "Akuap2001",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Panchghagh_falls.jpg",
  },
  "Lodh Falls": {
    src: "/images/destinations/lodh-falls.png",
    title: "File:Lodh Fall.png",
    author: "Mukesh6022",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Lodh_Fall.png",
  },
  "Parasnath Hills": {
    src: "/images/destinations/parasnath-hills.jpg",
    title: "File:Views of Shikharji on way to Anantnatha Tonk 3.jpg",
    author: "Nizil Shah",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Views_of_Shikharji_on_way_to_Anantnatha_Tonk_3.jpg",
  },
  "Rajrappa Falls": {
    src: "/images/destinations/rajrappa-falls.jpg",
    title: "File:River Damodar 4.jpg",
    author: "Abhishek Mishra 13",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:River_Damodar_4.jpg",
  },
  "Sita Falls": {
    src: "/images/destinations/sita-falls.jpg",
    title: "File:Sita falls 054.jpg",
    author: "Skmishraindia",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Sita_falls_054.jpg",
  },
  "Usri Falls": {
    src: "/images/destinations/usri-falls.jpg",
    title: "File:Ushri falls.JPG",
    author: "Alangkrita",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Ushri_falls.JPG",
  },
  "Mirchaiya Falls": {
    src: "/images/destinations/mirchaiya-falls.jpg",
    title: "File:Mirchaiya fall 2343.jpg",
    author: "Dev0745",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Mirchaiya_fall_2343.jpg",
  },
  "Ranchi": {
    src: "/images/destinations/ranchi.jpg",
    title: "File:View From Pahari Temple.jpg",
    author: "Eddyvishal",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:View_From_Pahari_Temple.jpg",
  },
  "Jamshedpur": {
    src: "/images/destinations/jamshedpur.jpg",
    title: "File:Jublie Park on March Night.jpg",
    author: "Ashokinder",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Jublie_Park_on_March_Night.jpg",
  },
  "Deoghar": {
    src: "/images/destinations/deoghar.jpg",
    title: "File:Baba Baidyanath Jyotirlinga Temple.jpg",
    author: "Flashthomsom",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    page: "https://commons.wikimedia.org/wiki/File:Baba_Baidyanath_Jyotirlinga_Temple.jpg",
  },
  "Dhanbad": {
    src: "/images/destinations/dhanbad.jpg",
    title: "File:Skyline of dhanbad.jpg",
    author: "Xyzabc1817",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    page: "https://commons.wikimedia.org/wiki/File:Skyline_of_dhanbad.jpg",
  },
  "Hazaribagh": {
    src: "/images/destinations/hazaribagh.jpg",
    title: "File:Hazaribagh Jheel near Ranchi.jpg",
    author: "Vikrant",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Hazaribagh_Jheel_near_Ranchi.jpg",
  },
  "Giridih": {
    src: "/images/destinations/giridih.jpg",
    title: "File:Giridih Hindu temple1.jpg",
    author: "Indu",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Giridih_Hindu_temple1.jpg",
  },
  "Koderma": {
    src: "/images/destinations/koderma.jpg",
    title: "File:Koderma Railway station.JPG",
    author: "Anup Sadi",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Koderma_Railway_station.JPG",
  },
  "Chatra": {
    src: "/images/destinations/chatra.jpg",
    title: "File:Rainbow view in a village of Chatra.jpg",
    author: "Noukayami",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Rainbow_view_in_a_village_of_Chatra.jpg",
  },
  "Palamu": {
    src: "/images/destinations/palamu.jpg",
    title: "File:Palamu quila 1.jpg",
    author: "Marian kispotta",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Palamu_quila_1.jpg",
  },
  "Hazaribagh National Park": {
    src: "/images/destinations/hazaribagh-national-park.jpg",
    title: "File:Among the sals of Jharkhand.jpg",
    author: "SUMIT BITTU",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Among_the_sals_of_Jharkhand.jpg",
  },
  "Betla National Park": {
    src: "/images/destinations/betla-national-park.jpg",
    title: "File:Entrance of Betla national park.jpg",
    author: "Marian kispotta",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Entrance_of_Betla_national_park.jpg",
  },
  "Dalma Wildlife Sanctuary": {
    src: "/images/destinations/dalma-wildlife-sanctuary.jpg",
    title: "File:Wild Abode.jpg",
    author: "Joydeep 87",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Wild_Abode.jpg",
  },
  "Palamau Tiger Reserve": {
    src: "/images/destinations/palamau-tiger-reserve.jpg",
    title: "File:Palamau Tiger Reserve Forest 7840.jpg",
    author: "Dev0745",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Palamau_Tiger_Reserve_Forest_7840.jpg",
  },
  "Topchanchi Wildlife Sanctuary": {
    src: "/images/destinations/topchanchi-wildlife-sanctuary.jpg",
    title: "File:Topchanchi Lake and Hill.jpg",
    author: "Bpagla",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Topchanchi_Lake_and_Hill.jpg",
  },
  "Patratu Valley": {
    src: "/images/destinations/patratu-valley.jpg",
    title: "File:Patratu Valley at night.jpg",
    author: "Jharkhand Tourism Department",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    page: "https://commons.wikimedia.org/wiki/File:Patratu_Valley_at_night.jpg",
  },
  "McCluskieganj": {
    src: "/images/destinations/mccluskieganj.jpg",
    title: "File:McCluskieganj.jpg",
    author: "Skmishraindia (talk)",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:McCluskieganj.jpg",
  },
  "Dimna Lake": {
    src: "/images/destinations/dimna-lake.jpg",
    title: "File:Dimna Lake, Jamshedpur.jpg",
    author: "Aratrik Dasgupta",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Dimna_Lake,_Jamshedpur.jpg",
  },
  "Ghatshila": {
    src: "/images/destinations/ghatshila.jpg",
    title: "File:Rankini Temple, Ghatshila.jpg",
    author: "Pinakpani",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Rankini_Temple,_Ghatshila.jpg",
  },
  "Maithon Dam": {
    src: "/images/destinations/maithon-dam.jpg",
    title: "File:Maithon dam, india.jpg",
    author: "Jaiprakashsingh",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Maithon_dam,_india.jpg",
  },
  "Panchet Dam": {
    src: "/images/destinations/panchet-dam.jpg",
    title: "File:Panchet Dam (DVC) Dhanbad.jpg",
    author: "Baranwalalok71",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Panchet_Dam_(DVC)_Dhanbad.jpg",
  },
  "Tilaiya Dam": {
    src: "/images/destinations/tilaiya-dam.jpg",
    title: "File:TILAIYA DAM.jpg",
    author: "Amandeepkumarr",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:TILAIYA_DAM.jpg",
  },
  "Konar Dam": {
    src: "/images/destinations/konar-dam.jpg",
    title: "File:Konar Damm Indien.jpg",
    author: "Ingenieurlösungen",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Konar_Damm_Indien.jpg",
  },
  "Kanke Dam": {
    src: "/images/destinations/kanke-dam.jpg",
    title: "File:Kanke Dam - Ranchi 9308.JPG",
    author: "Biswarup Ganguly",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Kanke_Dam_-_Ranchi_9308.JPG",
  },
  "Getalsud Dam": {
    src: "/images/destinations/getalsud-dam.jpg",
    title: "File:Getalsud Dam, Jharkhand.jpg",
    author: "Hishampgm",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Getalsud_Dam,_Jharkhand.jpg",
  },
  "Chandil Dam": {
    src: "/images/destinations/chandil-dam.jpg",
    title: "File:Chandil Dam.JPG",
    author: "Anupmahato",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Chandil_Dam.JPG",
  },
  "Khandoli Dam": {
    src: "/images/destinations/khandoli-dam.jpg",
    title: "File:Khandoli.jpg",
    author: "Flashthomsom",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Khandoli.jpg",
  },
  "Mandar Hills": {
    src: "/images/destinations/mandar-hills.jpg",
    title: "File:Bankamhill.jpg",
    author: "Jsuhzjakauajjaiqja",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Bankamhill.jpg",
  },
  "Jagannath Temple": {
    src: "/images/destinations/jagannath-temple.jpg",
    title: "File:17th century Jagannath temple Ranchi Jharkhand - 9.jpg",
    author: "Ms Sarah Welch",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:17th_century_Jagannath_temple_Ranchi_Jharkhand_-_9.jpg",
  },
  "Bokaro": {
    src: "/images/destinations/bokaro.jpg",
    title: "File:City park - Bokaro Steel City park.jpg",
    author: "Vsvinaykumar2",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:City_park_-_Bokaro_Steel_City_park.jpg",
  },
  "Hirni Falls": {
    src: "/images/destinations/hirni-falls.jpg",
    title: "File:Jharkhand Hirni fall.jpg",
    author: "Pradip paswan",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    page: "https://commons.wikimedia.org/wiki/File:Jharkhand_Hirni_fall.jpg",
  },
  "Bhatinda Falls": {
    src: "/images/destinations/bhatinda-falls.jpg",
    title: "File:Bhatinda Falls 3.jpg",
    author: "Bpagla",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Bhatinda_Falls_3.jpg",
  },
  "Maluti Temples": {
    src: "/images/destinations/maluti-temples.jpg",
    title: "File:Terracotta Temples at Maluti 01.jpg",
    author: "Sapian",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Terracotta_Temples_at_Maluti_01.jpg",
  },
  "Birsa Zoological Park": {
    src: "/images/destinations/birsa-zoological-park.jpg",
    title: "File:Monkey in eating mood.jpg",
    author: "Ramanand44",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Monkey_in_eating_mood.jpg",
  },
  "Bhimbandh Wildlife Sanctuary": {
    src: "/images/destinations/bhimbandh-wildlife-sanctuary.jpg",
    title: "File:Baby red vented bulbul bird is ready to take first flight.jpg",
    author: "Saurabhbirla89",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Baby_red_vented_bulbul_bird_is_ready_to_take_first_flight.jpg",
  },
  "Mahuadanr Wolf Sanctuary": {
    src: "/images/destinations/mahuadanr-wolf-sanctuary.jpg",
    title: "File:Indian wolf (Canis lupus pallipes) - cropped.jpg",
    author: "Rushikesh Deshmukh DOP",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Indian_wolf_(Canis_lupus_pallipes)_-_cropped.jpg",
  },
}

export const destinations: Destination[] = baseDestinations.map((destination) => {
  const photo = destinationPhotos[destination.name]
  return {
    ...destination,
    ...destinationExtras[destination.name],
    image: photo?.src,
    imageCredit: photo,
  }
})

export function getDestination(id: number): Destination | undefined {
  return destinations.find((destination) => destination.id === id)
}

export function getDestinationByName(name: string): Destination | undefined {
  return destinations.find((destination) => destination.name === name)
}

export type DestinationDetail = {
  detailedDescription?: string
  bestTimeToVisit?: string
  howToReach?: string
  nearbyAttractions?: string[]
  activities?: string[]
  accommodation?: string[]
  contactInfo?: {
    phone: string
    email: string
    website: string
  }
}

// Longer descriptions for destinations that have them
export const destinationDetails: Record<number, DestinationDetail> = {
  1: {
    detailedDescription: `Netarhat, often referred to as the "Queen of Chotanagpur", is a picturesque hill station located at an altitude of 3,700 feet above sea level. This charming destination offers a perfect escape from the hustle and bustle of city life with its cool climate, lush green forests, and breathtaking panoramic views.

The town is famous for its spectacular sunrise and sunset views, which can be enjoyed from various viewpoints scattered across the hills. The Mughal Garden, with its well-manicured lawns and colorful flower beds, provides a serene environment for relaxation and photography.

Netarhat is surrounded by dense pine forests that create a peaceful atmosphere and offer excellent opportunities for nature walks and bird watching. The local tribal communities add to the cultural richness of the area, and visitors can experience their traditional way of life and handicrafts.

The best time to visit Netarhat is from October to March when the weather is pleasant and the views are crystal clear.`,
    bestTimeToVisit: 'October to March',
    howToReach: 'By road from Ranchi (156 km), nearest railway station is Ranchi, nearest airport is Birsa Munda Airport, Ranchi',
    nearbyAttractions: ['Betla National Park', 'Hazaribagh', 'Ranchi', 'Deoghar'],
    activities: ['Sunrise/Sunset Viewing', 'Nature Walks', 'Photography', 'Tribal Culture Experience', 'Bird Watching'],
    accommodation: ['Netarhat Hill Resort', 'Pine View Hotel', 'Hill Top Guest House', 'Nature Camp'],
  },
  2: {
    detailedDescription: `Hirni Falls is a 37-metre (121 ft) waterfall on the Ramgarha River in West Singhbhum district. The river drops off the edge of the Ranchi plateau near Bandgaon, then spreads into several streams over the rock face.

The falls sit in dense sal forest, about 70 km from Ranchi on the road to Chaibasa. Unlike many waterfalls in Jharkhand, the main view point is at ground level, so visitors can see the full height of the falls without a long climb.

The water flow is strongest from August to February. The forest around the falls is home to deer, monkeys and many birds, so carry water and keep to the marked paths.`,
    bestTimeToVisit: 'August to February',
    howToReach: 'By road from Ranchi (about 70 km) or Chaibasa (about 68 km). The nearest railway station is Ranchi.',
    nearbyAttractions: ['Khunti', 'Torpa', 'Dassam Falls', 'Ranchi'],
    activities: ['Waterfall Viewing', 'Forest Walk', 'Photography', 'Bird Watching'],
    accommodation: ['Ranchi Hotels', 'Khunti Hotels', 'Local Guest Houses'],
  },
}
