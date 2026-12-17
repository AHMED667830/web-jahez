/**
 * إعدادات الموقع — كل الروابط الخارجية في مكان واحد.
 * ⚠️ الروابط الحالية مؤقتة: استبدلها بالروابط الرسمية قبل النشر.
 * يُسمح فقط بروابط https لمضيفين معروفين (انظر ALLOWED_HOSTS).
 */
export const LINKS = Object.freeze({
  stores: {
    ios: 'https://apps.apple.com/',          // TODO: رابط جاهز في App Store
    android: 'https://play.google.com/store', // TODO: رابط جاهز في Google Play
    huawei: 'https://appgallery.huawei.com/', // TODO: رابط جاهز في AppGallery
  },
  joinRestaurant: '#join', // TODO: صفحة تسجيل المطاعم
  joinDriver: '#join',     // TODO: صفحة تسجيل السائقين
  joinHomeCook: '#join',   // TODO: صفحة طبخ البيوت
  careers: 'https://jahezgroup.com/',
});

export const ALLOWED_HOSTS = Object.freeze([
  'apps.apple.com', 'play.google.com', 'appgallery.huawei.com',
  'jahezgroup.com', 'www.jahez.net', 'jahez.net',
]);
