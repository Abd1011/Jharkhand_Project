// Single source of truth for blog posts used across the site.

export type BlogPost = {
  id: number
  title: string
  excerpt: string
  content: string
  author: string
  authorImage: string
  publishDate: string
  readTime: string
  image: string
  category: string
  tags: string[]
  likes: number
  isLiked: boolean
  isFeatured: boolean
}

// Posts shown in the story lists
const basePosts: BlogPost[] = [
  {
    id: 1,
    title: 'Discovering the Hidden Waterfalls of Jharkhand',
    excerpt: 'A journey through the lesser-known cascades that showcase the raw beauty of nature in its purest form.',
    content: 'Jharkhand is home to some of the most spectacular waterfalls in India, many of which remain hidden from the typical tourist trail...',
    author: 'Priya Sharma',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-03-15',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Nature',
    tags: ['Waterfalls', 'Adventure', 'Photography'],
    likes: 124,
    isLiked: false,
    isFeatured: true
  },
  {
    id: 2,
    title: 'Tribal Art and Culture: A Living Heritage',
    excerpt: 'Exploring the rich traditions and artistic expressions of Jharkhand\'s indigenous communities.',
    content: 'The tribal communities of Jharkhand have preserved their unique cultural heritage for centuries...',
    author: 'Rajesh Kumar',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-03-12',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Culture',
    tags: ['Tribal Culture', 'Art', 'Heritage'],
    likes: 89,
    isLiked: true,
    isFeatured: false
  },
  {
    id: 3,
    title: 'Wildlife Photography in Hazaribagh National Park',
    excerpt: 'Tips and techniques for capturing the incredible wildlife that calls Jharkhand home.',
    content: 'Hazaribagh National Park offers photographers a unique opportunity to capture India\'s diverse wildlife...',
    author: 'Amit Singh',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-03-10',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Wildlife',
    tags: ['Photography', 'Wildlife', 'Safari'],
    likes: 156,
    isLiked: false,
    isFeatured: false
  },
  {
    id: 4,
    title: 'Sustainable Tourism: Preserving Jharkhand\'s Natural Beauty',
    excerpt: 'How responsible travel practices help protect the environment and support local communities.',
    content: 'Sustainable tourism is not just a trend; it\'s a necessity for preserving the natural beauty of places like Jharkhand...',
    author: 'Dr. Sunita Devi',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-03-08',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Sustainability',
    tags: ['Eco-tourism', 'Conservation', 'Community'],
    likes: 203,
    isLiked: true,
    isFeatured: false
  }
]

