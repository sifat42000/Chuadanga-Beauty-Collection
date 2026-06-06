/**
 * Rupkotha Handmade - Product Data
 * এই ফাইলে আপনি নতুন প্রোডাক্ট যোগ করতে পারবেন।
 * প্রতিটি প্রোডাক্টের জন্য public/image/products ফোল্ডারে ছবি আপলোড করে
 * image প্রপার্টিতে সেই ফাইলের পাথ দিন।
 */
export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  shortDescription: string;
  description: string;
  materials: string[];
  colors: string[];
  customizable: boolean;
  deliveryTime: string;
  occasion: string;
}

export const PRODUCT_IMAGE_BASE = '/image/products';

/**
 * Rupkotha Handmade - Product Data
 * সব real product image public/image/products folder-এর ভিতরে replace করতে হবে।
 */
export const products: Product[] = [
  {
    id: "party-hair-band",
    name: "পার্টি হেয়ার ব্যান্ড",
    category: "হেয়ার ব্যান্ড",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/party-hair-band.webp",
    shortDescription: "পার্টি ও বিশেষ দিনের জন্য সুন্দর চুমকি-পুঁতির হেয়ার ব্যান্ড।",
    description: "চুমকি, পুঁতি, স্টোন ও নরম finishing দিয়ে তৈরি premium handmade hair band. এটি যেকোনো অনুষ্ঠানের সাজে আভিজাত্য যোগ করবে।",
    materials: ["চুমকি", "পুঁতি", "স্টোন", "রিবন"],
    colors: ["পিংক", "গোল্ডেন", "হোয়াইট"],
    customizable: true,
    deliveryTime: "৩–৫ দিন",
    occasion: "পার্টি, জন্মদিন, ঈদ"
  },
  {
    id: "baby-girl-clip-set",
    name: "বেবি গার্ল ক্লিপ সেট",
    category: "বাচ্চাদের এক্সেসরিজ",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/baby-girl-clip-set.webp",
    shortDescription: "ছোট সোনামণিদের জন্য কিউট ও আরামদায়ক ক্লিপ সেট।",
    description: "বাচ্চাদের নরম চুলের কথা মাথায় রেখে ডিজাইন করা হয়েছে। এতে কোনো ধারালো অংশ নেই, তাই এটি নিরাপদ।",
    materials: ["সাটিন", "কটন", "প্লাস্টিক ক্লিপ"],
    colors: ["রেড", "ব্লু", "ইয়োলো"],
    customizable: false,
    deliveryTime: "২–৩ দিন",
    occasion: "জন্মদিন, ঘরোয়া অনুষ্ঠান"
  },
  {
    id: "chumki-dress-design",
    name: "চুমকি কাজের ড্রেস ডিজাইন",
    category: "জামা-কাপড় ডিজাইন",
    price: "কাজের উপর নির্ভরশীল",
    image: "/image/products/chumki-dress-design.webp",
    shortDescription: "আপনার প্রিয় ড্রেসকে সাজিয়ে তুলুন নিপুণ চুমকির বুননে।",
    description: "আমরা কাস্টম রিকুয়েস্ট অনুযায়ী জামার হাতা, গলা বা বডিতে চুমকি ও পুঁতির কাজ করে থাকি।",
    materials: ["চুমকি", "পুঁতি", "সুতা"],
    colors: ["কাস্টমাইজড"],
    customizable: true,
    deliveryTime: "৭–১০ দিন",
    occasion: "বিয়ে, উৎসব"
  },
  {
    id: "beaded-side-clip",
    name: "পুঁতির সাইড ক্লিপ",
    category: "সাইড ক্লিপ",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/beaded-side-clip.webp",
    shortDescription: "মুক্তো এবং কাঁচের পুঁতি দিয়ে তৈরি মার্জিত সাইড ক্লিপ।",
    description: "খুবই ছিমছাম অথচ রুচিশীল এই সাইড ক্লিপটি যেকোনো শাড়ি বা কামিজের সাথে মানিয়ে যাবে।",
    materials: ["মুক্তো", "পুঁতি", "মেটাল ক্লিপ"],
    colors: ["অফ-হোয়াইট", "গোল্ডেন"],
    customizable: true,
    deliveryTime: "৩ দিন",
    occasion: "অফিস, দাওয়াত"
  },
  {
    id: "stone-hair-clip",
    name: "স্টোন ও পুঁতির হেয়ার ক্লিপ",
    category: "চুলের ক্লিপ",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/stone-hair-clip.webp",
    shortDescription: "হেভি স্টোন ওয়ার্ক এবং রঙিন পুঁতির সমন্বয়।",
    description: "বড় সাইজের এই ক্লিপটি চুলে চমৎকার একটি লুক দেয়। এর পাথরের কাজগুলো অত্যন্ত টেকসই এবং উজ্জ্বল।",
    materials: ["পাথর", "বিডস", "মেটাল"],
    colors: ["মাল্টিকালার", "ব্ল্যাক"],
    customizable: false,
    deliveryTime: "৩–৪ দিন",
    occasion: "বিয়ে, উৎসব"
  },
  {
    id: "birthday-hair-band",
    name: "জন্মদিন স্পেশাল হেয়ার ব্যান্ড",
    category: "হেয়ার ব্যান্ড",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/birthday-hair-band.webp",
    shortDescription: "জন্মদিনের আমেজ ফুটিয়ে তুলতে গ্লিটার ক্লিপ ও ব্যান্ড।",
    description: "জন্মদিনে সবার নজরে থাকতে এই স্পেশাল থিম ব্যান্ডটি বেছে নিন। এতে কাস্টম নাম বসানোর সুবিধাও রয়েছে।",
    materials: ["গ্লিটার", "ফেব্রিক", "ব্যান্ড"],
    colors: ["পিংক", "স্কাই ব্লু"],
    customizable: true,
    deliveryTime: "৫ দিন",
    occasion: "জন্মদিন"
  },
  {
    id: "eid-clip-set",
    name: "ঈদ কালেকশন ক্লিপ সেট",
    category: "পার্টি কালেকশন",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/eid-clip-set.webp",
    shortDescription: "ঈদের নতুন জামার সাথে পারফেক্ট ম্যাচিং সেট।",
    description: "ঈদের আনন্দকে আরও বাড়িয়ে দিতে আমরা নিয়ে এসেছি এই প্রিমিয়াম সেট। এতে হেয়ার ব্যান্ড এবং ম্যাচিং ক্লিপ থাকে।",
    materials: ["জরি", "পাথর", "ফেব্রিক"],
    colors: ["রেড", "গ্রিন", "ব্লু"],
    customizable: true,
    deliveryTime: "৪–৬ দিন",
    occasion: "ঈদ"
  },
  {
    id: "gaye-holud-accessories",
    name: "গায়ে হলুদ ম্যাচিং এক্সেসরিজ",
    category: "পার্টি কালেকশন",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/gaye-holud-accessories.webp",
    shortDescription: "হলুদ অনুষ্ঠানের জন্য ফ্লোরাল জুয়েলারি সেট।",
    description: "গায়ে হলুদের সাজ সম্পূর্ণ করতে আমাদের এই ফ্লোরাল সেটটি বেছে নিন। এতে টিয়ারা ও কানের দুল অন্তর্ভুক্ত।",
    materials: ["আর্টিফিশিয়াল ফ্লাওয়ার", "বিডস"],
    colors: ["হলুদ", "কমলা"],
    customizable: true,
    deliveryTime: "৫–৭ দিন",
    occasion: "গায়ে হলুদ"
  },
  {
    id: "dress-chumki-work",
    name: "জামার উপর চুমকি ডিজাইন",
    category: "জামা-কাপড় ডিজাইন",
    price: "কাজের উপর নির্ভরশীল",
    image: "/image/products/dress-chumki-work.webp",
    shortDescription: "সম্পূর্ণ ড্রেসে রাজকীয় চুমকি ও কারচুপির কাজ।",
    description: "ভারী কাজের ড্রেস পছন্দ করলে আমাদের এই সার্ভিসটি আপনার জন্য। দক্ষ কারিগর দ্বারা সম্পূর্ণ ড্রেসে চুমকির বুনন করা হয়।",
    materials: ["চুমকি", "সুতা"],
    colors: ["কাস্টমাইজড"],
    customizable: true,
    deliveryTime: "১৫–২০ দিন",
    occasion: "বিয়ে, পার্টি"
  },
  {
    id: "baby-matching-set",
    name: "বাচ্চাদের ম্যাচিং সেট",
    category: "বাচ্চাদের এক্সেসরিজ",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/baby-matching-set.webp",
    shortDescription: "হেয়ার ব্যান্ড ও ক্লিপের কিউট কম্বো সেট।",
    description: "বাচ্চাদের জন্য চমৎকার উপহার হতে পারে এই ম্যাচিং সেটটি। এটি একটি সুন্দর গিফট বক্স সহ সরবরাহ করা হয়।",
    materials: ["রিবন", "ফেব্রিক"],
    colors: ["পাস্টেল"],
    customizable: false,
    deliveryTime: "৩ দিন",
    occasion: "গিফট, উৎসব"
  },
  {
    id: "bridal-hair-accessories",
    name: "ব্রাইডাল হেয়ার এক্সেসরিজ",
    category: "পার্টি কালেকশন",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/bridal-hair-accessories.webp",
    shortDescription: "নববধূর জন্য স্পেশাল স্টোন স্টাডেড পিন ও কম্ব।",
    description: "বিয়ের সাজকে আরও আকর্ষণীয় করতে আমাদের এই ব্রাইডাল এক্সেসরিজগুলো ব্যবহার করুন।",
    materials: ["ক্রিস্টাল", "পাথর"],
    colors: ["সিলভার", "গোল্ডেন"],
    customizable: true,
    deliveryTime: "৫–৬ দিন",
    occasion: "বিয়ে"
  },
  {
    id: "custom-name-design",
    name: "কাস্টম নাম লেখা ডিজাইন",
    category: "কাস্টম অর্ডার",
    price: "দাম জানতে ইনবক্স করুন",
    image: "/image/products/custom-name-design.webp",
    shortDescription: "হেয়ার ব্যান্ড বা ক্লিপে আপনার নাম বসিয়ে দিন।",
    description: "নিজেকে অনন্য করতে আপনার নাম বা পছন্দের কোনো লেখা দিয়ে তৈরি করে নিন কাস্টম এক্সেসরিজ।",
    materials: ["এক্রাইলিক", "গ্লিটার"],
    colors: ["গোল্ডেন", "সিলভার"],
    customizable: true,
    deliveryTime: "৪–৫ দিন",
    occasion: "ব্যক্তিগত ব্যবহার, উপহার"
  }
];

export const productCategories = ['সবগুলো', ...Array.from(new Set(products.map((product) => product.category))).sort()];

