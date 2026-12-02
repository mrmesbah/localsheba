/**
 * LOCAL SHEBA - Responsive Progressive Web Application (PWA)
 * Material Design 3 Architecture, Android App Interface & i18n Logic
 */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 1. Location data lives in js/locations.js (Division > District > Upazila > Area)
  // --------------------------------------------------------------------------
  const Loc = window.LocationData;

  // --------------------------------------------------------------------------
  // 2. Categories Data (28 Local Service Categories)
  // --------------------------------------------------------------------------
  const CATEGORIES = [
    { id: 'kathmistri', icon: 'fa-solid fa-hammer', en: 'Carpenter', bn: 'কাঠমিস্ত্রি', count: 35 },
    { id: 'rajmistri', icon: 'fa-solid fa-trowel-bricks', en: 'Mason', bn: 'রাজমিস্ত্রি', count: 48 },
    { id: 'electrician', icon: 'fa-solid fa-bolt', en: 'Electrician', bn: 'ইলেকট্রিশিয়ান', count: 62 },
    { id: 'plumber', icon: 'fa-solid fa-faucet-drip', en: 'Plumber', bn: 'প্লাম্বার', count: 41 },
    { id: 'auto_driver', icon: 'fa-solid fa-truck-pickup', en: 'Auto Driver', bn: 'অটো চালক', count: 88 },
    { id: 'truck_driver', icon: 'fa-solid fa-truck', en: 'Truck / Pickup Driver', bn: 'ট্রাক ও পিকআপ ড্রাইভার', count: 26 },
    { id: 'home_tutor', icon: 'fa-solid fa-graduation-cap', en: 'Home Tutor', bn: 'গৃহশিক্ষক', count: 74 },
    { id: 'home_rent', icon: 'fa-solid fa-house-chimney-window', en: 'House Rent', bn: 'বাসা ভাড়া', count: 30 },
    { id: 'mechanic', icon: 'fa-solid fa-wrench', en: 'Mechanic', bn: 'মেকানিক ও মিস্ত্রি', count: 56 },
    { id: 'cleaning_service', icon: 'fa-solid fa-broom', en: 'Cleaning Service', bn: 'ক্লিনিং সার্ভিস', count: 22 },
    { id: 'delivery', icon: 'fa-solid fa-box', en: 'Delivery & Courier', bn: 'ডেলিভারি বয়', count: 39 },
    { id: 'beauty_service', icon: 'fa-solid fa-scissors', en: 'Beauty & Salon', bn: 'বিউটি সার্ভিস ও সেলুন', count: 45 },
    { id: 'doctor', icon: 'fa-solid fa-user-doctor', en: 'Doctor & Medical', bn: 'ডাক্তার ও স্বাস্থ্যসেবা', count: 32 },
    { id: 'ac_technician', icon: 'fa-solid fa-snowflake', en: 'AC Technician', bn: 'এসি টেকনিশিয়ান', count: 29 },
    { id: 'fridge_mechanic', icon: 'fa-solid fa-temperature-arrow-down', en: 'Fridge Mechanic', bn: 'ফ্রিজ মেকানিক', count: 24 },
    { id: 'mobile_mechanic', icon: 'fa-solid fa-mobile-screen-button', en: 'Mobile Repair', bn: 'মোবাইল রিপেয়ার', count: 52 },
    { id: 'car_driver', icon: 'fa-solid fa-car', en: 'Car Driver', bn: 'কার ড্রাইভার', count: 45 },
    { id: 'painter', icon: 'fa-solid fa-paint-roller', en: 'Painter', bn: 'রঙ মিস্ত্রি', count: 31 },
    { id: 'tiles_worker', icon: 'fa-solid fa-border-all', en: 'Tiles Worker', bn: 'টাইলস মিস্ত্রি', count: 28 },
    { id: 'welder', icon: 'fa-solid fa-fire-flame-curved', en: 'Welding Repair', bn: 'ওয়েল্ডিং মিস্ত্রি', count: 19 },
    { id: 'computer_tech', icon: 'fa-solid fa-laptop-code', en: 'Computer Repair', bn: 'কম্পিউটার টেকনিশিয়ান', count: 37 },
    { id: 'internet_tech', icon: 'fa-solid fa-wifi', en: 'Internet Tech', bn: 'ইন্টারনেট টেকনিশিয়ান', count: 25 },
    { id: 'generator_mechanic', icon: 'fa-solid fa-car-battery', en: 'Generator Mechanic', bn: 'জেনারেটর মেকানিক', count: 15 },
    { id: 'motorcycle_mechanic', icon: 'fa-solid fa-motorcycle', en: 'Motorcycle Mechanic', bn: 'মোটরসাইকেল মেকানিক', count: 43 },
    { id: 'nurse', icon: 'fa-solid fa-heart-pulse', en: 'Nurse & Caregiver', bn: 'নার্স ও কেয়ারগিভার', count: 21 },
    { id: 'lawyer', icon: 'fa-solid fa-scale-balanced', en: 'Lawyer & Legal', bn: 'আইনজীবী ও আইনি সহায়তা', count: 18 },
    { id: 'photographer', icon: 'fa-solid fa-camera', en: 'Photographer', bn: 'ফটোগ্রাফার', count: 27 },
    { id: 'tailor', icon: 'fa-solid fa-shirt', en: 'Tailor', bn: 'দর্জি', count: 50 }
  ];

  // --------------------------------------------------------------------------
  // 3. Mock Service Providers Initial Data
  // --------------------------------------------------------------------------
  const DEFAULT_PROVIDERS = [
    {
      id: 'prov_1',
      name: 'Md. Rafiqul Islam',
      phone: '01712345678',
      categoryId: 'electrician',
      categoryName: { en: 'Electrician', bn: 'ইলেকট্রিশিয়ান' },
      unionId: 'bapta',
      unionName: { en: 'Bapta Union', bn: 'বাপ্তা ইউনিয়ন' },
      experience: { en: '5 Years', bn: '৫ বছর' },
      rating: 4.9,
      reviewsCount: 38,
      verified: true,
      boosted: true,
      avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=200&q=80',
      bio: {
        en: 'Professional electrician for residential wiring, fan, motor, and line troubleshooting.',
        bn: 'বাড়িঘরের ওয়্যারিং, ফ্যান, মোটর ও ইলেকট্রিক লাইনের সকল কাজের অভিজ্ঞ কারিগর।'
      },
      lastActive: '10 mins ago'
    },
    {
      id: 'prov_2',
      name: 'Md. Karim Hossain',
      phone: '01811223344',
      categoryId: 'rajmistri',
      categoryName: { en: 'Mason', bn: 'রাজমিস্ত্রি' },
      unionId: 'shibpur',
      unionName: { en: 'Shibpur Union', bn: 'শিবপুর ইউনিয়ন' },
      experience: { en: '12 Years', bn: '১২ বছর' },
      rating: 4.8,
      reviewsCount: 52,
      verified: true,
      boosted: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      bio: {
        en: 'Expert head mason for building foundations, brick laying, plaster, and roof casting.',
        bn: 'দালান কোঠা, ছাদ ঢালাই, গাথুনি ও প্লাস্টারের হেড রাজমিস্ত্রি।'
      },
      lastActive: '2 mins ago'
    },
    {
      id: 'prov_3',
      name: 'Nusrat Jahan',
      phone: '01999887766',
      categoryId: 'home_tutor',
      categoryName: { en: 'Home Tutor', bn: 'গৃহশিক্ষক' },
      unionId: 'velumia',
      unionName: { en: 'Velumia Union', bn: 'ভেলুমিয়া ইউনিয়ন' },
      experience: { en: '4 Years', bn: '৪ বছর' },
      rating: 5.0,
      reviewsCount: 29,
      verified: true,
      boosted: false,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      bio: {
        en: 'B.Sc in Mathematics. Teaching primary and high school students with care.',
        bn: 'গণিতে বি.এসসি। প্রাথমিক ও মাধ্যমিক শিক্ষার্থীদের যত্ন সহকারে পড়াই।'
      },
      lastActive: '1 hour ago'
    },
    {
      id: 'prov_4',
      name: 'Anowar Hossain',
      phone: '01755443322',
      categoryId: 'plumber',
      categoryName: { en: 'Plumber', bn: 'প্লাম্বার' },
      unionId: 'kachia',
      unionName: { en: 'Kachia Union', bn: 'কাচিয়া ইউনিয়ন' },
      experience: { en: '8 Years', bn: '৮ বছর' },
      rating: 4.7,
      reviewsCount: 21,
      verified: true,
      boosted: true,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      bio: {
        en: 'Sanitary fitting, water motor installation, pipe leak repair expert.',
        bn: 'স্যানিটারি ফিটিং, মোটর বসানো ও বাথরুমের পাইপ লিক রিপেয়ার স্পেশালিস্ট।'
      },
      lastActive: '5 mins ago'
    },
    {
      id: 'prov_5',
      name: 'Md. Selim Reza',
      phone: '01633221100',
      categoryId: 'auto_driver',
      categoryName: { en: 'Auto Driver', bn: 'অটো চালক' },
      unionId: 'purba_ilisha',
      unionName: { en: 'Purba Ilisha Union', bn: 'পূর্ব ইলিশা ইউনিয়ন' },
      experience: { en: '6 Years', bn: '৬ বছর' },
      rating: 4.9,
      reviewsCount: 44,
      verified: true,
      boosted: false,
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
      bio: {
        en: 'Safe and fast easybike service across Bhola Sadar and Ilisha Ghat.',
        bn: 'ইলিশা ঘাট থেকে ভোলা সদর এবং আশপাশের যেকোনো রুটে নিরাপদ অটো রাইড।'
      },
      lastActive: 'Just now'
    },
    {
      id: 'prov_6',
      name: 'Dr. Shahin Alam',
      phone: '01844556677',
      categoryId: 'doctor',
      categoryName: { en: 'Doctor & Medical', bn: 'ডাক্তার ও স্বাস্থ্যসেবা' },
      unionId: 'dhania',
      unionName: { en: 'Dhania Union', bn: 'ধনিয়া ইউনিয়ন' },
      experience: { en: '10 Years', bn: '১০ বছর' },
      rating: 4.9,
      reviewsCount: 65,
      verified: true,
      boosted: true,
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80',
      bio: {
        en: 'MBBS (Dhaka). General Physician providing home medical care and health checkups.',
        bn: 'এমবিবিএস (ঢাকা)। জরুরি প্রাথমিক চিকিৎসা ও হোম কল পেশেন্ট কেয়ার।'
      },
      lastActive: '15 mins ago'
    }
  ];

  // --------------------------------------------------------------------------
  // 4. Internationalization Dictionary (i18n)
  // --------------------------------------------------------------------------
  const TRANSLATIONS = {
    en: {
      tapToChangeLoc: 'Tap to change location',
      searchPlaceholder: 'Search service or provider...',
      categoriesTitle: 'Service Categories',
      seeAll: 'See All →',
      appName: 'Local Seba',
      homeHeroTitle: 'All local services, now in your hands.',
      welcomeBannerBadge: 'Welcome to Local Seba',
      homeHeroSub: 'Trusted hands in your area, just one click away.',
      heroTitleA: 'All local services,',
      heroTitleB: 'now in your hands',
      locSearchPlaceholder: 'Type a union or pourashava name...',
      authTitle: 'Welcome! Sign in to your account',
      authSubtitle: 'Sign in or create an account to find or offer services',
      authTrustSecure: 'Secure',
      authTrustVerified: 'Verified providers',
      authTrustFree: 'Completely free',
      btnGoogle: 'Continue with Google',
      btnFacebook: 'Continue with Facebook',
      phName: 'e.g. Md. Sabbir Hossain',
      phMinPassword: 'At least 6 characters',
      findServicesNearYou: '🔍 Find a Service Provider',
      btnAddService: '🛠 Become a Service Provider',
      sectionTopRated: 'Top Rated Providers',
      sectionBoosted: 'Pro Providers',
      sectionRecent: 'Recently Active',
      sectionNearYou: 'Providers Near You',
      allCategories: 'All Service Categories',
      catSearchPlaceholder: 'Search category name...',
      lblProviders: 'Providers',
      tabHome: 'Home',
      tabSaved: 'Saved',
      tabAddService: 'Add Service',
      tabMessages: 'Messages',
      tabProfile: 'Profile',
      selectLocationTitle: 'Select Your Location',
      lblDistrict: 'District',
      lblUnion: 'Union / Area',
      btnSaveLocation: 'Apply Location',
      addServiceModalTitle: 'Add Service Profile',
      addServiceSubtitle: 'Register as a service provider or list your skilled service in your union to get local jobs.',
      lblFullName: 'Full Name',
      lblMobile: 'Mobile Number',
      lblCategory: 'Service Category',
      lblExperience: 'Experience',
      lblServiceCharge: 'Service Rate / Fee',
      lblAboutMe: 'About Your Service',
      lblBoostProfile: 'Boost Profile',
      boostToggleLabel: 'Stay on Top of Listings (Boost Profile 🔥)',
      btnSubmitService: 'Publish Service',
      btnCancel: 'Cancel',
      savedProvidersTitle: 'Your Saved Favorite Providers',
      chatTitle: 'Messages',
      switchRoleLabel: 'Switch Account Mode',
      roleCustomer: 'Customer',
      roleProvider: 'Service Provider',
      editProfileTitle: 'Edit Provider Profile',
      btnSaveProfile: 'Save Profile',
      btnCall: 'Call Now',
      btnProfile: 'View Profile',
      btnChat: 'Chat',
      statBooked: 'Booked Services',
      statSaved: 'Saved Providers',
      statActiveChats: 'Active Chats',
      btnLogin: 'Login',
      btnSignup: 'Create Account',
      btnLogout: 'Logout',
      distBhola: 'Bhola',
      optAllCategories: 'All Categories',
      optAllUnions: 'All Unions',
      optAllRatings: 'All Ratings',
      btnFilter: 'Filter',
      optSortRating: 'Top Rated',
      optSortExp: 'Most Experienced',
      optSortRecent: 'Recently Active',
      filterVerifiedOnly: 'Verified Only ✓',
      filterBoostedOnly: 'Boosted Only 🔥',
      favCategoriesTitle: 'Favorite Service Categories',
      custRoleBadge: 'Customer Account',
      lblPhotoUrl: 'Photo URL',
      lblProfession: 'Profession / Title',
      lblWorkingHours: 'Working Hours',
      provOnlineStatus: 'Available for Service',
      provOfflineStatus: 'Currently Busy',
      onlineLabel: 'Online',
      offlineLabel: 'Offline',
      lblEmailOrPhone: 'Email or Mobile Number',
      lblPassword: 'Password',
      lblNewPassword: 'Create New Password',
      btnForgotPassword: 'Forgot Password?',
      lblOrDivider: 'OR',
      lblNoAccount: "Don't have an account?",
      lblAlreadyAccount: 'Already have an account?',
      lblAccountType: 'Select Account Type:',
      lblCustomerMode: 'Customer',
      lblProviderMode: 'Provider'
    },
    bn: {
      tapToChangeLoc: 'অবস্থান পরিবর্তন করুন',
      searchPlaceholder: 'সেবা বা সেবাদাতা খুঁজুন...',
      categoriesTitle: 'ক্যাটাগরিসমূহ',
      seeAll: 'সবগুলো দেখুন →',
      appName: 'লোকাল সেবা',
      homeHeroTitle: 'সকল লোকাল সেবা এখন হাতের মুঠোয়।',
      welcomeBannerBadge: 'লোকাল সেবায় স্বাগতম',
      homeHeroSub: 'আপনার এলাকার বিশ্বস্ত হাত, এক ক্লিকেই।',
      heroTitleA: 'সকল লোকাল সেবা',
      heroTitleB: 'এখন হাতের মুঠোয়',
      locSearchPlaceholder: 'ইউনিয়ন বা পৌরসভার নাম লিখুন...',
      authTitle: 'স্বাগতম! অ্যাকাউন্টে প্রবেশ করুন',
      authSubtitle: 'সেবা নিতে বা সেবা দিতে লগইন করুন অথবা নতুন অ্যাকাউন্ট খুলুন',
      authTrustSecure: 'নিরাপদ',
      authTrustVerified: 'যাচাইকৃত সেবাদাতা',
      authTrustFree: 'সম্পূর্ণ ফ্রি',
      btnGoogle: 'Google দিয়ে চালিয়ে যান',
      btnFacebook: 'Facebook দিয়ে চালিয়ে যান',
      phName: 'যেমন: মোঃ সাব্বির হোসেন',
      phMinPassword: 'সর্বনিম্ন ৬ অক্ষর',
      findServicesNearYou: '🔍 সেবা খুঁজুন',
      btnAddService: '🛠 সেবা প্রদান করুন',
      sectionTopRated: 'শীর্ষ রেটেড সেবাদাতা',
      sectionBoosted: 'প্রো সেবাদাতা',
      sectionRecent: 'সাম্প্রতিক সক্রিয়',
      sectionNearYou: 'আপনার কাছাকাছি',
      allCategories: 'সকল সেবা ক্যাটাগরি',
      catSearchPlaceholder: 'ক্যাটাগরি সার্চ করুন...',
      lblProviders: 'সেবাদাতা',
      tabHome: 'হোম',
      tabSaved: 'সেভড',
      tabAddService: 'সেবা যোগ করুন',
      tabMessages: 'মেসেজ',
      tabProfile: 'প্রোফাইল',
      selectLocationTitle: 'আপনার অবস্থান নির্বাচন করুন',
      lblDistrict: 'জেলা',
      lblUnion: 'ইউনিয়ন / এলাকা নির্বাচন করুন',
      btnSaveLocation: 'অবস্থান প্রয়োগ করুন',
      addServiceModalTitle: 'নতুন সেবা যুক্ত করুন',
      addServiceSubtitle: 'আপনার নিজ ইউনিয়নে আপনার স্কিল বা লোকাল সার্ভিস প্রকাশ করে কাজ ও কাস্টমার পান।',
      lblFullName: 'পূর্ণ নাম',
      lblMobile: 'মোবাইল নম্বর',
      lblCategory: 'সেবা ক্যাটাগরি',
      lblExperience: 'অভিজ্ঞতা',
      lblServiceCharge: 'মজুরি বা চার্জ',
      lblAboutMe: 'আপনার সেবা সম্পর্কে লিখুন',
      lblBoostProfile: 'প্রোফাইল বুস্ট করুন',
      boostToggleLabel: 'তালিকার শীর্ষে থাকুন (বুস্ট প্রোফাইল 🔥)',
      btnSubmitService: 'সেবা প্রকাশ করুন',
      btnCancel: 'বাতিল',
      savedProvidersTitle: 'আপনার পছন্দের সেবাদাতা',
      chatTitle: 'মেসেজসমূহ',
      switchRoleLabel: 'অ্যাকাউন্ট মোড পরিবর্তন করুন',
      roleCustomer: 'গ্রাহক',
      roleProvider: 'সেবাদাতা',
      editProfileTitle: 'সেবাদাতা প্রোফাইল সম্পাদনা করুন',
      btnSaveProfile: 'সংরক্ষণ করুন',
      btnCall: 'কল করুন',
      btnProfile: 'প্রোফাইল',
      btnChat: 'মেসেজ',
      statBooked: 'বুকিং করা কাজ',
      statSaved: 'সেভড সেবাদাতা',
      statActiveChats: 'সক্রিয় চ্যাট',
      btnLogin: 'লগইন করুন',
      btnSignup: 'অ্যাকাউন্ট তৈরি',
      btnLogout: 'লগআউট',
      distBhola: 'ভোলা',
      optAllCategories: 'সকল ক্যাটাগরি',
      optAllUnions: 'সকল ইউনিয়ন',
      optAllRatings: 'যেকোনো রেটিং',
      btnFilter: 'ফিল্টার',
      optSortRating: 'সর্বোচ্চ রেটিং',
      optSortExp: 'সর্বোচ্চ অভিজ্ঞতা',
      optSortRecent: 'সর্বশেষ সক্রিয়',
      filterVerifiedOnly: 'শুধু যাচাইকৃত ✓',
      filterBoostedOnly: 'শুধু বুস্টেড সেবাদাতা 🔥',
      favCategoriesTitle: 'পছন্দের সেবা ক্যাটাগরি',
      custRoleBadge: 'গ্রাহক অ্যাকাউন্ট',
      lblPhotoUrl: 'ছবি URL',
      lblProfession: 'পেশা / পদবী',
      lblWorkingHours: 'কর্মঘণ্টা / সময়সূচি',
      provOnlineStatus: 'সেবার জন্য উপলব্ধ',
      provOfflineStatus: 'বর্তমানে ব্যস্ত',
      onlineLabel: 'অনলাইন',
      offlineLabel: 'অফলাইন',
      lblEmailOrPhone: 'ইমেইল অথবা মোবাইল নম্বর',
      lblPassword: 'পাসওয়ার্ড',
      lblNewPassword: 'নতুন পাসওয়ার্ড তৈরি করুন',
      btnForgotPassword: 'পাসওয়ার্ড ভুলে গেছেন?',
      lblOrDivider: 'অথবা',
      lblNoAccount: 'অ্যাকাউন্ট নেই?',
      lblAlreadyAccount: 'ইতিমধ্যে অ্যাকাউন্ট আছে?',
      lblAccountType: 'অ্যাকাউন্টের ধরণ:',
      lblCustomerMode: 'গ্রাহক',
      lblProviderMode: 'সেবাদাতা'
    }
  };

  // --------------------------------------------------------------------------
  // 5. State Management & Persistent LocalStorage
  // --------------------------------------------------------------------------
  let currentLang = localStorage.getItem('loc_sheba_lang') || 'bn';
  let currentRole = localStorage.getItem('loc_sheba_role') || 'customer';
  let selectedUnionId = localStorage.getItem('loc_sheba_union') || 'all';
  let isUserLoggedIn = localStorage.getItem('loc_sheba_logged_in') === 'true';
  let pendingAuthIntent = null; // 'find_service' | 'provide_service'

  // Load Saved Providers
  let savedProviderIds = [];
  try {
    savedProviderIds = JSON.parse(localStorage.getItem('loc_sheba_saved') || '[]');
  } catch (e) {
    savedProviderIds = [];
  }

  // Load Service Providers Data
  let providersData = [];
  try {
    const localProvs = localStorage.getItem('loc_sheba_providers');
    if (localProvs) {
      providersData = JSON.parse(localProvs);
    } else {
      providersData = DEFAULT_PROVIDERS;
      localStorage.setItem('loc_sheba_providers', JSON.stringify(DEFAULT_PROVIDERS));
    }
  } catch (e) {
    providersData = DEFAULT_PROVIDERS;
  }

  // Active Category Selection
  let activeCategoryId = null;

  // --------------------------------------------------------------------------
  // 6. Language Toggle & i18n Renderer
  // --------------------------------------------------------------------------
  function applyTranslations() {
    const lang = currentLang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.bn;

    // Toggle active pill UI
    if (lang === 'bn') {
      document.getElementById('langBnOpt')?.classList.add('active');
      document.getElementById('langEnOpt')?.classList.remove('active');
      document.documentElement.lang = 'bn';
    } else {
      document.getElementById('langEnOpt')?.classList.add('active');
      document.getElementById('langBnOpt')?.classList.remove('active');
      document.documentElement.lang = 'en';
    }

    // Update text elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update inputs with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Page title and <html lang> follow the language
    document.title = `${dict.appName} - ${dict.homeHeroTitle}`;
    document.documentElement.lang = lang;

    // Re-render location title in header
    updateHeaderLocationDisplay();

    // Re-render UI components with new language
    renderCompactCategories();
    renderFullCategories();
    renderHomeProviderGrids();
    renderSavedProvidersView();
    if (activeCategoryId) {
      renderCategoryListView(activeCategoryId);
    }
    renderCustomerSubView();
    renderProviderSubView();
    if (typeof renderConversationsList === 'function') {
      renderConversationsList();
    }
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('loc_sheba_lang', lang);
    applyTranslations();
  }

  document.getElementById('langToggleBtn')?.addEventListener('click', () => {
    setLanguage(currentLang === 'bn' ? 'en' : 'bn');
  });

  // --------------------------------------------------------------------------
  // 7. Location Selector Logic & Modal
  // --------------------------------------------------------------------------
  function updateHeaderLocationDisplay() {
    const headerTitleEl = document.getElementById('headerLocTitle');
    const nearYouBadgeEl = document.getElementById('nearYouUnionBadge');
    if (!headerTitleEl) return;
    const label = Loc.selectionLabel(selectedUnionId, currentLang);
    headerTitleEl.textContent = label;
    headerTitleEl.title = label;
    if (nearYouBadgeEl) nearYouBadgeEl.textContent = `(${label})`;
  }

  // Location picker: Division > District > Upazila/Thana > Area, plus search
  const pickerState = { divisionId: null, districtId: null, upazilaId: null, query: '' };

  function L(obj) { return obj[currentLang] || obj.bn; }

  function pickerItemHTML({ value, label, sub, icon, selected, disabled, drill }) {
    return `
      <button type="button" class="loc-pick-item ${selected ? 'selected' : ''}" ${disabled ? 'disabled' : ''}
        data-value="${value}" ${drill ? 'data-drill="1"' : ''}>
        <span class="loc-pick-icon"><i class="${icon}"></i></span>
        <span class="loc-pick-text">
          <span class="loc-pick-label">${label}</span>
          ${sub ? `<span class="loc-pick-sub">${sub}</span>` : ''}
        </span>
        ${disabled ? `<span class="loc-pick-soon">${currentLang === 'bn' ? 'শীঘ্রই আসছে' : 'Coming soon'}</span>`
          : drill ? '<i class="fa-solid fa-chevron-right loc-pick-arrow"></i>'
          : '<span class="radio-dot"></span>'}
      </button>`;
  }

  function renderLocationPicker() {
    const list = document.getElementById('locationUnionsList');
    const crumbs = document.getElementById('locationBreadcrumb');
    if (!list) return;
    const bn = currentLang === 'bn';
    const tree = Loc.tree;
    const unionWord = bn ? 'ইউনিয়ন' : 'Union';
    const areaIcon = a => a.type === 'pourashava' ? 'fa-solid fa-city' : 'fa-solid fa-tree';
    const areaSub = a => a.type === 'pourashava' ? (bn ? 'পৌরসভা (শহর এলাকা)' : 'Pourashava (town)') : unionWord;
    let html = '';

    // Search across all areas
    const q = pickerState.query.trim().toLowerCase();
    if (q) {
      const hits = Loc.allAreas().filter(({ area, district }) => district.active &&
        (area.bn.includes(q) || area.en.toLowerCase().includes(q)));
      html = hits.length ? hits.map(({ area, upazila, district }) => pickerItemHTML({
        value: area.id, label: L(area), sub: `${areaSub(area)} • ${L(upazila)}, ${L(district)}`,
        icon: areaIcon(area), selected: Loc.normalizeId(selectedUnionId) === area.id
      })).join('') : `<div class="text-center text-muted py-4">${bn ? 'কোনো এলাকা পাওয়া যায়নি' : 'No area found'}</div>`;
      list.innerHTML = html;
      if (crumbs) crumbs.innerHTML = '';
      bindPickerItems();
      return;
    }

    // Auto-step into the only active division / district
    const activeDivisions = tree.filter(d => d.active);
    if (!pickerState.divisionId && activeDivisions.length === 1 && tree.length === 1) pickerState.divisionId = activeDivisions[0].id;
    const division = tree.find(d => d.id === pickerState.divisionId);
    if (division && !pickerState.districtId && division.districts.length === 1 && division.districts[0].active) {
      pickerState.districtId = division.districts[0].id;
    }
    const district = division?.districts.find(d => d.id === pickerState.districtId);
    const upazila = district?.upazilas.find(x => x.id === pickerState.upazilaId);

    // Breadcrumb
    const steps = [{ level: 'root', label: bn ? 'বিভাগ' : 'Divisions' }];
    if (division) steps.push({ level: 'division', label: L(division) });
    if (district) steps.push({ level: 'district', label: L(district) });
    if (upazila) steps.push({ level: 'upazila', label: L(upazila) });
    if (crumbs) {
      crumbs.innerHTML = steps.map((st, i) => i === steps.length - 1
        ? `<span class="loc-crumb current">${st.label}</span>`
        : `<button type="button" class="loc-crumb" data-level="${st.level}">${st.label}</button><i class="fa-solid fa-chevron-right loc-crumb-sep"></i>`).join('');
      crumbs.querySelectorAll('button.loc-crumb').forEach(b => b.addEventListener('click', () => {
        const lvl = b.getAttribute('data-level');
        if (lvl === 'root') Object.assign(pickerState, { divisionId: null, districtId: null, upazilaId: null });
        if (lvl === 'division') Object.assign(pickerState, { districtId: null, upazilaId: null });
        if (lvl === 'district') pickerState.upazilaId = null;
        pickerState.forceList = true;
        renderLocationPicker();
      }));
    }

    if (!division) {
      html = tree.map(d => pickerItemHTML({ value: 'div:' + d.id, label: L(d), sub: bn ? 'বিভাগ' : 'Division', icon: 'fa-solid fa-map', disabled: !d.active, drill: true })).join('');
    } else if (!district) {
      html = division.districts.map(d => pickerItemHTML({ value: 'dist:' + d.id, label: L(d), sub: bn ? 'জেলা' : 'District', icon: 'fa-solid fa-map-location-dot', disabled: !d.active, drill: true })).join('');
    } else if (!upazila) {
      html = pickerItemHTML({ value: 'all', label: bn ? `সমগ্র ${district.bn} জেলা` : `All of ${district.en} District`, icon: 'fa-solid fa-globe', selected: selectedUnionId === 'all' });
      html += district.upazilas.map(x => pickerItemHTML({
        value: 'upzdrill:' + x.id, label: L(x),
        sub: `${bn ? 'উপজেলা' : 'Upazila'} • ${x.areas.length} ${bn ? 'এলাকা' : 'areas'}${x.thanas ? ` • ${x.thanas.length} ${bn ? 'থানা' : 'thanas'}` : ''}`,
        icon: 'fa-solid fa-building-columns', drill: true
      })).join('');
    } else {
      html = pickerItemHTML({ value: 'upz:' + upazila.id, label: bn ? `সমগ্র ${upazila.bn} উপজেলা` : `All of ${upazila.en} Upazila`, icon: 'fa-solid fa-globe', selected: selectedUnionId === 'upz:' + upazila.id });
      const groups = upazila.thanas ? upazila.thanas.map(t => ({ title: L(t), areas: upazila.areas.filter(a => a.thana === t.id) })) : [{ title: null, areas: upazila.areas }];
      html += groups.map(g => `${g.title ? `<div class="loc-pick-group">${g.title}</div>` : ''}` + g.areas.map(a => pickerItemHTML({
        value: a.id, label: L(a), sub: areaSub(a), icon: areaIcon(a), selected: Loc.normalizeId(selectedUnionId) === a.id
      })).join('')).join('');
    }
    list.innerHTML = html;
    bindPickerItems();
  }

  function bindPickerItems() {
    const list = document.getElementById('locationUnionsList');
    list.querySelectorAll('.loc-pick-item:not([disabled])').forEach(item => {
      item.addEventListener('click', () => {
        const v = item.getAttribute('data-value');
        if (v.startsWith('div:')) { pickerState.divisionId = v.slice(4); renderLocationPicker(); return; }
        if (v.startsWith('dist:')) { pickerState.districtId = v.slice(5); renderLocationPicker(); return; }
        if (v.startsWith('upzdrill:')) { pickerState.upazilaId = v.slice(9); renderLocationPicker(); list.scrollTop = 0; return; }
        applyLocationSelection(v);
        bootstrap.Modal.getOrCreateInstance(document.getElementById('locationModal')).hide();
      });
    });
  }

  function applyLocationSelection(value) {
    selectedUnionId = value;
    localStorage.setItem('loc_sheba_union', value);
    updateHeaderLocationDisplay();
    renderHomeProviderGrids();
    if (activeCategoryId) renderCategoryListView();
  }

  // Keep old name used elsewhere
  function renderLocationModalUnions() { renderLocationPicker(); }

  document.getElementById('locationSearchInput')?.addEventListener('input', (e) => {
    pickerState.query = e.target.value;
    renderLocationPicker();
  });

  // Header location click -> open modal at the current selection's upazila
  document.getElementById('headerLocationBtn')?.addEventListener('click', () => {
    const info = Loc.getArea(selectedUnionId) || (selectedUnionId.startsWith('upz:') ? Loc.getUpazila(selectedUnionId.slice(4)) : null);
    Object.assign(pickerState, {
      divisionId: info ? info.division.id : null,
      districtId: info ? info.district.id : null,
      upazilaId: info && info.upazila ? info.upazila.id : null,
      query: ''
    });
    if (selectedUnionId.startsWith('upz:')) pickerState.upazilaId = null;
    const search = document.getElementById('locationSearchInput');
    if (search) search.value = '';
    renderLocationPicker();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('locationModal')).show();
  });

  // --------------------------------------------------------------------------
  // 8. Categories Grid Rendering
  // --------------------------------------------------------------------------
  function renderCompactCategories() {
    const container = document.getElementById('compactCategoriesGrid');
    if (!container) return;

    // Top categories to display prominently on home view
    const displayCats = CATEGORIES.slice(0, 8);

    container.innerHTML = displayCats.map((cat, index) => {
      const name = currentLang === 'bn' ? cat.bn : cat.en;
      const bgClass = `cat-bg-${index % 8}`;
      return `
        <div class="category-card" data-category-id="${cat.id}">
          <div class="category-icon-wrap ${bgClass}">
            <i class="${cat.icon}"></i>
          </div>
          <div class="category-name">${name}</div>
          <div class="category-count-badge">${cat.count} ${currentLang === 'bn' ? 'সেবা' : 'Pros'}</div>
        </div>
      `;
    }).join('');

    // Add click handlers
    container.querySelectorAll('.category-card').forEach((card) => {
      card.addEventListener('click', () => {
        const catId = card.getAttribute('data-category-id');
        openCategoryView(catId);
      });
    });
  }

  function renderFullCategories() {
    const container = document.getElementById('fullCategoriesGrid');
    if (!container) return;

    const filterVal = (document.getElementById('categoryFilterInput')?.value || '').toLowerCase().trim();

    const filteredCats = CATEGORIES.filter(cat => {
      const en = cat.en.toLowerCase();
      const bn = cat.bn.toLowerCase();
      return en.includes(filterVal) || bn.includes(filterVal);
    });

    container.innerHTML = filteredCats.map((cat, index) => {
      const name = currentLang === 'bn' ? cat.bn : cat.en;
      const bgClass = `cat-bg-${index % 8}`;
      return `
        <div class="category-card" data-category-id="${cat.id}">
          <div class="category-icon-wrap ${bgClass}">
            <i class="${cat.icon}"></i>
          </div>
          <div class="category-name">${name}</div>
          <div class="category-count-badge">${cat.count} ${currentLang === 'bn' ? 'সেবাদাতা' : 'Providers'}</div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.category-card').forEach((card) => {
      card.addEventListener('click', () => {
        const catId = card.getAttribute('data-category-id');
        openCategoryView(catId);
      });
    });
  }

  document.getElementById('categoryFilterInput')?.addEventListener('input', renderFullCategories);
  document.getElementById('seeAllCategoriesBtn')?.addEventListener('click', () => {
    switchTab('categories');
  });

  // --------------------------------------------------------------------------
  // 9. Service Provider Cards & Home Grids Rendering
  // --------------------------------------------------------------------------
  function createProviderCardHTML(provider) {
    const isSaved = savedProviderIds.includes(provider.id);
    const catName = typeof provider.categoryName === 'object' ? (provider.categoryName[currentLang] || provider.categoryName.bn || provider.categoryName.en) : provider.categoryName;
    const unionName = Loc.areaLabel(provider.unionId, currentLang) || (typeof provider.unionName === 'object' ? (provider.unionName[currentLang] || provider.unionName.bn || provider.unionName.en) : provider.unionName);
    const expText = typeof provider.experience === 'object' ? (provider.experience[currentLang] || provider.experience.bn || provider.experience.en) : provider.experience;
    const bioText = typeof provider.bio === 'object' ? (provider.bio[currentLang] || provider.bio.bn || provider.bio.en) : provider.bio;

    return `
      <div class="col-12 col-md-6 col-lg-12">
        <div class="provider-card">
          <div class="provider-card-inner">
            <!-- Main Content: Avatar + Information Stack -->
            <div class="provider-card-main provider-profile-trigger" style="cursor: pointer;" data-provider-id="${provider.id}">
              <img src="${provider.avatar}" class="provider-avatar" alt="${provider.name}" />
              
              <div class="provider-info">
                <!-- Provider Name beside image -->
                <h6 class="m-0 fw-bold fs-6 text-dark provider-name" title="${provider.name}">
                  ${provider.name} ${provider.verified ? '<i class="fa-solid fa-circle-check badge-verified ms-1" title="Verified Provider"></i>' : ''}
                </h6>

                <!-- Profession directly below the name -->
                <div class="provider-profession text-primary fw-semibold small mt-0.5">
                  <i class="fa-solid fa-screwdriver-wrench text-primary me-1" style="font-size: 0.75rem;"></i>${catName}
                </div>

                <!-- Location below the profession -->
                <div class="provider-meta mt-1">
                  <span class="text-muted"><i class="fa-solid fa-location-dot text-danger me-1"></i>${unionName}</span>
                  <span class="meta-dot">•</span>
                  <span class="text-warning fw-bold text-nowrap"><i class="fa-solid fa-star me-1"></i>${provider.rating} (${provider.reviewsCount})</span>
                  <span class="meta-dot d-none d-md-inline">•</span>
                  <span class="text-muted small d-none d-md-inline"><i class="fa-solid fa-briefcase me-1"></i>${expText}</span>
                </div>

                ${provider.boosted ? `
                  <div class="mt-1">
                    <span class="boosted-tag"><i class="fa-solid fa-bolt text-warning me-1"></i>${currentLang === 'bn' ? 'বুস্টেড প্রোফাইল' : 'Boosted Pro'}</span>
                  </div>
                ` : ''}

                <p class="text-muted small m-0 mt-1.5 provider-bio">${bioText}</p>
              </div>
            </div>

            <!-- Right Column: Status & Call / Chat Actions -->
            <div class="provider-card-right">
              <div class="provider-right-top">
                <span class="online-badge">
                  <i class="fa-solid fa-circle text-success me-1" style="font-size: 0.5rem;"></i> ${currentLang === 'bn' ? 'অনলাইন' : 'Online'}
                </span>
                <button class="favorite-btn ${isSaved ? 'active' : ''}" data-provider-id="${provider.id}" aria-label="Favorite">
                  <i class="fa-solid fa-heart"></i>
                </button>
              </div>

              <div class="provider-right-bottom">
                <button class="btn btn-outline-success btn-sm rounded-pill fw-bold quick-call-btn text-nowrap px-3" data-phone="${provider.phone}" data-name="${provider.name}" data-category="${catName}">
                  <i class="fa-solid fa-phone me-1"></i> ${currentLang === 'bn' ? 'কল' : 'Call'}
                </button>
                <button class="btn btn-primary-custom btn-sm rounded-pill fw-bold open-chat-btn text-nowrap px-3" data-provider-id="${provider.id}" data-name="${provider.name}">
                  <i class="fa-solid fa-message me-1"></i> ${currentLang === 'bn' ? 'মেসেজ' : 'Chat'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderHomeProviderGrids() {
    let filteredList = providersData;

    // Filter by Union location if selected
    if (selectedUnionId !== 'all') {
      filteredList = providersData.filter(p => Loc.matches(selectedUnionId, p.unionId));
    }

    // Top Rated Grid
    const topRatedGrid = document.getElementById('topRatedGrid');
    if (topRatedGrid) {
      const topProvs = [...filteredList].sort((a, b) => b.rating - a.rating).slice(0, 3);
      topRatedGrid.innerHTML = topProvs.length ? topProvs.map(createProviderCardHTML).join('') : getEmptyProvidersHTML();
    }

    // Boosted Grid
    const boostedGrid = document.getElementById('boostedGrid');
    if (boostedGrid) {
      const boostedProvs = filteredList.filter(p => p.boosted);
      boostedGrid.innerHTML = boostedProvs.length ? boostedProvs.map(createProviderCardHTML).join('') : getEmptyProvidersHTML();
    }

    // Recent Grid
    const recentGrid = document.getElementById('recentGrid');
    if (recentGrid) {
      const recentProvs = filteredList.slice(0, 3);
      recentGrid.innerHTML = recentProvs.length ? recentProvs.map(createProviderCardHTML).join('') : getEmptyProvidersHTML();
    }

    // Near You Grid
    const nearYouGrid = document.getElementById('nearYouGrid');
    if (nearYouGrid) {
      nearYouGrid.innerHTML = filteredList.length ? filteredList.map(createProviderCardHTML).join('') : getEmptyProvidersHTML();
    }

    attachCardActionListeners();
  }

  function getEmptyProvidersHTML() {
    return `
      <div class="col-12 text-center py-4 text-muted">
        <i class="fa-solid fa-user-slash fs-2 mb-2 text-secondary"></i>
        <p class="m-0 fw-semibold">${currentLang === 'bn' ? 'এই ইউনিয়নে কোনো সেবাদাতা পাওয়া যায়নি।' : 'No service providers found in this union.'}</p>
      </div>
    `;
  }

  // Toggle favorite / saved state
  function toggleSavedProvider(id) {
    if (savedProviderIds.includes(id)) {
      savedProviderIds = savedProviderIds.filter(favId => favId !== id);
    } else {
      savedProviderIds.push(id);
    }
    localStorage.setItem('loc_sheba_saved', JSON.stringify(savedProviderIds));

    updateSavedBadgeCount();
    renderHomeProviderGrids();
    renderSavedProvidersView();
    if (activeCategoryId) {
      renderCategoryListView(activeCategoryId);
    }
  }

  function updateSavedBadgeCount() {
    const badge = document.getElementById('savedBadge');
    const desktopBadge = document.getElementById('desktopSavedBadge');
    const custBadge = document.getElementById('savedViewCountBadge');
    const custStat = document.getElementById('custSavedCountStat');

    const count = savedProviderIds.length;

    [badge, desktopBadge].forEach(b => {
      if (b) {
        if (count > 0) {
          b.textContent = count;
          b.classList.remove('d-none');
        } else {
          b.classList.add('d-none');
        }
      }
    });

    if (custBadge) custBadge.textContent = `${count} ${currentLang === 'bn' ? 'সেভড' : 'Saved'}`;
    if (custStat) custStat.textContent = count < 10 ? `০${count}` : count;
  }

  function attachCardActionListeners() {
    document.querySelectorAll('.provider-profile-trigger').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const pId = trigger.getAttribute('data-provider-id');
        const prov = providersData.find(p => p.id === pId);
        if (prov) {
          openProviderProfileModal(prov);
        }
      });
    });

    document.querySelectorAll('.favorite-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pId = btn.getAttribute('data-provider-id');
        toggleSavedProvider(pId);
      });
    });

    document.querySelectorAll('.quick-call-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const name = btn.getAttribute('data-name');
        const phone = btn.getAttribute('data-phone');
        const cat = btn.getAttribute('data-category');

        document.getElementById('callModalName').textContent = name;
        document.getElementById('callModalPhone').textContent = phone;
        document.getElementById('callModalCategory').textContent = cat;
        document.getElementById('callModalDialBtn').setAttribute('href', `tel:${phone}`);

        const callModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('callModal'));
        callModal.show();
      });
    });

    document.querySelectorAll('.open-chat-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pId = btn.getAttribute('data-provider-id');
        const prov = providersData.find(p => p.id === pId);
        if (prov) {
          openChatWithProvider(prov);
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. Saved Providers Tab View
  // --------------------------------------------------------------------------
  function renderSavedProvidersView() {
    const container = document.getElementById('savedProvidersContainer');
    if (!container) return;

    const savedList = providersData.filter(p => savedProviderIds.includes(p.id));

    if (savedList.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center py-5">
          <div class="p-4 bg-white rounded-4 shadow-sm border max-w-md mx-auto">
            <i class="fa-solid fa-heart-crack text-danger display-4 mb-3"></i>
            <h5 class="fw-bold text-dark">${currentLang === 'bn' ? 'আপনার কোনো সেভড সেবাদাতা নেই' : 'No Saved Service Providers'}</h5>
            <p class="text-muted small mb-3">${currentLang === 'bn' ? 'সহজে খুঁজে পেতে যেকোনো সেবাদাতার কার্ডের হার্ট আইকনে ট্যাপ করে সেভ করুন।' : 'Tap the heart icon on any service provider card to save them for quick access.'}</p>
            <button class="btn btn-primary-custom px-4 py-2 rounded-pill fw-bold" id="savedBrowseBtn">
              <i class="fa-solid fa-magnifying-glass me-1"></i> ${currentLang === 'bn' ? 'সেবা খুঁজুন' : 'Browse Services'}
            </button>
          </div>
        </div>
      `;

      document.getElementById('savedBrowseBtn')?.addEventListener('click', () => {
        switchTab('categories');
      });
    } else {
      container.innerHTML = savedList.map(createProviderCardHTML).join('');
      attachCardActionListeners();
    }
  }

  // --------------------------------------------------------------------------
  // 11. Category List View (Providers in a category)
  // --------------------------------------------------------------------------
  // Provider list view state (shared by category pages, "See All" and the filter modal)
  const listState = {
    preset: null,        // null | 'top_rated' | 'boosted'
    categoryId: 'all',
    minRating: 0,
    verifiedOnly: false,
    boostedOnly: false,
    sort: 'rating'
  };

  function openCategoryView(categoryId) {
    Object.assign(listState, { preset: null, categoryId, minRating: 0, verifiedOnly: false, boostedOnly: false });
    activeCategoryId = categoryId;
    renderCategoryListView();
    switchTab('category-list-view');
  }

  // "See All" links on the home page (Top Rated / Boosted sections)
  function openPresetListView(preset) {
    Object.assign(listState, {
      preset,
      categoryId: 'all',
      minRating: 0,
      verifiedOnly: false,
      boostedOnly: preset === 'boosted',
      sort: 'rating'
    });
    activeCategoryId = 'all';
    renderCategoryListView();
    switchTab('category-list-view');
  }

  // Convert Bengali digits to English and read the first number in a string
  function firstNumber(text) {
    const bnDigits = '০১২৩৪৫৬৭৮৯';
    const normalized = String(text || '').replace(/[০-৯]/g, d => bnDigits.indexOf(d));
    const m = normalized.match(/\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 0;
  }

  function experienceYears(provider) {
    const exp = provider.experience;
    return firstNumber(typeof exp === 'object' ? (exp.en || exp.bn) : exp);
  }

  // Minutes since last active ("Just now", "10 mins ago", "1 hour ago")
  function minutesSinceActive(provider) {
    const t = String(provider.lastActive || '').toLowerCase();
    if (!t) return Number.MAX_SAFE_INTEGER;
    if (t.includes('just')) return 0;
    const n = firstNumber(t);
    if (t.includes('hour')) return n * 60;
    if (t.includes('day')) return n * 1440;
    return n;
  }

  function getFilteredProviders() {
    let list = [...providersData];
    if (listState.categoryId !== 'all') list = list.filter(p => p.categoryId === listState.categoryId);
    if (selectedUnionId !== 'all') list = list.filter(p => Loc.matches(selectedUnionId, p.unionId));
    if (listState.minRating > 0) list = list.filter(p => Number(p.rating) >= listState.minRating);
    if (listState.verifiedOnly) list = list.filter(p => p.verified);
    if (listState.boostedOnly) list = list.filter(p => p.boosted);

    if (listState.sort === 'experience') {
      list.sort((a, b) => experienceYears(b) - experienceYears(a));
    } else if (listState.sort === 'recent') {
      list.sort((a, b) => minutesSinceActive(a) - minutesSinceActive(b));
    } else {
      list.sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    return list;
  }

  function getListTitle() {
    if (listState.categoryId !== 'all') {
      const catObj = CATEGORIES.find(c => c.id === listState.categoryId);
      if (catObj) return currentLang === 'bn' ? catObj.bn : catObj.en;
    }
    if (listState.preset === 'top_rated') return currentLang === 'bn' ? 'শীর্ষ রেটেড সেবাদাতা' : 'Top Rated Providers';
    if (listState.preset === 'boosted') return currentLang === 'bn' ? 'প্রো সেবাদাতা' : 'Pro Providers';
    return currentLang === 'bn' ? 'সকল সেবাদাতা' : 'All Providers';
  }

  function getActiveFilterCount() {
    let n = 0;
    if (listState.minRating > 0) n++;
    if (listState.verifiedOnly) n++;
    if (listState.boostedOnly && listState.preset !== 'boosted') n++;
    return n;
  }

  function renderCategoryListView() {
    const list = getFilteredProviders();

    document.getElementById('catListTitle').textContent = getListTitle();

    const unionName = Loc.selectionLabel(selectedUnionId, currentLang);
    const unionText = document.getElementById('catListUnionText');
    if (unionText) unionText.textContent = unionName;

    const subtitle = document.getElementById('catListSubtitle');
    if (subtitle) {
      subtitle.textContent = currentLang === 'bn'
        ? `${list.length} জন সেবাদাতা উপলব্ধ`
        : `${list.length} providers available`;
    }

    document.getElementById('catListCountText').textContent = list.length;

    const sortSelect = document.getElementById('catListSortSelect');
    if (sortSelect) sortSelect.value = listState.sort;

    const filterBadge = document.getElementById('catListFilterCount');
    if (filterBadge) {
      const n = getActiveFilterCount();
      filterBadge.textContent = n;
      filterBadge.classList.toggle('d-none', n === 0);
    }

    const grid = document.getElementById('categoryProvidersGrid');
    if (grid) {
      grid.innerHTML = list.length ? list.map(createProviderCardHTML).join('') : getEmptyProvidersHTML();
      attachCardActionListeners();
    }
  }

  // Sort dropdown on the list view
  document.getElementById('catListSortSelect')?.addEventListener('change', (e) => {
    listState.sort = e.target.value;
    renderCategoryListView();
  });

  // Union chip on the list view opens the location picker
  document.getElementById('activeUnionChip')?.addEventListener('click', () => {
    document.getElementById('headerLocationBtn')?.click();
  });

  // Home "See All" links
  document.querySelectorAll('.filter-trigger-section').forEach(link => {
    link.setAttribute('role', 'button');
    link.setAttribute('tabindex', '0');
    link.addEventListener('click', () => openPresetListView(link.getAttribute('data-filter')));
  });

  // Filter modal
  function populateFilterModal() {
    const catSelect = document.getElementById('filterCategorySelect');
    const unionSelect = document.getElementById('filterUnionSelect');
    if (catSelect) {
      catSelect.innerHTML = `<option value="all">${currentLang === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}</option>` +
        CATEGORIES.map(c => `<option value="${c.id}">${currentLang === 'bn' ? c.bn : c.en}</option>`).join('');
      catSelect.value = listState.categoryId;
    }
    if (unionSelect) {
      const bnL = currentLang === 'bn';
      unionSelect.innerHTML = `<option value="all">${Loc.selectionLabel('all', currentLang)}</option>` +
        Loc.tree.map(dv => dv.districts.filter(d => d.active).map(d => d.upazilas.map(x => `
          <optgroup label="${x[currentLang] || x.bn}">
            <option value="upz:${x.id}">${bnL ? 'সমগ্র ' + x.bn + ' উপজেলা' : 'All of ' + x.en}</option>
            ${x.areas.map(a => `<option value="${a.id}">${a[currentLang] || a.bn}</option>`).join('')}
          </optgroup>`).join('')).join('')).join('');
      unionSelect.value = Loc.normalizeId(selectedUnionId);
    }
    const ratingSelect = document.getElementById('filterRatingSelect');
    if (ratingSelect) ratingSelect.value = listState.minRating ? listState.minRating.toFixed(1) : '0';
    const verified = document.getElementById('filterVerifiedOnly');
    if (verified) verified.checked = listState.verifiedOnly;
    const boosted = document.getElementById('filterBoostedOnly');
    if (boosted) boosted.checked = listState.boostedOnly;
  }

  function openFilterModal() {
    populateFilterModal();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('filterModal')).show();
  }

  document.getElementById('catListFilterBtn')?.addEventListener('click', openFilterModal);

  document.getElementById('filterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    listState.categoryId = document.getElementById('filterCategorySelect')?.value || 'all';
    listState.minRating = parseFloat(document.getElementById('filterRatingSelect')?.value || '0') || 0;
    listState.verifiedOnly = !!document.getElementById('filterVerifiedOnly')?.checked;
    listState.boostedOnly = !!document.getElementById('filterBoostedOnly')?.checked;
    if (listState.preset === 'boosted' && !listState.boostedOnly) listState.preset = null;

    const newUnion = document.getElementById('filterUnionSelect')?.value || 'all';
    if (newUnion !== selectedUnionId) applyLocationSelection(newUnion);

    activeCategoryId = listState.categoryId;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('filterModal')).hide();
    renderCategoryListView();
    switchTab('category-list-view');
  });

  document.getElementById('resetFilterBtn')?.addEventListener('click', () => {
    Object.assign(listState, { minRating: 0, verifiedOnly: false, boostedOnly: listState.preset === 'boosted' });
    populateFilterModal();
  });

  document.getElementById('catListBackBtn')?.addEventListener('click', () => {
    switchTab('categories');
  });

  // --------------------------------------------------------------------------
  // 12. Navigation & Views Switching Logic
  // --------------------------------------------------------------------------
  function switchTab(tabId) {
    // Hide all views
    document.querySelectorAll('.app-view').forEach(view => {
      view.classList.remove('active');
    });

    // Show target view
    const targetView = document.getElementById(`${tabId}-view`) || document.getElementById(tabId);
    if (targetView) {
      targetView.classList.add('active');
    }

    // Update bottom nav & desktop nav active state
    document.querySelectorAll('.bottom-nav-item, .desktop-nav-item').forEach(item => {
      item.classList.remove('active');
      const itemTab = item.getAttribute('data-tab');
      if (itemTab === tabId || (tabId === 'chat' && itemTab === 'messages') || (tabId === 'messages' && itemTab === 'messages')) {
        item.classList.add('active');
      }
    });

    if (tabId === 'profile') {
      renderProfileView();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Header logo uses onclick="switchTab('home')", so expose it globally
  window.switchTab = switchTab;

  // Bottom Navigation buttons click listeners
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.getAttribute('data-tab');
      if (tabId) {
        switchTab(tabId);
      }
    });
  });

  // Desktop Navigation buttons click listeners
  document.querySelectorAll('.desktop-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.getAttribute('data-tab');
      if (tabId === 'add-service') {
        handleProvideServiceClick();
      } else if (tabId) {
        switchTab(tabId);
      }
    });
  });

  // --------------------------------------------------------------------------
  // AUTHENTICATION & USER PROFILE FLOW
  // --------------------------------------------------------------------------

  // Customer Profile State
  let customerProfileState = {
    name: localStorage.getItem('loc_sheba_cust_name') || 'মোঃ সাব্বির হোসেন',
    phone: localStorage.getItem('loc_sheba_cust_phone') || '01711223344',
    photo: localStorage.getItem('loc_sheba_cust_photo') || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    unionId: localStorage.getItem('loc_sheba_cust_union') || 'bapta',
    favCategories: JSON.parse(localStorage.getItem('loc_sheba_cust_fav_cats') || '["electrician", "mason", "plumber", "tutor"]')
  };

  // Service Provider Profile State
  let providerProfileState = {
    name: localStorage.getItem('loc_sheba_prov_name') || 'Md. Rafiqul Islam',
    phone: localStorage.getItem('loc_sheba_prov_phone') || '01712345678',
    photo: localStorage.getItem('loc_sheba_prov_photo') || 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=200&q=80',
    profession: localStorage.getItem('loc_sheba_prov_profession') || 'সিনিয়র ইলেকট্রিশিয়ান (Senior Electrician)',
    categoryId: localStorage.getItem('loc_sheba_prov_category') || 'electrician',
    experience: localStorage.getItem('loc_sheba_prov_exp') || '৫ বছর (5 Years)',
    unionId: localStorage.getItem('loc_sheba_prov_union') || 'bapta',
    aboutMe: localStorage.getItem('loc_sheba_prov_bio') || 'আমি অভিজ্ঞ ও দক্ষ ইলেকট্রিশিয়ান কারিগর। ওয়্যারিং, শর্ট সার্কিট মেরামত ও লাইটিং ফিটিংয়ের কাজ সততা ও দক্ষতার সাথে করে থাকি।',
    hours: localStorage.getItem('loc_sheba_prov_hours') || 'সকাল ৮:০০ - রাত ৮:০০ (8:00 AM - 8:00 PM)',
    available: localStorage.getItem('loc_sheba_prov_avail') !== 'false',
    boosted: localStorage.getItem('loc_sheba_prov_boost') !== 'false'
  };

  // Auth enforcement helper
  function checkAuthAndRun(intent, callback) {
    if (isUserLoggedIn) {
      if (intent === 'find_service') {
        currentRole = 'customer';
        localStorage.setItem('loc_sheba_role', 'customer');
      } else if (intent === 'provide_service') {
        currentRole = 'provider';
        localStorage.setItem('loc_sheba_role', 'provider');
      }
      callback();
    } else {
      pendingAuthIntent = intent;
      
      // Sync choice radio in signup if opening modal
      if (intent === 'provide_service') {
        const radProv = document.getElementById('signupRoleProvider');
        if (radProv) radProv.checked = true;
      } else {
        const radCust = document.getElementById('signupRoleCustomer');
        if (radCust) radCust.checked = true;
      }

      const loginModalEl = document.getElementById('loginModal');
      if (loginModalEl) {
        const loginModal = new bootstrap.Modal(loginModalEl);
        loginModal.show();
      }
    }
  }

  // Hero Section Action Buttons
  document.getElementById('heroQuickSearchBtn')?.addEventListener('click', () => {
    checkAuthAndRun('find_service', () => {
      switchTab('profile');
    });
  });

  function handleProvideServiceClick() {
    checkAuthAndRun('provide_service', () => {
      switchTab('profile');
    });
  }

  document.getElementById('floatingAddServiceBtn')?.addEventListener('click', handleProvideServiceClick);
  document.getElementById('heroAddServiceBtn')?.addEventListener('click', handleProvideServiceClick);

  // Auth Modal Mode Switching (Login vs Create Account)
  const authModeLoginBtn = document.getElementById('authModeLoginBtn');
  const authModeSignupBtn = document.getElementById('authModeSignupBtn');
  const authLoginView = document.getElementById('authLoginView');
  const authSignupView = document.getElementById('authSignupView');

  function showLoginMode() {
    authModeLoginBtn?.classList.add('btn-primary');
    authModeLoginBtn?.classList.remove('text-muted');
    authModeSignupBtn?.classList.remove('btn-primary', 'btn-warning');
    authModeSignupBtn?.classList.add('text-muted');
    authLoginView?.classList.remove('d-none');
    authSignupView?.classList.add('d-none');
  }

  function showSignupMode() {
    authModeSignupBtn?.classList.add('btn-primary');
    authModeSignupBtn?.classList.remove('text-muted');
    authModeLoginBtn?.classList.remove('btn-primary');
    authModeLoginBtn?.classList.add('text-muted');
    authSignupView?.classList.remove('d-none');
    authLoginView?.classList.add('d-none');
  }

  authModeLoginBtn?.addEventListener('click', showLoginMode);
  authModeSignupBtn?.addEventListener('click', showSignupMode);
  document.getElementById('toggleToSignupLink')?.addEventListener('click', showSignupMode);
  document.getElementById('toggleToLoginLink')?.addEventListener('click', showLoginMode);

  // Password Visibility Toggles
  document.getElementById('loginPasswordToggleBtn')?.addEventListener('click', () => {
    const input = document.getElementById('loginPasswordInput');
    const icon = document.getElementById('loginPassEyeIcon');
    if (input && icon) {
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-solid fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fa-solid fa-eye';
      }
    }
  });

  document.getElementById('signupPasswordToggleBtn')?.addEventListener('click', () => {
    const input = document.getElementById('signupPasswordInput');
    const icon = document.getElementById('signupPassEyeIcon');
    if (input && icon) {
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-solid fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fa-solid fa-eye';
      }
    }
  });

  // Forgot Password Handler
  document.getElementById('btnForgotPassword')?.addEventListener('click', () => {
    const idVal = document.getElementById('loginIdentifierInput')?.value || '';
    alert(currentLang === 'bn' ? 
      `আপনার ${idVal || 'মোবাইল নম্বর/ইমেইল'} এ পাসওয়ার্ড রিসেট কোড পাঠানো হয়েছে।` : 
      `A password reset code has been sent to ${idVal || 'your phone/email'}.`);
  });

  // Social Auth Handlers (Google & Facebook)
  function handleSocialLogin(providerName) {
    isUserLoggedIn = true;
    localStorage.setItem('loc_sheba_logged_in', 'true');
    const userPhone = '01712345678';
    localStorage.setItem('loc_sheba_user_phone', userPhone);

    const modalEl = document.getElementById('loginModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    const targetIntent = pendingAuthIntent || 'find_service';
    pendingAuthIntent = null;

    if (targetIntent === 'provide_service') {
      currentRole = 'provider';
      localStorage.setItem('loc_sheba_role', 'provider');
    } else {
      currentRole = 'customer';
      localStorage.setItem('loc_sheba_role', 'customer');
    }

    switchTab('profile');
  }

  document.getElementById('btnGoogleAuth')?.addEventListener('click', () => handleSocialLogin('Google'));
  document.getElementById('btnFacebookAuth')?.addEventListener('click', () => handleSocialLogin('Facebook'));

  // Login Form Submission Handler
  document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const identifier = document.getElementById('loginIdentifierInput')?.value || '01712345678';

    isUserLoggedIn = true;
    localStorage.setItem('loc_sheba_logged_in', 'true');
    localStorage.setItem('loc_sheba_user_phone', identifier);

    const modalEl = document.getElementById('loginModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    const targetIntent = pendingAuthIntent || 'find_service';
    pendingAuthIntent = null;

    if (targetIntent === 'provide_service') {
      currentRole = 'provider';
      localStorage.setItem('loc_sheba_role', 'provider');
    } else {
      currentRole = 'customer';
      localStorage.setItem('loc_sheba_role', 'customer');
    }

    switchTab('profile');
  });

  // Signup Form Submission Handler
  document.getElementById('signupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const roleChoice = document.querySelector('input[name="signupRoleChoice"]:checked')?.value || 'find_service';
    const nameVal = document.getElementById('signupNameInput')?.value || 'মোঃ সাব্বির হোসেন';
    const identifier = document.getElementById('signupIdentifierInput')?.value || '01711223344';

    isUserLoggedIn = true;
    localStorage.setItem('loc_sheba_logged_in', 'true');
    localStorage.setItem('loc_sheba_user_phone', identifier);

    if (roleChoice === 'provide_service') {
      providerProfileState.name = nameVal;
      providerProfileState.phone = identifier;
      localStorage.setItem('loc_sheba_prov_name', nameVal);
      localStorage.setItem('loc_sheba_prov_phone', identifier);
      currentRole = 'provider';
      localStorage.setItem('loc_sheba_role', 'provider');
    } else {
      customerProfileState.name = nameVal;
      customerProfileState.phone = identifier;
      localStorage.setItem('loc_sheba_cust_name', nameVal);
      localStorage.setItem('loc_sheba_cust_phone', identifier);
      currentRole = 'customer';
      localStorage.setItem('loc_sheba_role', 'customer');
    }

    const modalEl = document.getElementById('loginModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    pendingAuthIntent = null;
    switchTab('profile');
  });

  // Profile View Renderer (Renders Customer or Provider subviews)
  function renderProfileView() {
    // 1. Auth Header State
    const phoneDisplay = localStorage.getItem('loc_sheba_user_phone') || customerProfileState.phone;
    const userPhoneEl = document.getElementById('userAuthPhoneDisplay');
    if (userPhoneEl) userPhoneEl.textContent = phoneDisplay;

    // 2. Sync Role Switcher Buttons
    const custRoleBtn = document.getElementById('profileCustomerRoleBtn');
    const provRoleBtn = document.getElementById('profileProviderRoleBtn');
    const custSubView = document.getElementById('customerProfileSubView');
    const provSubView = document.getElementById('providerProfileSubView');

    if (currentRole === 'provider') {
      provRoleBtn?.classList.add('active');
      custRoleBtn?.classList.remove('active');
      provSubView?.classList.remove('d-none');
      custSubView?.classList.add('d-none');
      renderProviderSubView();
    } else {
      custRoleBtn?.classList.add('active');
      provRoleBtn?.classList.remove('active');
      custSubView?.classList.remove('d-none');
      provSubView?.classList.add('d-none');
      renderCustomerSubView();
    }
  }

  // Render Customer SubView
  function renderCustomerSubView() {
    // Basic details
    const avatarImg = document.getElementById('custProfileAvatar');
    if (avatarImg) avatarImg.src = customerProfileState.photo;

    const nameEl = document.getElementById('custProfileName');
    if (nameEl) nameEl.textContent = customerProfileState.name;

    const phoneEl = document.getElementById('custProfilePhone');
    if (phoneEl) phoneEl.textContent = customerProfileState.phone;

    const unionName = Loc.areaLabel(customerProfileState.unionId, currentLang) || Loc.areaLabel('bapta', currentLang);
    const unionEl = document.getElementById('custProfileUnion');
    if (unionEl) unionEl.textContent = unionName;

    // Populate Customer Edit Union Select
    const custUnionSelect = document.getElementById('custEditUnionSelect');
    if (custUnionSelect) {
      custUnionSelect.innerHTML = Loc.optionsHTML(customerProfileState.unionId, currentLang);
    }

    // Toggle Customer Edit Form
    const editToggleBtn = document.getElementById('custEditProfileToggleBtn');
    const custEditForm = document.getElementById('customerEditForm');
    const cancelEditBtn = document.getElementById('custEditCancelBtn');

    if (editToggleBtn && custEditForm) {
      editToggleBtn.onclick = () => {
        custEditForm.classList.toggle('d-none');
      };
    }
    if (cancelEditBtn && custEditForm) {
      cancelEditBtn.onclick = () => {
        custEditForm.classList.add('d-none');
      };
    }

    // Customer Edit Form Submission
    if (custEditForm) {
      custEditForm.onsubmit = (e) => {
        e.preventDefault();
        const newPhoto = document.getElementById('custEditPhotoInput')?.value || customerProfileState.photo;
        const newName = document.getElementById('custEditNameInput')?.value || customerProfileState.name;
        const newPhone = document.getElementById('custEditPhoneInput')?.value || customerProfileState.phone;
        const newUnion = document.getElementById('custEditUnionSelect')?.value || customerProfileState.unionId;

        customerProfileState.photo = newPhoto;
        customerProfileState.name = newName;
        customerProfileState.phone = newPhone;
        customerProfileState.unionId = newUnion;

        localStorage.setItem('loc_sheba_cust_photo', newPhoto);
        localStorage.setItem('loc_sheba_cust_name', newName);
        localStorage.setItem('loc_sheba_cust_phone', newPhone);
        localStorage.setItem('loc_sheba_cust_union', newUnion);

        custEditForm.classList.add('d-none');
        renderCustomerSubView();
      };
    }

    // Favourite Categories Chip Container
    const chipContainer = document.getElementById('custFavCategoriesChipContainer');
    if (chipContainer) {
      chipContainer.innerHTML = CATEGORIES.map(cat => {
        const catName = cat[currentLang] || cat.bn;
        const isFav = customerProfileState.favCategories.includes(cat.id);
        return `
          <button type="button" class="btn btn-sm rounded-pill fw-bold border ${isFav ? 'btn-primary text-white' : 'btn-light text-dark'}" data-fav-cat="${cat.id}">
            <i class="${cat.icon} me-1"></i> ${catName} ${isFav ? '✓' : '+'}
          </button>
        `;
      }).join('');

      chipContainer.querySelectorAll('[data-fav-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          const catId = btn.getAttribute('data-fav-cat');
          if (customerProfileState.favCategories.includes(catId)) {
            customerProfileState.favCategories = customerProfileState.favCategories.filter(id => id !== catId);
          } else {
            customerProfileState.favCategories.push(catId);
          }
          localStorage.setItem('loc_sheba_cust_fav_cats', JSON.stringify(customerProfileState.favCategories));
          renderCustomerSubView();
        });
      });
    }

    // Saved Providers Grid
    const savedGrid = document.getElementById('custSavedProvidersGrid');
    const savedStat = document.getElementById('custSavedCountStat');
    if (savedStat) savedStat.textContent = String(savedProviderIds.length).padStart(2, '0');

    if (savedGrid) {
      if (!savedProviderIds.length) {
        savedGrid.innerHTML = `
          <div class="col-12 text-center py-4 text-muted">
            <i class="fa-solid fa-heart-crack fs-2 mb-2 text-secondary opacity-50"></i>
            <p class="m-0 small">এখনো কোনো সেবাদাতা সেভ করেননি।</p>
          </div>
        `;
      } else {
        const savedObjs = providersData.filter(p => savedProviderIds.includes(p.id));
        savedGrid.innerHTML = savedObjs.map(p => {
          const catName = typeof p.categoryName === 'object' ? (p.categoryName[currentLang] || p.categoryName.bn) : p.categoryName;
          const unionName = typeof p.unionName === 'object' ? (p.unionName[currentLang] || p.unionName.bn) : p.unionName;
          return `
            <div class="col-md-6 col-lg-4">
              <div class="p-3 bg-light rounded-4 border d-flex align-items-center justify-content-between gap-2 shadow-sm">
                <div class="d-flex align-items-center gap-2">
                  <img src="${p.avatar}" class="rounded-circle border" style="width: 48px; height: 48px; object-fit: cover;" alt="${p.name}" />
                  <div>
                    <h6 class="m-0 fw-bold text-dark fs-7">${p.name}</h6>
                    <small class="text-primary d-block" style="font-size:0.75rem;">${catName}</small>
                    <small class="text-muted d-block" style="font-size:0.7rem;"><i class="fa-solid fa-location-dot text-danger"></i> ${unionName}</small>
                  </div>
                </div>
                <div class="d-flex gap-1">
                  <button class="btn btn-outline-success btn-sm rounded-circle p-2 chat-provider-btn" data-provider-id="${p.id}" title="Chat">
                    <i class="fa-solid fa-comments"></i>
                  </button>
                  <a href="tel:${p.phone}" class="btn btn-success btn-sm rounded-circle p-2" title="Call">
                    <i class="fa-solid fa-phone"></i>
                  </a>
                </div>
              </div>
            </div>
          `;
        }).join('');

        // Attach chat click listeners
        savedGrid.querySelectorAll('.chat-provider-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const pid = btn.getAttribute('data-provider-id');
            const prov = providersData.find(p => p.id === pid);
            if (prov) startChatWithProvider(prov);
          });
        });
      }
    }
  }

  // Render Service Provider SubView
  function renderProviderSubView() {
    const avatarImg = document.getElementById('provProfileAvatar');
    if (avatarImg) avatarImg.src = providerProfileState.photo;

    const nameDisplay = document.getElementById('provProfileNameDisplay');
    if (nameDisplay) nameDisplay.textContent = providerProfileState.name;

    const profDisplay = document.getElementById('provProfileProfessionDisplay');
    if (profDisplay) profDisplay.innerHTML = `<i class="fa-solid fa-bolt text-warning flex-shrink-0 me-1"></i> <span>${providerProfileState.profession}</span>`;

    const catObj = CATEGORIES.find(c => c.id === providerProfileState.categoryId);
    const catName = catObj ? (catObj[currentLang] || catObj.bn) : (currentLang === 'bn' ? 'ইলেকট্রিশিয়ান' : 'Electrician');
    const catDisplay = document.getElementById('provProfileCategoryDisplay');
    if (catDisplay) catDisplay.innerHTML = `<i class="fa-solid fa-screwdriver-wrench text-primary flex-shrink-0 me-1"></i> <span>${catName}</span>`;

    const unionName = Loc.areaLabel(providerProfileState.unionId, currentLang) || Loc.areaLabel('bapta', currentLang);
    const areaDisplay = document.getElementById('provProfileAreaDisplay');
    if (areaDisplay) areaDisplay.textContent = unionName;

    const phoneDisplay = document.getElementById('provProfilePhoneDisplay');
    if (phoneDisplay) phoneDisplay.textContent = providerProfileState.phone;

    // Availability Toggle
    const availToggle = document.getElementById('provAvailabilityToggle');
    const availText = document.getElementById('provAvailabilityText');
    if (availToggle && availText) {
      availToggle.checked = providerProfileState.available;
      availText.innerHTML = providerProfileState.available ? 
        `<i class="fa-solid fa-circle text-success me-1"></i> সেবার জন্য উপলব্ধ (Online)` : 
        `<i class="fa-solid fa-circle text-secondary me-1"></i> বর্তমানে ব্যস্ত (Offline)`;

      availToggle.onchange = () => {
        providerProfileState.available = availToggle.checked;
        localStorage.setItem('loc_sheba_prov_avail', String(availToggle.checked));
        renderProviderSubView();
      };
    }

    // Populate Edit Category & Union dropdowns
    const catSelect = document.getElementById('provEditCategory');
    if (catSelect) {
      catSelect.innerHTML = CATEGORIES.map(c => `
        <option value="${c.id}" ${c.id === providerProfileState.categoryId ? 'selected' : ''}>
          ${c[currentLang] || c.bn} (${c.en})
        </option>
      `).join('');
    }

    const unionSelect = document.getElementById('provEditUnion');
    if (unionSelect) {
      unionSelect.innerHTML = Loc.optionsHTML(providerProfileState.unionId, currentLang);
    }

    // Sync Edit Form Inputs
    const editPhoto = document.getElementById('provEditPhoto');
    if (editPhoto) editPhoto.value = providerProfileState.photo;

    const editName = document.getElementById('provEditName');
    if (editName) editName.value = providerProfileState.name;

    const editProf = document.getElementById('provEditProfession');
    if (editProf) editProf.value = providerProfileState.profession;

    const editPhone = document.getElementById('provEditPhone');
    if (editPhone) editPhone.value = providerProfileState.phone;

    const editExp = document.getElementById('provEditExp');
    if (editExp) editExp.value = providerProfileState.experience;

    const editHours = document.getElementById('provEditHours');
    if (editHours) editHours.value = providerProfileState.hours;

    const editBio = document.getElementById('provEditBio');
    if (editBio) editBio.value = providerProfileState.aboutMe;

    const editBoost = document.getElementById('provEditBoostCheck');
    if (editBoost) editBoost.checked = providerProfileState.boosted;

    // Handle Edit Provider Form Submission
    const provForm = document.getElementById('providerEditForm');
    if (provForm) {
      provForm.onsubmit = (e) => {
        e.preventDefault();
        providerProfileState.photo = document.getElementById('provEditPhoto')?.value || providerProfileState.photo;
        providerProfileState.name = document.getElementById('provEditName')?.value || providerProfileState.name;
        providerProfileState.profession = document.getElementById('provEditProfession')?.value || providerProfileState.profession;
        providerProfileState.phone = document.getElementById('provEditPhone')?.value || providerProfileState.phone;
        providerProfileState.categoryId = document.getElementById('provEditCategory')?.value || providerProfileState.categoryId;
        providerProfileState.unionId = document.getElementById('provEditUnion')?.value || providerProfileState.unionId;
        providerProfileState.experience = document.getElementById('provEditExp')?.value || providerProfileState.experience;
        providerProfileState.hours = document.getElementById('provEditHours')?.value || providerProfileState.hours;
        providerProfileState.aboutMe = document.getElementById('provEditBio')?.value || providerProfileState.aboutMe;
        providerProfileState.boosted = document.getElementById('provEditBoostCheck')?.checked || false;

        localStorage.setItem('loc_sheba_prov_photo', providerProfileState.photo);
        localStorage.setItem('loc_sheba_prov_name', providerProfileState.name);
        localStorage.setItem('loc_sheba_prov_profession', providerProfileState.profession);
        localStorage.setItem('loc_sheba_prov_phone', providerProfileState.phone);
        localStorage.setItem('loc_sheba_prov_category', providerProfileState.categoryId);
        localStorage.setItem('loc_sheba_prov_union', providerProfileState.unionId);
        localStorage.setItem('loc_sheba_prov_exp', providerProfileState.experience);
        localStorage.setItem('loc_sheba_prov_hours', providerProfileState.hours);
        localStorage.setItem('loc_sheba_prov_bio', providerProfileState.aboutMe);
        localStorage.setItem('loc_sheba_prov_boost', String(providerProfileState.boosted));

        // Sync with providersData list
        let myProvObj = providersData.find(p => p.phone === providerProfileState.phone || p.id === 'prov_user_me');
        if (!myProvObj) {
          myProvObj = {
            id: 'prov_user_me',
            name: providerProfileState.name,
            phone: providerProfileState.phone,
            avatar: providerProfileState.photo,
            categoryId: providerProfileState.categoryId,
            categoryName: { en: providerProfileState.profession, bn: providerProfileState.profession },
            unionId: providerProfileState.unionId,
            unionName: { en: Loc.areaLabel(providerProfileState.unionId, 'en'), bn: Loc.areaLabel(providerProfileState.unionId, 'bn') },
            experience: { en: providerProfileState.experience, bn: providerProfileState.experience },
            rating: 5.0,
            reviewsCount: 1,
            boosted: providerProfileState.boosted,
            verified: true,
            bio: { en: providerProfileState.aboutMe, bn: providerProfileState.aboutMe }
          };
          providersData.unshift(myProvObj);
        } else {
          myProvObj.name = providerProfileState.name;
          myProvObj.phone = providerProfileState.phone;
          myProvObj.avatar = providerProfileState.photo;
          myProvObj.categoryId = providerProfileState.categoryId;
          myProvObj.unionId = providerProfileState.unionId;
          myProvObj.unionName = { en: Loc.areaLabel(providerProfileState.unionId, 'en'), bn: Loc.areaLabel(providerProfileState.unionId, 'bn') };
          myProvObj.boosted = providerProfileState.boosted;
        }
        localStorage.setItem('loc_sheba_providers', JSON.stringify(providersData));

        renderProviderSubView();
        renderHomeProviderGrids();
        alert(currentLang === 'bn' ? 'প্রোফাইল সফলভাবে আপডেট করা হয়েছে!' : 'Profile updated successfully!');
      };
    }
  }

  // Logout Handler
  document.getElementById('authLogoutBtn')?.addEventListener('click', () => {
    isUserLoggedIn = false;
    localStorage.removeItem('loc_sheba_logged_in');
    switchTab('home');
    alert(currentLang === 'bn' ? 'আপনি সফলভাবে লগআউট করেছেন।' : 'Logged out successfully.');
  });

  // --------------------------------------------------------------------------
  // GLOBAL SINGLE SEARCH BAR LOGIC (Searches BOTH Services & Providers)
  // --------------------------------------------------------------------------
  const mainSearchInput = document.getElementById('mainSearchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const globalSearchResults = document.getElementById('globalSearchResults');

  function handleGlobalSearch() {
    if (!mainSearchInput || !globalSearchResults) return;

    const query = mainSearchInput.value.trim().toLowerCase();

    if (!query) {
      globalSearchResults.classList.add('d-none');
      searchClearBtn?.classList.add('d-none');
      globalSearchResults.innerHTML = '';
      return;
    }

    searchClearBtn?.classList.remove('d-none');

    // 1. Search Categories (Services)
    const matchedCategories = CATEGORIES.filter(cat => {
      const en = cat.en.toLowerCase();
      const bn = cat.bn.toLowerCase();
      return en.includes(query) || bn.includes(query);
    });

    // 2. Search Service Providers
    const matchedProviders = providersData.filter(prov => {
      const pName = prov.name.toLowerCase();
      const pPhone = prov.phone;
      const catNameEn = (prov.categoryName.en || prov.categoryName || '').toLowerCase();
      const catNameBn = (prov.categoryName.bn || prov.categoryName || '').toLowerCase();
      const unionEn = (prov.unionName.en || prov.unionName || '').toLowerCase();
      const unionBn = (prov.unionName.bn || prov.unionName || '').toLowerCase();
      const bioEn = (prov.bio.en || prov.bio || '').toLowerCase();
      const bioBn = (prov.bio.bn || prov.bio || '').toLowerCase();

      return pName.includes(query) ||
             pPhone.includes(query) ||
             catNameEn.includes(query) ||
             catNameBn.includes(query) ||
             unionEn.includes(query) ||
             unionBn.includes(query) ||
             bioEn.includes(query) ||
             bioBn.includes(query);
    });

    if (matchedCategories.length === 0 && matchedProviders.length === 0) {
      globalSearchResults.innerHTML = `
        <div class="text-center py-3 text-muted">
          <i class="fa-solid fa-magnifying-glass-minus fs-4 mb-1 text-secondary"></i>
          <p class="m-0 small fw-semibold">${currentLang === 'bn' ? 'কোনো ফলাফল পাওয়া যায়নি' : 'No matching service or provider found'}</p>
        </div>
      `;
      globalSearchResults.classList.remove('d-none');
      return;
    }

    let html = '';

    if (matchedCategories.length > 0) {
      html += `
        <div class="search-group-header">
          <i class="fa-solid fa-grid-2 me-1"></i> ${currentLang === 'bn' ? 'সেবা ক্যাটাগরি (Services)' : 'Service Categories'}
        </div>
      `;
      matchedCategories.slice(0, 4).forEach(cat => {
        const catName = currentLang === 'bn' ? cat.bn : cat.en;
        html += `
          <div class="search-result-item search-cat-item" data-cat-id="${cat.id}">
            <div class="d-flex align-items-center gap-2">
              <div class="item-icon"><i class="${cat.icon}"></i></div>
              <div>
                <div class="fw-bold fs-6 text-dark">${catName}</div>
                <small class="text-muted">${cat.count} ${currentLang === 'bn' ? 'সেবাদাতা উপলব্ধ' : 'Pros available'}</small>
              </div>
            </div>
            <i class="fa-solid fa-chevron-right text-muted small"></i>
          </div>
        `;
      });
    }

    if (matchedProviders.length > 0) {
      html += `
        <div class="search-group-header">
          <i class="fa-solid fa-users me-1"></i> ${currentLang === 'bn' ? 'সেবাদাতা (Providers)' : 'Service Providers'}
        </div>
      `;
      matchedProviders.slice(0, 6).forEach(prov => {
        const catName = typeof prov.categoryName === 'object' ? (prov.categoryName[currentLang] || prov.categoryName.bn) : prov.categoryName;
        const unionName = typeof prov.unionName === 'object' ? (prov.unionName[currentLang] || prov.unionName.bn) : prov.unionName;
        html += `
          <div class="search-result-item search-prov-item" data-prov-id="${prov.id}">
            <div class="d-flex align-items-center gap-2">
              <img src="${prov.avatar}" class="item-avatar" alt="${prov.name}" />
              <div>
                <div class="fw-bold fs-6 text-dark">${prov.name}</div>
                <small class="text-success fw-semibold">${catName} • ${unionName}</small>
              </div>
            </div>
            <span class="badge bg-primary-subtle text-primary rounded-pill px-2 py-1" style="font-size: 0.7rem;">
              <i class="fa-solid fa-star text-warning me-1"></i>${prov.rating}
            </span>
          </div>
        `;
      });
    }

    globalSearchResults.innerHTML = html;
    globalSearchResults.classList.remove('d-none');

    globalSearchResults.querySelectorAll('.search-cat-item').forEach(item => {
      item.addEventListener('click', () => {
        const catId = item.getAttribute('data-cat-id');
        openCategoryView(catId);
        closeGlobalSearch();
      });
    });

    globalSearchResults.querySelectorAll('.search-prov-item').forEach(item => {
      item.addEventListener('click', () => {
        const provId = item.getAttribute('data-prov-id');
        const prov = providersData.find(p => p.id === provId);
        if (prov) {
          openChatWithProvider(prov);
        }
        closeGlobalSearch();
      });
    });
  }

  function closeGlobalSearch() {
    if (mainSearchInput) mainSearchInput.value = '';
    searchClearBtn?.classList.add('d-none');
    globalSearchResults?.classList.add('d-none');
  }

  mainSearchInput?.addEventListener('input', handleGlobalSearch);
  mainSearchInput?.addEventListener('focus', () => {
    if (mainSearchInput.value.trim()) handleGlobalSearch();
  });

  searchClearBtn?.addEventListener('click', closeGlobalSearch);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-search-box')) {
      globalSearchResults?.classList.add('d-none');
    }
  });

  // --------------------------------------------------------------------------
  // 13. Add Service Form Handler (Provider Publishing)
  // --------------------------------------------------------------------------
  function populateAddServiceFormDropdowns() {
    const catSelect = document.getElementById('addProvCategory');
    const unionSelect = document.getElementById('addProvUnion');

    if (catSelect) {
      catSelect.innerHTML = CATEGORIES.map(c => `
        <option value="${c.id}">${currentLang === 'bn' ? c.bn : c.en}</option>
      `).join('');
    }

    if (unionSelect) {
      unionSelect.innerHTML = Loc.optionsHTML(null, currentLang);
    }
  }

  document.getElementById('addServiceForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('addProvName').value;
    const phone = document.getElementById('addProvPhone').value;
    const categoryId = document.getElementById('addProvCategory').value;
    const unionId = document.getElementById('addProvUnion').value;
    const exp = document.getElementById('addProvExp').value;
    const rate = document.getElementById('addProvRate').value;
    const bio = document.getElementById('addProvBio').value;
    const isBoosted = document.getElementById('addProvBoostCheck').checked;

    const catObj = CATEGORIES.find(c => c.id === categoryId);

    const newProvider = {
      id: `prov_${Date.now()}`,
      name: name,
      phone: phone,
      categoryId: categoryId,
      categoryName: { en: catObj.en, bn: catObj.bn },
      unionId: unionId,
      unionName: { en: Loc.areaLabel(unionId, 'en'), bn: Loc.areaLabel(unionId, 'bn') },
      experience: { en: exp, bn: exp },
      rating: 5.0,
      reviewsCount: 1,
      verified: true,
      boosted: isBoosted,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      bio: { en: bio || 'Professional local service provider.', bn: bio || 'অভিজ্ঞ স্থানীয় সেবা প্রদানকারী।' },
      lastActive: 'Just now'
    };

    providersData.unshift(newProvider);
    localStorage.setItem('loc_sheba_providers', JSON.stringify(providersData));

    // Hide Modal
    const addModalEl = document.getElementById('addServiceModal');
    const modalInstance = bootstrap.Modal.getInstance(addModalEl);
    if (modalInstance) modalInstance.hide();

    // Reset Form
    e.target.reset();

    // Re-render and Switch to Home View
    renderHomeProviderGrids();
    switchTab('home');

    alert(currentLang === 'bn' ? 'আপনার সেবা সফলভাবে প্রকাশ করা হয়েছে!' : 'Your service profile has been published successfully!');
  });

  // --------------------------------------------------------------------------
  // 14. Chat System Logic (Responsive Desktop & Mobile Messenger/WhatsApp Experience)
  // --------------------------------------------------------------------------
  
  // Initial Mock Conversations Store
  let conversationsData = [
    {
      id: 'chat_prov_1',
      providerId: 'prov_1',
      name: 'Md. Rafiqul Islam',
      avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=200&q=80',
      category: 'ইলেকট্রিশিয়ান',
      union: 'বাপ্তা ইউনিয়ন',
      phone: '01712345678',
      online: true,
      unread: 1,
      lastMsgTime: '১০:৪৫ AM',
      messages: [
        { sender: 'provider', text: 'হ্যালো! আমি মোঃ রফিকুল ইসলাম (ইলেকট্রিশিয়ান)। আমার সাথে যোগাযোগের জন্য ধন্যবাদ। কিভাবে সাহায্য করতে পারি?', time: '১০:৪০ AM' },
        { sender: 'user', text: 'ভাই আমার বাসার ফ্যানের রেগুলেটর কাজ করছে না, দেখতে পারবেন?', time: '১০:৪২ AM' },
        { sender: 'provider', text: 'জি অবশ্যই, বাপ্তা ব্রিজের কাছে আসলে কল দিয়েন। দ্রুত এসে বানিয়ে দিচ্ছি।', time: '১০:৪৫ AM' }
      ]
    },
    {
      id: 'chat_prov_2',
      providerId: 'prov_2',
      name: 'Md. Karim Hossain',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      category: 'রাজমিস্ত্রি',
      union: 'শিবপুর ইউনিয়ন',
      phone: '01811223344',
      online: true,
      unread: 0,
      lastMsgTime: 'গতকাল',
      messages: [
        { sender: 'provider', text: 'আসসালামু আলাইকুম, আমি করিম হেড রাজমিস্ত্রি। আপনার বিল্ডিং বা প্লাস্টারের কাজের জন্য কল দিতে পারেন।', time: 'গতকাল ৩:১৫ PM' },
        { sender: 'user', text: 'ভাই শিবপুরে একতলা বিল্ডিংয়ের ছাদ ঢালাই করতে কয়জন মিস্ত্রি লাগবে?', time: 'গতকাল ৩:২০ PM' }
      ]
    },
    {
      id: 'chat_prov_4',
      providerId: 'prov_4',
      name: 'Anowar Hossain',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      category: 'প্লাম্বার',
      union: 'কাচিয়া ইউনিয়ন',
      phone: '01755443322',
      online: false,
      unread: 2,
      lastMsgTime: '২৮ জুলাই',
      messages: [
        { sender: 'provider', text: 'স্যানিটারি বা পানির মোটর ফিটিংয়ের যেকোনো সমস্যা হলে মেসেজ দিন।', time: '২৮ জুলাই' }
      ]
    },
    {
      id: 'chat_prov_6',
      providerId: 'prov_6',
      name: 'Dr. Shahin Alam',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80',
      category: 'ডাক্তার ও স্বাস্থ্যসেবা',
      union: 'ধনিয়া ইউনিয়ন',
      phone: '01844556677',
      online: true,
      unread: 0,
      lastMsgTime: '২৫ জুলাই',
      messages: [
        { sender: 'provider', text: 'জরুরি প্রাথমিক চিকিৎসা ও ডায়াবেটিস প্রেশার চেকআপের জন্য বাসায় হোম সার্ভিস দেওয়া হয়।', time: '২৫ জুলাই' }
      ]
    }
  ];

  let selectedChatId = 'chat_prov_1';

  // Render Conversation Items in Screen 1
  function renderConversationsList() {
    const container = document.getElementById('conversationsContainer');
    const badge = document.getElementById('totalChatsBadge');
    const searchVal = (document.getElementById('chatSearchInput')?.value || '').toLowerCase().trim();

    if (!container) return;

    let filtered = conversationsData;
    if (searchVal) {
      filtered = conversationsData.filter(c => 
        c.name.toLowerCase().includes(searchVal) || 
        c.category.toLowerCase().includes(searchVal) ||
        c.union.toLowerCase().includes(searchVal)
      );
    }

    if (badge) {
      const totalUnread = conversationsData.reduce((acc, curr) => acc + (curr.unread || 0), 0);
      badge.textContent = totalUnread > 0 ? `${totalUnread} New` : conversationsData.length;
    }

    if (!filtered.length) {
      container.innerHTML = `
        <div class="text-center p-4 text-muted">
          <i class="fa-solid fa-comments fs-2 mb-2 d-block opacity-50"></i>
          <small>${currentLang === 'bn' ? 'কোনো মেসেজ পাওয়া যায়নি' : 'No conversations found'}</small>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(chat => {
      const isActive = chat.id === selectedChatId;
      const lastMsg = chat.messages.length ? chat.messages[chat.messages.length - 1].text : '';
      const time = chat.lastMsgTime || '';

      return `
        <div class="chat-item ${isActive ? 'active' : ''} ${chat.unread ? 'unread' : ''}" data-chat-id="${chat.id}">
          <div class="chat-item-avatar-wrap">
            <img src="${chat.avatar}" class="chat-item-avatar" alt="${chat.name}" />
            <div class="online-dot ${chat.online ? '' : 'offline'}"></div>
          </div>
          <div class="chat-item-info">
            <div class="chat-item-name">
              <span>${chat.name}</span>
              <span class="chat-item-time">${time}</span>
            </div>
            <div class="d-flex align-items-center justify-content-between gap-1">
              <p class="chat-item-lastmsg m-0">${lastMsg}</p>
              ${chat.unread ? `<span class="chat-unread-badge">${chat.unread}</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach click listener to each conversation item
    container.querySelectorAll('.chat-item').forEach(item => {
      item.addEventListener('click', () => {
        const chatId = item.getAttribute('data-chat-id');
        selectConversation(chatId, true);
      });
    });
  }

  // Select a conversation and switch mobile state to Screen 2 (Chat Screen)
  function selectConversation(chatId, isMobileNavigation = false) {
    selectedChatId = chatId;
    const chat = conversationsData.find(c => c.id === chatId);

    if (chat) {
      chat.unread = 0; // mark as read
      loadChatWindow(chat);
    }

    renderConversationsList();

    // On Mobile: Switch to Screen 2 (Active Chat Screen) when a conversation is tapped
    if (isMobileNavigation && window.innerWidth < 768) {
      const card = document.getElementById('chatContainerCard');
      if (card) {
        card.classList.remove('mobile-view-list');
        card.classList.add('mobile-view-chat');
      }
    }
  }

  // Load active chat details & message bubbles into Screen 2
  function loadChatWindow(chat) {
    const nameEl = document.getElementById('activeChatName');
    const avatarEl = document.getElementById('activeChatAvatar');
    const dotEl = document.getElementById('activeChatOnlineDot');
    const statusDotEl = document.getElementById('activeChatStatusDot');
    const statusTextEl = document.getElementById('activeChatStatusText');
    const msgArea = document.getElementById('chatMessagesArea');

    if (nameEl) nameEl.textContent = chat.name;
    if (avatarEl) avatarEl.setAttribute('src', chat.avatar);

    const isOnline = chat.online !== false;

    if (dotEl) {
      if (isOnline) {
        dotEl.classList.remove('offline');
      } else {
        dotEl.classList.add('offline');
      }
    }

    if (statusDotEl) {
      statusDotEl.className = `status-indicator-dot ${isOnline ? 'online' : 'offline'}`;
    }

    if (statusTextEl) {
      if (isOnline) {
        statusTextEl.textContent = currentLang === 'bn' ? 'অনলাইন' : 'Online';
        statusTextEl.className = 'fw-semibold text-success text-truncate';
      } else {
        statusTextEl.textContent = currentLang === 'bn' ? 'অফলাইন' : 'Offline';
        statusTextEl.className = 'fw-semibold text-muted text-truncate';
      }
    }

    // Call & Profile Button Actions
    const callBtn = document.getElementById('chatHeaderCallBtn');
    if (callBtn) {
      callBtn.onclick = () => {
        if (chat.phone) {
          window.location.href = `tel:${chat.phone}`;
        } else {
          alert(currentLang === 'bn' ? `${chat.name} এর কল নাম্বার: 01712345678` : `Phone: 01712345678`);
        }
      };
    }

    const profileBtn = document.getElementById('chatHeaderProfileBtn');
    if (profileBtn) {
      profileBtn.onclick = () => {
        let prov = providersData.find(p => p.id === chat.providerId || p.phone === chat.phone);
        if (!prov) {
          const catNameObj = typeof chat.category === 'object' ? chat.category : { en: chat.category, bn: chat.category };
          const unionNameObj = typeof chat.union === 'object' ? chat.union : { en: chat.union, bn: chat.union };
          prov = {
            id: chat.providerId || `prov_${chat.id}`,
            name: chat.name,
            phone: chat.phone || '01712345678',
            categoryId: 'general',
            categoryName: catNameObj,
            unionId: 'bapta',
            unionName: unionNameObj,
            experience: { en: '5 Years Experience', bn: '৫ বছরের অভিজ্ঞতা' },
            rating: 4.9,
            reviewsCount: 38,
            verified: true,
            avatar: chat.avatar,
            bio: {
              en: `${chat.name} is a verified local service provider offering reliable services across ${typeof chat.union === 'string' ? chat.union : (chat.union?.en || 'Bhola')}.`,
              bn: `${chat.name} একজন নিবন্ধিত ও বিশ্বস্ত লোকাল সেবাদাতা। ${typeof chat.union === 'string' ? chat.union : (chat.union?.bn || 'ভোলা')} এলাকায় সুনির্দিষ্ট সততা ও অভিজ্ঞতার সাথে সেবা প্রদান করেন।`
            }
          };
        }
        openProviderProfileModal(prov);
      };
    }

    // Render message bubbles
    if (msgArea) {
      msgArea.innerHTML = chat.messages.map(m => `
        <div class="msg-bubble ${m.sender === 'user' ? 'sent' : 'received'}">
          ${m.text}
          <span class="msg-time-stamp">${m.time || ''}</span>
        </div>
      `).join('');

      msgArea.scrollTop = msgArea.scrollHeight;
    }
  }

  // Open Provider Profile Modal following Material Design 3
  function openProviderProfileModal(provider) {
    const modalBody = document.getElementById('providerModalBody');
    if (!modalBody) return;

    const catName = typeof provider.categoryName === 'object' ? 
      (provider.categoryName[currentLang] || provider.categoryName.bn || provider.categoryName.en) : (provider.categoryName || 'সেবাদাতা');
    const unionName = typeof provider.unionName === 'object' ? 
      (provider.unionName[currentLang] || provider.unionName.bn || provider.unionName.en) : (provider.unionName || 'ভোলা সদর');
    const expText = typeof provider.experience === 'object' ? 
      (provider.experience[currentLang] || provider.experience.bn || provider.experience.en) : (provider.experience || (currentLang === 'bn' ? '৫ বছরের অভিজ্ঞতা' : '5 Years Experience'));
    const bioText = typeof provider.bio === 'object' ? 
      (provider.bio[currentLang] || provider.bio.bn || provider.bio.en) : (provider.bio || (currentLang === 'bn' ? 'বিশ্বস্ত ও দক্ষ লোকাল সেবাদাতা।' : 'Trusted local service provider.'));

    const isSaved = savedProviderIds.includes(provider.id);

    const sampleReviews = [
      {
        name: currentLang === 'bn' ? 'মোঃ জসিম উদ্দিন' : 'Md. Jashim Uddin',
        rating: 5,
        time: currentLang === 'bn' ? '২ দিন আগে' : '2 days ago',
        text: currentLang === 'bn' ? 'মাশাল্লাহ খুব ভালো লোক। সময়ের মধ্যে এসে সুন্দরভাবে কাজ শেষ করে দিয়েছেন।' : 'Excellent service! Arrived on time and completed the work cleanly.'
      },
      {
        name: currentLang === 'bn' ? 'আরিফ হোসেন' : 'Arif Hossain',
        rating: 5,
        time: currentLang === 'bn' ? '১ সপ্তাহ আগে' : '1 week ago',
        text: currentLang === 'bn' ? 'কাজের ফিনিশিং খুব সুন্দর এবং মজুরিও রিজনেবল।' : 'Very professional work and very reasonable charge.'
      },
      {
        name: currentLang === 'bn' ? 'কাজী সোহেল' : 'Kazi Sohel',
        rating: 4,
        time: currentLang === 'bn' ? '২ সপ্তাহ আগে' : '2 weeks ago',
        text: currentLang === 'bn' ? 'ভালো সেবাদাতা, প্রয়োজন হলে আবার ডাকবো।' : 'Good service provider, will contact again.'
      }
    ];

    modalBody.innerHTML = `
      <div class="provider-profile-m3">
        <!-- Profile Header Card -->
        <div class="p-4 bg-primary-subtle rounded-4 text-center mb-4 position-relative border shadow-sm">
          <div class="position-absolute top-0 end-0 p-3">
            <button class="favorite-btn ${isSaved ? 'active' : ''} fs-5 border-0 bg-white rounded-circle p-2 shadow-sm" data-provider-id="${provider.id}" title="${isSaved ? 'Saved' : 'Save'}">
              <i class="fa-solid fa-heart ${isSaved ? 'text-danger' : 'text-secondary'}"></i>
            </button>
          </div>

          <div class="d-flex flex-column align-items-center">
            <div class="position-relative mb-3">
              <img src="${provider.avatar}" class="rounded-circle border border-4 border-white shadow-sm" style="width: 96px; height: 96px; object-fit: cover;" alt="${provider.name}" />
              ${provider.verified ? '<span class="position-absolute bottom-0 end-0 bg-white rounded-circle p-1 shadow-sm"><i class="fa-solid fa-circle-check text-primary fs-5"></i></span>' : ''}
            </div>

            <h4 class="fw-bold mb-1 text-dark">${provider.name}</h4>
            <div class="d-flex align-items-center gap-2 mb-3 flex-wrap justify-content-center">
              <span class="badge bg-primary text-white rounded-pill px-3 py-1.5 fs-6"><i class="fa-solid fa-briefcase me-1"></i>${catName}</span>
              <span class="badge bg-white text-dark rounded-pill px-3 py-1.5 fs-6 border shadow-sm"><i class="fa-solid fa-location-dot text-danger me-1"></i>${unionName}</span>
            </div>

            <!-- Rating badge -->
            <div class="d-flex align-items-center gap-2 bg-white px-3 py-1.5 rounded-pill border shadow-sm">
              <span class="text-warning fw-bold fs-6"><i class="fa-solid fa-star me-1"></i>${provider.rating || 4.9}</span>
              <span class="text-muted">•</span>
              <span class="text-secondary fw-semibold small">${provider.reviewsCount || 38} ${currentLang === 'bn' ? 'টি রিভিউ' : 'Reviews'}</span>
            </div>
          </div>
        </div>

        <!-- Specifications Grid -->
        <div class="row g-3 mb-4">
          <div class="col-6">
            <div class="p-3 bg-light rounded-4 border text-center h-100">
              <div class="text-primary fs-4 mb-1"><i class="fa-solid fa-award"></i></div>
              <small class="text-muted d-block fw-semibold mb-1" style="font-size:0.75rem;">${currentLang === 'bn' ? 'অভিজ্ঞতা (Experience)' : 'Experience'}</small>
              <strong class="text-dark fs-6">${expText}</strong>
            </div>
          </div>
          <div class="col-6">
            <div class="p-3 bg-light rounded-4 border text-center h-100">
              <div class="text-success fs-4 mb-1"><i class="fa-solid fa-map-location-dot"></i></div>
              <small class="text-muted d-block fw-semibold mb-1" style="font-size:0.75rem;">${currentLang === 'bn' ? 'কর্মক্ষেত্র (Working Area)' : 'Working Area'}</small>
              <strong class="text-dark fs-6">${unionName}, ভোলা সদর</strong>
            </div>
          </div>
        </div>

        <!-- About Section -->
        <div class="mb-4">
          <h6 class="fw-bold text-dark mb-2"><i class="fa-solid fa-user-check text-primary me-2"></i>${currentLang === 'bn' ? 'আমার সম্পর্কে (About)' : 'About'}</h6>
          <div class="p-3 bg-light rounded-4 border text-secondary lh-base" style="font-size: 0.92rem;">
            ${bioText}
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="mb-4">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <h6 class="fw-bold text-dark m-0"><i class="fa-solid fa-comments text-warning me-2"></i>${currentLang === 'bn' ? 'গ্রাহকদের রিভিউ (Reviews)' : 'Reviews'}</h6>
            <span class="badge bg-warning-subtle text-warning-emphasis rounded-pill px-2.5 py-1 fw-bold">★ ${provider.rating || 4.9} / 5</span>
          </div>

          <div class="d-flex flex-column gap-2">
            ${sampleReviews.map(r => `
              <div class="p-3 bg-white rounded-3 border shadow-sm">
                <div class="d-flex align-items-center justify-content-between mb-1">
                  <span class="fw-bold text-dark fs-6">${r.name}</span>
                  <small class="text-muted" style="font-size: 0.75rem;">${r.time}</small>
                </div>
                <div class="text-warning mb-1" style="font-size: 0.8rem;">
                  ${'<i class="fa-solid fa-star me-0.5"></i>'.repeat(r.rating)}
                </div>
                <p class="m-0 text-muted small lh-sm">${r.text}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Call & Message Buttons -->
        <div class="d-flex align-items-center gap-2 pt-3 border-top">
          <a href="tel:${provider.phone || '01712345678'}" class="btn btn-success btn-lg rounded-pill fw-bold flex-fill py-2.5 d-flex align-items-center justify-content-center gap-2 shadow-sm">
            <i class="fa-solid fa-phone"></i>
            <span>${currentLang === 'bn' ? 'সরাসরি কল' : 'Call Provider'}</span>
          </a>
          <button type="button" class="btn btn-primary btn-lg rounded-pill fw-bold flex-fill py-2.5 d-flex align-items-center justify-content-center gap-2 shadow-sm modal-chat-action-btn">
            <i class="fa-solid fa-paper-plane"></i>
            <span>${currentLang === 'bn' ? 'মেসেজ দিন' : 'Send Message'}</span>
          </button>
        </div>
      </div>
    `;

    // Modal Favorite toggle listener
    modalBody.querySelector('.favorite-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSavedProvider(provider.id);
      openProviderProfileModal(provider);
    });

    // Modal Chat button listener
    modalBody.querySelector('.modal-chat-action-btn')?.addEventListener('click', () => {
      const modalEl = document.getElementById('providerProfileModal');
      const bsModal = bootstrap.Modal.getInstance(modalEl);
      if (bsModal) bsModal.hide();

      openChatWithProvider(provider);
    });

    const modalElement = document.getElementById('providerProfileModal');
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
    modalInstance.show();
  }

  // Mobile Back Button Handler: Return to Screen 1 (Conversation List)
  document.getElementById('chatMobileBackBtn')?.addEventListener('click', () => {
    const card = document.getElementById('chatContainerCard');
    if (card) {
      card.classList.remove('mobile-view-chat');
      card.classList.add('mobile-view-list');
    }
    renderConversationsList();
  });

  // Conversation Search Handler
  document.getElementById('chatSearchInput')?.addEventListener('input', renderConversationsList);

  // Open Chat directly with a Service Provider (e.g. clicking "Chat" button on provider card)
  function openChatWithProvider(provider) {
    const catName = typeof provider.categoryName === 'object' ? (provider.categoryName[currentLang] || provider.categoryName.bn) : provider.categoryName;
    const unionName = typeof provider.unionName === 'object' ? (provider.unionName[currentLang] || provider.unionName.bn) : provider.unionName;

    let existingChat = conversationsData.find(c => c.providerId === provider.id);

    if (!existingChat) {
      existingChat = {
        id: `chat_${provider.id}`,
        providerId: provider.id,
        name: provider.name,
        avatar: provider.avatar,
        category: catName,
        union: unionName,
        phone: provider.phone,
        online: true,
        unread: 0,
        lastMsgTime: 'Just now',
        messages: [
          {
            sender: 'provider',
            text: currentLang === 'bn' ? 
              `হ্যালো! আমি ${provider.name} (${catName})। আমার সাথে যোগাযোগের জন্য ধন্যবাদ। কিভাবে সাহায্য করতে পারি?` :
              `Hello! I am ${provider.name} (${catName}). Thanks for reaching out. How can I help you today?`,
            time: 'Just now'
          }
        ]
      };
      conversationsData.unshift(existingChat);
    }

    switchTab('messages');
    selectConversation(existingChat.id, true);
  }

  // Send Message Logic
  document.getElementById('chatSendBtn')?.addEventListener('click', sendChatMessage);
  document.getElementById('chatInputField')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendChatMessage();
  });

  function sendChatMessage() {
    const input = document.getElementById('chatInputField');
    if (!input || !input.value.trim()) return;

    const text = input.value.trim();
    input.value = '';

    const currentChat = conversationsData.find(c => c.id === selectedChatId);
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (currentChat) {
      currentChat.messages.push({
        sender: 'user',
        text: text,
        time: nowTime
      });
      currentChat.lastMsgTime = nowTime;

      loadChatWindow(currentChat);
      renderConversationsList();

      // Simulated auto response after 1.2 seconds
      setTimeout(() => {
        currentChat.messages.push({
          sender: 'provider',
          text: currentLang === 'bn' ?
            `ধন্যবাদ! আমি মেসেজ পেয়েছি। অল্প কিছুক্ষণ পর বিস্তারিত জানাচ্ছি। প্রয়োজনে সরাসরি কল করুন।` :
            `Thank you! I received your message and will reply shortly. Please call directly if urgent.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        currentChat.lastMsgTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        if (selectedChatId === currentChat.id) {
          loadChatWindow(currentChat);
        }
        renderConversationsList();
      }, 1200);
    }
  }

  // Quick Reply Chips
  document.querySelectorAll('.quick-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-msg');
      const input = document.getElementById('chatInputField');
      if (input) {
        input.value = text;
        sendChatMessage();
      }
    });
  });

  // Initialize Chat UI on app boot
  renderConversationsList();
  if (conversationsData.length) {
    loadChatWindow(conversationsData[0]);
  }

  // --------------------------------------------------------------------------
  // 15. Role Switching
  // --------------------------------------------------------------------------
  document.getElementById('profileCustomerRoleBtn')?.addEventListener('click', () => {
    currentRole = 'customer';
    localStorage.setItem('loc_sheba_role', 'customer');
    renderProfileView();
  });

  document.getElementById('profileProviderRoleBtn')?.addEventListener('click', () => {
    currentRole = 'provider';
    localStorage.setItem('loc_sheba_role', 'provider');
    renderProfileView();
  });

  // --------------------------------------------------------------------------
  // 16. App Initialization
  // --------------------------------------------------------------------------
  applyTranslations();
  updateSavedBadgeCount();
  renderHomeProviderGrids();
  renderProfileView();

});

// Register the service worker so the app works as an installable PWA (offline cache)
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((err) => console.warn('Service worker registration failed:', err));
  });
}
