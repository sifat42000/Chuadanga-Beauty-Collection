/**
 * Rupkotha Handmade - Gallery Data
 * এই ফাইলে নতুন গ্যালারি ছবি সহজেই যোগ করা যাবে।
 * public/image/gallery ফোল্ডারে ছবি আপলোড করে galleryItems অ্যারেতে image পাথ দিন।
 */

export const GALLERY_IMAGE_BASE = '/image/gallery';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  productId?: string;
}

export const galleryItems: GalleryItem[] = [ 
  {
    id: "gallery-1",
    title: "পার্টি হেয়ার ব্যান্ড ডিজাইন",
    category: "হেয়ার ব্যান্ড",
    image: "/image/gallery/gallery-1.webp",
    productId: "party-hair-band"
  },
  {
    id: "gallery-2",
    title: "ঈদ স্পেশাল কালেকশন",
    category: "পার্টি কালেকশন",
    image: "/image/gallery/gallery-2.webp",
    productId: "eid-clip-set"
  },
  {
    id: "gallery-3",
    title: "বাচ্চাদের রঙ্গিন ক্লিপ",
    category: "বাচ্চাদের এক্সেসরিজ",
    image: "/image/gallery/gallery-3.webp",
    productId: "baby-girl-clip-set"
  },
  {
    id: "gallery-4",
    title: "পুঁতির সূক্ষ্ম কারুকাজ",
    category: "সাইড ক্লিপ",
    image: "/image/gallery/gallery-4.webp",
    productId: "beaded-side-clip"
  },
  {
    id: "gallery-5",
    title: "বিবাহের ব্রাইডাল কম্ব",
    category: "পার্টি কালেকশন",
    image: "/image/gallery/gallery-5.webp",
    productId: "bridal-hair-accessories"
  },
  {
    id: "gallery-6",
    title: "ভিন্নধর্মী স্টোন ক্লিপ",
    category: "চুলের ক্লিপ",
    image: "/image/gallery/gallery-6.webp",
    productId: "stone-hair-clip"
  },
  {
    id: "gallery-7",
    title: "জামায় চুমকির কাজ",
    category: "জামা-কাপড় ডিজাইন",
    image: "/image/gallery/gallery-7.webp",
    productId: "chumki-dress-design"
  },
  {
    id: "gallery-8",
    title: "কাস্টম নাম ডিজাইন",
    category: "কাস্টম অর্ডার",
    image: "/image/gallery/gallery-8.webp",
    productId: "custom-name-design"
  }
];

export const galleryCategories = ['সবগুলো', ...Array.from(new Set(galleryItems.map((item) => item.category))).sort()];
