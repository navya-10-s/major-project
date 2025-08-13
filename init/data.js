const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Modern Loft in Downtown",
    description:
      "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 1200,
    location: "New York City",
    country: "United States",
  },
  {
    title: "Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Historic Villa in Tuscany",
    description:
      "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    image: {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
  },
  {
    title: "Secluded Treehouse Getaway",
    description:
      "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 800,
    location: "Portland",
    country: "United States",
  },
  {
    title: "Beachfront Paradise",
    description:
      "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
  },
  {
    title: "Rustic Cabin by the Lake",
    description:
      "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
  },
  {
    title: "Luxury Penthouse with City Views",
    description:
      "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description:
      "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    image: {
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
  },
  {
    title: "Safari Lodge in the Serengeti",
    description:
      "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    image: {
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania",
  },
  {
    title: "Cliffside Villa in Santorini",
    description:
      "Wake up to breathtaking Aegean Sea views in this luxurious cliffside villa with a private plunge pool.",
    image: {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 4200,
    location: "Santorini",
    country: "Greece",
  },
  {
    title: "Urban Studio in Berlin",
    description:
      "Modern and minimalist studio in the vibrant heart of Berlin. Perfect for solo travelers and couples.",
    image: {
      url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 950,
    location: "Berlin",
    country: "Germany",
  },
  {
    title: "Desert Dome in Joshua Tree",
    description:
      "Experience off-grid living in this unique geodesic dome under a blanket of desert stars.",
    image: {
      url: "https://images.unsplash.com/photo-1584269843271-4d5cb1a0a0b0?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 780,
    location: "Joshua Tree",
    country: "United States",
  },
  {
    title: "Countryside Barn Stay",
    description:
      "Charming renovated barn surrounded by rolling hills and wildflowers, ideal for peaceful getaways.",
    image: {
      url: "https://images.unsplash.com/photo-1564866657313-6f814b9b8f18?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 1100,
    location: "Devon",
    country: "United Kingdom",
  },
  {
    title: "Floating Cabin in Norway",
    description:
      "Stay in a cozy floating cabin with panoramic fjord views and direct access to the water.",
    image: {
      url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 3200,
    location: "Aurland",
    country: "Norway",
  },
  {
    title: "Treetop Glass Dome",
    description:
      "Sleep under the stars in a glass dome nestled high in the treetops, surrounded by nature.",
    image: {
      url: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 1500,
    location: "British Columbia",
    country: "Canada",
  },
  {
    title: "Rooftop Apartment in Paris",
    description:
      "Stylish rooftop apartment with Eiffel Tower views, perfect for a romantic getaway.",
    image: {
      url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 2700,
    location: "Paris",
    country: "France",
  },
  {
    title: "Traditional Ryokan in Kyoto",
    description:
      "Immerse yourself in Japanese culture at this authentic ryokan with tatami rooms and an onsen.",
    image: {
      url: "https://images.unsplash.com/photo-1526481280690-8e9b02e3a8d7?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 1900,
    location: "Kyoto",
    country: "Japan",
  },
  {
    title: "Luxury Cave Suite in Cappadocia",
    description:
      "Stay in a stunning cave suite carved into rock, with a balcony overlooking hot-air balloons at sunrise.",
    image: {
      url: "https://images.unsplash.com/photo-1581605405669-fcdf2b82a17e?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 2500,
    location: "Göreme",
    country: "Turkey",
  },
  {
    title: "Private Safari Tent in Kenya",
    description:
      "Enjoy the thrill of the wild in a luxury safari tent with all modern comforts and guided tours.",
    image: {
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 3700,
    location: "Maasai Mara",
    country: "Kenya",
  },
  {
    title: "Icelandic Cabin with Hot Spring",
    description:
      "Remote cabin surrounded by snowy landscapes, complete with a private geothermal hot spring.",
    image: {
      url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60",
      filename: "listingimage"
    },
    price: 2800,
    location: "Hveragerði",
    country: "Iceland",
  },
  
]

module.exports = { data: sampleListings };
