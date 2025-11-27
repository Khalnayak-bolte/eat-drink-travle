// src/data/homeData.js
// Centralized page data used by multiple components (Navbar, Hero, ClientsGrid, Testimonials, BlogPreview, CTA)

export const navLinks = [
  { id: "nav-home", name: "Home", href: "/" },
  { id: "nav-about", name: "About", href: "/about" },
  { id: "nav-services", name: "Services", href: "/services" },
  { id: "nav-contact", name: "Contact", href: "/contact" },
  { id: "nav-blog", name: "Blog", href: "/blog" },
  { id: "nav-apply", name: "Apply", href: "/apply" },
];

export const hero = {
  title: "We paint your\nSocial Media Wall!",
  kicker: "With Social Media Marketing",
  description:
    "We are a team of ace brand strategists working with business founders to provide support and create their scalable story on the internet. We process the best brand stories on the internet.",
  cta: "LEARN MORE",
  // matches public/assets/hero/hero-image.png
  illustration: "/assets/hero/hero-image.png",
};

export const clients = [
  { id: "client-1", logo: "/assets/clients/client1.png", alt: "Client 1", name: "Client 1", link: "#" },
  { id: "client-2", logo: "/assets/clients/client2.png", alt: "Client 2", name: "Client 2", link: "#" },
  { id: "client-3", logo: "/assets/clients/client3.png", alt: "Client 3", name: "Client 3", link: "#" },
  // if you have client4..client8, add them here with the same pattern
];

export const testimonials = [
  {
    id: "t-1",
    quote:
      "Always a pleasure to work with OkThen. Such a professional and happy people they are!",
    author: "Aruuu Kumbhar",
    role: "MAINTENANCEWALE.IN",
    // matches public/assets/testimonials/user1.jpg
    avatar: "/assets/testimonials/user1.jpg",
  },
  {
    id: "t-2",
    quote:
      "When we saw their pitch, we thought they will charge lots of money... they showed us a simple and visionary way.",
    author: "Minu Madhyan",
    role: "Empire Cleaning Services",
    // matches public/assets/testimonials/user2.jpg
    avatar: "/assets/testimonials/user2.jpg",
    featured: true, // used by UI to highlight
  },
  // add more testimonials if you have them
];

export const posts = [
  {
    id: "post-1",
    title: "Inside OkThen’s ‘No Rush’ Policy",
    excerpt:
      "Join us at OkThen, where deadlines are but gentle suggestions, and meetings start fashionably late.",
    // matches public/assets/blog/post1.jpg
    thumb: "/assets/blog/post1.jpg",
    link: "/blog/no-rush-policy",
  },
  {
    id: "post-2",
    title: "The Power of Social Media Content Creation",
    excerpt:
      "In the digital age we live in, social media has become a big deal. Learn how to rock your brand with great posts.",
    // matches public/assets/blog/post2.jpg
    thumb: "/assets/blog/post2.jpg",
    link: "/blog/social-media-content-creation",
  },
  {
    id: "post-3",
    title: "More posts coming soon",
    excerpt:
      "Placeholder for additional blog entries.",
    thumb: "/assets/blog/post3.jpg",
    link: "/blog/post-3",
  },
];

export const contact = {
  phone: "+91 9699353876",
  email: "say@okthen.online",
  address: "Dombivali, Thane",
};
