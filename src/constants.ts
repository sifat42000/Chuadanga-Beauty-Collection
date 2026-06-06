export const BUSINESS_NAME = "Chuadanga Beauty Collection";
export const TAGLINE = "চুমকি, পুঁতি ও হাতে তৈরি সৌন্দর্য";
export const ADDRESS = "Chuadanga, Bagan para, 7200";
export const PHONE_NUMBER = "01954-031071";
export const WHATSAPP_NUMBER = "8801954031071";
export const COPYRIGHT_YEAR = "2026";

export const WHATSAPP_LINKS = {
  GENERAL: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("আসসালামু আলাইকুম, আমি Chuadanga Beauty Collection থেকে একটি ডিজাইন অর্ডার করতে চাই।")}`,
  PRODUCT: (productName: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`আসসালামু আলাইকুম, আমি ${productName} অর্ডার করতে চাই।`)}`,
};

export const SOCIAL_LINKS = {
  FACEBOOK: "https://www.facebook.com/profile.php?id=61568348288424",
  INSTAGRAM: "https://www.instagram.com/chuadangabeautycollection",
};