// Longer articles for posts that have a full write-up
const fullPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Discovering the Hidden Waterfalls of Jharkhand',
    excerpt: 'A journey through the lesser-known cascades that showcase the raw beauty of nature in its purest form.',
    content: `Jharkhand is home to some of the most spectacular waterfalls in India, many of which remain hidden from the typical tourist trail. These natural wonders offer not just breathtaking views but also a chance to connect with nature in its most pristine form.

## The Hidden Gems

### Lodh Falls - The Highest Waterfall
Lodh Falls, standing at an impressive 469 feet, is the highest waterfall in Jharkhand. Located in the Latehar district, this magnificent cascade is surrounded by dense forests and offers an adventurous trek to reach its base. The journey through the forest is as rewarding as the destination itself, with opportunities to spot various bird species and wildlife.

### Dassam Falls - Nature's Swimming Pool
Dassam Falls, also known as Dassam Ghagh, is a 144-foot waterfall that creates natural pools perfect for swimming. The surrounding area is ideal for picnics and family outings. The waterfall is most spectacular during the monsoon season when the water flow is at its peak.

### Jonha Falls - The Gautamdhara
Jonha Falls, locally known as Gautamdhara, is a beautiful waterfall surrounded by dense forests. The area is considered sacred by locals and offers a peaceful retreat for those seeking spiritual solace along with natural beauty.

## Best Time to Visit

The best time to visit these waterfalls is during the monsoon season (July to September) when the water flow is at its peak. However, each season offers a unique experience:

- **Monsoon (July-September)**: Maximum water flow, dramatic views
- **Winter (October-February)**: Clear skies, comfortable weather
- **Summer (March-June)**: Less crowded, good for photography

## Photography Tips

1. **Golden Hour**: Early morning and late afternoon provide the best lighting
2. **Wide Angle Lens**: Capture the full scale of the waterfalls
3. **Long Exposure**: Create silky water effects with slower shutter speeds
4. **Safety First**: Always prioritize safety over the perfect shot

## Conservation Efforts

Many of these waterfalls are located in ecologically sensitive areas. Visitors are encouraged to:
- Follow designated trails
- Avoid littering
- Respect local wildlife
- Support local conservation efforts

These hidden waterfalls represent the untamed beauty of Jharkhand and offer experiences that go beyond typical tourist destinations. Each visit is a journey of discovery, connecting you with nature's most powerful and beautiful forces.`,
    author: 'Priya Sharma',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-03-15',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    category: 'Nature',
    tags: ['Waterfalls', 'Adventure', 'Photography', 'Nature'],
    likes: 124,
    isLiked: false,
    isFeatured: true
  },
  {
    id: 2,
    title: 'Tribal Art and Culture: A Living Heritage',
    excerpt: 'Exploring the rich traditions and artistic expressions of Jharkhand\'s indigenous communities.',
    content: `The tribal communities of Jharkhand have preserved their unique cultural heritage for centuries, creating a vibrant tapestry of art, music, dance, and traditions that continue to thrive in the modern world.

## The Artistic Legacy

### Traditional Paintings
The tribal art of Jharkhand is characterized by its bold colors, geometric patterns, and deep connection to nature. These paintings often depict scenes from daily life, religious ceremonies, and the natural world that surrounds these communities.

### Handicrafts and Textiles
From intricate bamboo work to beautiful textiles, the tribal communities of Jharkhand are master craftspeople. Each piece tells a story and represents generations of skill and tradition.

### Music and Dance
The traditional music and dance forms of Jharkhand are deeply rooted in the community's connection to nature and their spiritual beliefs. These performances are not just entertainment but a way of preserving and passing down cultural knowledge.

## Preserving the Heritage

Efforts are being made to preserve and promote tribal art and culture through:
- Cultural centers and museums
- Artisan cooperatives
- Educational programs
- Tourism initiatives

## Supporting Local Artisans

When visiting Jharkhand, consider supporting local artisans by purchasing authentic handicrafts. This not only helps preserve traditional skills but also provides economic support to these communities.

The tribal art and culture of Jharkhand represent a living heritage that continues to evolve while maintaining its deep roots in tradition. It's a testament to the resilience and creativity of these communities and their commitment to preserving their unique identity.`,
    author: 'Rajesh Kumar',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-02-28',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    category: 'Culture',
    tags: ['Tribal Art', 'Culture', 'Heritage', 'Handicrafts'],
    likes: 89,
    isLiked: false,
    isFeatured: false
  },
  {
    id: 3,
    title: 'Wildlife Photography in Hazaribagh National Park',
    excerpt: 'Tips and techniques for capturing the incredible wildlife that calls Jharkhand home.',
    content: `Hazaribagh National Park offers photographers a rare chance to capture India's diverse wildlife in dense sal forests and open grasslands. The park covers more than 180 square kilometres and is home to sambar deer, nilgai, wild boar, langurs, and a rich variety of birds. Patience and preparation make the difference between a snapshot and a memorable image.

## Know the Park Before You Go

Hazaribagh National Park is open from November to June, and the dry season from February to May gives the clearest views into the forest. Early morning safaris and late afternoon drives are the best times, because animals move to waterholes and open clearings when the light is soft.

### Best Zones for Wildlife

The grassland areas near the watchtowers are good for spotted deer and nilgai. The forest tracks closer to the waterholes attract sambar and wild boar. A local guide knows the current movements of the animals and can help you find a safe, respectful distance.

## Equipment That Helps

- A camera with a fast autofocus system and continuous shooting mode
- A telephoto lens of 300mm or longer for distant animals
- A bean bag or monopod for steady shots from a safari vehicle
- Extra batteries and memory cards, because charging points are limited
- Neutral clothing and a rain cover for dust and sudden showers

## Shooting Techniques

### Light and Timing

Animals are most active in the first two hours after sunrise and the last two before sunset. Position the sun behind you when possible, so the light falls on the animal's face and eyes. When the sun is high, look for shaded areas under trees where soft light still reaches the subject.

### Focus on the Eyes

Sharp eyes bring a wildlife photograph to life. Use single-point autofocus on the eye, keep a shutter speed of at least 1/500 second for moving animals, and raise the ISO when needed instead of risking blur.

### Wait for Behaviour

A portrait of an animal standing still is only the start. Watch for yawning, stretching, feeding, calling, or interaction between herd members. Behavioural moments tell a story and are far more rewarding than a simple record shot.

## Ethics and Safety

- Never leave the vehicle or walk into the forest without a guide
- Keep a safe distance and never block an animal's path
- Do not use flash, drones, or loud sounds around wildlife
- Do not feed the animals, and take all litter back with you

## Beyond the Camera

Spend a day at the park's interpretation centre to learn about the forest's ecology and the role of local communities in protecting it. Hire a local guide, buy from village vendors, and share your photographs with the park office. Responsible photographers help protect the very wildlife they love to capture. Hazaribagh National Park rewards those who slow down, observe quietly, and respect the forest.`,
    author: 'Amit Singh',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-03-10',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    category: 'Wildlife',
    tags: ['Photography', 'Wildlife', 'Safari'],
    likes: 156,
    isLiked: false,
    isFeatured: false
  },
  {
    id: 4,
    title: 'Sustainable Tourism: Preserving Jharkhand\'s Natural Beauty',
    excerpt: 'How responsible travel practices help protect the environment and support local communities.',
    content: `Sustainable tourism is not just a trend; it is a necessity for preserving the natural beauty of places like Jharkhand. Waterfalls, forests, and tribal villages draw visitors because they are unspoiled. The way we travel can either protect these places or quietly damage them.

## What Sustainable Tourism Means

Sustainable tourism means visiting a place in a way that keeps its environment, culture, and local economy healthy for the future. It is built on three simple ideas: protect nature, respect local people, and make sure the money visitors spend stays in the community.

## Travelling Light on the Environment

### Carry Your Waste Back

Many waterfalls and forest trails have no bins. Carry a small bag and take your wrappers, bottles, and tissues home with you. Plastic left near a stream can travel far and harm birds and fish.

### Stay on Marked Trails

Shortcuts through grass and forest floor slowly destroy the vegetation. Use marked paths, keep your distance from wildlife, and never swim in pools marked as dangerous during the monsoon.

### Travel Together and Use Public Transport

Shared taxis, buses, and trains reduce fuel use per person. Once you reach Ranchi or another city, local transport and shared jeeps are cheaper and lighter on the environment than private cars.

## Supporting Local Communities

### Stay in Homestays

Homestays spread income across families and give travellers a real taste of local life and food. Choose family-run homestays and guest houses where possible.

### Buy Authentic Crafts Directly

Handicrafts bought directly from artisans pay fair prices and keep traditional skills alive. Ask where a product was made and avoid cheap copies sold far from the source.

### Hire Local Guides

A local guide knows the routes, the seasons, and the stories of the place. Hiring one supports the community and makes your trip safer and richer.

## Respecting Local Culture

Ask before taking photographs of people, especially in villages and at places of worship. Dress modestly when visiting temples, follow local rules, and treat community customs with the same care you expect for your own.

## Practical Checklist for a Green Trip

- Carry a reusable water bottle and a cloth bag
- Choose homestays and local restaurants
- Avoid single-use plastic and pack it out
- Keep to marked trails and respect quiet zones
- Buy crafts directly from artisans

Every small choice adds up. When thousands of travellers follow these habits, Jharkhand's waterfalls stay clean, its forests stay wild, and its communities keep shaping their own future.`,
    author: 'Dr. Sunita Devi',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
    publishDate: '2024-03-08',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    category: 'Sustainability',
    tags: ['Eco-tourism', 'Conservation', 'Community'],
    likes: 203,
    isLiked: true,
    isFeatured: false
  }
]

export const blogPosts: BlogPost[] = basePosts.map((post) => {
  const full = fullPosts.find((item) => item.id === post.id)
  return full ? { ...post, ...full } : post
})

export function getBlogPost(id: number): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id)
}
