/**
 * Section Images Data
 * সকল সেকশন ইমেজ এর পাথ এখানে রাখা আছে।
 * public/image/sections ফোল্ডারে ছবি আপলোড করুন
 */

export const SECTION_IMAGE_BASE = '/image/sections';

// Occasion Based Collection Images
export const occasionImages = {
  birthday: `${SECTION_IMAGE_BASE}/occasion-birthday.jpg`,
  eid: `${SECTION_IMAGE_BASE}/occasion-eid.jpg`,
  wedding: `${SECTION_IMAGE_BASE}/occasion-wedding.jpg`,
  party: `${SECTION_IMAGE_BASE}/occasion-party.jpg`,
  gift: `${SECTION_IMAGE_BASE}/occasion-gift.jpg`,
  familyCombo: `${SECTION_IMAGE_BASE}/occasion-family-combo.jpg`,
};

// Custom Order Section
export const customOrderImage = `${SECTION_IMAGE_BASE}/custom-order-main.jpg`;

// Before & After Images
export const beforeAfterImages = {
  before: `${SECTION_IMAGE_BASE}/before-after-before.jpg`,
  after: `${SECTION_IMAGE_BASE}/before-after-after.jpg`,
};

// Hero Section Banner Images
export const heroImages = {
  banner1: `${SECTION_IMAGE_BASE}/hero-banner-1.jpg`,
  banner2: `${SECTION_IMAGE_BASE}/hero-banner-2.jpg`,
  banner3: `${SECTION_IMAGE_BASE}/hero-banner-3.jpg`,
};

// Contact & About Banners
export const bannerImages = {
  contact: `${SECTION_IMAGE_BASE}/contact-banner.jpg`,
  about: `${SECTION_IMAGE_BASE}/about-banner.jpg`,
};

// Occasion Collection Data with titles
export const occasionCollectionData = [
  {
    title: 'জন্মদিন',
    img: occasionImages.birthday,
    desc: 'বাচ্চাদের জন্মদিনের স্পেশাল হেয়ার ব্যান্ড ও এক্সেসরিজ',
  },
  {
    title: 'ঈদ কালেকশন',
    img: occasionImages.eid,
    desc: 'ঈদের নতুন জামার সাথে মিলিয়ে চমৎকার সব হ্যান্ডমেড ডিজাইন',
  },
  {
    title: 'বিয়ে ও গায়ে হলুদ',
    img: occasionImages.wedding,
    desc: 'হলুদ বা বিয়ের অনুষ্ঠানের জন্য আকর্ষণীয় জুয়েলারি ও ক্লিপ',
  },
  {
    title: 'পার্টি ও প্রোগ্রাম',
    img: occasionImages.party,
    desc: 'যেকোনো পার্টি বা স্কুল প্রোগ্রামের জন্য মানানসই ডিজাইন',
  },
  {
    title: 'গিফট বক্স',
    img: occasionImages.gift,
    desc: 'প্রিয়জনকে উপহার দিতে আমাদের সুন্দর গিফট প্যাকেজ',
  },
  {
    title: 'ফ্যামিলি কম্বো',
    img: occasionImages.familyCombo,
    desc: 'মা ও মেয়ের জন্য একই ডিজাইনের ম্যাচিং এক্সেসরিজ',
  },
];
