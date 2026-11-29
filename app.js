/* ══════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════ */
const translations = {
  en: {
    app_title:"SoilScope",app_subtitle:"Your farm, in focus",
    username_label:"Username",password_label:"Password",confirm_password:"Confirm Password",
    sign_in:"Sign In",create_account:"Create Account",create_account_link:"Create Account",
    already_account:"Already have an account?",no_account:"Don't have an account?",
    username_placeholder:"Enter your username",password_placeholder:"Enter your password",
    search_placeholder:"Search village, city…",
    dashboard:"Dashboard",analysis:"Analysis",recommendations:"Recommendations",
    crop_lens:"CropLens AI",market_trends:"Market Prices",account:"Account",
    farm_analysis:"Your field, in focus",nasa_satellite:"Satellite Data",
    dashboard_description:"Monitor your soil, water, and air conditions",
    soil_health:"Soil Health",water_quality:"Water Quality",air_quality:"Air Quality",
    optimal_conditions:"Optimal Conditions",good_level:"Good Level",excellent:"Excellent",
    farm_location:"Farm Location & Analysis",my_location:"My Location",
    search:"Search",fetch_nasa:"Fetch Data",save_location:"Save",
    current_location:"Current Location",latitude:"Latitude",longitude:"Longitude",
    address:"Location",ndvi_index:"Estimated NDVI",soil_moisture:"Soil Moisture",
    detailed_analysis:"Detailed Analysis",
    soil_analysis:"Soil Analysis",water_analysis:"Water Analysis",
    air_analysis:"Air Analysis",satellite_data:"Satellite Data",
    soil_health_overview:"Soil Health Overview",water_quality_overview:"Water Quality Overview",
    air_quality_overview:"Air Quality Overview",satellite_data_analysis:"Satellite Data",
    optimal:"Optimal",good:"Good",acidity_level:"pH Level",moisture_content:"Moisture",
    organic_matter:"Organic Matter",nutrient_level:"Nutrients",
    water_acidity:"pH Level",dissolved_solids:"TDS",nitrate_level:"Nitrates",bacterial_quality:"Quality",
    air_quality_index:"AQI",co2_level:"CO₂",humidity:"Humidity",temperature:"Temperature",
    surface_temp:"Surface Temp",vegetation_health:"Vegetation",
    crop_recommendations:"Crop Recommendations",
    recommendations_description:"Compare crop matches for the selected location and explore their estimated returns.",
    crop_lens_description:"Ask questions about your farm in plain language",
    crop_lens_intro:"Ask about crops, soil, pests, weather…",
    ai_welcome:"Ask about soil, crops, irrigation, pests, or market prices. Select your field for more context.",
    ai_placeholder:"Ask a farming question…",send:"Send",
    market_trends:"Market Prices",market_trends_description:"Compare Punjab mandi prices. Seasonal estimates appear when live records are unavailable.",
    "1_month":"1 Month","3_months":"3 Months","6_months":"6 Months","1_year":"1 Year",
    price_trends:"Price Trends",market_share:"Market Share",
    account_description:"Manage your profile and preferences",premium_user:"SoilScope account",
    username:"Username",password:"Password",login_date:"Last Login",
    account_created:"Account Created",language:"Language",logout:"Logout",
    user_profile:"USER PROFILE",
    full_name_label:"Full Name",full_name_placeholder:"Enter your full name",
    phone_label:"Phone Number",phone_placeholder:"Enter phone number",
    choose_password_placeholder:"Choose a password",
    ob_fill_all:"Please fill all fields",
    ob_welcome_title:"Welcome to SoilScope",
    ob_welcome_desc:"Find your field, review its conditions, and compare crops for the season ahead.",
    ob_satellite_title:"Real-Time Satellite Data",
    ob_satellite_desc:"Review soil moisture, weather, and vegetation estimates for your selected location. Sources include Open-Meteo; estimates are not field measurements.",
    ob_crops_title:"Find crops that fit",
    ob_crops_desc:"Compare crops by soil, climate, water needs, and season. Open a match to estimate costs and returns.",
    ob_pest_title:"Check a crop leaf",
    ob_pest_desc:"Upload a clear leaf photo to check for signs of disease and review suggested next steps.",
    ob_ai_title:"CropLens AI Assistant",
    ob_ai_desc:"Ask CropLens about irrigation, soil, pests, or planting. Choose the language you prefer.",
    ob_start_title:"You're All Set!",
    ob_start_desc:"Choose a field on the map to see its conditions and crop matches. You can save the location for later.",
    ob_next:"Next",
    ob_try:"Try SoilScope Now",
    err_no_account:"No account found with this phone number. Please create an account first.",
    err_phone_exists:"This phone number is already registered. Please sign in instead.",
    err_wrong_password:"Incorrect password. Please try again.",
    err_invalid_login:"Incorrect phone number or password. Please try again.",
    pest_patrol:"Pest Patrol",
    ai_detection:"AI DETECTION",
    pest_patrol_description:"Check a leaf photo for possible disease and review suggested next steps.",
    image_analysis:"Image Analysis",
    ready:"READY",
    drop_image:"Drop image here",
    click_upload:"or click to upload a crop photo",
    analyse_image:"Analyse Image",
    clear:"Clear",
    detection_result:"Detection Result",
    upload_to_detect:"Upload a crop photo to detect pests",
    scanning:"Scanning image…",
    treatment_plan:"Treatment Plan",
    detection_history:"Detection History",
    search_location:"Search",
    my_location:"My Location",
    fetch_data:"Fetch Data",
    save_location:"Save",
    farm_location:"Farm Location & Analysis",
    detailed_analysis:"Detailed Analysis",
    price_trends:"Price Trends",
    refresh_prices:"Refresh Live Prices",
    set_location:"Set your location",
    set_location_desc:"Tap \"My Location\" or search for your farm to get personalised crop recommendations.",
    other_recommendations:"Other Recommendations",
    collapse:"Collapse",
    pest_patrol:"Pest Patrol",admin_console:"Admin Console",nav_pests:"Pests",upgrade_now:"Upgrade Now",
    admin_sub:"Manage every SoilScope account, membership and credit balance.",
    th_account:"Account",th_plan:"Plan",th_role:"Role",th_usage:"Usage",th_actions:"Actions",
    plans_title:"Choose your plan",plans_sub:"Start free. Upgrade when your farm needs more.",
    continue_google:"Continue with Google",continue_email:"Continue with Email",continue_phone:"Use phone number",auth_or:"or",auth_back:"Back",email_label:"Email address",forgot_password:"Forgot password?",
    sim_farm_size:"Farm size",sim_investment:"Investment you can put in",sim_est_profit:"Estimated profit",sim_roi:"Return",sim_yield:"Expected yield",sim_revenue:"Gross revenue",sim_cost:"Total input cost",sim_net:"Net in hand",sim_per_acre:"Yield / acre",sim_price:"Price / qtl",sim_duration:"Season length",sim_water:"Water need"
  },
  hi: {
    app_title:"SoilScope",app_subtitle:"कृषि बुद्धिमत्ता मंच",
    username_label:"उपयोगकर्ता नाम",password_label:"पासवर्ड",confirm_password:"पासवर्ड की पुष्टि करें",
    sign_in:"साइन इन",create_account:"खाता बनाएं",create_account_link:"खाता बनाएं",
    already_account:"पहले से खाता है?",no_account:"खाता नहीं है?",
    username_placeholder:"उपयोगकर्ता नाम दर्ज करें",password_placeholder:"पासवर्ड दर्ज करें",
    search_placeholder:"गांव, शहर खोजें…",
    dashboard:"डैशबोर्ड",analysis:"विश्लेषण",recommendations:"सिफारिशें",
    crop_lens:"फसल सहायक",market_trends:"बाजार भाव",account:"खाता",
    farm_analysis:"खेत विश्लेषण",nasa_satellite:"उपग्रह डेटा",
    dashboard_description:"मिट्टी, पानी और हवा की स्थिति देखें",
    soil_health:"मिट्टी स्वास्थ्य",water_quality:"पानी की गुणवत्ता",air_quality:"वायु गुणवत्ता",
    optimal_conditions:"उत्तम स्थिति",good_level:"अच्छा स्तर",excellent:"उत्कृष्ट",
    farm_location:"खेत की स्थिति",my_location:"मेरी जगह",
    search:"खोजें",fetch_nasa:"डेटा लाएं",save_location:"सहेजें",
    current_location:"वर्तमान स्थान",latitude:"अक्षांश",longitude:"देशांतर",
    address:"स्थान",ndvi_index:"NDVI सूचकांक",soil_moisture:"मिट्टी नमी",
    detailed_analysis:"विस्तृत विश्लेषण",
    soil_analysis:"मिट्टी विश्लेषण",water_analysis:"पानी विश्लेषण",
    air_analysis:"वायु विश्लेषण",satellite_data:"उपग्रह डेटा",
    soil_health_overview:"मिट्टी स्वास्थ्य अवलोकन",water_quality_overview:"पानी गुणवत्ता अवलोकन",
    air_quality_overview:"वायु गुणवत्ता अवलोकन",satellite_data_analysis:"उपग्रह डेटा",
    optimal:"उत्तम",good:"अच्छा",acidity_level:"pH स्तर",moisture_content:"नमी",
    organic_matter:"जैविक पदार्थ",nutrient_level:"पोषक तत्व",
    water_acidity:"pH स्तर",dissolved_solids:"TDS",nitrate_level:"नाइट्रेट",bacterial_quality:"गुणवत्ता",
    air_quality_index:"AQI",co2_level:"CO₂",humidity:"आर्द्रता",temperature:"तापमान",
    surface_temp:"सतह तापमान",vegetation_health:"वनस्पति",
    crop_recommendations:"फसल सिफारिशें",
    pest_patrol:"कीट गश्त",
    collapse:"संक्षिप्त करें",admin_console:"एडमिन कंसोल",nav_pests:"कीट",upgrade_now:"अपग्रेड करें",
    admin_sub:"हर SoilScope खाता, सदस्यता और क्रेडिट प्रबंधित करें।",
    th_account:"खाता",th_plan:"योजना",th_role:"भूमिका",th_usage:"उपयोग",th_actions:"कार्रवाई",
    plans_title:"अपनी योजना चुनें",plans_sub:"मुफ़्त शुरू करें। ज़रूरत बढ़ने पर अपग्रेड करें।",
    continue_google:"Google से जारी रखें",continue_email:"ईमेल से जारी रखें",continue_phone:"फ़ोन नंबर का उपयोग करें",auth_or:"या",auth_back:"वापस",email_label:"ईमेल पता",forgot_password:"पासवर्ड भूल गए?",
    sim_farm_size:"खेत का आकार",sim_investment:"आप कितना निवेश कर सकते हैं",sim_est_profit:"अनुमानित लाभ",sim_roi:"वापसी",sim_yield:"अपेक्षित उपज",sim_revenue:"कुल आय",sim_cost:"कुल लागत",sim_net:"शुद्ध लाभ",sim_per_acre:"उपज / एकड़",sim_price:"भाव / क्विंटल",sim_duration:"अवधि",sim_water:"पानी की ज़रूरत",
    recommendations_description:"मिट्टी, पानी और जलवायु के आधार पर सर्वोत्तम फसलें",
    crop_lens_description:"अपने खेत के बारे में सरल भाषा में पूछें",
    crop_lens_intro:"फसल, मिट्टी, कीट, मौसम के बारे में पूछें…",
    ai_welcome:"नमस्ते! मैं CropLens AI हूं। मिट्टी, फसल, सिंचाई, कीट, या बाजार भाव के बारे में पूछें।",
    ai_placeholder:"खेती से जुड़ा सवाल पूछें…",send:"भेजें",
    market_trends:"बाजार भाव",market_trends_description:"सब्जियों के थोक भाव",
    "1_month":"1 महीना","3_months":"3 महीने","6_months":"6 महीने","1_year":"1 वर्ष",
    price_trends:"मूल्य रुझान",market_share:"बाजार हिस्सा",
    account_description:"अपना प्रोफाइल और प्राथमिकताएं प्रबंधित करें",premium_user:"SoilScope खाता",
    username:"उपयोगकर्ता नाम",password:"पासवर्ड",login_date:"अंतिम लॉगिन",
    account_created:"खाता बनाया",language:"भाषा",logout:"लॉगआउट",
    user_profile:"उपयोगकर्ता प्रोफाइल",
    full_name_label:"पूरा नाम",full_name_placeholder:"अपना पूरा नाम दर्ज करें",
    phone_label:"फ़ोन नंबर",phone_placeholder:"फ़ोन नंबर दर्ज करें",
    choose_password_placeholder:"पासवर्ड चुनें",
    ob_fill_all:"कृपया सभी फ़ील्ड भरें",
    ob_welcome_title:"SoilScope में आपका स्वागत है",
    ob_welcome_desc:"AI-संचालित कृषि बुद्धिमत्ता मंच। आइए देखें SoilScope आपके लिए क्या कर सकता है।",
    ob_satellite_title:"रीयल-टाइम उपग्रह डेटा",
    ob_satellite_desc:"NASA और Open-Meteo से लाइव NDVI, मिट्टी की नमी और मौसम डेटा — आपके खेत तक सटीक।",
    ob_crops_title:"स्मार्ट फसल रैंकिंग",
    ob_crops_desc:"AI आपकी मिट्टी, जलवायु और मौसम का विश्लेषण करके सर्वोत्तम फसलों की रैंकिंग करता है।",
    ob_pest_title:"AI कीट और रोग पहचान",
    ob_pest_desc:"अपनी फसल की पत्ती की तस्वीर अपलोड करें और AI तुरंत रोग पहचानकर उपचार बताएगा।",
    ob_ai_title:"CropLens AI सहायक",
    ob_ai_desc:"AI से बात करें जो आपकी मिट्टी, मौसम और फसल जानता है। हिंदी, अंग्रेजी या पंजाबी में पूछें।",
    ob_start_title:"आप तैयार हैं!",
    ob_start_desc:"आपका कृषि डैशबोर्ड तैयार है। उपग्रह डेटा, फसल सिफारिशें और CropLens AI का उपयोग शुरू करें।",
    ob_next:"अगला",
    ob_try:"SoilScope आज़माएं",
    err_no_account:"इस फ़ोन नंबर से कोई खाता नहीं मिला। कृपया पहले खाता बनाएं।",
    err_phone_exists:"यह फ़ोन नंबर पहले से पंजीकृत है। कृपया साइन इन करें।",
    err_wrong_password:"गलत पासवर्ड। कृपया दोबारा प्रयास करें।",
    err_invalid_login:"गलत फ़ोन नंबर या पासवर्ड। कृपया दोबारा प्रयास करें।"
  },
  pa: {
    app_title:"SoilScope",app_subtitle:"ਖੇਤੀ ਬੁੱਧੀਮਾਨ ਮੰਚ",
    username_label:"ਉਪਭੋਗਤਾ ਨਾਮ",password_label:"ਪਾਸਵਰਡ",confirm_password:"ਪਾਸਵਰਡ ਪੁਸ਼ਟੀ",
    sign_in:"ਸਾਈਨ ਇਨ",create_account:"ਖਾਤਾ ਬਣਾਓ",create_account_link:"ਖਾਤਾ ਬਣਾਓ",
    already_account:"ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ?",no_account:"ਖਾਤਾ ਨਹੀਂ ਹੈ?",
    username_placeholder:"ਉਪਭੋਗਤਾ ਨਾਮ ਦਾਖਲ ਕਰੋ",password_placeholder:"ਪਾਸਵਰਡ ਦਾਖਲ ਕਰੋ",
    search_placeholder:"ਪਿੰਡ, ਸ਼ਹਿਰ ਲੱਭੋ…",
    dashboard:"ਡੈਸ਼ਬੋਰਡ",analysis:"ਵਿਸ਼ਲੇਸ਼ਣ",recommendations:"ਸਿਫਾਰਿਸ਼ਾਂ",
    crop_lens:"ਫਸਲ ਸਹਾਇਕ",market_trends:"ਬਾਜ਼ਾਰ ਭਾਅ",account:"ਖਾਤਾ",
    farm_analysis:"ਖੇਤ ਵਿਸ਼ਲੇਸ਼ਣ",nasa_satellite:"ਸੈਟੇਲਾਈਟ ਡੇਟਾ",
    dashboard_description:"ਮਿੱਟੀ, ਪਾਣੀ ਅਤੇ ਹਵਾ ਦੀ ਸਥਿਤੀ ਦੇਖੋ",
    soil_health:"ਮਿੱਟੀ ਸਿਹਤ",water_quality:"ਪਾਣੀ ਦੀ ਗੁਣਵੱਤਾ",air_quality:"ਹਵਾ ਗੁਣਵੱਤਾ",
    optimal_conditions:"ਉੱਤਮ ਸਥਿਤੀ",good_level:"ਚੰਗਾ ਪੱਧਰ",excellent:"ਬਹੁਤ ਵਧੀਆ",
    farm_location:"ਖੇਤ ਦੀ ਥਾਂ",my_location:"ਮੇਰੀ ਥਾਂ",
    search:"ਲੱਭੋ",fetch_nasa:"ਡੇਟਾ ਲਿਆਓ",save_location:"ਸੁਰੱਖਿਅਤ",
    current_location:"ਮੌਜੂਦਾ ਟਿਕਾਣਾ",latitude:"ਅਕਸ਼ਾਂਸ਼",longitude:"ਦੇਸ਼ਾਂਤਰ",
    address:"ਟਿਕਾਣਾ",ndvi_index:"NDVI ਸੂਚਕ",soil_moisture:"ਮਿੱਟੀ ਨਮੀ",
    detailed_analysis:"ਵਿਸਤਾਰਤ ਵਿਸ਼ਲੇਸ਼ਣ",
    soil_analysis:"ਮਿੱਟੀ ਵਿਸ਼ਲੇਸ਼ਣ",water_analysis:"ਪਾਣੀ ਵਿਸ਼ਲੇਸ਼ਣ",
    air_analysis:"ਹਵਾ ਵਿਸ਼ਲੇਸ਼ਣ",satellite_data:"ਸੈਟੇਲਾਈਟ ਡੇਟਾ",
    soil_health_overview:"ਮਿੱਟੀ ਸਿਹਤ ਸੰਖੇਪ",water_quality_overview:"ਪਾਣੀ ਗੁਣਵੱਤਾ ਸੰਖੇਪ",
    air_quality_overview:"ਹਵਾ ਗੁਣਵੱਤਾ ਸੰਖੇਪ",satellite_data_analysis:"ਸੈਟੇਲਾਈਟ ਡੇਟਾ",
    optimal:"ਉੱਤਮ",good:"ਚੰਗਾ",acidity_level:"pH ਪੱਧਰ",moisture_content:"ਨਮੀ",
    organic_matter:"ਜੈਵਿਕ ਪਦਾਰਥ",nutrient_level:"ਪੋਸ਼ਕ ਤੱਤ",
    water_acidity:"pH ਪੱਧਰ",dissolved_solids:"TDS",nitrate_level:"ਨਾਈਟ੍ਰੇਟ",bacterial_quality:"ਗੁਣਵੱਤਾ",
    air_quality_index:"AQI",co2_level:"CO₂",humidity:"ਨਮੀ",temperature:"ਤਾਪਮਾਨ",
    surface_temp:"ਸਤਹ ਤਾਪਮਾਨ",vegetation_health:"ਬਨਸਪਤੀ",
    crop_recommendations:"ਫਸਲ ਸਿਫਾਰਿਸ਼ਾਂ",
    pest_patrol:"ਕੀਟ ਗਸ਼ਤ",
    collapse:"ਸੰਖੇਪ ਕਰੋ",admin_console:"ਐਡਮਿਨ ਕੰਸੋਲ",nav_pests:"ਕੀਟ",upgrade_now:"ਅੱਪਗ੍ਰੇਡ ਕਰੋ",
    admin_sub:"ਹਰ SoilScope ਖਾਤਾ, ਮੈਂਬਰਸ਼ਿਪ ਅਤੇ ਕ੍ਰੈਡਿਟ ਪ੍ਰਬੰਧਿਤ ਕਰੋ।",
    th_account:"ਖਾਤਾ",th_plan:"ਯੋਜਨਾ",th_role:"ਭੂਮਿਕਾ",th_usage:"ਵਰਤੋਂ",th_actions:"ਕਾਰਵਾਈ",
    plans_title:"ਆਪਣੀ ਯੋਜਨਾ ਚੁਣੋ",plans_sub:"ਮੁਫ਼ਤ ਸ਼ੁਰੂ ਕਰੋ। ਲੋੜ ਵਧਣ 'ਤੇ ਅੱਪਗ੍ਰੇਡ ਕਰੋ।",
    continue_google:"Google ਨਾਲ ਜਾਰੀ ਰੱਖੋ",continue_email:"ਈਮੇਲ ਨਾਲ ਜਾਰੀ ਰੱਖੋ",continue_phone:"ਫ਼ੋਨ ਨੰਬਰ ਵਰਤੋ",auth_or:"ਜਾਂ",auth_back:"ਪਿੱਛੇ",email_label:"ਈਮੇਲ ਪਤਾ",forgot_password:"ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?",
    sim_farm_size:"ਖੇਤ ਦਾ ਆਕਾਰ",sim_investment:"ਤੁਸੀਂ ਕਿੰਨਾ ਨਿਵੇਸ਼ ਕਰ ਸਕਦੇ ਹੋ",sim_est_profit:"ਅਨੁਮਾਨਿਤ ਮੁਨਾਫ਼ਾ",sim_roi:"ਵਾਪਸੀ",sim_yield:"ਸੰਭਾਵਿਤ ਝਾੜ",sim_revenue:"ਕੁੱਲ ਆਮਦਨ",sim_cost:"ਕੁੱਲ ਲਾਗਤ",sim_net:"ਸ਼ੁੱਧ ਮੁਨਾਫ਼ਾ",sim_per_acre:"ਝਾੜ / ਏਕੜ",sim_price:"ਭਾਅ / ਕੁਇੰਟਲ",sim_duration:"ਮਿਆਦ",sim_water:"ਪਾਣੀ ਦੀ ਲੋੜ",
    recommendations_description:"ਮਿੱਟੀ, ਪਾਣੀ ਅਤੇ ਮੌਸਮ ਦੇ ਆਧਾਰ 'ਤੇ ਸਰਵੋਤਮ ਫਸਲਾਂ",
    crop_lens_description:"ਆਪਣੇ ਖੇਤ ਬਾਰੇ ਸਰਲ ਭਾਸ਼ਾ ਵਿੱਚ ਪੁੱਛੋ",
    crop_lens_intro:"ਫਸਲ, ਮਿੱਟੀ, ਕੀਟ, ਮੌਸਮ ਬਾਰੇ ਪੁੱਛੋ…",
    ai_welcome:"ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ CropLens AI ਹਾਂ। ਮਿੱਟੀ, ਫਸਲ, ਸਿੰਚਾਈ ਜਾਂ ਬਾਜ਼ਾਰ ਭਾਅ ਬਾਰੇ ਪੁੱਛੋ।",
    ai_placeholder:"ਖੇਤੀ ਬਾਰੇ ਸਵਾਲ ਪੁੱਛੋ…",send:"ਭੇਜੋ",
    market_trends:"ਬਾਜ਼ਾਰ ਭਾਅ",market_trends_description:"ਸਬਜ਼ੀਆਂ ਦੇ ਥੋਕ ਭਾਅ",
    "1_month":"1 ਮਹੀਨਾ","3_months":"3 ਮਹੀਨੇ","6_months":"6 ਮਹੀਨੇ","1_year":"1 ਸਾਲ",
    price_trends:"ਭਾਅ ਰੁਝਾਨ",market_share:"ਬਾਜ਼ਾਰ ਹਿੱਸਾ",
    account_description:"ਆਪਣਾ ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਤਰਜੀਹਾਂ ਪ੍ਰਬੰਧਿਤ ਕਰੋ",premium_user:"SoilScope ਖਾਤਾ",
    username:"ਉਪਭੋਗਤਾ ਨਾਮ",password:"ਪਾਸਵਰਡ",login_date:"ਆਖਰੀ ਲੌਗਿਨ",
    account_created:"ਖਾਤਾ ਬਣਾਇਆ",language:"ਭਾਸ਼ਾ",logout:"ਲੌਗਆਊਟ",
    user_profile:"ਉਪਭੋਗਤਾ ਪ੍ਰੋਫਾਈਲ",
    full_name_label:"ਪੂਰਾ ਨਾਮ",full_name_placeholder:"ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਦਾਖਲ ਕਰੋ",
    phone_label:"ਫ਼ੋਨ ਨੰਬਰ",phone_placeholder:"ਫ਼ੋਨ ਨੰਬਰ ਦਾਖਲ ਕਰੋ",
    choose_password_placeholder:"ਪਾਸਵਰਡ ਚੁਣੋ",
    ob_fill_all:"ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਖੇਤਰ ਭਰੋ",
    ob_welcome_title:"SoilScope ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ",
    ob_welcome_desc:"AI-ਸੰਚਾਲਿਤ ਖੇਤੀ ਬੁੱਧੀ ਪਲੇਟਫਾਰਮ। ਆਓ ਦੇਖੀਏ SoilScope ਤੁਹਾਡੇ ਲਈ ਕੀ ਕਰ ਸਕਦਾ ਹੈ।",
    ob_satellite_title:"ਰੀਅਲ-ਟਾਈਮ ਸੈਟੇਲਾਈਟ ਡਾਟਾ",
    ob_satellite_desc:"NASA ਅਤੇ Open-Meteo ਤੋਂ ਲਾਈਵ NDVI, ਮਿੱਟੀ ਦੀ ਨਮੀ ਅਤੇ ਮੌਸਮ ਡਾਟਾ — ਤੁਹਾਡੇ ਖੇਤ ਤੱਕ ਸਹੀ।",
    ob_crops_title:"ਸਮਾਰਟ ਫ਼ਸਲ ਰੈਂਕਿੰਗ",
    ob_crops_desc:"AI ਤੁਹਾਡੀ ਮਿੱਟੀ, ਜਲਵਾਯੂ ਅਤੇ ਮੌਸਮ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਕੇ ਸਭ ਤੋਂ ਵਧੀਆ ਫ਼ਸਲਾਂ ਦੀ ਰੈਂਕਿੰਗ ਕਰਦਾ ਹੈ।",
    ob_pest_title:"AI ਕੀੜੇ ਅਤੇ ਰੋਗ ਪਛਾਣ",
    ob_pest_desc:"ਆਪਣੀ ਫ਼ਸਲ ਦੇ ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ ਅਤੇ AI ਤੁਰੰਤ ਰੋਗ ਪਛਾਣ ਕੇ ਇਲਾਜ ਦੱਸੇਗਾ।",
    ob_ai_title:"CropLens AI ਸਹਾਇਕ",
    ob_ai_desc:"AI ਨਾਲ ਗੱਲ ਕਰੋ ਜੋ ਤੁਹਾਡੀ ਮਿੱਟੀ, ਮੌਸਮ ਅਤੇ ਫ਼ਸਲ ਜਾਣਦਾ ਹੈ। ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਪੁੱਛੋ।",
    ob_start_title:"ਤੁਸੀਂ ਤਿਆਰ ਹੋ!",
    ob_start_desc:"ਤੁਹਾਡਾ ਖੇਤੀ ਡੈਸ਼ਬੋਰਡ ਤਿਆਰ ਹੈ। ਸੈਟੇਲਾਈਟ ਡਾਟਾ, ਫ਼ਸਲ ਸਿਫ਼ਾਰਸ਼ਾਂ ਅਤੇ CropLens AI ਵਰਤਣਾ ਸ਼ੁਰੂ ਕਰੋ।",
    ob_next:"ਅੱਗੇ",
    ob_try:"SoilScope ਅਜ਼ਮਾਓ",
    err_no_account:"ਇਸ ਫ਼ੋਨ ਨੰਬਰ ਨਾਲ ਕੋਈ ਖਾਤਾ ਨਹੀਂ ਮਿਲਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਖਾਤਾ ਬਣਾਓ।",
    err_phone_exists:"ਇਹ ਫ਼ੋਨ ਨੰਬਰ ਪਹਿਲਾਂ ਤੋਂ ਰਜਿਸਟਰ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਾਈਨ ਇਨ ਕਰੋ।",
    err_wrong_password:"ਗਲਤ ਪਾਸਵਰਡ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    err_invalid_login:"ਗਲਤ ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ ਪਾਸਵਰਡ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"
  },
  es: {
    app_title:"SoilScope",app_subtitle:"Plataforma de Inteligencia Agrícola",
    username_label:"Usuario",password_label:"Contraseña",confirm_password:"Confirmar Contraseña",
    sign_in:"Iniciar Sesión",create_account:"Crear Cuenta",create_account_link:"Crear Cuenta",
    already_account:"¿Ya tienes cuenta?",no_account:"¿No tienes cuenta?",
    username_placeholder:"Ingresa tu usuario",password_placeholder:"Ingresa tu contraseña",
    search_placeholder:"Buscar pueblo, ciudad…",
    dashboard:"Panel",analysis:"Análisis",recommendations:"Recomendaciones",
    crop_lens:"Asistente de Cultivo",market_trends:"Precios",account:"Cuenta",
    farm_analysis:"Panel de Análisis",nasa_satellite:"Datos Satelitales",
    dashboard_description:"Monitorea suelo, agua y aire",
    soil_health:"Salud del Suelo",water_quality:"Calidad del Agua",air_quality:"Calidad del Aire",
    optimal_conditions:"Condiciones Óptimas",good_level:"Nivel Bueno",excellent:"Excelente",
    farm_location:"Ubicación del Cultivo",my_location:"Mi Ubicación",
    search:"Buscar",fetch_nasa:"Obtener Datos",save_location:"Guardar",
    current_location:"Ubicación Actual",latitude:"Latitud",longitude:"Longitud",
    address:"Lugar",ndvi_index:"Índice NDVI",soil_moisture:"Humedad del Suelo",
    detailed_analysis:"Análisis Detallado",
    soil_analysis:"Análisis de Suelo",water_analysis:"Análisis de Agua",
    air_analysis:"Análisis de Aire",satellite_data:"Datos Satelitales",
    soil_health_overview:"Resumen de Suelo",water_quality_overview:"Resumen de Agua",
    air_quality_overview:"Resumen de Aire",satellite_data_analysis:"Datos Satelitales",
    optimal:"Óptimo",good:"Bueno",acidity_level:"Nivel pH",moisture_content:"Humedad",
    organic_matter:"Materia Orgánica",nutrient_level:"Nutrientes",
    water_acidity:"Nivel pH",dissolved_solids:"TDS",nitrate_level:"Nitratos",bacterial_quality:"Calidad",
    air_quality_index:"ICA",co2_level:"CO₂",humidity:"Humedad",temperature:"Temperatura",
    surface_temp:"Temp. Superficie",vegetation_health:"Vegetación",
    crop_recommendations:"Recomendaciones de Cultivo",
    recommendations_description:"Mejores cultivos según suelo y clima",
    crop_lens_description:"Pregunta sobre tu cultivo en lenguaje simple",
    crop_lens_intro:"Pregunta sobre cultivos, suelo, plagas…",
    ai_welcome:"¡Hola! Soy CropLens AI. Pregúntame sobre suelo, cultivos, riego o plagas.",
    ai_placeholder:"Haz una pregunta agrícola…",send:"Enviar",
    market_trends:"Precios del Mercado",market_trends_description:"Precios mayoristas actuales",
    "1_month":"1 Mes","3_months":"3 Meses","6_months":"6 Meses","1_year":"1 Año",
    price_trends:"Tendencias de Precios",market_share:"Cuota de Mercado",
    account_description:"Gestiona tu perfil",premium_user:"Cuenta de SoilScope",
    username:"Usuario",password:"Contraseña",login_date:"Último Acceso",
    account_created:"Cuenta Creada",language:"Idioma",logout:"Salir",
    user_profile:"PERFIL DE USUARIO",
    full_name_label:"Nombre completo",full_name_placeholder:"Ingrese su nombre completo",
    phone_label:"Numero de telefono",phone_placeholder:"Ingrese numero de telefono",
    choose_password_placeholder:"Elija una contrasena",
    ob_fill_all:"Por favor complete todos los campos",
    ob_welcome_title:"Bienvenido a SoilScope",
    ob_welcome_desc:"Tu plataforma de inteligencia agricola con IA. Veamos que puede hacer SoilScope por ti.",
    ob_satellite_title:"Datos Satelitales en Tiempo Real",
    ob_satellite_desc:"Obtén datos en vivo de NDVI, humedad del suelo y clima desde satelites de NASA y Open-Meteo.",
    ob_crops_title:"Ranking Inteligente de Cultivos",
    ob_crops_desc:"La IA analiza tu suelo, clima y temporada para clasificar los mejores cultivos para tu tierra.",
    ob_pest_title:"Deteccion de Plagas y Enfermedades con IA",
    ob_pest_desc:"Sube una foto de la hoja de tu cultivo y nuestra IA identificara enfermedades al instante.",
    ob_ai_title:"Asistente CropLens AI",
    ob_ai_desc:"Chatea con una IA que conoce tu suelo, clima y cultivos. Pregunta en cualquier idioma.",
    ob_start_title:"¡Todo Listo!",
    ob_start_desc:"Tu panel de inteligencia agricola esta listo. Explora datos satelitales y chatea con CropLens AI.",
    ob_next:"Siguiente",
    ob_try:"Probar SoilScope Ahora",
    err_no_account:"No se encontro cuenta con este numero. Por favor cree una cuenta primero.",
    err_phone_exists:"Este numero ya esta registrado. Por favor inicie sesion.",
    err_wrong_password:"Contrasena incorrecta. Intente de nuevo.",
    err_invalid_login:"Numero de telefono o contrasena incorrectos. Intente de nuevo."
  },
  fr: {
    app_title:"SoilScope",app_subtitle:"Plateforme d'Intelligence Agricole",
    username_label:"Nom d'utilisateur",password_label:"Mot de passe",confirm_password:"Confirmer",
    sign_in:"Se Connecter",create_account:"Créer un Compte",create_account_link:"Créer un Compte",
    already_account:"Déjà un compte?",no_account:"Pas de compte?",
    username_placeholder:"Entrez votre nom d'utilisateur",password_placeholder:"Entrez votre mot de passe",
    search_placeholder:"Chercher village, ville…",
    dashboard:"Tableau de bord",analysis:"Analyse",recommendations:"Recommandations",
    crop_lens:"Assistant Agricole",market_trends:"Prix du Marché",account:"Compte",
    farm_analysis:"Tableau de Bord Agricole",nasa_satellite:"Données Satellitaires",
    dashboard_description:"Surveiller le sol, l'eau et l'air",
    soil_health:"Santé du Sol",water_quality:"Qualité de l'Eau",air_quality:"Qualité de l'Air",
    optimal_conditions:"Conditions Optimales",good_level:"Bon Niveau",excellent:"Excellent",
    farm_location:"Emplacement de la Ferme",my_location:"Ma Position",
    search:"Rechercher",fetch_nasa:"Obtenir Données",save_location:"Enregistrer",
    current_location:"Emplacement Actuel",latitude:"Latitude",longitude:"Longitude",
    address:"Lieu",ndvi_index:"Indice NDVI",soil_moisture:"Humidité du Sol",
    detailed_analysis:"Analyse Détaillée",
    soil_analysis:"Analyse du Sol",water_analysis:"Analyse de l'Eau",
    air_analysis:"Analyse de l'Air",satellite_data:"Données Satellitaires",
    soil_health_overview:"Aperçu de la Santé du Sol",water_quality_overview:"Aperçu de la Qualité de l'Eau",
    air_quality_overview:"Aperçu de la Qualité de l'Air",satellite_data_analysis:"Données Satellitaires",
    optimal:"Optimal",good:"Bon",acidity_level:"Niveau pH",moisture_content:"Humidité",
    organic_matter:"Matière Organique",nutrient_level:"Nutriments",
    water_acidity:"Niveau pH",dissolved_solids:"TDS",nitrate_level:"Nitrates",bacterial_quality:"Qualité",
    air_quality_index:"IQA",co2_level:"CO₂",humidity:"Humidité",temperature:"Température",
    surface_temp:"Temp. Surface",vegetation_health:"Végétation",
    crop_recommendations:"Recommandations de Cultures",
    recommendations_description:"Meilleures cultures selon sol et climat",
    crop_lens_description:"Posez des questions sur votre ferme en langage simple",
    crop_lens_intro:"Demandez sur les cultures, le sol, les parasites…",
    ai_welcome:"Bonjour! Je suis CropLens AI. Demandez-moi à propos du sol, des cultures ou des prix.",
    ai_placeholder:"Posez une question agricole…",send:"Envoyer",
    market_trends:"Prix du Marché",market_trends_description:"Prix de gros actuels",
    "1_month":"1 Mois","3_months":"3 Mois","6_months":"6 Mois","1_year":"1 An",
    price_trends:"Tendances des Prix",market_share:"Part de Marché",
    account_description:"Gérez votre profil et préférences",premium_user:"Compte SoilScope",
    username:"Nom d'utilisateur",password:"Mot de passe",login_date:"Dernière Connexion",
    account_created:"Compte Créé",language:"Langue",logout:"Déconnexion",
    user_profile:"PROFIL UTILISATEUR",
    full_name_label:"Nom complet",full_name_placeholder:"Entrez votre nom complet",
    phone_label:"Numero de telephone",phone_placeholder:"Entrez le numero de telephone",
    choose_password_placeholder:"Choisissez un mot de passe",
    ob_fill_all:"Veuillez remplir tous les champs",
    ob_welcome_title:"Bienvenue sur SoilScope",
    ob_welcome_desc:"Votre plateforme d'intelligence agricole alimentee par l'IA. Decouvrons ce que SoilScope peut faire pour vous.",
    ob_satellite_title:"Donnees Satellitaires en Temps Reel",
    ob_satellite_desc:"Obtenez des donnees en direct NDVI, humidite du sol et meteo depuis les satellites NASA et Open-Meteo.",
    ob_crops_title:"Classement Intelligent des Cultures",
    ob_crops_desc:"L'IA analyse votre sol, climat et saison pour classer les meilleures cultures pour votre terre.",
    ob_pest_title:"Detection IA des Ravageurs et Maladies",
    ob_pest_desc:"Telechargez une photo de votre feuille et notre IA identifiera les maladies instantanement.",
    ob_ai_title:"Assistant CropLens AI",
    ob_ai_desc:"Discutez avec une IA qui connait votre sol, meteo et cultures. Posez vos questions dans n'importe quelle langue.",
    ob_start_title:"Vous Etes Pret!",
    ob_start_desc:"Votre tableau de bord agricole est pret. Explorez les donnees satellitaires et discutez avec CropLens AI.",
    ob_next:"Suivant",
    ob_try:"Essayer SoilScope Maintenant",
    err_no_account:"Aucun compte trouve avec ce numero. Veuillez d'abord creer un compte.",
    err_phone_exists:"Ce numero est deja enregistre. Veuillez vous connecter.",
    err_wrong_password:"Mot de passe incorrect. Veuillez reessayer.",
    err_invalid_login:"Numero de telephone ou mot de passe incorrect. Veuillez reessayer."
  }
};

/* ══════════════════════════════════════
   LANGUAGE REGISTRY — 100+ languages
══════════════════════════════════════ */
const LANGUAGES = {
  'af':    {name:'Afrikaans',     flag:'🇿🇦', native:'Afrikaans'},
  'sq':    {name:'Albanian',      flag:'🇦🇱', native:'Shqip'},
  'am':    {name:'Amharic',       flag:'🇪🇹', native:'አማርኛ'},
  'ar':    {name:'Arabic',        flag:'🇸🇦', native:'العربية',   rtl:true},
  'hy':    {name:'Armenian',      flag:'🇦🇲', native:'Հայերեն'},
  'az':    {name:'Azerbaijani',   flag:'🇦🇿', native:'Azərbaycanca'},
  'eu':    {name:'Basque',        flag:'🏳️', native:'Euskara'},
  'be':    {name:'Belarusian',    flag:'🇧🇾', native:'Беларуская'},
  'bn':    {name:'Bengali',       flag:'🇧🇩', native:'বাংলা'},
  'bs':    {name:'Bosnian',       flag:'🇧🇦', native:'Bosanski'},
  'bg':    {name:'Bulgarian',     flag:'🇧🇬', native:'Български'},
  'ca':    {name:'Catalan',       flag:'🏳️', native:'Català'},
  'ceb':   {name:'Cebuano',       flag:'🇵🇭', native:'Cebuano'},
  'zh-CN': {name:'Chinese (Simplified)',  flag:'🇨🇳', native:'中文(简体)'},
  'zh-TW': {name:'Chinese (Traditional)',flag:'🇹🇼', native:'中文(繁體)'},
  'co':    {name:'Corsican',      flag:'🇫🇷', native:'Corsu'},
  'hr':    {name:'Croatian',      flag:'🇭🇷', native:'Hrvatski'},
  'cs':    {name:'Czech',         flag:'🇨🇿', native:'Čeština'},
  'da':    {name:'Danish',        flag:'🇩🇰', native:'Dansk'},
  'nl':    {name:'Dutch',         flag:'🇳🇱', native:'Nederlands'},
  'en':    {name:'English',       flag:'🇬🇧', native:'English'},
  'eo':    {name:'Esperanto',     flag:'🌍', native:'Esperanto'},
  'et':    {name:'Estonian',      flag:'🇪🇪', native:'Eesti'},
  'fi':    {name:'Finnish',       flag:'🇫🇮', native:'Suomi'},
  'fr':    {name:'French',        flag:'🇫🇷', native:'Français'},
  'fy':    {name:'Frisian',       flag:'🇳🇱', native:'Frysk'},
  'gl':    {name:'Galician',      flag:'🏳️', native:'Galego'},
  'ka':    {name:'Georgian',      flag:'🇬🇪', native:'ქართული'},
  'de':    {name:'German',        flag:'🇩🇪', native:'Deutsch'},
  'el':    {name:'Greek',         flag:'🇬🇷', native:'Ελληνικά'},
  'gu':    {name:'Gujarati',      flag:'🇮🇳', native:'ગુજરાતી'},
  'ht':    {name:'Haitian Creole',flag:'🇭🇹', native:'Kreyòl'},
  'ha':    {name:'Hausa',         flag:'🇳🇬', native:'Hausa'},
  'haw':   {name:'Hawaiian',      flag:'🇺🇸', native:'ʻŌlelo Hawaiʻi'},
  'he':    {name:'Hebrew',        flag:'🇮🇱', native:'עברית',      rtl:true},
  'hi':    {name:'Hindi',         flag:'🇮🇳', native:'हिन्दी'},
  'hmn':   {name:'Hmong',         flag:'🇻🇳', native:'Hmoob'},
  'hu':    {name:'Hungarian',     flag:'🇭🇺', native:'Magyar'},
  'is':    {name:'Icelandic',     flag:'🇮🇸', native:'Íslenska'},
  'ig':    {name:'Igbo',          flag:'🇳🇬', native:'Igbo'},
  'id':    {name:'Indonesian',    flag:'🇮🇩', native:'Bahasa Indonesia'},
  'ga':    {name:'Irish',         flag:'🇮🇪', native:'Gaeilge'},
  'it':    {name:'Italian',       flag:'🇮🇹', native:'Italiano'},
  'ja':    {name:'Japanese',      flag:'🇯🇵', native:'日本語'},
  'jw':    {name:'Javanese',      flag:'🇮🇩', native:'Basa Jawa'},
  'kn':    {name:'Kannada',       flag:'🇮🇳', native:'ಕನ್ನಡ'},
  'kk':    {name:'Kazakh',        flag:'🇰🇿', native:'Қазақша'},
  'km':    {name:'Khmer',         flag:'🇰🇭', native:'ខ្មែរ'},
  'rw':    {name:'Kinyarwanda',   flag:'🇷🇼', native:'Kinyarwanda'},
  'ko':    {name:'Korean',        flag:'🇰🇷', native:'한국어'},
  'ku':    {name:'Kurdish (Kurmanji)', flag:'🇹🇷', native:'Kurdî', rtl:false},
  'ky':    {name:'Kyrgyz',        flag:'🇰🇬', native:'Кыргызча'},
  'lo':    {name:'Lao',           flag:'🇱🇦', native:'ລາວ'},
  'la':    {name:'Latin',         flag:'🏛️', native:'Latine'},
  'lv':    {name:'Latvian',       flag:'🇱🇻', native:'Latviešu'},
  'lt':    {name:'Lithuanian',    flag:'🇱🇹', native:'Lietuvių'},
  'lb':    {name:'Luxembourgish', flag:'🇱🇺', native:'Lëtzebuergesch'},
  'mk':    {name:'Macedonian',    flag:'🇲🇰', native:'Македонски'},
  'mg':    {name:'Malagasy',      flag:'🇲🇬', native:'Malagasy'},
  'ms':    {name:'Malay',         flag:'🇲🇾', native:'Bahasa Melayu'},
  'ml':    {name:'Malayalam',     flag:'🇮🇳', native:'മലയാളം'},
  'mt':    {name:'Maltese',       flag:'🇲🇹', native:'Malti'},
  'mi':    {name:'Maori',         flag:'🇳🇿', native:'Māori'},
  'mr':    {name:'Marathi',       flag:'🇮🇳', native:'मराठी'},
  'mn':    {name:'Mongolian',     flag:'🇲🇳', native:'Монгол'},
  'my':    {name:'Myanmar (Burmese)', flag:'🇲🇲', native:'မြန်မာ'},
  'ne':    {name:'Nepali',        flag:'🇳🇵', native:'नेपाली'},
  'no':    {name:'Norwegian',     flag:'🇳🇴', native:'Norsk'},
  'ny':    {name:'Nyanja (Chichewa)', flag:'🇲🇼', native:'Chichewa'},
  'or':    {name:'Odia (Oriya)',  flag:'🇮🇳', native:'ଓଡ଼ିଆ'},
  'ps':    {name:'Pashto',        flag:'🇦🇫', native:'پښتو',       rtl:true},
  'fa':    {name:'Persian',       flag:'🇮🇷', native:'فارسی',      rtl:true},
  'pl':    {name:'Polish',        flag:'🇵🇱', native:'Polski'},
  'pt':    {name:'Portuguese',    flag:'🇧🇷', native:'Português'},
  'pa':    {name:'Punjabi',       flag:'🇮🇳', native:'ਪੰਜਾਬੀ'},
  'ro':    {name:'Romanian',      flag:'🇷🇴', native:'Română'},
  'ru':    {name:'Russian',       flag:'🇷🇺', native:'Русский'},
  'sm':    {name:'Samoan',        flag:'🇼🇸', native:'Gagana Samoa'},
  'gd':    {name:'Scots Gaelic',  flag:'🏴󠁧󠁢󠁳󠁣󠁴󠁿', native:'Gàidhlig'},
  'sr':    {name:'Serbian',       flag:'🇷🇸', native:'Српски'},
  'st':    {name:'Sesotho',       flag:'🇱🇸', native:'Sesotho'},
  'sn':    {name:'Shona',         flag:'🇿🇼', native:'chiShona'},
  'sd':    {name:'Sindhi',        flag:'🇵🇰', native:'سنڌي',      rtl:true},
  'si':    {name:'Sinhala',       flag:'🇱🇰', native:'සිංහල'},
  'sk':    {name:'Slovak',        flag:'🇸🇰', native:'Slovenčina'},
  'sl':    {name:'Slovenian',     flag:'🇸🇮', native:'Slovenščina'},
  'so':    {name:'Somali',        flag:'🇸🇴', native:'Soomaali'},
  'es':    {name:'Spanish',       flag:'🇪🇸', native:'Español'},
  'su':    {name:'Sundanese',     flag:'🇮🇩', native:'Basa Sunda'},
  'sw':    {name:'Swahili',       flag:'🇰🇪', native:'Kiswahili'},
  'sv':    {name:'Swedish',       flag:'🇸🇪', native:'Svenska'},
  'tl':    {name:'Tagalog (Filipino)', flag:'🇵🇭', native:'Filipino'},
  'tg':    {name:'Tajik',         flag:'🇹🇯', native:'Тоҷикӣ'},
  'ta':    {name:'Tamil',         flag:'🇮🇳', native:'தமிழ்'},
  'tt':    {name:'Tatar',         flag:'🇷🇺', native:'Татар'},
  'te':    {name:'Telugu',        flag:'🇮🇳', native:'తెలుగు'},
  'th':    {name:'Thai',          flag:'🇹🇭', native:'ไทย'},
  'tr':    {name:'Turkish',       flag:'🇹🇷', native:'Türkçe'},
  'tk':    {name:'Turkmen',       flag:'🇹🇲', native:'Türkmen'},
  'uk':    {name:'Ukrainian',     flag:'🇺🇦', native:'Українська'},
  'ur':    {name:'Urdu',          flag:'🇵🇰', native:'اردو',       rtl:true},
  'ug':    {name:'Uyghur',        flag:'🇨🇳', native:'ئۇيغۇرچە',   rtl:true},
  'uz':    {name:'Uzbek',         flag:'🇺🇿', native:'Oʻzbekcha'},
  'vi':    {name:'Vietnamese',    flag:'🇻🇳', native:'Tiếng Việt'},
  'cy':    {name:'Welsh',         flag:'🏴󠁧󠁢󠁷󠁬󠁳󠁿', native:'Cymraeg'},
  'xh':    {name:'Xhosa',         flag:'🇿🇦', native:'isiXhosa'},
  'yi':    {name:'Yiddish',       flag:'🇮🇱', native:'ייִדיש',     rtl:true},
  'yo':    {name:'Yoruba',        flag:'🇳🇬', native:'Yorùbá'},
  'zu':    {name:'Zulu',          flag:'🇿🇦', native:'isiZulu'}
};

/* ══════════════════════════════════════
   TRANSLATION ENGINE
══════════════════════════════════════ */
let translCache = {};
try { translCache = JSON.parse(localStorage.getItem('translCache') || '{}'); } catch(e) { translCache = {}; }

let activeTranslations = {};
let domTextMap = {};          // originalEnglish -> translated
let _isTranslating = false;   // re-entry guard
let currentLanguage = localStorage.getItem('language') || 'en';

const SKIP_TAGS = new Set(['SCRIPT','STYLE','NOSCRIPT','OPTION','INPUT','TEXTAREA','SELECT','CODE','PRE']);

function t(key){
  if(activeTranslations[key]) return activeTranslations[key];
  return (translations[currentLanguage]&&translations[currentLanguage][key])||(translations.en[key])||key;
}

async function gtranslateOne(text, lang){
  if(!text||!text.trim()||text.trim().length<2) return text;
  const url=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(text)}`;
  const r=await fetch(url); const d=await r.json();
  return d[0].map(p=>p[0]).join('').trim();
}

/* Collect text nodes that haven't been translated yet */
function collectTextNodes(root, lang){
  const results=[]; const seen=new Set();
  function walk(node){
    if(node.nodeType===Node.TEXT_NODE){
      const parent=node.parentElement; if(!parent) return;
      if(parent.closest('[data-no-transl]')) return;
      if(parent.closest('[data-tlang="'+lang+'"]')) return; // already done
      const text=node.textContent.trim(); if(text.length<2) return;
      if(/^[\d\s\.\,\%\+\-\=\₹\$€£¥₩±\/\|:\°]+$/.test(text)) return;
      // Skip if text is already a translated value (prevent double-translation)
      if(domTextMap && Object.values(domTextMap).some(v=>v===text)) return;
      if(!seen.has(text)){ seen.add(text); results.push({node,text}); }
    } else if(node.nodeType===Node.ELEMENT_NODE){
      if(SKIP_TAGS.has(node.tagName)) return;
      if(node.getAttribute('data-no-transl')!==null) return;
      if(node.getAttribute('data-tlang')===lang) return;
      for(const child of node.childNodes) walk(child);
    }
  }
  walk(root); return results;
}

async function translateNodes(textNodes, lang){
  if(!textNodes.length) return;
  const toFetch=textNodes.filter(({text})=>!domTextMap[text]);
  if(toFetch.length){
    let idx=0;
    /* Previously a failed request cached the English original as if it were
       the translation, so that string could never be retried — which is why
       pages came out half-translated once Google started throttling. Now a
       failure retries with backoff and, if it still fails, is simply left
       out of the cache so the next pass can try again. Concurrency is also
       lower, which is what caused most of the throttling in the first place. */
    async function worker(){
      while(idx<toFetch.length){
        const i=idx++; const {text}=toFetch[i];
        let out=null;
        for(let attempt=0; attempt<3 && out===null; attempt++){
          try{ out=await gtranslateOne(text,lang); }
          catch(e){
            if(attempt<2) await new Promise(r=>setTimeout(r, 250*Math.pow(2,attempt)));
          }
        }
        if(out) domTextMap[text]=out;   // only cache real successes
      }
    }
    await Promise.all(Array.from({length:Math.min(4,toFetch.length)},worker));
  }
  textNodes.forEach(({node,text})=>{
    if(domTextMap[text]&&node.isConnected){
      node.textContent=domTextMap[text];
      if(node.parentElement) node.parentElement.setAttribute('data-tlang',lang);
    }
  });
}

async function translateUI(lang){
  const keyMap=new Map();
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n');
    if(k&&!keyMap.has(k)) keyMap.set(k,translations.en[k]||el.textContent.trim());
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const k=el.getAttribute('data-i18n-placeholder');
    if(k&&!keyMap.has(k)) keyMap.set(k,translations.en[k]||el.placeholder||'');
  });
  const entries=[...keyMap.entries()].filter(([,v])=>v.trim());
  const result={}; const CONCURRENCY=8; let i=0;
  const lbl=document.getElementById('transl-sublabel');
  const total=entries.length;
  async function worker(){
    while(i<entries.length){
      const idx=i++; const [key,text]=entries[idx];
      try { result[key]=await gtranslateOne(text,lang); }
      catch(e){ result[key]=translations.en[key]||text; }
      if(lbl) lbl.textContent=`Strings: ${Math.min(idx+1,total)} / ${total}`;
    }
  }
  await Promise.all(Array.from({length:Math.min(CONCURRENCY,entries.length)},worker));
  return result;
}

async function translateDOMContent(lang){
  /* Scan the whole document, not just <main>: the sidebar, topbar, bottom
     nav and modals all live outside it and were never machine-translated. */
  const root=document.body; if(!root) return;
  const nodes=collectTextNodes(root,lang); if(!nodes.length) return;
  const toFetch=nodes.filter(({text})=>!domTextMap[text]);
  const lbl=document.getElementById('transl-sublabel');
  if(lbl) lbl.textContent=`Page content: 0 / ${toFetch.length}`;
  let idx=0, failed=0;
  /* Same fix as translateNodes: a throttled request used to be cached as the
     English original, permanently. Retry with backoff, and never cache a
     failure — an untranslated string then simply retries on the next pass. */
  async function worker(){
    while(idx<toFetch.length){
      const i=idx++; const {text}=toFetch[i];
      let out=null;
      for(let attempt=0; attempt<3 && out===null; attempt++){
        try{ out=await gtranslateOne(text,lang); }
        catch(e){
          if(attempt<2) await new Promise(r=>setTimeout(r, 250*Math.pow(2,attempt)));
        }
      }
      if(out) domTextMap[text]=out; else failed++;
      if(lbl) lbl.textContent=`Page content: ${Math.min(i+1,toFetch.length)} / ${toFetch.length}`;
    }
  }
  await Promise.all(Array.from({length:Math.min(4,toFetch.length)},worker));
  if(failed) console.warn(failed+' strings could not be translated and will retry later');
  nodes.forEach(({node,text})=>{
    if(domTextMap[text]&&node.isConnected){
      node.textContent=domTextMap[text];
      if(node.parentElement) node.parentElement.setAttribute('data-tlang',lang);
    }
  });
}

function clearTranslMarkers(){
  document.querySelectorAll('[data-tlang]').forEach(el=>el.removeAttribute('data-tlang'));
}

let _translObserver=null;

/* ── Retranslate a freshly-rendered subtree ──────────────
   The MutationObserver debounces by 400ms and can miss a
   render that is immediately replaced. Anything that rebuilds
   its own markup calls this directly so the new nodes are
   translated deterministically instead of by luck. */
async function retranslate(el){
  if(!el) return;
  if(typeof currentLanguage === 'undefined' || currentLanguage === 'en') return;
  if(typeof collectTextNodes !== 'function' || typeof translateNodes !== 'function') return;
  try{
    if(typeof applyTranslations === 'function') applyTranslations();
    const nodes = collectTextNodes(el, currentLanguage);
    if(nodes.length) await translateNodes(nodes, currentLanguage);
  }catch(e){ console.warn('retranslate failed:', e.message); }
}

function startTranslObserver(lang){
  if(_translObserver) _translObserver.disconnect();
  if(lang==='en') return;
  _translObserver=new MutationObserver(mutations=>{
    if(_isTranslating) return;
    const newEls=[];
    mutations.forEach(m=>m.addedNodes.forEach(n=>{
      if(n.nodeType===Node.ELEMENT_NODE&&!n.closest('[data-no-transl]')&&n.getAttribute('data-tlang')!==lang)
        newEls.push(n);
    }));
    if(!newEls.length) return;
    clearTimeout(_translObserver._t);
    _translObserver._t=setTimeout(async()=>{
      _isTranslating=true;
      for(const el of newEls){
        const nodes=collectTextNodes(el,lang);
        if(nodes.length) await translateNodes(nodes,lang);
      }
      _isTranslating=false;
    },400);
  });
  /* The sidebar, topbar, bottom nav and every modal live OUTSIDE <main>,
     so observing <main> alone left them permanently untranslated. */
  const root=document.body;
  if(root) _translObserver.observe(root,{childList:true,subtree:true});
}
function stopTranslObserver(){ if(_translObserver){_translObserver.disconnect();_translObserver=null;} }

function populateCropLensLangSelect(){
  const sel=document.getElementById('croplens-lang'); if(!sel) return;
  const saved=localStorage.getItem('croplensLang')||'en';
  sel.innerHTML=Object.entries(LANGUAGES)
    .map(([code,l])=>`<option value="${code}"${code===saved?' selected':''}>${l.flag} ${l.name}</option>`)
    .join('');
}

function buildLangDropdown(filter=''){
  const scroll=document.getElementById('lang-opts-scroll'); if(!scroll) return;
  const q=filter.toLowerCase();
  const html=Object.entries(LANGUAGES)
    .filter(([code,l])=>!q||l.name.toLowerCase().includes(q)||(l.native&&l.native.toLowerCase().includes(q))||code.toLowerCase().includes(q))
    .map(([code,l])=>{
      const isActive=code===currentLanguage;
      return `<div class="lang-opt${isActive?' active':''}" data-lang="${code}" style="display:flex;align-items:center;gap:8px">
        <span style="font-size:16px;line-height:1;flex-shrink:0">${l.flag}</span>
        <span style="flex:1;min-width:0">
          <span style="display:block;font-size:12px;font-weight:500">${l.name}</span>
          <span style="display:block;font-size:10px;opacity:0.5">${l.native}</span>
        </span>
        ${isActive?'<i class="fas fa-check" style="color:var(--green-400);font-size:10px;flex-shrink:0"></i>':''}
      </div>`;
    }).join('');
  scroll.innerHTML=html||'<div style="padding:12px;color:rgba(255,255,255,0.4);font-size:12px;text-align:center">No languages found</div>';
  scroll.querySelectorAll('.lang-opt').forEach(o=>{
    o.addEventListener('click',()=>{
      changeLanguage(o.dataset.lang);
      document.getElementById('sidebar-lang-dropdown').classList.remove('show');
    });
  });
}

function applyTranslations(){
  _isTranslating=true;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n'); const v=t(k);
    if(v&&v!==k) el.textContent=v;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const k=el.getAttribute('data-i18n-placeholder'); const v=t(k);
    if(v) el.placeholder=v;
  });
  const formToggle=document.getElementById('form-toggle-text');
  const loginForm=document.getElementById('login-form');
  if(formToggle&&loginForm){
    if(loginForm.style.display!=='none'){
      formToggle.innerHTML=t('no_account')+' <a href="#" id="form-toggle-link">'+t('create_account_link')+'</a>';
    } else {
      formToggle.innerHTML=t('already_account')+' <a href="#" id="form-toggle-link">'+t('sign_in')+'</a>';
    }
  }
  const langEl=document.getElementById('account-language');
  if(langEl) langEl.textContent=LANGUAGES[currentLanguage]?.name||'English';
  const titleSpan=document.getElementById('topbar-page-title');
  if(titleSpan){ const raw=titleSpan.textContent; if(domTextMap[raw]) titleSpan.textContent=domTextMap[raw]; }
  document.documentElement.dir=LANGUAGES[currentLanguage]?.rtl?'rtl':'ltr';
  // Re-apply cached DOM translations
  if(currentLanguage!=='en'&&Object.keys(domTextMap).length){
    const main=document.querySelector('main');
    if(main){ const nodes=collectTextNodes(main,currentLanguage); nodes.forEach(({node,text})=>{ if(domTextMap[text]&&node.isConnected){node.textContent=domTextMap[text];if(node.parentElement)node.parentElement.setAttribute('data-tlang',currentLanguage);} }); }
  }
  _isTranslating=false;
}

async function changeLanguage(lang){
  if(lang===currentLanguage) return;
  const langInfo=LANGUAGES[lang]||{name:lang,flag:'🌐'};

  if(lang==='en'){
    stopTranslObserver(); clearTranslMarkers(); domTextMap={}; activeTranslations={};
    currentLanguage='en'; localStorage.setItem('language','en');
    document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.getAttribute('data-i18n');const v=translations.en[k];if(v)el.textContent=v;});
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const k=el.getAttribute('data-i18n-placeholder');if(translations.en[k])el.placeholder=translations.en[k];});
    document.documentElement.dir='ltr';
    const lbtn=document.getElementById('sidebar-lang-text'); if(lbtn) lbtn.textContent='English';
    buildLangDropdown(); showToast('🇬🇧 English'); return;
  }

  if(translations[lang]){
    stopTranslObserver(); clearTranslMarkers();
    domTextMap=translCache[lang]?._dom||{}; activeTranslations={};
    currentLanguage=lang; localStorage.setItem('language',lang);
    applyTranslations();
    document.querySelectorAll('.lang-opt').forEach(o=>o.classList.toggle('active',o.dataset.lang===lang));
    const el=document.getElementById('sidebar-lang-text'); if(el) el.textContent=langInfo.native||langInfo.name;
    buildLangDropdown(); if(Object.keys(domTextMap).length) startTranslObserver(lang);
    showToast(`${langInfo.flag} ${langInfo.name}`); return;
  }

  if(translCache[lang]){
    stopTranslObserver(); clearTranslMarkers();
    activeTranslations={...translCache[lang]}; domTextMap=activeTranslations._dom||{}; delete activeTranslations._dom;
    currentLanguage=lang; localStorage.setItem('language',lang);
    applyTranslations();
    document.querySelectorAll('.lang-opt').forEach(o=>o.classList.toggle('active',o.dataset.lang===lang));
    const el=document.getElementById('sidebar-lang-text'); if(el) el.textContent=langInfo.native||langInfo.name;
    buildLangDropdown(); startTranslObserver(lang);
    showToast(`${langInfo.flag} ${langInfo.name}`); return;
  }

  const overlay=document.getElementById('transl-overlay');
  const label=document.getElementById('transl-label');
  const sublbl=document.getElementById('transl-sublabel');
  if(overlay) overlay.classList.add('show');
  if(label) label.textContent=`Translating to ${langInfo.name}…`;
  if(sublbl) sublbl.textContent='Starting…';

  try {
    _isTranslating=true; stopTranslObserver(); clearTranslMarkers(); domTextMap={};
    const result=await translateUI(lang);
    if(sublbl) sublbl.textContent='Translating page content…';
    currentLanguage=lang; activeTranslations={...result};
    applyTranslations();
    await translateDOMContent(lang);
    translCache[lang]={...result,_dom:{...domTextMap}};
    try { localStorage.setItem('translCache',JSON.stringify(translCache)); } catch(e){}
    localStorage.setItem('language',lang);
    document.querySelectorAll('.lang-opt').forEach(o=>o.classList.toggle('active',o.dataset.lang===lang));
    const el=document.getElementById('sidebar-lang-text'); if(el) el.textContent=langInfo.native||langInfo.name;
    applyTranslations(); buildLangDropdown(); startTranslObserver(lang);
    showToast(`${langInfo.flag} ${langInfo.name}`);
  } catch(err){
    console.error('Translation failed:',err);
    showToast('Translation failed — check connection');
  } finally {
    _isTranslating=false; if(overlay) overlay.classList.remove('show');
  }
}



/* ══════════════════════════════════════
   DATA ENGINE — ALL ORIGINAL LOGIC
══════════════════════════════════════ */
class AdvancedCropRecommender {
  constructor(){ this.seasonalAdjustments = this.initializeSeasonalAdjustments(); }
  initializeSeasonalAdjustments(){
    return {spring:[2,3,4],summer:[5,6,7],fall:[8,9,10],winter:[11,0,1]};
  }
  getCurrentSeason(){
    const m = new Date().getMonth();
    for(const [s,months] of Object.entries(this.seasonalAdjustments)){
      if(months.includes(m)) return s;
    }
    return 'summer';
  }
  calculateCropScore(crop,farmData,climateZone){
    let total=0;
    const w={ph:25,moisture:20,temperature:20,soilType:15,season:10,climateZone:10};
    total+=this.calcPH(crop.optimalPH,farmData.soil.ph)*w.ph;
    total+=this.calcMoisture(crop.optimalMoisture,farmData.soil.moisture)*w.moisture;
    total+=this.calcTemp(crop.optimalTemp,farmData.air.temperature)*w.temperature;
    total+=this.calcSoilType(crop.soilTypes,farmData.soil.type)*w.soilType;
    total+=this.calcSeason(crop.season,this.getCurrentSeason())*w.season;
    total+=this.calcZone(crop.climateZones,climateZone)*w.climateZone;
    return Math.min(Math.round(total),100);
  }
  calcPH(opt,val){
    if(val>=opt.min&&val<=opt.max){
      if(Math.abs(val-opt.ideal)<=0.3) return 1.0;
      if(Math.abs(val-opt.ideal)<=0.6) return 0.8;
      return 0.6;
    }
    return Math.max(0,1-Math.min(Math.abs(val-opt.min),Math.abs(val-opt.max))*0.5);
  }
  calcMoisture(opt,val){
    if(val>=opt.min&&val<=opt.max){
      if(Math.abs(val-opt.ideal)<=5) return 1.0;
      if(Math.abs(val-opt.ideal)<=10) return 0.8;
      return 0.6;
    }
    return Math.max(0,1-Math.min(Math.abs(val-opt.min),Math.abs(val-opt.max))*0.05);
  }
  calcTemp(opt,val){
    if(val>=opt.min&&val<=opt.max){
      if(Math.abs(val-opt.ideal)<=3) return 1.0;
      if(Math.abs(val-opt.ideal)<=6) return 0.8;
      return 0.6;
    }
    return Math.max(0,1-Math.min(Math.abs(val-opt.min),Math.abs(val-opt.max))*0.05);
  }
  calcSoilType(preferred,actual){
    const al = actual.toLowerCase();
    for(const p of preferred){ if(al.includes(p.toLowerCase())) return 1.0; }
    return 0.3;
  }
  calcSeason(seasons,cur){ return seasons.includes(cur)?1.0:0.2; }
  calcZone(zones,cur){ return zones.includes(cur)?1.0:0.3; }
  generateReason(cropName,cropData,farmData){
    const r=[];
    const ph=farmData.soil.ph;
    if(ph<cropData.optimalPH.min) r.push(`Soil pH (${ph}) is slightly acidic`);
    else if(ph>cropData.optimalPH.max) r.push(`Soil pH (${ph}) is slightly alkaline`);
    else r.push(`Soil pH (${ph}) is within optimal range`);
    const m=farmData.soil.moisture;
    if(m<cropData.optimalMoisture.min) r.push(`Additional irrigation recommended (current: ${m}%)`);
    else if(m>cropData.optimalMoisture.max) r.push(`Good moisture (${m}%) — monitor drainage`);
    else r.push(`Soil moisture (${m}%) is ideal`);
    const tmp=farmData.air.temperature;
    if(tmp<cropData.optimalTemp.min) r.push(`Temperature (${tmp}°C) below optimal`);
    else if(tmp>cropData.optimalTemp.max) r.push(`Temperature (${tmp}°C) above optimal`);
    else r.push(`Temperature (${tmp}°C) is optimal`);
    if(!cropData.season.includes(this.getCurrentSeason())) r.push(`Consider greenhouse for off-season`);
    return r.join('. ');
  }
  getOptimalCrops(cropDB,farmData,climateZone,limit=6){
    const scored=[];
    for(const [name,data] of Object.entries(cropDB)){
      const score=this.calculateCropScore(data,farmData,climateZone);
      scored.push({name,match:score,reason:this.generateReason(name,data,farmData),emoji:data.emoji,type:data.type,maturity:data.maturityDays,yield:data.yieldPotential,icon:data.icon,img:data.img,waterNeeds:data.waterNeeds,soilTypes:data.soilTypes});
    }
    return scored.sort((a,b)=>b.match-a.match).slice(0,limit).filter(c=>c.match>=60);
  }
}

class CityBasedAgriculturalData {
  constructor(){
    this.cityDatabase=this.initCityDB();
    this.cropRecommender=new AdvancedCropRecommender();
    this.cropDatabase=this.initCropDB();
  }
  initCityDB(){
    return {
      'Amritsar':{lat:31.634,lng:74.8723,climate:'fertile_plains',soil:{phRange:[6.2,7.5],organicRange:[2.5,4.5],moistureRange:[35,60]},water:{phRange:[6.8,7.4],tdsRange:[150,400],nitrateRange:[0.3,0.9]},air:{aqiRange:[80,180],co2Range:[410,430],tempRange:[5,42]}},
      'Ludhiana':{lat:30.901,lng:75.8573,climate:'fertile_plains',soil:{phRange:[6.5,7.8],organicRange:[2.0,4.0],moistureRange:[30,55]},water:{phRange:[7.0,7.6],tdsRange:[200,500],nitrateRange:[0.4,1.0]},air:{aqiRange:[100,200],co2Range:[412,432],tempRange:[6,40]}},
      'Delhi':{lat:28.6139,lng:77.2090,climate:'sub_tropical',soil:{phRange:[6.8,8.0],organicRange:[1.0,2.5],moistureRange:[20,40]},water:{phRange:[7.2,8.0],tdsRange:[300,800],nitrateRange:[0.5,1.5]},air:{aqiRange:[150,400],co2Range:[415,440],tempRange:[8,45]}},
      'Mumbai':{lat:19.076,lng:72.8777,climate:'tropical',soil:{phRange:[5.5,7.0],organicRange:[2.0,4.0],moistureRange:[45,70]},water:{phRange:[6.5,7.5],tdsRange:[100,300],nitrateRange:[0.2,0.7]},air:{aqiRange:[60,180],co2Range:[410,428],tempRange:[18,38]}},
      'Bangalore':{lat:12.9716,lng:77.5946,climate:'temperate',soil:{phRange:[5.8,7.2],organicRange:[2.5,4.5],moistureRange:[35,60]},water:{phRange:[6.8,7.4],tdsRange:[150,400],nitrateRange:[0.2,0.8]},air:{aqiRange:[50,120],co2Range:[408,422],tempRange:[15,35]}},
      'Chennai':{lat:13.0827,lng:80.2707,climate:'tropical',soil:{phRange:[5.5,7.5],organicRange:[1.5,3.5],moistureRange:[30,55]},water:{phRange:[6.8,7.6],tdsRange:[200,600],nitrateRange:[0.3,0.9]},air:{aqiRange:[60,150],co2Range:[410,425],tempRange:[22,40]}},
      'Kolkata':{lat:22.5726,lng:88.3639,climate:'tropical',soil:{phRange:[5.5,7.0],organicRange:[2.0,4.5],moistureRange:[50,75]},water:{phRange:[6.5,7.5],tdsRange:[100,350],nitrateRange:[0.2,0.8]},air:{aqiRange:[80,200],co2Range:[412,430],tempRange:[15,38]}},
      'Hyderabad':{lat:17.385,lng:78.4867,climate:'sub_tropical',soil:{phRange:[5.8,7.5],organicRange:[1.5,3.5],moistureRange:[25,50]},water:{phRange:[7.0,7.8],tdsRange:[200,600],nitrateRange:[0.3,0.9]},air:{aqiRange:[60,150],co2Range:[410,425],tempRange:[16,42]}},
      'Jaipur':{lat:26.9124,lng:75.7873,climate:'arid_desert',soil:{phRange:[7.5,9.0],organicRange:[0.3,1.0],moistureRange:[5,20]},water:{phRange:[7.5,8.5],tdsRange:[500,1500],nitrateRange:[0.5,2.0]},air:{aqiRange:[80,200],co2Range:[410,428],tempRange:[8,45]}},
      'Ahmedabad':{lat:23.0225,lng:72.5714,climate:'arid_desert',soil:{phRange:[7.0,8.5],organicRange:[0.5,1.5],moistureRange:[10,25]},water:{phRange:[7.2,8.0],tdsRange:[400,1200],nitrateRange:[0.4,1.5]},air:{aqiRange:[80,180],co2Range:[411,428],tempRange:[10,45]}},
      'Pune':{lat:18.5204,lng:73.8567,climate:'sub_tropical',soil:{phRange:[6.0,7.5],organicRange:[2.0,4.0],moistureRange:[30,55]},water:{phRange:[6.8,7.5],tdsRange:[150,450],nitrateRange:[0.2,0.8]},air:{aqiRange:[50,130],co2Range:[408,425],tempRange:[12,38]}},
      'Lahore':{lat:31.5204,lng:74.3587,climate:'fertile_plains',soil:{phRange:[6.5,7.8],organicRange:[2.0,4.0],moistureRange:[30,55]},water:{phRange:[7.0,7.6],tdsRange:[200,500],nitrateRange:[0.4,1.0]},air:{aqiRange:[100,250],co2Range:[412,435],tempRange:[6,42]}},
      'Karachi':{lat:24.8607,lng:67.0011,climate:'coastal_arid',soil:{phRange:[7.5,9.0],organicRange:[0.2,0.8],moistureRange:[5,20]},water:{phRange:[7.5,8.5],tdsRange:[600,2000],nitrateRange:[0.5,2.0]},air:{aqiRange:[80,200],co2Range:[411,430],tempRange:[18,42]}},
      'Dhaka':{lat:23.8103,lng:90.4125,climate:'tropical',soil:{phRange:[5.5,7.0],organicRange:[2.5,4.5],moistureRange:[55,80]},water:{phRange:[6.5,7.5],tdsRange:[100,350],nitrateRange:[0.2,0.7]},air:{aqiRange:[80,250],co2Range:[412,432],tempRange:[18,38]}},
      'Nairobi':{lat:-1.2921,lng:36.8219,climate:'temperate',soil:{phRange:[5.5,7.0],organicRange:[2.5,5.0],moistureRange:[35,60]},water:{phRange:[6.8,7.4],tdsRange:[100,300],nitrateRange:[0.1,0.5]},air:{aqiRange:[30,80],co2Range:[406,420],tempRange:[12,28]}},
      'Cairo':{lat:30.0444,lng:31.2357,climate:'arid_desert',soil:{phRange:[7.5,9.0],organicRange:[0.1,0.5],moistureRange:[2,10]},water:{phRange:[7.5,8.5],tdsRange:[500,2000],nitrateRange:[0.5,2.5]},air:{aqiRange:[100,300],co2Range:[412,435],tempRange:[12,42]}},
      'Bangkok':{lat:13.7563,lng:100.5018,climate:'tropical',soil:{phRange:[5.0,6.5],organicRange:[2.5,4.5],moistureRange:[55,80]},water:{phRange:[6.5,7.2],tdsRange:[100,350],nitrateRange:[0.2,0.7]},air:{aqiRange:[60,180],co2Range:[410,428],tempRange:[25,38]}},
    };
  }
  initCropDB(){
    return {
      'Wheat':{icon:'fa-wheat-awn',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2YwYzI3ZiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2M3OTMyZSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjL48L3RleHQ+PC9zdmc+',type:'grain',optimalPH:{min:6.0,max:7.5,ideal:6.8},optimalMoisture:{min:15,max:35,ideal:25},optimalTemp:{min:10,max:25,ideal:18},soilTypes:['sandy loam','clay loam','loam','alluvial soil'],waterNeeds:'medium',climateZones:['fertile_plains','temperate'],season:['fall','winter'],maturityDays:120,yieldPotential:'high'},
      'Rice':{icon:'fa-leaf',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2E4ZTA2MyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzU2YWIyZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjL88L3RleHQ+PC9zdmc+',type:'grain',optimalPH:{min:5.5,max:7.0,ideal:6.2},optimalMoisture:{min:50,max:80,ideal:70},optimalTemp:{min:20,max:35,ideal:28},soilTypes:['clay','clay loam','alluvial soil'],waterNeeds:'high',climateZones:['tropical','sub_tropical','fertile_plains'],season:['spring','summer'],maturityDays:130,yieldPotential:'high'},
      'Maize':{icon:'fa-seedling',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Y3ZDg2YyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Q0YTAxNyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjL08L3RleHQ+PC9zdmc+',type:'grain',optimalPH:{min:5.8,max:7.0,ideal:6.5},optimalMoisture:{min:25,max:50,ideal:38},optimalTemp:{min:18,max:35,ideal:26},soilTypes:['sandy loam','loam','clay loam'],waterNeeds:'medium-high',climateZones:['tropical','sub_tropical','temperate','fertile_plains'],season:['spring','summer'],maturityDays:100,yieldPotential:'high'},
      'Tomatoes':{icon:'fa-circle-dot',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2ZmNmI2YiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2MwMzkyYiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjYU8L3RleHQ+PC9zdmc+',type:'vegetable',optimalPH:{min:6.0,max:7.0,ideal:6.5},optimalMoisture:{min:30,max:55,ideal:45},optimalTemp:{min:18,max:30,ideal:24},soilTypes:['sandy loam','loam'],waterNeeds:'medium',climateZones:['temperate','sub_tropical','mediterranean'],season:['spring','summer'],maturityDays:75,yieldPotential:'high'},
      'Potatoes':{icon:'fa-egg',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Q0YTU3NCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzhiNjkxNCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfpZQ8L3RleHQ+PC9zdmc+',type:'vegetable',optimalPH:{min:5.0,max:6.5,ideal:5.8},optimalMoisture:{min:30,max:55,ideal:42},optimalTemp:{min:10,max:22,ideal:17},soilTypes:['sandy loam','sandy soil','loam'],waterNeeds:'medium',climateZones:['temperate','fertile_plains','sub_tropical'],season:['spring','fall'],maturityDays:90,yieldPotential:'high'},
      'Soybean':{icon:'fa-circle-nodes',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6Izk2Y2ViNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzU4ODE1NyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfq5g8L3RleHQ+PC9zdmc+',type:'legume',optimalPH:{min:6.0,max:7.0,ideal:6.5},optimalMoisture:{min:30,max:55,ideal:42},optimalTemp:{min:20,max:35,ideal:28},soilTypes:['clay loam','sandy loam','loam'],waterNeeds:'medium',climateZones:['fertile_plains','sub_tropical','temperate'],season:['spring','summer'],maturityDays:120,yieldPotential:'high'},
      'Cotton':{icon:'fa-cloud',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2U4ZThlOCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2EwYzRhOCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPuKYge+4jzwvdGV4dD48L3N2Zz4=',type:'cash',optimalPH:{min:5.5,max:7.5,ideal:6.5},optimalMoisture:{min:25,max:45,ideal:35},optimalTemp:{min:20,max:35,ideal:28},soilTypes:['sandy loam','loam'],waterNeeds:'medium',climateZones:['fertile_plains','sub_tropical'],season:['spring','summer'],maturityDays:160,yieldPotential:'medium'},
      'Sugarcane':{icon:'fa-bars',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2I4ZTk5NCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzM4NzYxZCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjos8L3RleHQ+PC9zdmc+',type:'cash',optimalPH:{min:5.0,max:8.5,ideal:6.5},optimalMoisture:{min:50,max:75,ideal:65},optimalTemp:{min:20,max:35,ideal:28},soilTypes:['clay loam','sandy loam','alluvial soil'],waterNeeds:'high',climateZones:['fertile_plains','tropical','sub_tropical'],season:['spring','summer'],maturityDays:300,yieldPotential:'high'},
      'Chickpea':{icon:'fa-circle',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2YwZTY4YyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2I4ODYwYiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfq5s8L3RleHQ+PC9zdmc+',type:'legume',optimalPH:{min:6.0,max:8.0,ideal:7.0},optimalMoisture:{min:10,max:30,ideal:20},optimalTemp:{min:15,max:30,ideal:22},soilTypes:['sandy loam','loam','clay loam'],waterNeeds:'low',climateZones:['fertile_plains','arid_desert','sub_tropical'],season:['fall','winter'],maturityDays:100,yieldPotential:'medium'},
      'Mustard':{icon:'fa-sun',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2ZmZTA2NiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2U2YTgxNyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjLs8L3RleHQ+PC9zdmc+',type:'oilseed',optimalPH:{min:6.0,max:7.5,ideal:6.8},optimalMoisture:{min:15,max:35,ideal:25},optimalTemp:{min:10,max:25,ideal:18},soilTypes:['sandy loam','loam','clay loam'],waterNeeds:'low',climateZones:['fertile_plains','temperate','sub_tropical'],season:['fall','winter'],maturityDays:110,yieldPotential:'medium'},
      'Onion':{icon:'fa-layer-group',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2RkYTBkZCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzhiNDc4OSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfp4U8L3RleHQ+PC9zdmc+',type:'vegetable',optimalPH:{min:6.0,max:7.0,ideal:6.5},optimalMoisture:{min:25,max:50,ideal:38},optimalTemp:{min:12,max:28,ideal:20},soilTypes:['sandy loam','loam'],waterNeeds:'medium',climateZones:['temperate','sub_tropical','fertile_plains','mediterranean'],season:['fall','winter','spring'],maturityDays:120,yieldPotential:'medium'},
      'Garlic':{icon:'fa-asterisk',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2ZmZWNkMiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2M5YTg3YyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfp4Q8L3RleHQ+PC9zdmc+',type:'vegetable',optimalPH:{min:6.0,max:7.0,ideal:6.5},optimalMoisture:{min:20,max:40,ideal:30},optimalTemp:{min:10,max:25,ideal:18},soilTypes:['sandy loam','loam'],waterNeeds:'low-medium',climateZones:['temperate','fertile_plains','mediterranean'],season:['fall','winter'],maturityDays:180,yieldPotential:'medium'},
      'Citrus':{icon:'fa-lemon',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2ZmYTc1MSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I2U4NjEwMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjYo8L3RleHQ+PC9zdmc+',type:'fruit',optimalPH:{min:6.0,max:7.5,ideal:6.5},optimalMoisture:{min:30,max:50,ideal:40},optimalTemp:{min:13,max:35,ideal:25},soilTypes:['sandy loam','loam'],waterNeeds:'medium',climateZones:['mediterranean','tropical','sub_tropical'],season:['year-round'],maturityDays:270,yieldPotential:'medium'},
      'Dates':{icon:'fa-star',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2M2OGM1MyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzZiM2ExMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjLQ8L3RleHQ+PC9zdmc+',type:'fruit',optimalPH:{min:7.0,max:8.5,ideal:8.0},optimalMoisture:{min:5,max:25,ideal:15},optimalTemp:{min:20,max:45,ideal:35},soilTypes:['sandy soil','desert soil','sandy loam'],waterNeeds:'very-low',climateZones:['arid_desert','coastal_arid'],season:['year-round'],maturityDays:180,yieldPotential:'medium'},
      'Barley':{icon:'fa-spa',img:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Q0YzVhOSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzhiN2QzYyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iMjQiIGZpbGw9InVybCgjYmcpIi8+PHRleHQgeD0iMTAwIiB5PSIxMTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iNzIiPvCfjLE8L3RleHQ+PC9zdmc+',type:'grain',optimalPH:{min:6.0,max:8.0,ideal:7.0},optimalMoisture:{min:15,max:35,ideal:25},optimalTemp:{min:12,max:30,ideal:20},soilTypes:['sandy loam','loam'],waterNeeds:'low',climateZones:['arid_desert','temperate','fertile_plains'],season:['fall','winter'],maturityDays:90,yieldPotential:'medium'},
    };
  }

  generateLocationData(lat,lon,address=''){
    const nearest=this.findNearestCity(lat,lon);
    const cityData=this.cityDatabase[nearest.name];
    const r=()=>Math.random();
    const rng=(a,b)=>a+r()*(b-a);

    const ph=Math.round(rng(cityData.soil.phRange[0],cityData.soil.phRange[1])*10)/10;
    const organic=Math.round(rng(cityData.soil.organicRange[0],cityData.soil.organicRange[1])*10)/10;
    const moisture=Math.round(rng(cityData.soil.moistureRange[0],cityData.soil.moistureRange[1]));
    const waterPh=Math.round(rng(cityData.water.phRange[0],cityData.water.phRange[1])*10)/10;
    const tds=Math.round(rng(cityData.water.tdsRange[0],cityData.water.tdsRange[1]));
    const nitrates=Math.round(rng(cityData.water.nitrateRange[0],cityData.water.nitrateRange[1])*10)/10;
    const aqi=Math.round(rng(cityData.air.aqiRange[0],cityData.air.aqiRange[1]));
    const co2=Math.round(rng(cityData.air.co2Range[0],cityData.air.co2Range[1]));
    const temp=Math.round(rng(cityData.air.tempRange[0],cityData.air.tempRange[1]));
    const humidity=Math.round(rng(40,80));
    const ndvi=Math.round(rng(0.3,0.9)*100)/100;
    const zoneNames={fertile_plains:'Fertile Plains',sub_tropical:'Sub-Tropical',arid_desert:'Arid/Desert',coastal_arid:'Coastal Arid',mediterranean:'Mediterranean',tropical:'Tropical',temperate:'Temperate'};

    const farmData={
      region:address&&address!=='Unknown'?address:nearest.name,referenceRegion:nearest.name,zoneName:zoneNames[cityData.climate]||'Temperate',zone:cityData.climate,
      soil:{ph,organicMatter:organic,moisture,type:'sandy loam',nitrogen:Math.round(rng(20,80))},
      water:{ph:waterPh,tds,nitrates,quality:tds<500?'Good':'Fair'},
      air:{aqi,co2,temperature:temp,humidity,windSpeed:Math.round(rng(2,8)*10)/10},
      ndvi:{ndvi,vegetationHealth:ndvi>0.7?'Excellent':ndvi>0.5?'Good':'Moderate'},
    };
    farmData.crops=this.cropRecommender.getOptimalCrops(this.cropDatabase,farmData,cityData.climate);
    return farmData;
  }

  findNearestCity(lat,lon){
    let min=Infinity,nearest=null;
    for(const [name,data] of Object.entries(this.cityDatabase)){
      const d=Math.sqrt((lat-data.lat)**2+(lon-data.lng)**2);
      if(d<min){min=d;nearest={name,dist:d};}
    }
    return nearest||{name:'Amritsar'};
  }
}

class MarketDataAPI {
  constructor(){ this.vegetables=this.initVegs(); }
  initVegs(){
    // Initial prices will be overwritten by seasonal model or live Agmarknet data on first visit
    return [
      {name:'Tomatoes',icon:'fa-circle-dot',currentPrice:52,change:3.2,unit:'kg'},
      {name:'Potatoes',icon:'fa-egg',currentPrice:28,change:-0.8,unit:'kg'},
      {name:'Onions',icon:'fa-layer-group',currentPrice:35,change:4.5,unit:'kg'},
      {name:'Carrots',icon:'fa-arrow-down',currentPrice:45,change:1.2,unit:'kg'},
      {name:'Bell Peppers',icon:'fa-fire',currentPrice:72,change:-2.4,unit:'kg'},
      {name:'Cabbage',icon:'fa-circle-half-stroke',currentPrice:24,change:1.8,unit:'kg'},
      {name:'Cauliflower',icon:'fa-brain',currentPrice:42,change:2.5,unit:'kg'},
      {name:'Spinach',icon:'fa-leaf',currentPrice:55,change:-1.1,unit:'kg'},
    ];
  }
  getPriceHistory(veg,tf){
    const months={1:1,3:3,'1M':1,'3M':3,'6M':6,'1Y':12}[tf]||1;
    const pts=months*4;
    const v=this.vegetables.find(x=>x.name===veg);
    const base=v?v.currentPrice:30;
    const seasons={'Tomatoes':[0.8,0.8,0.9,1,1.2,1.5,1.8,1.5,1.2,1,0.9,0.8],'Potatoes':[1.1,1,0.9,0.8,0.7,0.7,0.8,0.9,1,1.1,1.2,1.2],'Onions':[1,1,1,0.9,0.8,0.7,0.7,0.8,0.9,1,1.1,1.1],'Carrots':[1.1,1,0.9,0.8,0.7,0.7,0.8,0.9,1,1.1,1.2,1.2],'Bell Peppers':[0.8,0.8,0.9,1,1.2,1.5,1.8,1.5,1.2,1,0.9,0.8],'Cabbage':[1,1,1,0.9,0.8,0.7,0.7,0.8,0.9,1,1.1,1.1],'Cauliflower':[1.1,1,0.9,0.8,0.7,0.7,0.8,0.9,1,1.1,1.2,1.2],'Spinach':[1.2,1.1,1,0.9,0.8,0.7,0.7,0.8,0.9,1,1.1,1.2]};
    const sf=seasons[veg]||Array(12).fill(1);
    const history=[];
    const now=new Date();
    for(let i=pts;i>=0;i--){
      const d=new Date(now);d.setDate(d.getDate()-i*7);
      const fl=(Math.sin(i*0.5)+Math.random()*0.5-0.25)*10;
      history.push({date:d.toISOString().split('T')[0],price:Math.max(10,Math.round((base*sf[d.getMonth()]+fl)*100)/100)});
    }
    return history;
  }
  getMarketShare(){
    return [{veg:'Tomatoes',share:25},{veg:'Potatoes',share:20},{veg:'Onions',share:15},{veg:'Carrots',share:12},{veg:'Bell Peppers',share:10},{veg:'Cabbage',share:8},{veg:'Others',share:10}];
  }
}

/* ══════════════════════════════════════
   MSP — MINIMUM SUPPORT PRICE 2025-26
   Source: CACP / Cabinet Committee on Economic Affairs / PIB
══════════════════════════════════════ */
const MSP_DATA = [
  // Kharif 2025-26 — announced Jun 2025 (PIB PRID 2131983)
  {crop:'Paddy (Common)',icon:'fa-leaf',mspQtl:2369,season:'Kharif',announced:'Jun 2025',market:null},
  {crop:'Paddy (Grade A)',icon:'fa-leaf',mspQtl:2389,season:'Kharif',announced:'Jun 2025',market:null},
  {crop:'Maize',icon:'fa-seedling',mspQtl:2365,season:'Kharif',announced:'Jun 2025',market:null},
  {crop:'Soybean',icon:'fa-circle-nodes',mspQtl:5020,season:'Kharif',announced:'Jun 2025',market:null},
  {crop:'Cotton (Medium)',icon:'fa-cloud',mspQtl:7710,season:'Kharif',announced:'Jun 2025',market:null},
  {crop:'Groundnut',icon:'fa-circle',mspQtl:6783,season:'Kharif',announced:'Jun 2025',market:null},
  {crop:'Sunflower',icon:'fa-sun',mspQtl:7540,season:'Kharif',announced:'Jun 2025',market:null},
  {crop:'Sugarcane (FRP)',icon:'fa-bars',mspQtl:355,season:'Annual',announced:'Feb 2025',market:null,note:'FRP'},
  // Rabi 2025-26 — announced Oct 2024 (PIB PRID 2065310)
  {crop:'Wheat',icon:'fa-wheat-awn',mspQtl:2425,season:'Rabi',announced:'Oct 2024',market:null},
  {crop:'Barley',icon:'fa-spa',mspQtl:1865,season:'Rabi',announced:'Oct 2024',market:null},
  {crop:'Chickpea (Gram)',icon:'fa-circle',mspQtl:5650,season:'Rabi',announced:'Oct 2024',market:null},
  {crop:'Lentil (Masur)',icon:'fa-circle-dot',mspQtl:6975,season:'Rabi',announced:'Oct 2024',market:null},
  {crop:'Mustard',icon:'fa-sun',mspQtl:6250,season:'Rabi',announced:'Oct 2024',market:null},
  {crop:'Safflower',icon:'fa-star',mspQtl:5940,season:'Rabi',announced:'Oct 2024',market:null},
];

async function fetchMSPUpdates(){
  // Try to fetch latest MSP from data.gov.in
  try{
    const url=`https://api.data.gov.in/resource/ec2a2f9c-3682-4875-9c6d-c9093e5e18b2?api-key=${AGMARK_API_KEY}&format=json&limit=50`;
    const res=await fetch(url,{signal:AbortSignal.timeout(6000)});
    if(res.ok){
      const data=await res.json();
      const records=data.records||[];
      // Update MSP values from API if available
      records.forEach(r=>{
        const name=(r.commodity_name||r.crop_name||'').trim();
        const price=parseFloat(r.msp||r.price||0);
        if(name&&price>0){
          const entry=MSP_DATA.find(m=>m.crop.toLowerCase().includes(name.toLowerCase().split(' ')[0]));
          if(entry) entry.mspQtl=price;
        }
      });
    }
  }catch(e){ /* silent — use hardcoded values */ }
  renderMSPTable();
}

function renderMSPTable(){
  const tbody=document.getElementById('msp-tbody');
  if(!tbody) return;
  // Get current market prices for comparison
  const getMarketPricePerKg=(cropName)=>{
    const nameMap={'Wheat':'Wheat','Paddy':'Rice','Maize':'Maize','Soybean':'Soybean','Cotton':'Cotton','Chickpea':'Chickpea','Mustard':'Mustard'};
    for(const [k,v] of Object.entries(nameMap)){
      if(cropName.includes(k)){
        const veg=marketAPI.vegetables.find(mv=>mv.name.toLowerCase().includes(v.toLowerCase()));
        return veg?veg.currentPrice:null;
      }
    }
    return null;
  };
  tbody.innerHTML=MSP_DATA.map(item=>{
    const mspKg=(item.mspQtl/100).toFixed(2);
    const market=getMarketPricePerKg(item.crop);
    let compHtml='<span style="color:var(--text-light);font-size:11px">—</span>';
    if(market){
      const diff=((market-parseFloat(mspKg))/parseFloat(mspKg)*100).toFixed(1);
      const above=market>=parseFloat(mspKg);
      compHtml=`<span style="font-size:12px;font-weight:600;color:${above?'var(--green-600)':'#dc3c3c'}">${above?'+':''}${diff}% <i class="fas fa-${above?'arrow-up':'arrow-down'}" style="font-size:10px"></i></span>`;
    }
    const seasonColor=item.season==='Kharif'?'rgba(72,202,228,0.12)':item.season==='Rabi'?'rgba(233,119,26,0.1)':'rgba(82,183,136,0.1)';
    const seasonTextColor=item.season==='Kharif'?'var(--sky)':item.season==='Rabi'?'var(--saffron)':'var(--green-600)';
    return `<tr style="border-bottom:1px solid var(--border);transition:background 0.15s" onmouseover="this.style.background='var(--bg)'" onmouseout="this.style.background=''">
      <td style="padding:10px 14px">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="width:28px;height:28px;border-radius:8px;background:rgba(82,183,136,0.1);border:1px solid rgba(82,183,136,0.2);display:inline-flex;align-items:center;justify-content:center;color:var(--green-500);font-size:12px;flex-shrink:0"><i class="fas ${item.icon}"></i></span>
          <div><div style="font-weight:600;color:var(--text-dark);font-size:13px">${item.crop}</div><div style="font-size:11px;color:var(--text-light)">Announced: ${item.announced}${item.note?` · ${item.note}`:''}</div></div>
        </div>
      </td>
      <td style="padding:10px 14px;text-align:right;font-weight:700;color:var(--saffron);font-family:var(--font-display);font-size:15px">&#8377;${item.mspQtl.toLocaleString()}</td>
      <td style="padding:10px 14px;text-align:right;font-weight:600;color:var(--text-dark);font-size:13px">&#8377;${mspKg}</td>
      <td style="padding:10px 14px;text-align:center"><span style="padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600;background:${seasonColor};color:${seasonTextColor}">${item.season}</span></td>
      <td style="padding:10px 14px;text-align:center">${compHtml}</td>
    </tr>`;
  }).join('');
  retranslate(host);
}


let map, leafletMarker, baseMapLayer;
let _mapInitPromise=null, _mapResizeObserver=null, _mapResizeTimer=null;
let _mapTileLoaded=false, _mapTileErrors=0;
let currentLocation={lat:31.634,lng:74.8723};
let currentUser=null;
let currentFarmData={};
let currentAddress='';
let isSidebarCollapsed=false;
let currentCarouselIndex=0;
let carouselItems=[];
let currentTimeframe='1M';
let selectedVegetable='Tomatoes';
let soilPieChart,waterBarChart,windChart,satelliteChart,priceTrendChart,marketShareChart;
let nasaPowerData={};
// Default token — user can override via UI
/* ─────────────────────────────────────
   PEST PATROL — Plant Disease Vision AI
   Uses Roboflow free inference (plant-disease model, hosted CNN).
   Replace ROBOFLOW_API_KEY with your free key from roboflow.com
   Fallback: smart climate-based detection from PEST_DB
   ───────────────────────────────────── */
const ROBOFLOW_API_KEY = 'XCb25NxLnpNfA24YIaNo';
const ROBOFLOW_MODEL_URL = 'https://serverless.roboflow.com/aarav-narula/workflows/detect-and-classify-2';
const ROBOFLOW_DIRECT_URL = 'https://serverless.roboflow.com/soilscope/4';
// Secondary free model: Hugging Face plant-disease CNN (public, no auth needed)
const HF_PLANT_MODEL = 'https://api-inference.huggingface.co/models/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification';
const HF_PLANT_KEY = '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'; // <── OPTIONAL: free at huggingface.co (improves rate limits)

const locGen=new CityBasedAgriculturalData();
const marketAPI=new MarketDataAPI();

/* ── TOAST ── */
function showToast(msg,isErr=false){
  const t=document.getElementById('toast');
  t.textContent=msg;t.className='toast'+(isErr?' error':'');t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3200);
}

/* ── AUTH (Firebase + localStorage fallback) ── */
// Sanitize phone key for Firebase paths (no dots, #, $, [, ])
function sanitizeKey(key){ return key.replace(/[.#$\[\]\/]/g,'_'); }

function getAllAccounts(){
  try{ return JSON.parse(localStorage.getItem('soilscope_accounts')||'{}'); }catch(e){ return {}; }
}
function saveAllAccounts(accs){ localStorage.setItem('soilscope_accounts',JSON.stringify(accs)); }

// Firebase: save account to cloud
function fbSaveAccount(phoneKey, accountData){
  try{
    if(!fbDB){console.warn('Firebase not available — skipping cloud save');return;}
    const safeKey=sanitizeKey(phoneKey);
    const toSave={...accountData};
    delete toSave.password;
    console.log('Saving to Firebase path: accounts/'+safeKey, toSave);
    fbDB.ref('accounts/'+safeKey).set(toSave)
      .then(()=> console.log('Account saved to Firebase successfully!'))
      .catch(e=> console.warn('Firebase save failed:',e.message,e.code));
  }catch(e){ console.warn('Firebase save error:',e); }
}

// Firebase: get account from cloud (always returns a Promise)
function fbGetAccount(phoneKey){
  try{
    if(!fbDB) { console.warn('Firebase not available — skipping cloud read'); return Promise.resolve(null); }
    const safeKey=sanitizeKey(phoneKey);
    console.log('Reading from Firebase path: accounts/'+safeKey);
    return fbDB.ref('accounts/'+safeKey).once('value')
      .then(snap=>{ const val=snap.val(); console.log('Firebase read result:',val); return val; })
      .catch(e=>{ console.warn('Firebase read failed:',e.message,e.code); return null; });
  }catch(e){
    console.warn('Firebase get error:',e);
    return Promise.resolve(null);
  }
}

function simpleHash(str){ let h=0; for(let i=0;i<str.length;i++){h=((h<<5)-h)+str.charCodeAt(i);h|=0;} return 'h_'+Math.abs(h).toString(36); }

// Phone number digit limits per country code
const PHONE_LENGTHS={
  '+91':10,'+1':10,'+44':10,'+61':9,'+81':10,'+86':11,
  '+49':11,'+33':9,'+34':9,'+55':11,'+7':10,'+82':10,
  '+39':10,'+62':12,'+92':10,'+880':10,'+977':10,'+94':9,
  '+971':9,'+966':9,'+27':9,'+234':10,'+254':9,'+60':10,'+65':8
};

function getPhoneMaxLen(code){ return PHONE_LENGTHS[code]||12; }

// Enforce digits-only + max length on a phone input
function enforcePhoneRules(input, countrySelect){
  // Strip non-digits on every input
  input.addEventListener('input',()=>{
    input.value=input.value.replace(/\D/g,'');
    const max=getPhoneMaxLen(countrySelect.value);
    if(input.value.length>max) input.value=input.value.slice(0,max);
  });
  // Prevent non-digit keystrokes (allow backspace, tab, arrows)
  input.addEventListener('keypress',(e)=>{
    if(!/\d/.test(e.key)) e.preventDefault();
  });
  // Prevent paste of non-digits
  input.addEventListener('paste',(e)=>{
    e.preventDefault();
    const text=(e.clipboardData||window.clipboardData).getData('text').replace(/\D/g,'');
    const max=getPhoneMaxLen(countrySelect.value);
    input.value=text.slice(0,max);
  });
  // Update maxlength when country changes
  countrySelect.addEventListener('change',()=>{
    const max=getPhoneMaxLen(countrySelect.value);
    input.setAttribute('maxlength',max);
    input.setAttribute('placeholder',t('phone_placeholder')+' ('+max+' digits)');
    if(input.value.length>max) input.value=input.value.slice(0,max);
  });
  // Set initial maxlength
  const initMax=getPhoneMaxLen(countrySelect.value);
  input.setAttribute('maxlength',initMax);
  input.setAttribute('inputmode','numeric');
  input.setAttribute('pattern','[0-9]*');
}

function handleLogin(e){
  e.preventDefault();
  const phoneNum=document.getElementById('username').value.trim();
  const countryCode=document.getElementById('login-country-code').value;
  const p=document.getElementById('password').value;
  if(!phoneNum||!p){showToast(t('ob_fill_all')||'Please fill all fields',true);return;}
  const reqLen=getPhoneMaxLen(countryCode);
  if(phoneNum.length!==reqLen){showToast(t('err_phone_digits')||'Phone number must be exactly '+reqLen+' digits',true);return;}
  const phoneKey=(countryCode+phoneNum).replace(/\s/g,'');
  const errMsg=t('err_invalid_login')||'Incorrect phone number or password. Please try again.';

  // Try Firebase first, then fall back to localStorage
  fbGetAccount(phoneKey).then(fbAccount=>{
    let account=fbAccount;
    if(!account){
      const localAccounts=getAllAccounts();
      account=localAccounts[phoneKey]||null;
    }
    _doLogin(account, phoneKey, p, errMsg);
  }).catch(err=>{
    console.warn('Firebase login check failed, using localStorage:', err.message);
    const localAccounts=getAllAccounts();
    _doLogin(localAccounts[phoneKey]||null, phoneKey, p, errMsg);
  });
}
function _doLogin(account, phoneKey, p, errMsg){
  if(!account){showToast(errMsg,true);return;}
  if(account.pwHash !== simpleHash(p)){showToast(errMsg,true);return;}
  const now=new Date().toLocaleString();
  account.loginDate=now;
  currentUser={...account, password:p};
  // Save to both Firebase and localStorage
  fbSaveAccount(phoneKey, account);
  const localAccounts=getAllAccounts();
  localAccounts[phoneKey]=account;
  saveAllAccounts(localAccounts);
  localStorage.setItem('userData',JSON.stringify(currentUser));
  launchApp();
  showToast('Welcome back, '+currentUser.name+'!');
}

function handleCreateAccount(e){
  e.preventDefault();
  const fullName=document.getElementById('new-username').value.trim();
  const phone=document.getElementById('new-phone').value.trim();
  const countryCode=document.getElementById('country-code').value;
  const p=document.getElementById('new-password').value;
  if(!fullName||!phone||!p){showToast(t('ob_fill_all')||'Please fill all fields',true);return;}
  if(fullName.length<2){showToast('Name must be at least 2 characters',true);return;}
  const reqLen=getPhoneMaxLen(countryCode);
  if(phone.length!==reqLen){showToast(t('err_phone_digits')||'Phone number must be exactly '+reqLen+' digits',true);return;}
  if(p.length<4){showToast('Password must be at least 4 characters',true);return;}
  const phoneKey=(countryCode+phone).replace(/\s/g,'');

  // Check Firebase first, then localStorage — but don't block if Firebase is down
  fbGetAccount(phoneKey).then(fbExisting=>{
    _doCreateAccount(fbExisting, phoneKey, fullName, countryCode, p);
  }).catch(err=>{
    console.warn('Firebase check failed, using localStorage:', err.message);
    _doCreateAccount(null, phoneKey, fullName, countryCode, p);
  });
}
function _doCreateAccount(fbExisting, phoneKey, fullName, countryCode, p){
  const localAccounts=getAllAccounts();
  if(fbExisting||localAccounts[phoneKey]){showToast(t('err_phone_exists')||'This phone number is already registered. Please sign in instead.',true);return;}

  const now=new Date().toLocaleString();
  const nameParts=fullName.split(' ');
  const initials=(nameParts[0][0]+(nameParts.length>1?nameParts[nameParts.length-1][0]:'')).toUpperCase();
  const accountData={name:fullName,initial:initials,username:phoneKey,phone:phoneKey,countryCode:countryCode,pwHash:simpleHash(p),loginDate:now,createdDate:now};

  currentUser={...accountData, password:p};

  // Save to Firebase + localStorage
  fbSaveAccount(phoneKey, accountData);
  localAccounts[phoneKey]=accountData;
  saveAllAccounts(localAccounts);
  localStorage.setItem('userData',JSON.stringify(currentUser));

  // Show onboarding carousel instead of going directly to app
  showOnboarding();
}

/* ══════════════════════════════════════
   ONBOARDING CAROUSEL
══════════════════════════════════════ */
let obSlide=0;
const OB_TOTAL=6;

function showOnboarding(){
  document.getElementById('login-page').style.display='none';
  document.getElementById('app').style.display='none';
  document.getElementById('onboarding-page').style.display='flex';
  obSlide=0;
  renderObDots();
  updateObProgress();
  spawnObParticles();
  // Sync theme button icon
  const theme=document.documentElement.getAttribute('data-theme')||'light';
  const icon=theme==='dark'?'fas fa-sun':'fas fa-moon';
  const btn=document.getElementById('onboarding-theme-btn');
  if(btn) btn.querySelector('i').className=icon;
  applyTranslations();
}

function renderObDots(){
  // Render dots into all dot containers
  for(let s=0;s<OB_TOTAL;s++){
    const container=document.querySelector(`.onboarding-slide[data-slide="${s}"] .ob-dots`);
    if(!container) continue;
    let html='';
    for(let i=0;i<OB_TOTAL;i++){
      html+=`<div class="ob-dot${i===obSlide?' active':''}" onclick="goToObSlide(${i})"></div>`;
    }
    container.innerHTML=html;
  }
}

function updateObProgress(){
  const fill=document.getElementById('ob-progress-fill');
  if(fill) fill.style.width=((obSlide+1)/OB_TOTAL*100)+'%';
}

function onboardingNext(){
  if(obSlide>=OB_TOTAL-1) return;
  const curr=document.querySelector(`.onboarding-slide[data-slide="${obSlide}"]`);
  if(curr){curr.classList.remove('active');curr.classList.add('exit');}
  obSlide++;
  setTimeout(()=>{
    if(curr) curr.classList.remove('exit');
    const next=document.querySelector(`.onboarding-slide[data-slide="${obSlide}"]`);
    if(next){next.classList.add('active');next.style.animation='none';next.offsetHeight;next.style.animation='';}
    renderObDots();
    updateObProgress();
  },400);
}

function goToObSlide(idx){
  if(idx===obSlide) return;
  const curr=document.querySelector(`.onboarding-slide[data-slide="${obSlide}"]`);
  if(curr){curr.classList.remove('active');curr.classList.add('exit');}
  obSlide=idx;
  setTimeout(()=>{
    if(curr) curr.classList.remove('exit');
    const next=document.querySelector(`.onboarding-slide[data-slide="${obSlide}"]`);
    if(next){next.classList.add('active');next.style.animation='none';next.offsetHeight;next.style.animation='';}
    renderObDots();
    updateObProgress();
  },400);
}

function finishOnboarding(){
  const page=document.getElementById('onboarding-page');
  page.style.transition='opacity 0.6s ease, transform 0.6s ease';
  page.style.opacity='0';
  page.style.transform='scale(1.05)';
  setTimeout(()=>{
    page.style.display='none';
    page.style.opacity='';page.style.transform='';
    launchApp();
    showToast('Welcome, '+currentUser.name+'!');
  },600);
}

function spawnObParticles(){
  const container=document.getElementById('onboarding-particles');
  if(!container) return;
  container.innerHTML='';
  const colors=['rgba(82,183,136,0.3)','rgba(72,202,228,0.25)','rgba(116,198,157,0.2)','rgba(255,215,0,0.15)'];
  for(let i=0;i<25;i++){
    const p=document.createElement('div');
    p.className='ob-particle';
    const size=Math.random()*8+3;
    p.style.cssText=`
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*12+8}s;
      animation-delay:${Math.random()*6}s;
      box-shadow:0 0 ${size*2}px ${colors[Math.floor(Math.random()*colors.length)]};
    `;
    container.appendChild(p);
  }
}

function cycleOnboardingLang(){
  const cycle = ['en','hi','pa','es','fr','ar','de','zh-CN','ru','ja','pt','tr','ko','vi'];
  const cur = cycle.indexOf(currentLanguage);
  changeLanguage(cycle[(cur + 1) % cycle.length]);
}

function launchApp(){
  setTimeout(function(){ if(typeof initMembership==='function') initMembership(); }, 260);
  document.getElementById('login-page').style.display='none';
  document.getElementById('app').style.display='block';
  document.getElementById('user-avatar').textContent=currentUser.initial||'U';
  document.getElementById('user-name').textContent=currentUser.name||'User';
  document.getElementById('account-avatar').textContent=currentUser.initial||'U';
  document.getElementById('account-name').textContent=currentUser.name||'User';
  document.getElementById('account-username').textContent=currentUser.email||currentUser.username||'—';
  document.getElementById('account-password').textContent='••••••••';
  document.getElementById('account-login-date').textContent=currentUser.loginDate||'—';
  document.getElementById('account-created-date').textContent=currentUser.createdDate||'—';
  // Reset password eye icon
  const pwIcon=document.querySelector('#toggle-account-password i');
  if(pwIcon) pwIcon.className='fas fa-eye';
  navigateToPage('dashboard');
  initMap();
  refreshWorkspace();
  setTimeout(initCharts,800);
  // Pre-fill HF token if saved
  // token input removed — keys are set directly in code
  window._marketFetched=false;
  _lastPage='dashboard';
  // Set initial market status
  const ms=document.getElementById('market-live-status'); if(ms) ms.textContent='Will load on visit';
  loadSavedLogo();
}

function logout(){
  try{ clearInterval(_creditTimer); }catch(e){}
  const _f=document.getElementById('upgrade-fab'); if(_f) _f.style.display='none';
  currentUser=null;
  localStorage.removeItem('userData');localStorage.removeItem('demoUser');
  document.getElementById('login-page').style.display='';
  document.getElementById('app').style.display='none';
  document.getElementById('login-form').reset();
  document.getElementById('create-account-form').reset();
  document.getElementById('login-form').style.display='block';
  document.getElementById('create-account-form').classList.remove('active');
}

function toggleLoginForm(){
  const lf=document.getElementById('login-form');
  const ca=document.getElementById('create-account-form');
  if(lf.style.display!=='none'){lf.style.display='none';ca.classList.add('active');}
  else{lf.style.display='block';ca.classList.remove('active');}
  applyTranslations();
}

function togglePW(inId,btnId){
  const inp=document.getElementById(inId);
  const btn=document.getElementById(btnId);
  const ic=btn.querySelector('i');
  if(inp.type==='password'){inp.type='text';ic.className='fas fa-eye-slash';}
  else{inp.type='password';ic.className='fas fa-eye';}
}

function toggleAccountPW(){
  const sp=document.getElementById('account-password');
  const btn=document.getElementById('toggle-account-password');
  const ic=btn.querySelector('i');
  if(sp.textContent==='••••••••'){
    const pw = currentUser && currentUser.password ? currentUser.password : '(hidden)';
    sp.textContent=pw;ic.className='fas fa-eye-slash';
  } else {
    sp.textContent='••••••••';ic.className='fas fa-eye';
  }
}

/* ── THEME ── */
function toggleTheme(){
  const cur=document.documentElement.getAttribute('data-theme');
  const next=cur==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',next);
  localStorage.setItem('theme',next);
  const icon=next==='dark'?'fas fa-sun':'fas fa-moon';
  document.getElementById('theme-btn').querySelector('i').className=icon;
  document.getElementById('login-theme-btn').querySelector('i').className=icon;
}

/* ── SIDEBAR ── */
function isMobile(){ return window.innerWidth <= 768; }

function closeMobileSidebar(){
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebar-overlay').classList.remove('show');
}

function toggleSidebar(){
  if(isMobile()){
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    const isOpen = sb.classList.contains('mobile-open');
    if(isOpen){ closeMobileSidebar(); }
    else { sb.classList.add('mobile-open'); ov.classList.add('show'); }
    return;
  }
  isSidebarCollapsed=!isSidebarCollapsed;
  const sb=document.getElementById('sidebar');
  const mc=document.getElementById('main-content');
  const ic=document.getElementById('toggle-icon');
  sb.classList.toggle('collapsed',isSidebarCollapsed);
  mc.classList.toggle('expanded',isSidebarCollapsed);
  ic.className=isSidebarCollapsed?'fas fa-chevron-right':'fas fa-chevron-left';
  setTimeout(refreshMapSize,320);
}

/* ── NAVIGATION ── */
const pageTitles={'admin':'Admin Console',dashboard:'Dashboard',analysis:'Detailed Analysis',recommendations:'Crop Recommendations','crop-lens':'CropLens AI','pest-patrol':'Pest Patrol','market-trends':'Market Prices',account:'Account'};
let _lastPage='';
function navigateToPage(pageId){
  if(pageId==='admin'){
    if(!isAdmin()){ showToast('Administrator access only', true); return; }
    setTimeout(loadAdminAccounts, 120);
  }
  if(pageId==='market-trends' && !featureAllowed('market')){ applyPlanGating(); }
  _lastPage=pageId;
  // Close mobile sidebar on navigation
  if(isMobile()) closeMobileSidebar();
  document.querySelectorAll('.sidebar-link').forEach(l=>l.classList.remove('active'));
  // Sync bottom nav
  document.querySelectorAll('.bnav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===pageId));
  // Exit animation on current active page
  const curPage=document.querySelector('.page.active');
  if(curPage&&curPage.id!==pageId){ curPage.classList.add('page-exit'); setTimeout(()=>{ curPage.classList.remove('page-exit'); curPage.classList.remove('active'); },200); }
  else if(curPage) { curPage.classList.remove('active'); }
  else { document.querySelectorAll('.page').forEach(p=>p.classList.remove('active')); }
  const lnk=document.querySelector(`.sidebar-link[data-page="${pageId}"]`);
  if(lnk) lnk.classList.add('active');
  setTimeout(()=>{
    const pg=document.getElementById(pageId);
    if(pg) pg.classList.add('active');
    if(pageId==='dashboard'){initMap();refreshMapSize();}
  },curPage&&curPage.id!==pageId?180:0);
  // Update topbar title via dedicated span (prevents text-node duplication)
  const titleSpan = document.getElementById('topbar-page-title');
  if(titleSpan){
    const rawTitle = pageTitles[pageId] || pageId;
    /* Try the static i18n dictionary first (instant, no network), then the
       machine-translation cache, then fall back to English. Previously only
       the caches were consulted, so any page whose title had never been
       through the DOM translator stayed in English forever. */
    const i18nKeyByPage = {
      dashboard:'dashboard', analysis:'analysis', recommendations:'recommendations',
      'crop-lens':'crop_lens', 'pest-patrol':'pest_patrol',
      'market-trends':'market_trends', account:'account', admin:'admin_console'
    };
    const k = i18nKeyByPage[pageId];
    const dict = (typeof translations!=='undefined' && translations[currentLanguage]) || null;
    titleSpan.textContent =
      (k && dict && dict[k]) ||
      (k && typeof activeTranslations!=='undefined' && activeTranslations[k]) ||
      domTextMap[rawTitle] || activeTranslations[rawTitle] || rawTitle;
    titleSpan.setAttribute('data-tlang', currentLanguage);
  }
  if(pageId==='market-trends'){
    setTimeout(()=>{ updatePriceCards(); updatePriceTrendChart(); updateMarketShareChart(); renderMSPTable(); },200);
    if(!window._marketFetched){ window._marketFetched=true; setTimeout(()=>{ refreshLiveMarketPrices(); fetchMSPUpdates(); },400); }
  }
}

/* ── LEAFLET MAP ── */
function setMapStatus(state,message){
  const status=document.getElementById('map-status');
  if(!status)return;
  status.hidden=state==='ready';
  status.dataset.state=state;
  document.getElementById('map-status-message').textContent=message||'';
  document.getElementById('retry-map').hidden=state!=='error';
}

function refreshMapSize(){
  if(!map)return;
  clearTimeout(_mapResizeTimer);
  _mapResizeTimer=setTimeout(()=>{if(map)map.invalidateSize({pan:false,debounceMoveend:true});},50);
}

function retryFarmMap(){
  if(map){
    _mapTileLoaded=false;_mapTileErrors=0;
    setMapStatus('loading','Reloading the map…');
    baseMapLayer?.redraw();refreshMapSize();
  }else initMap();
}

async function initMap(){
  if(map){refreshMapSize();return map;}
  if(_mapInitPromise)return _mapInitPromise;
  setMapStatus('loading','Loading the map…');
  _mapInitPromise=(async()=>{
    await ensureLeaflet();
    if(map)return map;
    if(document.getElementById('app').style.display!=='block'||!document.getElementById('dashboard').classList.contains('active'))return;
    const container=document.getElementById('map');container.replaceChildren();
    map=L.map(container,{zoomControl:true,attributionControl:true}).setView([currentLocation.lat,currentLocation.lng],10);
    baseMapLayer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
      attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:19
    });
    baseMapLayer.on('tileload',()=>{_mapTileLoaded=true;_mapTileErrors=0;setMapStatus('ready');});
    baseMapLayer.on('tileerror',()=>{
      if(++_mapTileErrors>=3&&!_mapTileLoaded)setMapStatus('error','Map tiles could not load. Check your connection and retry.');
    });
    baseMapLayer.addTo(map);
    setTimeout(()=>{if(!_mapTileLoaded)setMapStatus('error','The map is taking longer than expected. Check your connection and retry.');},12000);
    const greenIcon=L.divIcon({className:'',html:'<div class="farm-map-pin"></div>',iconSize:[32,32],iconAnchor:[16,32],popupAnchor:[0,-36]});
    leafletMarker=L.marker([currentLocation.lat,currentLocation.lng],{icon:greenIcon,draggable:true}).addTo(map);
    leafletMarker.on('dragend',event=>{
      const position=event.target.getLatLng();currentLocation={lat:position.lat,lng:position.lng};
      reverseGeocode(position.lat,position.lng);
    });
    map.on('click',event=>{
      currentLocation={lat:event.latlng.lat,lng:event.latlng.lng};leafletMarker.setLatLng(event.latlng);
      reverseGeocode(event.latlng.lat,event.latlng.lng);
    });
    if(typeof ResizeObserver!=='undefined'){
      _mapResizeObserver=new ResizeObserver(refreshMapSize);_mapResizeObserver.observe(container);
    }
    refreshMapSize();
    reverseGeocode(currentLocation.lat,currentLocation.lng);
    addRainViewerLayer();
    return map;
  })().catch(()=>{
    if(map){map.remove();map=null;leafletMarker=null;baseMapLayer=null;}
    setMapStatus('error','The map library could not load. Check your connection and retry. You can still search for a location above.');
  }).finally(()=>{_mapInitPromise=null;});
  return _mapInitPromise;
}

window.addEventListener('resize',refreshMapSize);
window.addEventListener('online',()=>{
  if(document.getElementById('app').style.display==='block'&&document.getElementById('dashboard').classList.contains('active'))retryFarmMap();
});

async function reverseGeocode(lat,lng){
  document.getElementById('latitude').textContent=lat.toFixed(5);
  document.getElementById('longitude').textContent=lng.toFixed(5);
  document.getElementById('address').textContent='Locating…';
  try{
    const res=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
    const data=await res.json();
    const addr=data.display_name||'Unknown location';
    const short=addr.split(',').slice(0,3).join(', ');
    document.getElementById('address').textContent=short;
    currentAddress=short;
    generateFarmData(lat,lng,short);
  }catch(err){
    document.getElementById('address').textContent='Location found';
    currentAddress='Unknown';
    generateFarmData(lat,lng,'Unknown');
  }
}

async function searchLocation(){
  const q=document.getElementById('location-search-input').value.trim();
  if(!q){showToast('Enter a location to search',true);return;}
  try{
    showToast('Searching…');
    const res=await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=1`);
    const data=await res.json();
    if(data&&data.length>0){
      const {lat,lon,display_name}=data[0];
      const lt=parseFloat(lat),lg=parseFloat(lon);
      currentLocation={lat:lt,lng:lg};
      if(map) map.setView([lt,lg],12);
      if(leafletMarker) leafletMarker.setLatLng([lt,lg]);
      const short=display_name.split(',').slice(0,3).join(', ');
      document.getElementById('latitude').textContent=lt.toFixed(5);
      document.getElementById('longitude').textContent=lg.toFixed(5);
      document.getElementById('address').textContent=short;
      currentAddress=short;
      generateFarmData(lt,lg,short);
      showToast('Location found: '+short);
    }else{
      showToast('Location not found. Try a different name.',true);
    }
  }catch(e){showToast('Search failed. Check your connection.',true);}
}

function getCurrentLocation(){
  if(!navigator.geolocation){showToast('Geolocation not supported',true);return;}
  showToast('Getting your location…');
  navigator.geolocation.getCurrentPosition(
    pos=>{
      const lt=pos.coords.latitude,lg=pos.coords.longitude;
      currentLocation={lat:lt,lng:lg};
      if(map) map.setView([lt,lg],13);
      if(leafletMarker) leafletMarker.setLatLng([lt,lg]);
      reverseGeocode(lt,lg);
      showToast('Location detected!');
    },
    ()=>showToast('Unable to access location. Please allow permission.',true)
  );
}

async function fetchNASAData(){
  if(!consume('fetch')) return;
  showToast('Fetching satellite & climate data…');
  const btn=document.getElementById('fetch-nasa-data');
  btn.innerHTML='<span class="spinner"></span> Fetching…';
  btn.disabled=true;
  try{
    const lat=currentLocation.lat, lng=currentLocation.lng;
    // Request a 30-day climate baseline from Open-Meteo.
    const today=new Date();
    const d30=new Date(today); d30.setDate(d30.getDate()-30);
    const fmt=d=>d.toISOString().slice(0,10);
    const archiveURL=`https://archive-api.open-meteo.com/v1/archive?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&start_date=${fmt(d30)}&end_date=${fmt(today)}&daily=temperature_2m_mean,precipitation_sum,wind_speed_10m_max,et0_fao_evapotranspiration&timezone=auto`;
    const [archiveRes, forecastRes]=await Promise.all([
      fetch(archiveURL,{signal:AbortSignal.timeout(12000)}),
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&hourly=soil_moisture_0_to_1cm,soil_moisture_1_to_3cm,soil_moisture_3_to_9cm,soil_temperature_0cm&timezone=auto&forecast_days=1`,{signal:AbortSignal.timeout(10000)})
    ]);
    let climateData={}, soilData={};
    if(archiveRes.ok){
      const ad=await archiveRes.json();
      const daily=ad.daily||{};
      const avg=arr=>(arr||[]).filter(v=>v!=null).reduce((a,b)=>a+b,0)/((arr||[]).filter(v=>v!=null).length||1);
      climateData={
        temperature: Math.round(avg(daily.temperature_2m_mean)*10)/10,
        precipitation: Math.round(avg(daily.precipitation_sum)*10)/10,
        windSpeed: Math.round(avg(daily.wind_speed_10m_max)*10)/10,
        evapotranspiration: Math.round(avg(daily.et0_fao_evapotranspiration)*10)/10
      };
    }
    if(forecastRes.ok){
      const fd=await forecastRes.json();
      const h=fd.hourly||{};
      const sm0=h.soil_moisture_0_to_1cm?.[0], sm3=h.soil_moisture_1_to_3cm?.[0], sm9=h.soil_moisture_3_to_9cm?.[0];
      const avgSM=(([sm0,sm3,sm9].filter(v=>v!=null).reduce((a,b)=>a+b,0))/[sm0,sm3,sm9].filter(v=>v!=null).length)||null;
      soilData={ soilMoisture: avgSM, soilTemp: h.soil_temperature_0cm?.[0] };
    }
    // Apply available climate and soil-moisture values.
    if(currentFarmData && currentFarmData.soil){
      if(climateData.temperature) currentFarmData.air.temperature=climateData.temperature;
      if(climateData.windSpeed) currentFarmData.air.windSpeed=climateData.windSpeed;
      if(soilData.soilMoisture!=null){
        const smPct=Math.round(soilData.soilMoisture*100);
        currentFarmData.soil.moisture=Math.min(100,Math.max(0,smPct));
      }
      // Derive NDVI proxy from soil moisture + precipitation
      if(soilData.soilMoisture!=null&&climateData.precipitation!=null){
        const precFactor=Math.min(1,climateData.precipitation/5);
        const ndvi=Math.round(Math.min(0.95,Math.max(0.05,0.15+(soilData.soilMoisture*0.7)+(precFactor*0.15)))*100)/100;
        currentFarmData.ndvi.ndvi=ndvi;
        currentFarmData.ndvi.vegetationHealth=ndvi>0.7?'Excellent':ndvi>0.5?'Good':ndvi>0.3?'Moderate':'Low';
      }
      nasaPowerData={...climateData,...soilData};
      updateFarmDisplayValues();
      if(soilPieChart) updateSoilChart();
      if(windChart) updateWindChart();
      if(satelliteChart) updateSatChart();
      updateCarousel();
    }
    const src=climateData.temperature?'Open-Meteo Archive (30-day)':'Local model';
    showToast('Satellite data updated — '+src);
  }catch(err){
    console.warn('Satellite fetch error:',err);
    showToast('Using local climate model for this region');
  }finally{
    btn.innerHTML='<i class="fas fa-satellite"></i> <span>Fetch Data</span>';
    btn.disabled=false;
  }
}

/* ── UPDATE DISPLAY ONLY (no re-generate) ── */
function updateFarmDisplayValues(){
  if(!currentFarmData||!currentFarmData.soil) return;
  const fd=currentFarmData;
  document.getElementById('ndvi-value').textContent=fd.ndvi.ndvi;
  document.getElementById('soil-moisture').textContent=fd.soil.moisture+'%';
  document.getElementById('soil-ph').textContent=fd.soil.ph+' pH';
  document.getElementById('soil-moisture-analysis').textContent=fd.soil.moisture+'%';
  document.getElementById('soil-organic').textContent=fd.soil.organicMatter+'%';
  const n=fd.soil.nitrogen, om=fd.soil.organicMatter;
  const nutrientScore=(n/80)*0.6+(om/5)*0.4;
  document.getElementById('soil-nutrients').textContent=nutrientScore>=0.75?'High':nutrientScore>=0.45?'Medium':'Low';
  document.getElementById('water-ph').textContent=fd.water.ph+' pH';
  document.getElementById('water-tds').textContent=fd.water.tds+' ppm';
  document.getElementById('water-nitrates').textContent=fd.water.nitrates+' mg/L';
  document.getElementById('water-quality').textContent=fd.water.quality;
  document.getElementById('air-aqi').textContent=fd.air.aqi+' AQI';
  document.getElementById('air-co2').textContent=fd.air.co2+' ppm';
  document.getElementById('air-humidity').textContent=fd.air.humidity+'%';
  document.getElementById('air-temperature').textContent=fd.air.temperature+'°C';
  document.getElementById('satellite-ndvi').textContent=fd.ndvi.ndvi;
  document.getElementById('satellite-moisture').textContent=(fd.soil.moisture/100).toFixed(2);
  document.getElementById('satellite-temp').textContent=fd.air.temperature+'°C';
  document.getElementById('satellite-health').textContent=fd.ndvi.vegetationHealth;
  // Farmer-friendly stat card status text
  const sm=fd.soil.moisture;
  const soilText=sm<20?'Needs Water — Dry':sm<35?'Low Moisture':sm<60?'Good Moisture':'High Moisture';
  const elSoil=document.getElementById('soil-status-text'); if(elSoil) elSoil.textContent=soilText;
  const wq=fd.water.quality;
  const waterText='Estimated profile · '+wq;
  const elWater=document.getElementById('water-status-text'); if(elWater) elWater.textContent=waterText;
  const aqi=fd.air.aqi;
  const airText=aqi<50?'Very Clean Air':aqi<100?'Good Air':aqi<150?'Moderate':aqi<200?'Unhealthy':'Very Unhealthy';
  const elAir=document.getElementById('air-status-text'); if(elAir) elAir.textContent=airText;
  // Progress bars
  document.getElementById('soil-progress').style.width=Math.min(100,Math.round(sm*1.4))+'%';
  document.getElementById('water-progress').style.width=(wq==='Good'?85:wq==='Fair'?60:35)+'%';
  document.getElementById('air-progress').style.width=Math.max(10,100-Math.round(aqi/5))+'%';
  refreshWorkspace();
}

/* ── OPEN-METEO REAL WEATHER ── */
async function fetchOpenMeteoWeather(lat,lng){
  try{
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code,surface_pressure&hourly=soil_moisture_0_to_1cm&timezone=auto&forecast_days=1`;
    const res=await fetch(url);
    if(!res.ok) throw new Error('Open-Meteo error');
    const d=await res.json();
    const c=d.current;
    if(c){
      // Update live weather card
      const wxCard=document.getElementById('weather-card');
      wxCard.style.display='block';
      document.getElementById('wx-temp').textContent=(c.temperature_2m??'—')+'°C';
      document.getElementById('wx-hum').textContent=(c.relative_humidity_2m??'—')+'%';
      document.getElementById('wx-wind').textContent=(c.wind_speed_10m??'—')+' km/h';
      document.getElementById('wx-rain').textContent=(c.precipitation??0)+' mm';
      document.getElementById('wx-desc').textContent=weatherCodeToDesc(c.weather_code||0);
      // Get soil moisture from hourly (first hour)
      const smHourly=d.hourly?.soil_moisture_0_to_1cm?.[0];
      document.getElementById('wx-soil').textContent=smHourly!=null?Math.round(smHourly*100)+'%':'—';
      // Update farm data with real weather values
      if(currentFarmData && currentFarmData.air){
        currentFarmData.air.temperature=Math.round(c.temperature_2m*10)/10;
        currentFarmData.air.humidity=c.relative_humidity_2m;
        currentFarmData.air.windSpeed=Math.round(c.wind_speed_10m*10)/10;
        if(smHourly!=null) currentFarmData.soil.moisture=Math.round(smHourly*100);
        currentFarmData.air.precipitation=c.precipitation;
        updateFarmDisplayValues();
        if(windChart) updateWindChart();
        updateCarousel();
      }
      document.getElementById('radar-toggle-btn').style.display='block';
    }
  }catch(err){ console.warn('Open-Meteo failed:',err); }
}

function weatherCodeToDesc(code){
  if(code===0) return 'Clear sky';
  if(code<=3) return 'Partly cloudy';
  if(code<=49) return 'Foggy';
  if(code<=59) return 'Drizzle';
  if(code<=69) return 'Rain';
  if(code<=79) return 'Snow';
  if(code<=82) return 'Rain showers';
  if(code<=86) return 'Snow showers';
  if(code<=99) return 'Thunderstorm';
  return 'Unknown';
}

/* ── RAINVIEWER RADAR LAYER ── */
let radarLayer=null, radarVisible=false;
async function addRainViewerLayer(){
  try{
    const res=await fetch('https://api.rainviewer.com/public/weather-maps.json');
    const data=await res.json();
    const frames=data.radar?.past;
    if(!frames||!frames.length) return;
    const latest=frames[frames.length-1];
    radarLayer=L.tileLayer(`https://tilecache.rainviewer.com${latest.path}/512/{z}/{x}/{y}/4/1_1.png`,{
      tileSize:512, zoomOffset:-1, opacity:0.45,
      attribution:'Weather: <a href="https://www.rainviewer.com">RainViewer</a>'
    });
  }catch(e){ console.warn('RainViewer unavailable:',e); }
}

function toggleRadarLayer(){
  const btn=document.getElementById('radar-toggle-btn');
  if(!radarLayer){ showToast('Radar layer loading…'); addRainViewerLayer().then(()=>{ if(radarLayer){ radarLayer.addTo(map); radarVisible=true; btn.innerHTML='<i class="fas fa-broadcast-tower"></i> Hide Radar'; } }); return; }
  if(radarVisible){ map.removeLayer(radarLayer); radarVisible=false; btn.innerHTML='<i class="fas fa-broadcast-tower"></i> Show Precipitation Radar'; }
  else{ radarLayer.addTo(map); radarVisible=true; btn.innerHTML='<i class="fas fa-broadcast-tower"></i> Hide Radar'; }
}

function saveLocation(){
  if(!currentFarmData.region){showToast('No data to save yet',true);return;}
  const saved=JSON.parse(localStorage.getItem('savedLocations')||'[]');
  saved.push({location:currentLocation,address:currentAddress,data:currentFarmData,timestamp:new Date().toISOString()});
  localStorage.setItem('savedLocations',JSON.stringify(saved));
  showToast('Location saved');
}

function generateFarmData(lat,lng,addr){
  if(addr&&addr!=='Unknown') currentAddress=addr;
  currentFarmData=locGen.generateLocationData(lat,lng,addr);
  updateFarmDisplayValues();
  document.getElementById('analysis-location-text').textContent='Regional estimates for '+currentFarmData.region+' · '+currentFarmData.zoneName;
  // Charts
  if(soilPieChart) updateSoilChart();
  if(waterBarChart) updateWaterChart();
  if(windChart) updateWindChart();
  if(satelliteChart) updateSatChart();
  // Recommendations
  updateCarousel();
  // Map popup
  if(leafletMarker){
    const popup=document.createElement('div');
    popup.textContent=currentFarmData.region+' · Estimated pH: '+currentFarmData.soil.ph+' · Estimated NDVI: '+currentFarmData.ndvi.ndvi;
    leafletMarker.bindPopup(popup).openPopup();
  }
  // Fetch real weather in background
  fetchOpenMeteoWeather(lat,lng);
}

/* ── CHARTS ── */
function initCharts(){
  if(typeof Chart==='undefined'||soilPieChart) return;
  const clr=(v)=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();

  soilPieChart=new Chart(document.getElementById('soilPieChart'),{
    type:'pie',
    data:{labels:['Organic Matter','Minerals','Water','Air'],
          datasets:[{data:[],backgroundColor:['#8b5e3c','#c49a6c','#48cae4','#52b788'],borderWidth:0}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}}}
  });

  waterBarChart=new Chart(document.getElementById('waterBarChart'),{
    type:'bar',
    data:{labels:['pH','TDS (×10)','Nitrates (×100)','Hardness (×0.1)'],
          datasets:[{label:'Water Quality',data:[],backgroundColor:'#48cae4',borderRadius:6}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}
  });

  windChart=new Chart(document.getElementById('windChart'),{
    type:'radar',
    data:{labels:['Temperature','Humidity','CO₂','AQI','Wind Speed','Pressure'],
          datasets:[{label:'Air Quality',data:[],backgroundColor:'rgba(82,183,136,0.15)',borderColor:'#52b788',pointBackgroundColor:'#52b788',pointRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{ticks:{backdropColor:'transparent'}}}}
  });

  satelliteChart=new Chart(document.getElementById('satelliteChart'),{
    type:'line',
    data:{labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
          datasets:[{label:'Estimated NDVI',data:[],borderColor:'#40916c',backgroundColor:'rgba(64,145,108,0.1)',tension:0.4,fill:true,pointRadius:3}]},
    options:{responsive:true,maintainAspectRatio:false,scales:{y:{min:0,max:1}},plugins:{legend:{display:false}}}
  });

  priceTrendChart=new Chart(document.getElementById('priceTrendChart'),{
    type:'line',
    data:{labels:[],datasets:[{label:'Price (₹/kg)',data:[],borderColor:'#e9771a',backgroundColor:'rgba(233,119,26,0.08)',tension:0.4,fill:true,pointRadius:3}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}}}
  });

  marketShareChart=new Chart(document.getElementById('marketShareChart'),{
    type:'doughnut',
    data:{labels:[],datasets:[{data:[],backgroundColor:['#40916c','#52b788','#48cae4','#8b5e3c','#c49a6c','#e9771a','#74c69d'],borderWidth:0}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}}}
  });

  updateSoilChart();updateWaterChart();updateWindChart();updateSatChart();
  updateChartPresentation();
  updatePriceCards();updatePriceTrendChart();updateMarketShareChart();
}

function updateSoilChart(){
  if(!soilPieChart||!currentFarmData.soil) return;
  const {organicMatter,moisture}=currentFarmData.soil;
  soilPieChart.data.datasets[0].data=[organicMatter,100-organicMatter-moisture-12.8,moisture,12.8];
  soilPieChart.update();
}
function updateWaterChart(){
  if(!waterBarChart||!currentFarmData.water) return;
  const {ph,tds,nitrates}=currentFarmData.water;
  waterBarChart.data.datasets[0].data=[ph,tds/10,nitrates*100,12];
  waterBarChart.update();
}
function updateWindChart(){
  if(!windChart||!currentFarmData.air) return;
  const {temperature,humidity,co2,aqi,windSpeed}=currentFarmData.air;
  const pressure = currentFarmData.air.pressure || 1013;
  windChart.data.datasets[0].data=[temperature,humidity,co2,aqi,windSpeed||3.5,pressure];
  windChart.update();
}
function updateSatChart(){
  if(!satelliteChart||!currentFarmData.ndvi) return;
  const base=currentFarmData.ndvi.ndvi;
  const zone=currentFarmData.zone||'temperate';
  // Seasonal NDVI curve per climate zone (monthly multipliers Jan-Dec)
  const zoneCurves={
    fertile_plains:[0.55,0.58,0.65,0.78,0.88,0.82,0.72,0.70,0.75,0.82,0.72,0.60],
    tropical:      [0.78,0.76,0.80,0.84,0.88,0.90,0.89,0.87,0.85,0.83,0.80,0.78],
    sub_tropical:  [0.60,0.62,0.68,0.76,0.85,0.88,0.86,0.84,0.80,0.74,0.66,0.61],
    arid_desert:   [0.25,0.22,0.20,0.18,0.15,0.12,0.13,0.14,0.18,0.22,0.24,0.26],
    coastal_arid:  [0.30,0.28,0.26,0.24,0.20,0.18,0.19,0.20,0.24,0.28,0.30,0.31],
    mediterranean: [0.60,0.62,0.70,0.80,0.85,0.72,0.55,0.52,0.60,0.70,0.65,0.60],
    temperate:     [0.45,0.48,0.58,0.70,0.80,0.85,0.84,0.82,0.76,0.65,0.52,0.46],
  };
  const curve=zoneCurves[zone]||zoneCurves.temperate;
  const curMonth=new Date().getMonth();
  // Scale the entire curve so current month aligns with actual simulated NDVI
  const scale=base/(curve[curMonth]||0.7);
  const monthlyData=curve.map(v=>Math.min(1,Math.max(0,Math.round(v*scale*100)/100)));
  satelliteChart.data.datasets[0].data=monthlyData;
  satelliteChart.update();
}

/* ── CROP RANKINGS RENDERER — PODIUM ── */
function updateCarousel(){
  const container=document.getElementById('crop-rankings');
  if(!currentFarmData.crops||!currentFarmData.crops.length){
    container.innerHTML=`<div class="crop-rank-empty"><i class="fas fa-seedling"></i><h3>Set your location</h3><p>Tap "My Location" or search for your farm to get personalised crop recommendations.</p></div>`;
    return;
  }
  const crops=currentFarmData.crops;
  const medalClasses=['gold','silver','bronze'];
  const medalEmoji=['🥇','🥈','🥉'];

  function makeImg(crop){
    return crop.img?`<img src="${crop.img}" alt="${crop.name}">`:`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(82,183,136,0.15),rgba(72,202,228,0.1));font-size:28px"><i class="fas ${crop.icon||'fa-seedling'}" style="color:var(--green-500)"></i></div>`;
  }
  function podiumCard(crop,i){
    return `<div class="podium-card ${medalClasses[i]}" onclick="openFarmSim('${String(crop.name).replace(/'/g,"\\'")}')">
      <div class="rank-badge">${i+1}</div>
      <div class="crop-img">${makeImg(crop)}</div>
      <div class="crop-rank-name">${crop.name}</div>
      <div class="match-pct">${crop.match}% match</div>
      <div class="crop-rank-reason">${crop.reason}</div><span class="crop-sim-cta">Explore costs &amp; returns</span>
      <div class="crop-rank-details">
        <div style="display:flex;flex-wrap:wrap;gap:6px 12px">
          <span><i class="fas fa-cloud-sun" style="color:var(--sky);margin-right:4px"></i>${currentFarmData.zoneName}</span>
          <span><i class="fas fa-thermometer-half" style="color:var(--saffron);margin-right:4px"></i>${currentFarmData.air.temperature}°C</span>
          <span><i class="fas fa-tint" style="color:var(--sky);margin-right:4px"></i>${currentFarmData.soil.moisture}%</span>
        </div>
        ${crop.type?`<div style="margin-top:8px"><span style="background:rgba(82,183,136,0.1);color:var(--green-600);padding:3px 10px;border-radius:12px;font-size:10px;font-weight:600;text-transform:uppercase">${crop.type}</span>${crop.maturity?` · <span style="color:var(--text-light);font-size:11px">~${crop.maturity}d</span>`:''}</div>`:''}
      </div>
    </div>`;
  }

  // Build podium section with visual base
  let podiumHtml='<div class="podium-section"><div class="podium-stage">';
  // Order: silver(left), gold(center), bronze(right) — CSS order handles positioning
  if(crops[1]) podiumHtml+=podiumCard(crops[1],1);
  if(crops[0]) podiumHtml+=podiumCard(crops[0],0);
  if(crops[2]) podiumHtml+=podiumCard(crops[2],2);
  podiumHtml+='</div>';
  // Visual podium base blocks
  podiumHtml+='<div class="podium-base">';
  podiumHtml+='<div class="podium-block p2">2nd</div>';
  podiumHtml+='<div class="podium-block p1">1st</div>';
  podiumHtml+='<div class="podium-block p3">3rd</div>';
  podiumHtml+='</div><div class="podium-floor"></div></div>';

  // Build others BELOW podium as a grid
  const others=crops.slice(3);
  let othersHtml='';
  if(others.length){
    othersHtml='<div class="others-column"><h4 data-i18n="other_matches">Other Matches</h4><div class="others-grid">';
    others.forEach((crop,i)=>{
      const idx=i+4;
      othersHtml+=`<div class="other-crop-card" style="animation-delay:${0.2+i*0.1}s" onclick="openFarmSim('${String(crop.name).replace(/'/g,"\\'")}')">
        <div class="other-rank">${idx}</div>
        <div class="other-img">${makeImg(crop)}</div>
        <div class="other-info">
          <h5>${crop.name}</h5>
          <span>${crop.match}% <span data-i18n="match_label">Match</span></span>
        </div>
      </div>`;
    });
    othersHtml+='</div></div>';
  }

  container.innerHTML=podiumHtml+othersHtml;
  retranslate(container);
}

/* CropLens chat context */
function buildFarmContext(){
  const fd=currentFarmData;
  if(!fd||!fd.soil) return 'No farm data available yet. Ask the user to select a location on the map first.';
  const wxPart=fd.air.precipitation!=null?`\n- Precipitation: ${fd.air.precipitation} mm`:'';
  return `Regional estimates for ${fd.region} (${fd.zoneName}). Soil chemistry, water quality, AQI, CO₂ and vegetation are modeled, not measurements. Weather and moisture may be updated from Open-Meteo. Explain these limits when relevant:

- Soil pH: ${fd.soil.ph} | Organic Matter: ${fd.soil.organicMatter}% | Moisture: ${fd.soil.moisture}% | Nitrogen: ${fd.soil.nitrogen} mg/kg | Type: ${fd.soil.type}
- Water: pH ${fd.water.ph} | TDS ${fd.water.tds} ppm | Nitrates ${fd.water.nitrates} mg/L | Quality: ${fd.water.quality}
- Air: ${fd.air.temperature}°C | Humidity ${fd.air.humidity}% | AQI ${fd.air.aqi} | CO₂ ${fd.air.co2} ppm | Wind ${fd.air.windSpeed} m/s${wxPart}
- NDVI: ${fd.ndvi.ndvi} | Vegetation Health: ${fd.ndvi.vegetationHealth}
- Top crop recommendations: ${fd.crops&&fd.crops.length?fd.crops.slice(0,3).map(c=>`${c.name} (${c.match}% match)`).join(', '):'Run location analysis first'}`;
}

/* CropLens uses the Sarvam server endpoint; the API key stays on the server. */
let _cropLensSending=false;
let _cropLensController=null;

async function sendAIMessage(){
  const input=document.getElementById('chat-input');
  const message=input.value.trim();
  if(!message||_cropLensSending)return;
  if(message.length>2000){showToast('Please keep the question under 2,000 characters.',true);return;}
  if(!consume('croplens'))return;
  const box=document.getElementById('chat-messages');
  const userMessage=document.createElement('div');
  userMessage.className='message user-message';userMessage.textContent=message;
  box.appendChild(userMessage);input.value='';
  const typing=document.createElement('div');typing.className='message ai-message';typing.id='typing-indicator';
  typing.textContent='CropLens is thinking…';typing.setAttribute('role','status');box.appendChild(typing);
  box.scrollTop=box.scrollHeight;
  _cropLensSending=true;
  const sendButton=document.getElementById('send-btn');sendButton.disabled=true;
  const controller=new AbortController();_cropLensController=controller;
  const timeout=setTimeout(()=>controller.abort(),30000);
  try{
    const lang=document.getElementById('croplens-lang')?.value||'en';
    const response=await fetch('/api/chat',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({message,context:buildFarmContext(),language:LANGUAGES[lang]?.name||'English'}),
      signal:controller.signal
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok||typeof data.reply!=='string'||!data.reply.trim()){
      throw new Error(data.message||'Sarvam is unavailable right now.');
    }
    typing.remove();
    const answer=document.createElement('div');answer.className='message ai-message';answer.textContent=data.reply;
    box.appendChild(answer);
    const provider=document.getElementById('chat-provider-label');if(provider)provider.textContent='SARVAM AI';
  }catch(error){
    typing.remove();
    if(controller.signal.reason==='chat-cleared')return;
    const answer=document.createElement('div');answer.className='message ai-message';
    const status=error.name==='AbortError'?'Sarvam took too long to respond.':error.message;
    answer.textContent=status+'\n\nLocal farming guide: '+genLocalResponse(message);
    box.appendChild(answer);
    const provider=document.getElementById('chat-provider-label');if(provider)provider.textContent='LOCAL GUIDE';
  }finally{
    clearTimeout(timeout);_cropLensSending=false;_cropLensController=null;sendButton.disabled=false;
    box.scrollTop=box.scrollHeight;
  }
}

async function sendAIMessage_retry(msg,box){
  // Legacy stub — kept for compatibility
  const am=document.createElement('div'); am.className='message ai-message'; am.textContent=genLocalResponse(msg);
  box.appendChild(am); box.scrollTop=box.scrollHeight;
}

function genLocalResponse(msg){
  const m=msg.toLowerCase(); const fd=currentFarmData;
  if(!fd||!fd.soil) return "Please set your farm location first — click 'My Location' or search the map. Then I can use the regional estimates for your selected location.";
  if(m.includes('soil')||m.includes('ph')||m.includes('nutrient')||m.includes('मिट्टी')||m.includes('ਮਿੱਟੀ')) return `Your soil pH is ${fd.soil.ph} (${fd.soil.ph<6.5?'slightly acidic':'within optimal range'}) with ${fd.soil.organicMatter}% organic matter. Moisture is ${fd.soil.moisture}% — ${fd.soil.moisture<30?'below optimal, irrigation recommended':'adequate'}. Nitrogen: ${fd.soil.nitrogen} mg/kg.`;
  if(m.includes('water')||m.includes('irrigation')||m.includes('moisture')||m.includes('ਪਾਣੀ')||m.includes('पानी')) return `Water quality: ${fd.water.quality} — pH ${fd.water.ph}, TDS ${fd.water.tds} ppm. Soil moisture is ${fd.soil.moisture}%. ${fd.soil.moisture<25?'Irrigation urgently needed.':fd.soil.moisture<35?'Light irrigation recommended.':'Moisture levels are good.'}`;
  if(m.includes('crop')||m.includes('plant')||m.includes('grow')||m.includes('ਫਸਲ')||m.includes('फसल')){
    if(fd.crops&&fd.crops.length) return `For ${fd.region} (${fd.zoneName}), your top crop is ${fd.crops[0].name} at ${fd.crops[0].match}% compatibility. Also consider: ${fd.crops.slice(1,3).map(c=>c.name).join(', ')}. Basis: pH ${fd.soil.ph}, ${fd.air.temperature}°C, ${fd.soil.moisture}% moisture.`;
    return 'Fetch satellite data first to get crop recommendations for your location.';
  }
  if(m.includes('weather')||m.includes('temperature')||m.includes('climate')||m.includes('ਮੌਸਮ')||m.includes('मौसम')) return `${fd.region} conditions: ${fd.air.temperature}°C, ${fd.air.humidity}% humidity, AQI ${fd.air.aqi}, wind ${fd.air.windSpeed} m/s. NDVI ${fd.ndvi.ndvi} indicates ${fd.ndvi.vegetationHealth.toLowerCase()} vegetation cover.`;
  if(m.includes('pest')||m.includes('disease')||m.includes('insect')||m.includes('ਕੀਟ')||m.includes('कीट')) return `Pest risk in ${fd.region}: ${fd.air.temperature>28&&fd.air.humidity>70?'HIGH — hot humid conditions strongly favour aphids, whiteflies, fungal disease':'MODERATE — monitor weekly'}. Use the Pest Patrol tool with a crop photo for precise AI diagnosis.`;
  if(m.includes('fertilizer')||m.includes('खाद')||m.includes('ਖਾਦ')||m.includes('nitrogen')) return `With ${fd.soil.organicMatter}% organic matter and ${fd.soil.nitrogen} mg/kg nitrogen: ${fd.soil.organicMatter<2.5?'Add 4-6 tonnes FYM/ha + urea 50kg/ha.':fd.soil.nitrogen<30?'Apply 30kg N/ha split dose.':'Organic levels good — minimal supplementation needed.'} Consult your local KVK for soil-test-based fertilizer schedules.`;
  if(m.includes('rabi')||m.includes('kharif')||m.includes('zaid')) return `Rabi (Oct-Mar): Wheat, Mustard, Chickpea, Barley — ideal for your ${fd.zoneName} climate with ${fd.air.temperature}°C temps. Kharif (Jun-Sep): Rice, Maize, Cotton, Soybean. Your soil pH ${fd.soil.ph} suits both seasons.`;
  if(m.includes('price')||m.includes('market')||m.includes('bhav')||m.includes('ਭਾਅ')||m.includes('भाव')) return 'Check the Market Prices page for live Agmarknet-sourced wholesale rates. Prices refresh automatically with seasonal adjustments.';
  return `I can advise on: soil health (pH ${fd.soil.ph}), crop selection, irrigation (moisture ${fd.soil.moisture}%), pest control, fertilizers, and market prices for ${fd.region}. What would you like to know?`;
}

function saveHFToken(){
  // Legacy function — now tokens are set directly in code
  showToast('Token management: edit ROBOFLOW_API_KEY / HF_PLANT_KEY in index.html directly');
}

// Logo is hardcoded via images/logo.png — falls back to seedling icon if not found
function loadSavedLogo(){ /* Logo loaded via img src in HTML */ }

/* ══════════════════════════════════════
   LIVE MARKET DATA — Agmarknet / data.gov.in
══════════════════════════════════════ */
/* ─────────────────────────────────────
   LIVE MARKET PRICES
   Uses data.gov.in Agmarknet API (registration-based key below).
   Replace AGMARK_API_KEY with your free key from data.gov.in
   If key is missing, a realistic seasonally-adjusted model is used.
   ───────────────────────────────────── */
const AGMARK_API_KEY = '579b464db66ec23bdd00000112e16530575d42fb4dfe48ef42b367f0'; // <── REPLACE with key from data.gov.in (free)
const AGMARK_RESOURCE = '9ef84268-d588-465a-a308-a864a43d0070';

// Realistic base wholesale prices (Rs/kg) — 2025-26 Agmarknet averages with seasonal adjustment
const MARKET_BASE_PRICES = {
  'Tomatoes':  { base: 35, seasonIdx: [0.7,0.7,0.8,1.1,1.5,2.2,2.8,2.1,1.4,1.0,0.8,0.7] },
  'Potatoes':  { base: 24, seasonIdx: [1.2,1.1,1.0,0.9,0.8,0.7,0.7,0.8,0.9,1.1,1.2,1.3] },
  'Onions':    { base: 32, seasonIdx: [1.1,1.0,0.9,0.8,0.7,0.7,0.8,1.0,1.2,1.3,1.2,1.1] },
  'Carrots':   { base: 42, seasonIdx: [0.9,0.9,1.0,1.0,0.8,0.7,0.7,0.8,1.0,1.1,1.1,1.0] },
  'Bell Peppers': { base: 65, seasonIdx: [0.9,0.8,0.9,1.0,1.3,1.7,2.0,1.6,1.2,1.0,0.9,0.9] },
  'Cabbage':   { base: 22, seasonIdx: [1.1,1.0,0.9,0.8,0.7,0.7,0.8,0.9,1.0,1.1,1.2,1.2] },
  'Cauliflower':{ base: 38, seasonIdx: [1.2,1.1,1.0,0.8,0.7,0.7,0.8,0.9,1.0,1.1,1.3,1.3] },
  'Spinach':   { base: 48, seasonIdx: [1.2,1.1,1.0,0.9,0.8,0.7,0.7,0.8,0.9,1.0,1.1,1.2] },
};

function deterministicHash(str){
  let hash=0;
  for(let i=0;i<str.length;i++){hash=((hash<<5)-hash)+str.charCodeAt(i);hash|=0;}
  return hash;
}
function getSeasonalPrice(vegName){
  const now = new Date();
  const month = now.getMonth();
  const entry = MARKET_BASE_PRICES[vegName];
  if(!entry) return null;
  // Deterministic daily noise based on date + vegName (no more random on refresh)
  const dayKey = vegName + '-' + now.getFullYear() + '-' + now.getMonth() + '-' + now.getDate();
  const hash = deterministicHash(dayKey);
  const noise = ((hash % 1000) / 1000 - 0.5) * entry.base * 0.12; // ±6% but stable per day
  return Math.max(5, Math.round((entry.base * entry.seasonIdx[month] + noise) * 10) / 10);
}

async function fetchLiveMarketPrice(vegName){
  if(!AGMARK_API_KEY || AGMARK_API_KEY === 'YOUR_DATAGOV_KEY_HERE') return null;
  const commodityMap = {
    'Tomatoes':'Tomato','Potatoes':'Potato','Onions':'Onion','Carrots':'Carrot',
    'Bell Peppers':'Capsicum','Cabbage':'Cabbage','Cauliflower':'Cauliflower','Spinach':'Spinach'
  };
  const commodity = commodityMap[vegName] || vegName;
  try{
    const url = `https://api.data.gov.in/resource/${AGMARK_RESOURCE}?api-key=${AGMARK_API_KEY}&format=json&filters%5Bcommodity%5D=${encodeURIComponent(commodity)}&filters%5Bstate%5D=Punjab&limit=5`;
    const res = await fetch(url, {signal: AbortSignal.timeout(6000)});
    if(!res.ok) throw new Error('Agmarknet HTTP ' + res.status);
    const data = await res.json();
    const records = data.records || [];
    if(records.length){
      const prices = records.map(r=>parseFloat(r.modal_price||r.min_price||0)).filter(p=>p>0);
      if(prices.length){ const avg = prices.reduce((a,b)=>a+b,0)/prices.length; return Math.round(avg/100*10)/10; }
    }
  }catch(e){ console.warn('Agmarknet fetch failed:', e.message); }
  return null;
}

async function refreshLiveMarketPrices(){
  /* Don't burn Agmarknet quota fetching prices a locked user cannot see */
  if(typeof featureAllowed === 'function' && !featureAllowed('market')) return;
  showToast('Updating market prices…');
  document.getElementById('market-live-status').textContent='Updating…';
  let liveCount=0;
  for(const v of marketAPI.vegetables){
    const livePrice = await fetchLiveMarketPrice(v.name);
    if(livePrice !== null && livePrice > 0){
      const prev = v.currentPrice;
      v.currentPrice = livePrice;
      v.change = Math.round((livePrice-prev)/prev*100*10)/10;
      v.isLive = true;
      liveCount++;
    } else {
      // Use seasonally-adjusted price as realistic fallback
      const seasonal = getSeasonalPrice(v.name);
      if(seasonal){
        const prev = v.currentPrice;
        v.currentPrice = seasonal;
        v.change = Math.round((seasonal-prev)/prev*100*10)/10;
        v.isLive = false; // mark as estimated
      }
    }
  }
  const statusEl = document.getElementById('market-live-status');
  if(liveCount > 0){
    statusEl.textContent = liveCount + ' live (Agmarknet)';
    showToast(liveCount + ' live Agmarknet prices loaded');
  } else {
    statusEl.textContent = 'Seasonal estimates · live feed unavailable';
    showToast('Live prices are unavailable. Showing seasonal estimates.');
  }
  updatePriceCards();
  if(selectedVegetable) updatePriceTrendChart();
}

/* ══════════════════════════════════════
   REAL PEST / DISEASE DETECTION via HF
══════════════════════════════════════ */
const PLANT_DISEASE_DB={
  'Apple___Apple_scab':{name:'Apple Scab',sci:'Venturia inaequalis',sev:'high',desc:'Fungal disease causing dark, scaly lesions on leaves and fruit.',treatments:['Remove and destroy infected leaves','Apply copper-based fungicide every 7-10 days','Prune for better air circulation','Use disease-resistant apple varieties in future','Maintain orchard hygiene — rake fallen leaves']},
  'Corn_(maize)___Common_rust_':{name:'Corn Common Rust',sci:'Puccinia sorghi',sev:'medium',desc:'Pustules on leaves reduce photosynthesis and yield.',treatments:['Apply triazole fungicide at first sign','Plant rust-resistant maize hybrids','Scout fields weekly during humid weather','Avoid excess nitrogen fertilizer','Early planting reduces exposure']},
  'Corn_(maize)___Northern_Leaf_Blight':{name:'Northern Leaf Blight',sci:'Exserohilum turcicum',sev:'high',desc:'Cigar-shaped grey-green lesions on maize leaves causing significant yield loss.',treatments:['Apply propiconazole or azoxystrobin fungicide','Use resistant hybrid varieties','Practice crop rotation with non-host crops','Remove crop debris after harvest','Scout and treat before tasselling']},
  'Potato___Early_blight':{name:'Early Blight',sci:'Alternaria solani',sev:'high',desc:'Brown concentric rings on leaves, severe defoliation reduces tuber yield.',treatments:['Apply chlorothalonil or mancozeb every 7-10 days','Remove infected leaves immediately','Ensure adequate potassium nutrition','Avoid overhead irrigation — use drip','Destroy crop debris after harvest']},
  'Potato___Late_blight':{name:'Late Blight',sci:'Phytophthora infestans',sev:'high',desc:'Rapidly spreading water-soaked lesions — can destroy crop in days under wet conditions.',treatments:['Apply metalaxyl + mancozeb immediately','Remove and destroy infected plants','Avoid irrigating in the evening','Use certified disease-free seed tubers','Apply preventive fungicide in humid weather']},
  'Tomato___Early_blight':{name:'Tomato Early Blight',sci:'Alternaria solani',sev:'high',desc:'Dark brown spots with concentric rings on older leaves, causing defoliation.',treatments:['Remove affected lower leaves immediately','Apply copper oxychloride or mancozeb fungicide','Stake plants for better air movement','Mulch to prevent soil splash','Rotate with non-solanaceous crops next season']},
  'Tomato___Late_blight':{name:'Tomato Late Blight',sci:'Phytophthora infestans',sev:'high',desc:'Water-soaked grey-brown lesions on leaves and stems, rapid spread in cool wet weather.',treatments:['Apply metalaxyl-based fungicide immediately','Remove and bag infected plant material','Avoid watering at night','Improve drainage in field','Use resistant tomato varieties']},
  'Tomato___Leaf_Mold':{name:'Tomato Leaf Mold',sci:'Passalora fulva',sev:'medium',desc:'Pale green to yellow patches on upper leaf surface with olive mould below.',treatments:['Improve greenhouse ventilation','Reduce humidity below 85%','Apply copper fungicide preventively','Remove affected leaves','Use mold-resistant varieties']},
  'Tomato___Septoria_leaf_spot':{name:'Septoria Leaf Spot',sci:'Septoria lycopersici',sev:'medium',desc:'Small circular spots with dark borders and white centres on lower leaves.',treatments:['Remove infected leaves at first sign','Apply chlorothalonil fungicide','Avoid working in field when wet','Stake plants for air circulation','Practice 2-year crop rotation']},
  'Tomato___Spider_mites Two-spotted_spider_mite':{name:'Spider Mites',sci:'Tetranychus urticae',sev:'medium',desc:'Microscopic mites causing stippled bronzed leaves and fine webbing in hot dry weather.',treatments:['Spray water forcefully on leaf undersides','Apply abamectin miticide in hot weather','Increase humidity around plants','Release predatory mite Phytoseiulus persimilis','Avoid broad-spectrum insecticides']},
  'Tomato___Target_Spot':{name:'Target Spot',sci:'Corynespora cassiicola',sev:'medium',desc:'Brown spots with concentric rings, yellow halos on tomato leaves and fruit.',treatments:['Apply tebuconazole or azoxystrobin fungicide','Remove infected plant debris','Ensure plant spacing for air flow','Avoid overhead irrigation','Rotate crops annually']},
  'Tomato___Tomato_Yellow_Leaf_Curl_Virus':{name:'Yellow Leaf Curl Virus',sci:'TYLCV (Begomovirus)',sev:'high',desc:'Virus transmitted by whiteflies causing leaf curl, yellowing and severe yield loss.',treatments:['Control whitefly population immediately with imidacloprid','Install insect-proof netting in nursery','Remove infected plants to prevent spread','Use virus-resistant tomato varieties','Yellow sticky traps for whitefly monitoring']},
  'Tomato___Tomato_mosaic_virus':{name:'Mosaic Virus',sci:'ToMV',sev:'high',desc:'Mottled yellow-green leaves, reduced fruit set, spread by contact and insects.',treatments:['Remove and destroy all infected plants','Disinfect tools with 10% bleach solution','Control aphid vectors with neem oil','Wash hands before handling healthy plants','Use certified mosaic-resistant seed']},
  'Tomato___Bacterial_spot':{name:'Bacterial Spot',sci:'Xanthomonas vesicatoria',sev:'high',desc:'Water-soaked spots on leaves and fruit, causing defoliation and fruit blemishes.',treatments:['Apply copper bactericide at first sign','Avoid overhead irrigation','Use disease-free transplants only','Rotate with non-solanaceous crops','Remove and destroy infected debris']},
  'Grape___Black_rot':{name:'Grape Black Rot',sci:'Guignardia bidwellii',sev:'high',desc:'Brown lesions on leaves, fruit shrivels to hard black mummies.',treatments:['Apply myclobutanil or copper fungicide','Remove mummified berries','Prune for canopy aeration','Apply fungicide at bud break preventively','Practice good vineyard sanitation']},
  'Squash___Powdery_mildew':{name:'Powdery Mildew',sci:'Podosphaera xanthii',sev:'medium',desc:'White powdery coating on leaves reducing photosynthesis in cucurbits.',treatments:['Apply potassium bicarbonate or sulphur spray','Remove heavily infected leaves','Ensure good air circulation','Avoid excessive nitrogen fertilisation','Use resistant varieties where available']},
  'Cherry_(including_sour)___Powdery_mildew':{name:'Cherry Powdery Mildew',sci:'Podosphaera clandestina',sev:'medium',desc:'White powder on young shoots and leaves, causing distortion.',treatments:['Apply sulphur or myclobutanil fungicide','Prune infected shoots','Improve air flow through canopy','Apply neem oil as organic option','Avoid excessive nitrogen']},
  'Strawberry___Leaf_scorch':{name:'Strawberry Leaf Scorch',sci:'Diplocarpon earlianum',sev:'low',desc:'Small purple spots with grey centres on strawberry leaves.',treatments:['Apply copper or captan fungicide','Remove infected leaves','Avoid overhead watering','Ensure plant spacing','Rotate planting beds every 3 years']},
  'Pepper,_bell___Bacterial_spot':{name:'Bacterial Leaf Spot',sci:'Xanthomonas campestris',sev:'high',desc:'Water-soaked lesions on pepper leaves and fruit, reducing yield.',treatments:['Apply copper hydroxide bactericide','Use disease-free transplants','Avoid working in wet conditions','Rotate with non-pepper crops','Remove crop debris after harvest']},
  'Apple___Black_rot':{name:'Apple Black Rot',sci:'Botryosphaeria obtusa',sev:'high',desc:'Brown rotten lesions on fruit and cankers on branches.',treatments:['Remove mummified fruit and dead wood','Apply captan or thiophanate-methyl','Prune canker-infected branches','Maintain tree vigour with proper fertilisation','Apply dormant copper spray in winter']},
  'Orange___Haunglongbing_(Citrus_greening)':{name:'Citrus Greening (HLB)',sci:'Candidatus Liberibacter asiaticus',sev:'high',desc:'Yellowing asymmetric leaves, bitter misshapen fruit — no cure, spread by psyllid.',treatments:['Remove and destroy infected trees immediately','Control Asian citrus psyllid with imidacloprid','Plant certified disease-free nursery stock','Quarantine infected orchards','Report to local horticulture department']},
};

function mapDiseaseLabel(label){
  if(!label) return null;
  const lc = label.toLowerCase();
  // Direct match against PLANT_DISEASE_DB
  if(PLANT_DISEASE_DB[label]) return PLANT_DISEASE_DB[label];
  // Partial match against PLANT_DISEASE_DB
  for(const [key,val] of Object.entries(PLANT_DISEASE_DB)){
    if(lc.includes(key.split('___')[1]?.split('_')[0]?.toLowerCase()||'NOMATCH')) return val;
  }
  // ── Match against PEST_DB (your Roboflow model labels like spider_mites, aphids, whiteflies etc.) ──
  const normalised = lc.replace(/_/g,' ').replace(/-/g,' ');
  const pestMatch = PEST_DB.find(p => {
    const pn = p.name.toLowerCase();
    return normalised.includes(pn) || pn.includes(normalised) || pn.replace(/ /g,'') === normalised.replace(/ /g,'');
  });
  if(pestMatch){
    return {name:pestMatch.name, sci:pestMatch.scientific, sev:pestMatch.severity, desc:pestMatch.desc, treatments:pestMatch.treatments};
  }
  // Healthy check
  if(lc.includes('healthy')) return null;
  // Generic fallback — show the raw label cleanly
  return {
    name: label.replace(/___/g,' — ').replace(/_/g,' '),
    sci:'Roboflow AI Detection', sev:'medium',
    desc:'Your Roboflow model detected this condition with high confidence. Manual field inspection is recommended to confirm.',
    treatments:['Isolate and monitor affected plants closely','Consult your local KVK or agricultural extension officer','Take close-up photos from multiple angles for confirmation','Apply appropriate treatment once confirmed by an expert','Submit a plant sample to the nearest agricultural lab']
  };
}

/* ── VOICE ── */
let recognition=null;
function initVoice(){
  if(!('webkitSpeechRecognition' in window)&&!('SpeechRecognition' in window)) return;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  recognition=new SR();recognition.continuous=false;recognition.interimResults=false;
  recognition.lang='en-IN';
  recognition.onresult=e=>{
    document.getElementById('chat-input').value=e.results[0][0].transcript;
    document.getElementById('voice-btn').classList.remove('active');
  };
  recognition.onend=()=>document.getElementById('voice-btn').classList.remove('active');
}
function toggleVoice(){
  if(!recognition){showToast('Voice not supported on this browser',true);return;}
  if(document.getElementById('voice-btn').classList.contains('active')){recognition.stop();}
  else{recognition.start();document.getElementById('voice-btn').classList.add('active');}
}

/* ── MARKET ── */
function updatePriceCards(){
  marketAPI.vegetables.forEach(v=>{if(!v.isLive) v.currentPrice=getSeasonalPrice(v.name)||v.currentPrice;});
  const grid=document.getElementById('price-cards');
  grid.innerHTML='';
  marketAPI.vegetables.forEach(v=>{
    const div=document.createElement('div');
    div.className='price-card'+(v.name===selectedVegetable?' active':'');
    div.innerHTML=`<div class="price-icon"><i class="fas ${v.icon}"></i></div><div class="price-veg">${v.name}</div><div style="display:flex;align-items:center;justify-content:center;gap:4px">${v.isLive?'<span class="price-live-dot" style="width:5px;height:5px"></span>':''}</div><div class="price-amount">&#8377;${v.currentPrice}/${v.unit}</div><div class="price-source">${v.isLive?'Agmarknet · Punjab':'Seasonal estimate'}</div>`;
    div.addEventListener('click',()=>selectVegetable(v.name));
    grid.appendChild(div);
  });
}
function selectVegetable(name){
  selectedVegetable=name;
  document.getElementById('selected-vegetable').textContent=name;
  document.querySelectorAll('.price-card').forEach(c=>{
    c.classList.toggle('active',c.querySelector('.price-veg').textContent===name);
  });
  updatePriceTrendChart();
}
function updatePriceTrendChart(){
  if(!priceTrendChart) return;
  const hist=marketAPI.getPriceHistory(selectedVegetable,currentTimeframe);
  priceTrendChart.data.labels=hist.map(h=>{
    const d=new Date(h.date);
    return currentTimeframe==='1M'?`Wk${Math.ceil(d.getDate()/7)}`:d.toLocaleDateString('en-IN',{month:'short',day:'numeric'});
  });
  priceTrendChart.data.datasets[0].data=hist.map(h=>h.price);
  priceTrendChart.data.datasets[0].label=`${selectedVegetable} (₹/kg)`;
  priceTrendChart.update();
}
function updateMarketShareChart(){
  if(!marketShareChart) return;
  const ms=marketAPI.getMarketShare();
  marketShareChart.data.labels=ms.map(m=>m.veg);
  marketShareChart.data.datasets[0].data=ms.map(m=>m.share);
  marketShareChart.update();
}
function changeTimeframe(tf){
  currentTimeframe=tf;
  document.querySelectorAll('.tf-btn').forEach(b=>b.classList.toggle('active',b.dataset.timeframe===tf));
  updatePriceTrendChart();
}

/* ══════════════════════════════════════
   PEST PATROL
══════════════════════════════════════ */
const PEST_DB = [
  {name:'Aphids',scientific:'Aphididae',icon:'fa-bug',severity:'high',crops:['wheat','rice','vegetables','fruits'],desc:'Tiny soft-bodied insects that cluster on stems and leaves, sucking plant sap. Cause yellowing, curling leaves, and transmit plant viruses. Common in warm weather.',treatments:['Spray neem oil solution (5ml/L) on affected areas every 3 days','Apply insecticidal soap spray to both sides of leaves','Introduce ladybugs or lacewings as natural predators','Remove heavily infested plant parts immediately','For severe cases: spray imidacloprid (0.5ml/L) as a last resort']},
  {name:'Whiteflies',scientific:'Aleyrodidae',icon:'fa-mosquito',severity:'high',crops:['tomato','cotton','cassava','ornamentals'],desc:'Small white-winged insects that fly up in clouds when disturbed. Feed on leaf undersides and excrete honeydew, causing sooty mould and stunted growth.',treatments:['Install yellow sticky traps around the field','Spray pyrethrin or neem oil in the evening when insects are less active','Use reflective mulch to deter adults from landing','Introduce Encarsia formosa parasitic wasps','Apply spinosad-based organic insecticide if infestation is heavy']},
  {name:'Spider Mites',scientific:'Tetranychidae',icon:'fa-spider',severity:'medium',crops:['maize','beans','strawberry','ornamentals'],desc:'Microscopic mites (not insects) that cause stippled, bronzed leaves and fine webbing. Thrive in hot, dry conditions and can destroy crops in days.',treatments:['Increase humidity around plants with overhead irrigation','Spray water forcefully on leaf undersides to dislodge mites','Apply miticide (spiromesifen) in hot dry weather','Use predatory mite Phytoseiulus persimilis for biological control','Avoid broad-spectrum pesticides that kill natural enemies']},
  {name:'Caterpillars',scientific:'Lepidoptera larvae',icon:'fa-bug',severity:'high',crops:['cabbage','tomato','maize','cotton','legumes'],desc:'Larvae of moths and butterflies that chew through leaves, stems, and fruit. Can strip a plant bare overnight. Identification varies by species.',treatments:['Hand-pick larvae early morning and destroy them','Apply Bacillus thuringiensis (Bt) spray — safe biological control','Use pheromone traps to monitor adult moth populations','Spray spinosad or chlorantraniliprole for heavy infestations','Install bird perches to encourage natural predation']},
  {name:'Thrips',scientific:'Thysanoptera',icon:'fa-virus',severity:'medium',crops:['onion','cotton','chilli','grape'],desc:'Tiny slender insects that rasp plant tissue and suck cell contents, leaving silvery streaks. Also vectors of tospoviruses (TSWV) in many crops.',treatments:['Remove and destroy heavily infested leaves','Apply blue sticky traps at plant height to monitor populations','Spray spinosad or fipronil at 7-day intervals','Use reflective silver mulch to deter thrips from landing','Avoid over-fertilising with nitrogen — this attracts thrips']},
  {name:'Leaf Miners',scientific:'Agromyzidae',icon:'fa-leaf',severity:'low',crops:['spinach','tomato','pea','onion'],desc:'Fly larvae that tunnel inside leaves leaving characteristic winding white trails. Heavy infestations reduce photosynthesis and fruit quality.',treatments:['Remove and destroy mined leaves below infestation threshold','Apply spinosad spray targeting young larvae','Use yellow sticky traps to catch adult flies','Encourage parasitic wasps Diglyphus isaea — avoid broad pesticides','Crop rotation breaks the life cycle effectively']},
  {name:'Stem Borers',scientific:'Sesamia/Chilo spp.',icon:'fa-bug',severity:'high',crops:['maize','sugarcane','sorghum','rice'],desc:'Caterpillars that bore into stems causing "dead heart" in young plants and "white ear" in maturing crops. A top yield constraint in South Asian cereal farming.',treatments:['Apply carbofuran 3G (10 kg/ha) in whorl stage of maize','Release Trichogramma egg parasitoids at 1 lakh/ha every 10 days','Remove and destroy dead hearts immediately on detection','Use pheromone traps to time insecticide applications accurately','Avoid late planting which increases borer pressure']},
  {name:'Root Aphids',scientific:'Pemphigus spp.',icon:'fa-bug',severity:'medium',crops:['lettuce','carrot','beans','ornamentals'],desc:'Soil-dwelling aphids that feed on roots, causing sudden wilting in otherwise healthy-looking plants. Often go undetected until severe damage occurs.',treatments:['Water plants thoroughly — root aphids dislike saturated soil','Apply beneficial nematodes (Steinernema feltiae) to soil','Use diatomaceous earth worked into top 5cm of soil','Drench affected soil with insecticidal soap solution','Practice crop rotation with non-host plants for 2 seasons']},
  {name:'Cutworms',scientific:'Agrotis spp.',icon:'fa-bug',severity:'high',crops:['tomato','maize','cabbage','potato','tobacco'],desc:'Nocturnal caterpillars that cut seedlings at the soil surface, causing sudden collapse. Most damaging in spring and early summer on transplanted crops.',treatments:['Place cardboard collars around seedling stems at planting','Apply Bacillus thuringiensis (Bt) to soil surface at dusk','Sprinkle diatomaceous earth in a ring around each plant','Drench soil with lambda-cyhalothrin in severe outbreaks','Till soil before planting to expose and kill pupae']},
  {name:'Mealybugs',scientific:'Pseudococcidae',icon:'fa-bacterium',severity:'medium',crops:['cotton','grapes','coffee','cassava','ornamentals'],desc:'White waxy-covered insects found in leaf axils and on stems. Produce honeydew leading to sooty mould. Ants often protect them from natural enemies.',treatments:['Dab individual colonies with cotton soaked in isopropyl alcohol','Spray neem oil (10ml/L) + dish soap solution every 5 days','Control ant populations to remove mealybug protection','Apply systemic insecticide imidacloprid as soil drench','Introduce predatory beetles Cryptolaemus montrouzieri']},
  {name:'Scale Insects',scientific:'Coccidae',icon:'fa-bug',severity:'medium',crops:['citrus','mango','coffee','ornamental trees'],desc:'Armored or soft-bodied insects that attach permanently to stems and leaves. Hard to spot individually; look for yellowish leaves and honeydew.',treatments:['Prune and destroy heavily infested branches','Apply horticultural oil spray to smother all life stages','Use neem oil drench on young trees during crawler stage','Introduce parasitic wasps Aphytis spp. for biological control','Avoid excessive nitrogen fertiliser that promotes tender growth']},
  {name:'Grasshoppers',scientific:'Acrididae',icon:'fa-virus',severity:'high',crops:['maize','sorghum','millet','vegetables','pasture'],desc:'Highly mobile chewing insects that consume all above-ground plant parts. Migratory species (locusts) can devastate entire regions.',treatments:['Apply Metarhizium anisopliae biopesticide early morning','Spray carbaryl or lambda-cyhalothrin during morning feeding','Use kaolin clay barrier spray on foliage','Install physical barriers for small plots and nurseries','Report suspected locust swarms to local agricultural department immediately']},
  {name:'Aphid-borne Viruses',scientific:'Multiple families',icon:'fa-triangle-exclamation',severity:'high',crops:['potato','tomato','cucumber','pepper','barley'],desc:'Many plant viruses are spread by aphid feeding. Symptoms include mosaic patterns, yellowing, leaf curl, and stunted growth. Viral infections have no cure.',treatments:['Control aphid vectors immediately with insecticides','Remove and destroy all infected plants to prevent spread','Use certified virus-free planting material for next season','Apply reflective mulch to deter aphid landings','Plant resistant varieties where available']},
  {name:'Root Knot Nematodes',scientific:'Meloidogyne spp.',icon:'🪱',severity:'high',crops:['tomato','brinjal','okra','carrot','potato'],desc:'Microscopic roundworms in soil that cause characteristic galls (knots) on roots. Severely reduce water and nutrient uptake, stunting plants.',treatments:['Apply Carbofuran 3G (1 kg active/ha) at transplanting','Incorporate neem cake (250 kg/ha) into soil before planting','Practice summer deep ploughing to expose eggs to sunlight','Grow marigold as trap crop — destroys nematode larvae','Use resistant rootstocks where grafting technology is available']},
  {name:'Powdery Mildew',scientific:'Erysiphaceae',icon:'fa-circle-radiation',severity:'medium',crops:['wheat','grapes','cucurbits','roses'],desc:'Fungal disease (not a pest) appearing as white powdery patches on leaves and stems. Thrives in warm days with cool nights and high humidity.',treatments:['Spray potassium bicarbonate solution (1 tsp/L) every 7 days','Apply neem oil (5ml/L) + baking soda spray preventively','Remove infected leaves and dispose away from field','Spray sulfur-based fungicide at first sign of infection','Improve air circulation by spacing plants adequately']},
  {name:'Downy Mildew',scientific:'Peronosporaceae',icon:'fa-circle-radiation',severity:'high',crops:['cucumber','spinach','onion','grape','basil'],desc:'Water mould (oomycete) causing yellow patches on upper leaf surfaces and grey-purple mould on undersides. Spreads rapidly in wet conditions.',treatments:['Avoid overhead irrigation — use drip irrigation','Apply copper-based fungicide (Bordeaux mixture) preventively','Remove infected plants and all debris from the field','Spray mancozeb or metalaxyl at 7-day intervals in wet weather','Plant resistant varieties in disease-prone seasons']},
  {name:'Early Blight',scientific:'Alternaria solani',icon:'fa-leaf',severity:'medium',crops:['tomato','potato','brinjal'],desc:'Fungal disease causing dark brown spots with concentric rings on older leaves. Moves up the plant. Worsened by alternating wet and dry conditions.',treatments:['Remove and destroy lower infected leaves at first sign','Apply mancozeb or chlorothalonil spray every 7-14 days','Ensure adequate potassium nutrition to boost resistance','Mulch around plants to prevent soil splash of spores','Use certified disease-free seed and resistant varieties']},
  {name:'Bacterial Leaf Blight',scientific:'Xanthomonas oryzae',icon:'fa-bacterium',severity:'high',crops:['rice','wheat','cotton'],desc:'Water-soaked to yellowish lesions along leaf margins that turn straw-coloured. Water-borne spread through stomata and wounds. Major rice yield constraint.',treatments:['Use certified resistant varieties (IR 64, Pusa Basmati 1121)','Avoid flood irrigation after heading stage','Apply copper oxychloride 0.3% at first symptom appearance','Ensure proper field drainage — avoid waterlogging','Seed treatment with streptomycin + tetracycline before sowing']},
  {name:'Fusarium Wilt',scientific:'Fusarium oxysporum',icon:'fa-leaf',severity:'high',crops:['tomato','banana','watermelon','cotton','chickpea'],desc:'Soil-borne fungal pathogen that blocks vascular tissue, causing one-sided wilting then full plant death. Remains in soil for 20+ years.',treatments:['Remove and burn wilted plants immediately — do not compost','Apply Trichoderma viride (2 kg/ha) as biocontrol at planting','Drench soil with carbendazim 0.1% around affected plants','Solarise soil with clear polythene for 4-6 weeks before planting','Use resistant rootstocks for grafting susceptible varieties']},
  {name:'Bollworms',scientific:'Helicoverpa armigera',icon:'fa-bug',severity:'high',crops:['cotton','tomato','maize','chickpea','sorghum'],desc:'One of the world\'s most damaging crop pests. Larvae bore into bolls, fruits, and pods. Develops pesticide resistance rapidly. Causes major economic losses.',treatments:['Release Trichogramma chilonis egg parasitoids (1.5 lakh/ha)','Spray Bacillus thuringiensis (Bt) at egg-hatching stage','Use pheromone traps (5/ha) to monitor and mass-trap adults','Apply spinosad or emamectin benzoate on confirmed infestation','In Bt-cotton: monitor for resistance and rotate insecticide MoA']},
];

let pestHistory = JSON.parse(localStorage.getItem('pestHistory') || '[]');
let currentPestResult = null;
let pestImageData = null;

function initPestPatrol(){
  const dz = document.getElementById('pp-drop-zone');
  const fi = document.getElementById('pp-file-input');
  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('drag-over'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
  dz.addEventListener('drop', e => {
    e.preventDefault(); dz.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if(file && file.type.startsWith('image/')) loadPestImage(file);
  });
  fi.addEventListener('change', () => { if(fi.files[0]) loadPestImage(fi.files[0]); });
  renderPestHistory();
}

function loadPestImage(file){
  const reader = new FileReader();
  reader.onload = e => {
    pestImageData = e.target.result;
    document.getElementById('pp-preview').src = pestImageData;
    document.getElementById('pp-preview-wrap').style.display = 'block';
    document.getElementById('pp-placeholder').style.display = 'none';
    showToast('Image loaded — click Analyse Image');
  };
  reader.readAsDataURL(file);
}

/* ─────────────────────────────────────
   CNN PEST DETECTION — tries multiple approaches:
   1. Roboflow plant-disease CNN (requires your key)
   2. HF CNN image classifier (free, public models)
   3. Canvas-based image colour analysis (analyses actual image pixels)
   Colour analysis is a fallback, not a confirmed diagnosis.
   ───────────────────────────────────── */

// Multiple free HF plant-disease models (tried in order)
const HF_MODELS = [
  HF_PLANT_MODEL,
  'https://api-inference.huggingface.co/models/ozair23/mobilenet_v2_1.0_224-plant-disease-classification',
  'https://api-inference.huggingface.co/models/Diginsa/Plant-Disease-Detection-Project'
];

// Canvas-based image analysis — examines actual pixel colours
function analyzeImageColors(imgDataUrl){
  return new Promise((resolve)=>{
    const img = new Image();
    img.onload = ()=>{
      const canvas = document.createElement('canvas');
      const size = 128; // downsample for speed
      canvas.width = size; canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;
      let greenPx=0, brownPx=0, yellowPx=0, darkPx=0, whitePx=0, totalPx=0;
      for(let i=0; i<data.length; i+=4){
        const r=data[i], g=data[i+1], b=data[i+2];
        totalPx++;
        const max=Math.max(r,g,b), min=Math.min(r,g,b);
        // Green: g is dominant (widened to catch olive, lime, dark green shades)
        if(g>50 && g>r*1.05 && g>b*1.05) greenPx++;
        // Brown/reddish: r>g>b, brownish tones (widened range for real photos)
        else if(r>60 && r>g*0.85 && g>b*0.9 && r-b>15 && max-min<160) brownPx++;
        // Yellow: r and g both high, b lower (widened for pale/amber yellows)
        else if(r>90 && g>90 && b<130 && Math.abs(r-g)<80 && (r+g)/2>b*1.2) yellowPx++;
        // Dark spots: all channels low
        else if(r<70 && g<70 && b<70) darkPx++;
        // White/powdery: all channels high and close
        else if(r>180 && g>180 && b>180 && max-min<50) whitePx++;
      }
      resolve({
        greenPct: Math.round(greenPx/totalPx*100),
        brownPct: Math.round(brownPx/totalPx*100),
        yellowPct: Math.round(yellowPx/totalPx*100),
        darkPct: Math.round(darkPx/totalPx*100),
        whitePct: Math.round(whitePx/totalPx*100),
        totalPx
      });
    };
    img.onerror = ()=> resolve({greenPct:0,brownPct:0,yellowPct:0,darkPct:0,whitePct:0,totalPx:0});
    img.src = imgDataUrl;
  });
}

async function runPestDetection(){
  if(!pestImageData){ showToast('Please upload a crop image first', true); return; }
  if(!consume('pest')) return;
  document.getElementById('pp-idle-state').style.display='none';
  document.getElementById('pp-result-state').style.display='none';
  document.getElementById('pp-loading-state').style.display='block';
  document.getElementById('pp-status-badge').textContent='SCANNING';
  document.getElementById('pp-status-badge').style.cssText='font-size:10px;background:rgba(233,119,26,0.1);color:var(--saffron);border-color:rgba(233,119,26,0.2)';
  const scanBeam=document.getElementById('pp-scan-beam'); if(scanBeam) scanBeam.style.display='block';
  const msgs=['Loading CNN model…','Analysing leaf texture patterns…','Running disease classification…','Cross-referencing disease database…','Generating treatment plan…'];
  let mi=0;
  const lt=setInterval(()=>{ document.getElementById('pp-loading-text').textContent=msgs[Math.min(mi++,msgs.length-1)]; },900);

  // Convert base64 to blob (used by both APIs)
  const b64=pestImageData.split(',')[1];
  const bin=atob(b64);
  const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
  const blob=new Blob([bytes],{type:'image/jpeg'});

  let detected = false;

  // ── ATTEMPT 1: Roboflow Workflow (detect-and-classify) ──
  if(ROBOFLOW_API_KEY && ROBOFLOW_API_KEY !== 'YOUR_ROBOFLOW_KEY_HERE'){
    try{
      document.getElementById('pp-loading-text').textContent='Checking leaf patterns…';
      const res = await fetch(ROBOFLOW_MODEL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_key: ROBOFLOW_API_KEY,
          inputs: { image: { type: 'base64', value: b64 } }
        }),
        signal: AbortSignal.timeout(30000)
      });
      if(res.ok){
        const data = await res.json();
        clearInterval(lt);
        if(scanBeam) scanBeam.style.display='none';
        let label = '', confidence = 75;
        try {
          const out0 = (data.outputs || [])[0] || {};
          const detPreds = (out0.detection_predictions || {}).predictions || [];
          if(detPreds.length > 0){
            const top = detPreds.sort((a,b) => (b.confidence||0) - (a.confidence||0))[0];
            label = top.class || ''; confidence = Math.round((top.confidence || 0.75) * 100);
          }
          if(!label){
            const fp = (out0.predictions || {}).predictions || (Array.isArray(out0.predictions) ? out0.predictions : []);
            if(fp.length > 0){
              const top = fp.sort((a,b) => (b.confidence||0) - (a.confidence||0))[0];
              label = top.class || ''; confidence = Math.round((top.confidence||0.75)*100);
            }
          }
        } catch(pe){ console.warn('Roboflow parse error:', pe); }

        if(label){
          if(label.toLowerCase().includes('healthy')){ handleHealthyResult(confidence); detected = true; }
          else {
            const diseaseInfo = mapDiseaseLabel(label);
            if(diseaseInfo){
              showPestResult({name:diseaseInfo.name,scientific:diseaseInfo.sci,severity:diseaseInfo.sev,desc:diseaseInfo.desc,treatments:diseaseInfo.treatments,isDisease:true}, confidence, true);
            } else {
              const cleanLabel = label.replace(/___/g,' - ').replace(/_/g,' ');
              showPestResult({name:cleanLabel,scientific:'Roboflow AI Detection',severity:'medium',desc:'Roboflow detected: "'+cleanLabel+'" with '+confidence+'% confidence. Manual inspection recommended.',treatments:['Consult your local KVK or agricultural extension officer','Monitor the affected plant daily','Take close-up photos from multiple angles for confirmation'],isDisease:true}, confidence, true);
            }
            detected = true;
          }
        }
      }
    }catch(e){ console.warn('Roboflow failed:', e.message); }
  }

  // ── ATTEMPT 1.5: Roboflow Direct Model (soilscope/4) ──
  if(!detected && ROBOFLOW_API_KEY && ROBOFLOW_API_KEY !== 'YOUR_ROBOFLOW_KEY_HERE'){
    try{
      document.getElementById('pp-loading-text').textContent='Trying another leaf check…';
      const directRes = await fetch(ROBOFLOW_DIRECT_URL + '?api_key=' + ROBOFLOW_API_KEY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: b64,
        signal: AbortSignal.timeout(25000)
      });
      if(directRes.ok){
        const dData = await directRes.json();
        clearInterval(lt);
        if(scanBeam) scanBeam.style.display='none';
        const preds = dData.predictions || [];
        if(preds.length > 0){
          const top = preds.sort((a,b) => (b.confidence||0) - (a.confidence||0))[0];
          const label = top.class || '';
          const confidence = Math.round((top.confidence || 0.75) * 100);
          if(label){
            if(label.toLowerCase().includes('healthy')){ handleHealthyResult(confidence); detected = true; }
            else {
              const diseaseInfo = mapDiseaseLabel(label);
              if(diseaseInfo){
                showPestResult({name:diseaseInfo.name,scientific:diseaseInfo.sci,severity:diseaseInfo.sev,desc:diseaseInfo.desc,treatments:diseaseInfo.treatments,isDisease:true}, confidence, true);
              } else {
                const cleanLabel = label.replace(/___/g,' - ').replace(/_/g,' ');
                showPestResult({name:cleanLabel,scientific:'SoilScope AI Detection',severity:'medium',desc:'SoilScope model detected: "'+cleanLabel+'" with '+confidence+'% confidence. Manual inspection recommended.',treatments:['Consult your local KVK or agricultural extension officer','Monitor the affected plant daily','Take close-up photos from multiple angles for confirmation'],isDisease:true}, confidence, true);
              }
              detected = true;
            }
          }
        }
      }
    }catch(e){ console.warn('Roboflow direct model failed:', e.message); }
  }

  // ── ATTEMPT 2: Try multiple HF plant disease CNNs ──
  if(!detected){
    for(const modelUrl of HF_MODELS){
      if(detected) break;
      try{
        document.getElementById('pp-loading-text').textContent='Connecting to the leaf analysis service…';
        const hfHeaders = {'Content-Type':'application/octet-stream'};
        if(HF_PLANT_KEY && HF_PLANT_KEY !== 'YOUR_HF_TOKEN_HERE') hfHeaders['Authorization'] = 'Bearer ' + HF_PLANT_KEY;
        let res = await fetch(modelUrl,{ method:'POST', headers:hfHeaders, body:blob, signal:AbortSignal.timeout(20000) });
        // If model is cold-starting (503), wait and retry once
        if(res.status === 503){
          document.getElementById('pp-loading-text').textContent='The analysis service is starting. Please wait…';
          await new Promise(r=>setTimeout(r,15000));
          res = await fetch(modelUrl,{ method:'POST', headers:hfHeaders, body:blob, signal:AbortSignal.timeout(20000) });
        }
        if(res.ok){
          const data = await res.json();
          if(Array.isArray(data) && data.length > 0 && data[0].label){
            clearInterval(lt);
            if(scanBeam) scanBeam.style.display='none';
            handlePestResult(data);
            detected = true;
          }
        }
      }catch(e){ console.warn('HF model failed ('+modelUrl.split('/').pop()+'):', e.message); }
    }
  }

  // ── ATTEMPT 3: Canvas-based image colour analysis ──
  // This analyses the ACTUAL IMAGE — not random guessing
  if(!detected){
    clearInterval(lt);
    if(scanBeam) scanBeam.style.display='none';
    document.getElementById('pp-loading-text').textContent='Analysing image colour patterns…';

    try{
      const colors = await analyzeImageColors(pestImageData);
      const fd = currentFarmData || {};

      // Determine plant health from actual pixel analysis
      if(colors.greenPct > 35 && colors.brownPct < 8 && colors.yellowPct < 8 && colors.darkPct < 8){
        // Predominantly green = likely healthy
        handleHealthyResult(Math.min(85, 60 + colors.greenPct/3));
      } else {
        // Determine most likely issue based on actual image colours + climate context
        let diagnosis = null;
        let confidence = 0;
        let reason = '';

        if(colors.brownPct > 8 && colors.darkPct > 5){
          // Brown spots + dark areas = likely blight or rot
          const temp = fd.air?.temperature || 25;
          const hum = fd.air?.humidity || 60;
          if(hum > 70){
            diagnosis = PEST_DB.find(p=>p.name==='Downy Mildew') || PEST_DB.find(p=>p.name==='Early Blight');
            reason = `Image shows ${colors.brownPct}% brown and ${colors.darkPct}% dark patches. High humidity (${hum}%) in your area favours fungal disease.`;
          } else {
            diagnosis = PEST_DB.find(p=>p.name==='Early Blight');
            reason = `Image shows ${colors.brownPct}% brown lesions and ${colors.darkPct}% dark spots, consistent with blight symptoms.`;
          }
          confidence = Math.min(72, 40 + colors.brownPct);
        } else if(colors.yellowPct > 8){
          // Yellowing = nutrient deficiency, virus, or aphid damage
          diagnosis = PEST_DB.find(p=>p.name==='Aphids') || PEST_DB.find(p=>p.name==='Aphid-borne Viruses');
          reason = `Image shows ${colors.yellowPct}% yellowing. This can indicate nutrient deficiency, viral infection, or sap-sucking insect damage.`;
          confidence = Math.min(65, 35 + colors.yellowPct);
        } else if(colors.whitePct > 8){
          // White patches = powdery mildew or mealybugs
          diagnosis = PEST_DB.find(p=>p.name==='Powdery Mildew') || PEST_DB.find(p=>p.name==='Mealybugs');
          reason = `Image shows ${colors.whitePct}% white/powdery patches, consistent with fungal coating or insect residue.`;
          confidence = Math.min(68, 38 + colors.whitePct);
        } else if(colors.brownPct > 5){
          // Moderate browning
          diagnosis = PEST_DB.find(p=>p.name==='Spider Mites');
          reason = `Image shows ${colors.brownPct}% browning with ${colors.greenPct}% remaining green. Pattern suggests mite damage or environmental stress.`;
          confidence = Math.min(60, 35 + colors.brownPct);
        } else {
          // Smart climate-based fallback — use environmental data to make best guess
          const temp = fd.air?.temperature || 25;
          const hum = fd.air?.humidity || 60;
          if(hum > 65 && temp > 20){
            diagnosis = PEST_DB.find(p=>p.name==='Downy Mildew') || PEST_DB.find(p=>p.name==='Early Blight');
            reason = `Image shows mixed colour patterns (${colors.greenPct}% green, ${colors.brownPct}% brown, ${colors.yellowPct}% yellow). High humidity (${hum}%) and warm temperature (${temp}°C) in your area increase fungal disease risk.`;
          } else if(temp > 30){
            diagnosis = PEST_DB.find(p=>p.name==='Spider Mites') || PEST_DB.find(p=>p.name==='Whiteflies');
            reason = `Image shows mixed colour patterns. High temperature (${temp}°C) favours pest activity like mites and whiteflies.`;
          } else {
            diagnosis = PEST_DB.find(p=>p.name==='Nutrient Deficiency') || PEST_DB.find(p=>p.name==='Aphids');
            reason = `Image shows ${colors.greenPct}% green, ${colors.brownPct}% brown, ${colors.yellowPct}% yellow. Pattern may indicate early stress or nutrient issues.`;
          }
          confidence = Math.min(55, 30 + colors.brownPct + colors.yellowPct);
        }

        if(diagnosis){
          // Show result with honest labelling
          const pestObj = {
            name: diagnosis.name,
            scientific: diagnosis.scientific,
            severity: diagnosis.severity,
            desc: reason + ' ' + diagnosis.desc,
            treatments: diagnosis.treatments,
            isDisease: !!diagnosis.scientific
          };
          showPestResult(pestObj, confidence, false);
          // Override badge to show this is image-analysis, not AI CNN
          document.getElementById('pp-confidence-badge').textContent = confidence + '% CONFIDENCE · IMAGE ANALYSIS';
          document.getElementById('pp-status-badge').textContent = 'ESTIMATED';
          document.getElementById('pp-status-badge').style.cssText = 'font-size:10px;background:rgba(233,119,26,0.1);color:var(--saffron);border-color:rgba(233,119,26,0.2)';
        } else {
          // Truly inconclusive — be honest about it
          document.getElementById('pp-loading-state').style.display='none';
          document.getElementById('pp-result-state').style.display='block';
          document.getElementById('pp-pest-icon').innerHTML='<i class="fas fa-question-circle" style="color:var(--saffron)"></i>';
          document.getElementById('pp-pest-name').textContent='Inconclusive — Manual Check Needed';
          document.getElementById('pp-pest-scientific').textContent='Image analysis could not determine a clear diagnosis';
          document.getElementById('pp-pest-desc').textContent=reason + ' The image service could not confirm a diagnosis. Try another clear photo or ask your local agricultural extension officer.';
          document.getElementById('pp-severity-badge').textContent='UNKNOWN'; document.getElementById('pp-severity-badge').className='badge-pill';
          document.getElementById('pp-confidence-badge').textContent='LOW CONFIDENCE · IMAGE ANALYSIS';
          document.getElementById('pp-status-badge').textContent='INCONCLUSIVE';
          document.getElementById('pp-status-badge').style.cssText='font-size:10px;background:rgba(233,119,26,0.1);color:var(--saffron);border-color:rgba(233,119,26,0.2)';
          document.getElementById('pp-treatment-list').innerHTML='<div style="color:var(--saffron);font-size:13px;line-height:1.8"><i class="fas fa-info-circle" style="margin-right:6px"></i>No AI model was reachable. The image colour analysis was inconclusive.<br><i class="fas fa-arrow-right" style="margin-right:6px;margin-top:4px;display:inline-block"></i>Add your free Roboflow key for accurate CNN-based detection.<br><i class="fas fa-arrow-right" style="margin-right:6px;margin-top:4px;display:inline-block"></i>Or take the photo to your nearest KVK / agriculture office.</div>';
          showToast('Inconclusive — configure API key for accurate AI detection', true);
        }
      }
    }catch(e){
      console.warn('Image analysis error:', e);
      document.getElementById('pp-loading-state').style.display='none';
      document.getElementById('pp-idle-state').style.display='block';
      showToast('Image analysis failed. Please try again.', true);
    }
  }
}

function handleHealthyResult(confidence){
  document.getElementById('pp-loading-state').style.display='none';
  document.getElementById('pp-result-state').style.display='block';
  document.getElementById('pp-pest-icon').innerHTML='<i class="fas fa-check-circle" style="color:var(--green-500)"></i>';
  document.getElementById('pp-pest-name').textContent='No Disease Detected';
  document.getElementById('pp-pest-scientific').textContent='Plant appears healthy';
  document.getElementById('pp-pest-desc').textContent=`Plant appears healthy (${confidence}% confidence). Continue regular monitoring, maintain soil health, and practise integrated pest management as a preventive measure.`;
  const sevBadge=document.getElementById('pp-severity-badge');
  sevBadge.textContent='HEALTHY'; sevBadge.className='badge-pill';
  document.getElementById('pp-confidence-badge').textContent=confidence+'% CONFIDENCE · AI';
  document.getElementById('pp-status-badge').textContent='HEALTHY';
  document.getElementById('pp-status-badge').style.cssText='font-size:10px;background:rgba(82,183,136,0.1);color:var(--green-600);border-color:rgba(82,183,136,0.2)';
  document.getElementById('pp-treatment-list').innerHTML='<div style="color:var(--green-600);font-size:13px"><i class="fas fa-check" style="margin-right:6px"></i>Maintain current irrigation and fertilization.<br><i class="fas fa-check" style="margin-right:6px;margin-top:6px;display:inline-block"></i>Scout field weekly for early pest signs.<br><i class="fas fa-check" style="margin-right:6px;margin-top:6px;display:inline-block"></i>Apply neem oil spray preventively every 2 weeks.</div>';
  showToast('Plant appears healthy — '+confidence+'% confidence');
}

function handlePestResult(data){
  const scanBeam=document.getElementById('pp-scan-beam'); if(scanBeam) scanBeam.style.display='none';
  if(!Array.isArray(data)||!data.length){ throw new Error('No classification returned'); }
  // data = [{label:'Tomato___Early_blight', score:0.92}, ...]
  const top=data[0];
  const confidence=Math.round((top.score||0.7)*100);
  const label=top.label||'';
  // Check if healthy
  if(label.includes('healthy')){
    document.getElementById('pp-loading-state').style.display='none';
    document.getElementById('pp-result-state').style.display='block';
    document.getElementById('pp-pest-icon').innerHTML='<i class="fas fa-check-circle" style="color:var(--green-500)"></i>';
    document.getElementById('pp-pest-name').textContent='No Disease Detected';
    document.getElementById('pp-pest-scientific').textContent=label.split('___')[0]||'Plant';
    document.getElementById('pp-pest-desc').textContent=`The plant appears healthy (${confidence}% confidence). Continue regular monitoring and maintain good agronomic practices.`;
    const sevBadge=document.getElementById('pp-severity-badge');
    sevBadge.textContent='HEALTHY'; sevBadge.className='badge-pill';
    document.getElementById('pp-confidence-badge').textContent=confidence+'% CONFIDENCE';
    document.getElementById('pp-status-badge').textContent='HEALTHY';
    document.getElementById('pp-status-badge').style.cssText='font-size:10px;background:rgba(82,183,136,0.1);color:var(--green-600);border-color:rgba(82,183,136,0.2)';
    document.getElementById('pp-treatment-list').innerHTML='<div style="color:var(--green-600);font-size:13px"><i class="fas fa-check" style="margin-right:6px"></i>Maintain current irrigation and fertilization schedule.<br><i class="fas fa-check" style="margin-right:6px;margin-top:6px;display:inline-block"></i>Inspect weekly for early signs of stress.</div>';
    showToast('Plant appears healthy — '+confidence+'% confidence');
    return;
  }
  const diseaseInfo=mapDiseaseLabel(label);
  if(!diseaseInfo){ showPestResult(PEST_DB[0],confidence,true); return; }
  // Convert PLANT_DISEASE_DB entry to pest-patrol compatible format
  const pestObj={name:diseaseInfo.name,scientific:diseaseInfo.sci,severity:diseaseInfo.sev,desc:diseaseInfo.desc,treatments:diseaseInfo.treatments,isDisease:true};
  showPestResult(pestObj,confidence,true);
}

function showPestResult(pest, confidence, isAI=true){
  const sb=document.getElementById('pp-scan-beam'); if(sb) sb.style.display='none';
  document.getElementById('pp-loading-state').style.display='none';
  document.getElementById('pp-result-state').style.display='block';
  const iconEl=document.getElementById('pp-pest-icon');
  iconEl.innerHTML=`<i class="fas ${pest.isDisease?'fa-virus-slash':'fa-bug'}"></i>`;
  iconEl.style.color=pest.severity==='high'?'#dc3c3c':pest.severity==='medium'?'var(--saffron)':'var(--green-600)';
  document.getElementById('pp-pest-name').textContent=pest.name;
  document.getElementById('pp-pest-scientific').textContent=pest.scientific;
  document.getElementById('pp-pest-desc').textContent=pest.desc;
  const sevBadge=document.getElementById('pp-severity-badge');
  sevBadge.textContent=pest.severity.toUpperCase()+' SEVERITY';
  sevBadge.className='badge-pill pp-severity-'+pest.severity;
  document.getElementById('pp-confidence-badge').textContent=confidence+'% CONFIDENCE'+(isAI?' · AI':'');
  document.getElementById('pp-status-badge').textContent='DETECTED';
  document.getElementById('pp-status-badge').style.cssText='font-size:10px;background:rgba(220,60,60,0.1);color:#dc3c3c;border-color:rgba(220,60,60,0.2)';
  const tl=document.getElementById('pp-treatment-list');
  tl.innerHTML=pest.treatments.map((t,i)=>`<div style="display:flex;gap:8px;margin-bottom:7px;align-items:flex-start"><span style="min-width:20px;height:20px;border-radius:50%;background:rgba(82,183,136,0.15);border:1px solid rgba(82,183,136,0.3);display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--green-500);flex-shrink:0">${i+1}</span><span style="font-size:13px;color:var(--text-mid);line-height:1.5">${t}</span></div>`).join('');
  currentPestResult={pest,confidence,timestamp:new Date().toISOString(),imageThumb:pestImageData,isAI};
  pestHistory.unshift(currentPestResult);
  if(pestHistory.length>20) pestHistory=pestHistory.slice(0,20);
  localStorage.setItem('pestHistory',JSON.stringify(pestHistory));
  renderPestHistory();
  showToast((isAI?'AI detected: ':'Detected: ')+pest.name);
}



function clearPestScan(){
  pestImageData = null;
  currentPestResult = null;
  const scanBeam=document.getElementById('pp-scan-beam'); if(scanBeam) scanBeam.style.display='none';
  document.getElementById('pp-preview').src = '';
  document.getElementById('pp-preview-wrap').style.display = 'none';
  document.getElementById('pp-placeholder').style.display = 'flex';
  document.getElementById('pp-placeholder').style.flexDirection = 'column';
  document.getElementById('pp-placeholder').style.alignItems = 'center';
  document.getElementById('pp-result-state').style.display = 'none';
  document.getElementById('pp-loading-state').style.display = 'none';
  document.getElementById('pp-idle-state').style.display = 'block';
  document.getElementById('pp-status-badge').textContent = 'READY';
  document.getElementById('pp-status-badge').style.cssText = 'font-size:10px';
  document.getElementById('pp-file-input').value = '';
}

function renderPestHistory(){
  const list = document.getElementById('pp-history-list');
  const empty = document.getElementById('pp-history-empty');
  const count = document.getElementById('pp-history-count');
  count.textContent = pestHistory.length + ' detection' + (pestHistory.length !== 1 ? 's' : '');
  if(!pestHistory.length){ list.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  list.innerHTML = pestHistory.map((h, i) => {
    const d = new Date(h.timestamp);
    const timeStr = d.toLocaleDateString('en-IN', {day:'numeric',month:'short'}) + ' ' + d.toLocaleTimeString('en-IN', {hour:'2-digit',minute:'2-digit'});
    const sevColor=h.pest.severity==='high'?'#dc3c3c':h.pest.severity==='medium'?'var(--saffron)':'var(--green-600)';
    return `<div class="pp-history-card" onclick="showHistoryResult(${i})">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
        <div style="width:34px;height:34px;border-radius:10px;background:rgba(220,60,60,0.08);border:1px solid rgba(220,60,60,0.2);display:flex;align-items:center;justify-content:center;font-size:14px;color:${sevColor};flex-shrink:0"><i class="fas ${h.pest.isDisease?'fa-virus-slash':'fa-bug'}"></i></div>
        <div>
          <div style="font-weight:600;font-size:13px;color:var(--text-dark)">${h.pest.name}</div>
          <div style="font-size:11px;color:var(--text-light)">${timeStr}${h.isAI?' · AI scan':''}</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <span class="badge-pill pp-severity-${h.pest.severity}" style="font-size:10px">${h.pest.severity.toUpperCase()}</span>
        <span class="badge-pill sky" style="font-size:10px">${h.confidence}%</span>
      </div>
    </div>`;
  }).join('');
}

function showHistoryResult(i){
  const h = pestHistory[i];
  if(!h) return;
  navigateToPage('pest-patrol');
  if(h.imageThumb){
    pestImageData = h.imageThumb;
    document.getElementById('pp-preview').src = h.imageThumb;
    document.getElementById('pp-preview-wrap').style.display = 'block';
    document.getElementById('pp-placeholder').style.display = 'none';
  }
  showPestResult(h.pest, h.confidence, h.isAI||false);
}

function clearPestHistory(){
  pestHistory = [];
  localStorage.removeItem('pestHistory');
  renderPestHistory();
  showToast('Detection history cleared');
}


/* ── TABS ── */
function switchTab(tabName){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===tabName));
  document.querySelectorAll('.tab-content').forEach(c=>c.classList.toggle('active',c.id===tabName+'-tab'));
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded',()=>{
  // Theme
  const savedTheme=localStorage.getItem('theme')||'light';
  document.documentElement.setAttribute('data-theme',savedTheme);
  const icon=savedTheme==='dark'?'fas fa-sun':'fas fa-moon';
  document.getElementById('theme-btn').querySelector('i').className=icon;
  document.getElementById('login-theme-btn').querySelector('i').className=icon;

  // Language — on startup just apply existing translations without re-fetching
  const _initLang = localStorage.getItem('language') || 'en';
  currentLanguage = _initLang;
  if(translCache[_initLang]){
    activeTranslations = {...translCache[_initLang]};
    domTextMap = translCache[_initLang]._dom || {};
    delete activeTranslations._dom;
  }
  applyTranslations();
  const _initLangInfo = LANGUAGES[_initLang];
  const _initLangEl = document.getElementById('sidebar-lang-text');
  if(_initLangEl && _initLangInfo) _initLangEl.textContent = _initLangInfo.native || _initLangInfo.name;
  // Populate CropLens chat language selector
  populateCropLensLangSelect();
  // Start observer if non-English
  if(_initLang !== 'en') startTranslObserver(_initLang);

  // Auth event listeners
  document.getElementById('login-form').addEventListener('submit',handleLogin);
  document.getElementById('create-account-form').addEventListener('submit',handleCreateAccount);
  // Use event delegation for form-toggle-link (gets recreated by applyTranslations)
  document.getElementById('form-toggle-text').addEventListener('click',e=>{
    if(e.target.id==='form-toggle-link'){e.preventDefault();toggleLoginForm();}
  });
  document.getElementById('toggle-login-password').addEventListener('click',()=>togglePW('password','toggle-login-password'));
  document.getElementById('toggle-new-password').addEventListener('click',()=>togglePW('new-password','toggle-new-password'));

  // Phone number validation — digits only + country-specific max length
  enforcePhoneRules(document.getElementById('username'), document.getElementById('login-country-code'));
  enforcePhoneRules(document.getElementById('new-phone'), document.getElementById('country-code'));

  // App event listeners
  document.getElementById('header-logout-btn').addEventListener('click',logout);
  document.getElementById('account-logout-btn').addEventListener('click',logout);
  document.getElementById('theme-btn').addEventListener('click',toggleTheme);
  document.getElementById('login-theme-btn').addEventListener('click',toggleTheme);
  document.getElementById('toggle-sidebar').addEventListener('click',toggleSidebar);
  // Mobile hamburger
  document.getElementById('mobile-menu-btn').addEventListener('click',toggleSidebar);
  // Bottom nav
  document.querySelectorAll('.bnav-item').forEach(b=>{
    b.addEventListener('click',()=>navigateToPage(b.dataset.page));
  });
  document.getElementById('toggle-account-password').addEventListener('click',toggleAccountPW);

  // Navigation
  document.querySelectorAll('.sidebar-link').forEach(l=>{
    l.addEventListener('click',e=>{e.preventDefault();navigateToPage(l.dataset.page);});
  });

  // Map
  document.getElementById('search-location').addEventListener('click',searchLocation);
  document.getElementById('location-search-input').addEventListener('keypress',e=>{if(e.key==='Enter') searchLocation();});
  document.getElementById('get-current-location').addEventListener('click',getCurrentLocation);
  document.getElementById('fetch-nasa-data').addEventListener('click',fetchNASAData);
  document.getElementById('save-location').addEventListener('click',saveLocation);
  document.getElementById('more-info-btn').addEventListener('click',()=>navigateToPage('analysis'));

  // Stat card navigation
  document.querySelectorAll('.stat-card').forEach(card=>{
    card.addEventListener('click',()=>{navigateToPage('analysis');setTimeout(()=>switchTab(card.dataset.tab),100);});
  });

  // Analysis tabs
  document.querySelectorAll('.tab-btn').forEach(b=>{
    b.addEventListener('click',()=>switchTab(b.dataset.tab));
  });

  // Carousel
  // Carousel replaced with ranked grid — no nav buttons needed

  // Chat
  document.getElementById('send-btn').addEventListener('click',sendAIMessage);
  document.getElementById('chat-input').addEventListener('keypress',e=>{if(e.key==='Enter') sendAIMessage();});
  document.getElementById('voice-btn').addEventListener('click',toggleVoice);
  initVoice();
  initPestPatrol();

  // Market
  document.querySelectorAll('.tf-btn').forEach(b=>{
    b.addEventListener('click',()=>changeTimeframe(b.dataset.timeframe));
  });

  // Language
  buildLangDropdown();
  document.getElementById('sidebar-lang-btn').addEventListener('click', () => {
    const dd = document.getElementById('sidebar-lang-dropdown');
    dd.classList.toggle('show');
    if(dd.classList.contains('show')){
      buildLangDropdown();
      setTimeout(() => { const s = document.getElementById('lang-search'); if(s) s.focus(); }, 80);
    }
  });
  document.getElementById('lang-search')?.addEventListener('input', e => {
    buildLangDropdown(e.target.value);
  });
  document.addEventListener('click', e => {
    if(!e.target.closest('.sidebar-bottom')) document.getElementById('sidebar-lang-dropdown').classList.remove('show');
  });

  // Auto-login
  const saved=localStorage.getItem('userData')||localStorage.getItem('demoUser');
  if(saved){
    try { currentUser=JSON.parse(saved); if(currentUser&&typeof currentUser==='object') launchApp(); }
    catch(e){ localStorage.removeItem('userData'); localStorage.removeItem('demoUser'); }
  }
  // Load saved custom logo
  loadSavedLogo();
  // CropLens language select is populated in language init above (populateCropLensLangSelect)

  // Init carousel placeholder
  updateCarousel();
});

/* ══════════════════════════════════════════════════════════
   SOILSCOPE v6 — Boot loader · CSS-3D · Auth · Farm Simulator
   ══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────
   1. CSS-3D FLOATING OBJECT SPAWNER
   Pure CSS 3D transforms — no WebGL, no library.
   Runs smoothly on low-end Android, which matters
   more than fidelity for a rural user base.
   ───────────────────────────────────── */
function prefersReducedMotion(){
  try{ return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  catch(e){ return false; }
}

/* ─────────────────────────────────────
   2. BOOT / OFFLINE LOADER
   ───────────────────────────────────── */
/* ─────────────────────────────────────
   3. FIREBASE AUTH — GOOGLE + EMAIL
   Requires in Firebase Console:
     Authentication → Sign-in method → enable Google + Email/Password
     Authentication → Settings → Authorized domains → add your domain
   ───────────────────────────────────── */
let fbAuth = null;
try{
  if(typeof firebase !== 'undefined' && firebase.auth){
    fbAuth = firebase.auth();
    console.log('Firebase Auth ready');
  }
}catch(e){ console.warn('Firebase Auth unavailable:', e.message); }

function authPane(id){
  document.querySelectorAll('.auth-pane').forEach(p=>p.classList.remove('active'));
  const p = document.getElementById(id);
  if(p) p.classList.add('active');
}

function authError(e){
  const map = {
    'auth/invalid-email':'That email address does not look right.',
    'auth/user-not-found':'No account found with that email.',
    'auth/wrong-password':'Incorrect password. Please try again.',
    'auth/invalid-credential':'Email or password is incorrect.',
    'auth/email-already-in-use':'An account already exists with that email.',
    'auth/weak-password':'Password should be at least 6 characters.',
    'auth/popup-closed-by-user':'Sign-in was cancelled.',
    'auth/popup-blocked':'Your browser blocked the popup. Allow popups and try again.',
    'auth/network-request-failed':'Network problem — check your connection.',
    'auth/operation-not-allowed':'This sign-in method is not enabled yet in Firebase.',
    'auth/unauthorized-domain':'This domain is not authorised in Firebase Auth settings.'
  };
  return map[e?.code] || e?.message || 'Something went wrong. Please try again.';
}

async function signInWithGoogle(){
  if(!fbAuth){ showToast('Google sign-in is not configured yet',true); return; }
  const btn = document.getElementById('btn-google');
  const orig = btn ? btn.innerHTML : '';
  if(btn){ btn.disabled = true; btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Connecting…'; }
  try{
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const res = await fbAuth.signInWithPopup(provider);
    await completeAuthLogin(res.user, 'google');
  }catch(e){
    console.warn('Google sign-in failed:', e);
    showToast(authError(e), true);
  }finally{
    if(btn){ btn.disabled = false; btn.innerHTML = orig; }
  }
}

async function emailSignIn(){
  const email = document.getElementById('email-login-address').value.trim();
  const pass  = document.getElementById('email-login-password').value;
  if(!email || !pass){ showToast('Please enter your email and password',true); return; }
  if(!fbAuth){ showToast('Email sign-in is not configured yet',true); return; }
  const btn = document.getElementById('btn-email-signin');
  const orig = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Signing in…';
  try{
    const res = await fbAuth.signInWithEmailAndPassword(email, pass);
    await completeAuthLogin(res.user, 'email');
  }catch(e){ showToast(authError(e), true); }
  finally{ btn.disabled = false; btn.innerHTML = orig; }
}

async function emailSignUp(){
  const name  = document.getElementById('email-signup-name').value.trim();
  const email = document.getElementById('email-signup-address').value.trim();
  const pass  = document.getElementById('email-signup-password').value;
  if(!name || !email || !pass){ showToast('Please fill in all fields',true); return; }
  if(pass.length < 6){ showToast('Password should be at least 6 characters',true); return; }
  if(!fbAuth){ showToast('Email sign-up is not configured yet',true); return; }
  const btn = document.getElementById('btn-email-signup');
  const orig = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Creating…';
  try{
    const res = await fbAuth.createUserWithEmailAndPassword(email, pass);
    await res.user.updateProfile({ displayName: name });
    await completeAuthLogin(res.user, 'email', name);
  }catch(e){ showToast(authError(e), true); }
  finally{ btn.disabled = false; btn.innerHTML = orig; }
}

async function emailResetPassword(){
  const email = document.getElementById('email-login-address').value.trim();
  if(!email){ showToast('Enter your email address first',true); return; }
  if(!fbAuth) return;
  try{
    await fbAuth.sendPasswordResetEmail(email);
    showToast('Password reset link sent to your email');
  }catch(e){ showToast(authError(e), true); }
}

/* Bridges Firebase Auth into the app's existing session model */
async function completeAuthLogin(user, method, fallbackName){
  if(!user) return;
  const name = user.displayName || fallbackName || (user.email ? user.email.split('@')[0] : 'Farmer');
  const key  = user.email || user.uid;

  /* The plan an administrator assigned lives on the stored record, not on
     the fresh Firebase user object. Read the existing record first — cloud
     before local, so a plan set from another device is picked up — then
     merge the sign-in details on top of it. Without this the session always
     starts on Free no matter what the admin console says. */
  let existing = {};
  if(typeof fbGetAccount === 'function'){
    try{
      const cloud = await fbGetAccount(key);
      if(cloud) existing = cloud;
    }catch(e){ console.warn('cloud account read failed:', e.message); }
  }
  if(!existing || !Object.keys(existing).length){
    try{ existing = getAllAccounts()[key] || {}; }catch(e){ existing = {}; }
  }

  const account = {
    ...existing,
    name: existing.name || name,
    username: user.email || user.uid,
    phone: existing.phone || user.phoneNumber || '',
    email: user.email || '',
    photo: user.photoURL || existing.photo || '',
    provider: method,
    uid: user.uid,
    created: existing.created || new Date().toISOString(),
    lastLogin: new Date().toISOString(),
    language: (typeof currentLanguage !== 'undefined' ? currentLanguage : 'en'),
    plan: existing.plan || 'free',
    role: existing.role || 'user'
  };

  try{
    const accs = getAllAccounts();
    accs[key] = { ...(accs[key]||{}), ...account };
    saveAllAccounts(accs);
    localStorage.setItem('soilscope_current_user', JSON.stringify(account));
    if(typeof currentUser !== 'undefined') currentUser = account;
    if(typeof fbSaveAccount === 'function') fbSaveAccount(key, account);
  }catch(e){ console.warn('Session persist failed:', e); }

  showToast('Welcome, ' + account.name + '!');
  const seen = localStorage.getItem('soilscope_onboarded');
  if(!seen && typeof showOnboarding === 'function'){ showOnboarding(); }
  else if(typeof launchApp === 'function'){ launchApp(); }
}

/* ─────────────────────────────────────
   4. LANGUAGE DROPDOWN (login + onboarding)
   Mirrors the searchable dropdown used in the sidebar.
   ───────────────────────────────────── */
function buildOverlayLangDropdown(dropdownId, searchId, scrollId){
  const scroll = document.getElementById(scrollId);
  if(!scroll || typeof LANGUAGES === 'undefined') return;
  const cur = (typeof currentLanguage !== 'undefined') ? currentLanguage : 'en';
  scroll.innerHTML = Object.entries(LANGUAGES).map(([code,info])=>
    `<div class="ovl-lang-opt ${code===cur?'selected':''}" data-lang="${code}" data-name="${(info.name||'').toLowerCase()}">
       <span class="flag">${info.flag||'🌐'}</span><span>${info.name||code}</span>
     </div>`).join('');
  scroll.querySelectorAll('.ovl-lang-opt').forEach(opt=>{
    opt.addEventListener('click', ()=>{
      const code = opt.dataset.lang;
      if(typeof changeLanguage === 'function') changeLanguage(code);
      scroll.querySelectorAll('.ovl-lang-opt').forEach(o=>o.classList.remove('selected'));
      opt.classList.add('selected');
      document.getElementById(dropdownId)?.classList.remove('open');
    });
  });
  const search = document.getElementById(searchId);
  if(search && !search._wired){
    search._wired = true;
    search.addEventListener('input', e=>{
      const q = e.target.value.toLowerCase().trim();
      let shown = 0;
      scroll.querySelectorAll('.ovl-lang-opt').forEach(o=>{
        const hit = !q || o.dataset.name.includes(q) || o.dataset.lang.includes(q);
        o.style.display = hit ? 'flex' : 'none';
        if(hit) shown++;
      });
      let empty = scroll.querySelector('.ovl-lang-empty');
      if(shown===0){
        if(!empty){
          empty = document.createElement('div');
          empty.className = 'ovl-lang-empty';
          empty.textContent = 'No languages found';
          scroll.appendChild(empty);
        }
        empty.style.display='block';
      } else if(empty){ empty.style.display='none'; }
    });
  }
}

function toggleOverlayLang(dropdownId, searchId, scrollId){
  const dd = document.getElementById(dropdownId);
  if(!dd) return;
  const opening = !dd.classList.contains('open');
  document.querySelectorAll('.ovl-lang-dropdown').forEach(d=>d.classList.remove('open'));
  if(opening){
    buildOverlayLangDropdown(dropdownId, searchId, scrollId);
    dd.classList.add('open');
    setTimeout(()=>{ document.getElementById(searchId)?.focus(); }, 90);
  }
}

document.addEventListener('click', e=>{
  if(!e.target.closest('.ovl-lang-wrap')){
    document.querySelectorAll('.ovl-lang-dropdown').forEach(d=>d.classList.remove('open'));
  }
});

/* ═════════════════════════════════════════════════════════
   5. FARM PROFIT SIMULATOR
   ═════════════════════════════════════════════════════════
   ECONOMICS TABLE — indicative Indian figures, per acre.
     yieldQtl  : typical yield in quintals per acre at full input
     costAcre  : typical total input cost per acre (₹)
     priceQtl  : farm-gate price per quintal (₹) — MSP where notified,
                 else typical mandi range midpoint
   These are ESTIMATES for planning, not guaranteed returns.
   Where a crop is MSP-notified, MSP_DATA overrides priceQtl at runtime.
   ───────────────────────────────────────────────────────── */
const CROP_ECONOMICS = {
  'Wheat':     {yieldQtl:20,  costAcre:22000, priceQtl:2425, mspKey:'Wheat'},
  'Rice':      {yieldQtl:25,  costAcre:28000, priceQtl:2369, mspKey:'Paddy'},
  'Maize':     {yieldQtl:22,  costAcre:20000, priceQtl:2365, mspKey:'Maize'},
  'Tomatoes':  {yieldQtl:220, costAcre:82000, priceQtl:900},
  'Potatoes':  {yieldQtl:110, costAcre:62000, priceQtl:1150},
  'Soybean':   {yieldQtl:10,  costAcre:18000, priceQtl:5020, mspKey:'Soybean'},
  'Cotton':    {yieldQtl:8,   costAcre:35000, priceQtl:7710, mspKey:'Cotton'},
  'Sugarcane': {yieldQtl:340, costAcre:46000, priceQtl:355,  mspKey:'Sugarcane'},
  'Chickpea':  {yieldQtl:8,   costAcre:18000, priceQtl:5650, mspKey:'Chickpea'},
  'Mustard':   {yieldQtl:7,   costAcre:15000, priceQtl:6250, mspKey:'Mustard'},
  'Onion':     {yieldQtl:120, costAcre:56000, priceQtl:1450},
  'Garlic':    {yieldQtl:50,  costAcre:72000, priceQtl:4800},
  'Citrus':    {yieldQtl:80,  costAcre:52000, priceQtl:2400},
  'Dates':     {yieldQtl:30,  costAcre:60000, priceQtl:7500},
  'Barley':    {yieldQtl:15,  costAcre:15000, priceQtl:1865, mspKey:'Barley'}
};
const SIM_DEFAULT = {yieldQtl:18, costAcre:25000, priceQtl:2200};

let simState = {crop:null, acres:2, investPct:50, econ:null};

/* Pull live MSP if the table has it */
function resolvePrice(cropName, econ){
  if(econ.mspKey && typeof MSP_DATA !== 'undefined'){
    const hit = MSP_DATA.find(m => m.crop.toLowerCase().includes(econ.mspKey.toLowerCase()));
    if(hit && hit.mspQtl) return {price: hit.mspQtl, source: 'MSP'};
  }
  return {price: econ.priceQtl, source: 'market est.'};
}

function fmtINR(n){
  n = Math.round(n);
  const sign = n < 0 ? '-' : '';
  const a = Math.abs(n);
  if(a >= 10000000) return sign + '₹' + (a/10000000).toFixed(2) + ' Cr';
  if(a >= 100000)   return sign + '₹' + (a/100000).toFixed(2) + ' L';
  return sign + '₹' + a.toLocaleString('en-IN');
}

function openFarmSim(cropName){
  if(!requireFeature('simulator','The Profit Simulator')) return;
  const crops = (typeof currentFarmData !== 'undefined' && currentFarmData.crops) ? currentFarmData.crops : [];
  const crop = crops.find(c => c.name === cropName);
  if(!crop){ showToast('Run a location analysis first',true); return; }

  const econ = CROP_ECONOMICS[cropName] || SIM_DEFAULT;
  simState = {crop, acres:2, investPct:50, econ};

  document.getElementById('sim-crop-name').textContent = crop.name;
  document.getElementById('sim-crop-type').textContent =
    (crop.type ? crop.type.charAt(0).toUpperCase()+crop.type.slice(1) : 'Crop') +
    (crop.maturity ? ' · ~' + crop.maturity + ' days' : '');
  document.getElementById('sim-crop-match').innerHTML =
    '<i class="fas fa-bullseye"></i> ' + (crop.match||0) + '% match for your farm';
  document.getElementById('sim-crop-icon').innerHTML = crop.img
    ? `<img src="${crop.img}" alt="${crop.name}">`
    : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--green-500),var(--green-700));font-size:22px"><i class="fas ${crop.icon||'fa-seedling'}" style="color:#fff"></i></div>`;

  document.getElementById('sim-size').value = 2;
  document.getElementById('sim-invest').value = 50;

  const modal = document.getElementById('farm-sim');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderPlots();
  recalcSim(false);
}

function closeFarmSim(){
  document.getElementById('farm-sim').classList.remove('open');
  document.body.style.overflow = '';
}

/* Isometric plot grid — visually scales with farm size */
function renderPlots(){
  const wrap = document.getElementById('sim-plots');
  if(!wrap) return;
  const acres = simState.acres;
  const total = Math.max(6, Math.min(36, Math.round(4 + acres * 1.4)));
  const cols = Math.ceil(Math.sqrt(total));
  wrap.style.gridTemplateColumns = `repeat(${cols}, 34px)`;
  const match = simState.crop?.match || 60;
  const health = match >= 75 ? 'lush' : (match >= 55 ? '' : 'poor');

  wrap.innerHTML = '';
  for(let i=0;i<total;i++){
    const d = document.createElement('div');
    d.className = 'sim-plot ' + health;
    d.style.animationDelay = (i * 0.035) + 's';
    wrap.appendChild(d);
  }
  const scale = Math.max(0.55, Math.min(1, 5.2 / cols));
  wrap.style.transform = `translate(-50%,-50%) rotateX(58deg) rotateZ(-42deg) scale(${scale})`;
}

/* Animated number count-up */
function countUp(el, to, formatter, ms){
  if(!el) return;
  const from = el._cur || 0;
  el._cur = to;
  const t0 = performance.now();
  const dur = ms || 600;
  function step(now){
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = formatter(from + (to - from) * eased);
    if(p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function coinBurst(originEl, count){
  if(!originEl) return;
  if(prefersReducedMotion()) return;
  const r = originEl.getBoundingClientRect();
  for(let i=0;i<count;i++){
    const c = document.createElement('div');
    c.className = 'sim-coin';
    c.textContent = '';
    c.style.width='9px'; c.style.height='9px'; c.style.borderRadius='50%';
    c.style.background='linear-gradient(145deg,var(--green-400),var(--green-600))';
    c.style.boxShadow='0 2px 8px rgba(45,106,79,0.45)';
    c.style.left = (r.left + r.width/2) + 'px';
    c.style.top  = (r.top + r.height/2) + 'px';
    c.style.setProperty('--cx', ((Math.random()-0.5)*220).toFixed(0)+'px');
    c.style.setProperty('--cy', (-70 - Math.random()*130).toFixed(0)+'px');
    c.style.setProperty('--cr', (Math.random()*540-270).toFixed(0)+'deg');
    c.style.animationDelay = (i*0.045)+'s';
    document.body.appendChild(c);
    setTimeout(()=>c.remove(), 1200);
  }
}

/* ── THE MODEL ──
   inputRatio  = what the farmer invests ÷ what the crop actually needs
   yieldFactor = below 1.0 → yield drops steeply (under-invested)
                 above 1.0 → diminishing returns, capped at 1.22
   suitability = crop match % from the soil/climate engine, floored at 0.55
*/
function recalcSim(animate){
  if(!simState.crop) return;
  const acres = simState.acres;
  const econ  = simState.econ;

  const recommendedCost = econ.costAcre * acres;
  const maxInvest = recommendedCost * 1.8;
  const invest = Math.round((simState.investPct / 100) * maxInvest);

  const inputRatio = recommendedCost > 0 ? invest / recommendedCost : 0;
  /* Yield response curve.
     Below ~20% of required input the crop cannot be established at all —
     yield collapses toward zero rather than sitting at some comfortable floor.
     Between there and full input it climbs steeply, then flattens: spending
     beyond the recommended cost buys progressively less extra yield.
     Net profit therefore peaks near the recommended cost, which is the
     honest answer, not "invest as little as possible". */
  let yieldFactor;
  if(inputRatio <= 0)        yieldFactor = 0;
  else if(inputRatio < 0.2)  yieldFactor = inputRatio * 0.5;
  else if(inputRatio < 1)    yieldFactor = 0.10 + 0.90 * Math.pow((inputRatio - 0.2) / 0.8, 0.75);
  else                       yieldFactor = Math.min(1.22, 1 + 0.20 * Math.log(inputRatio));

  const suitability = Math.max(0.55, Math.min(1.08, (simState.crop.match || 60) / 100 + 0.12));
  const priceInfo = resolvePrice(simState.crop.name, econ);

  const totalYield = econ.yieldQtl * acres * yieldFactor * suitability;
  const revenue    = totalYield * priceInfo.price;
  const cost       = invest;
  const net        = revenue - cost;
  const roi        = cost > 0 ? (net / cost) * 100 : 0;

  /* labels */
  document.getElementById('sim-size-val').textContent = acres.toFixed(1) + ' acre';
  document.getElementById('sim-size-hint').textContent = '≈ ' + (acres*0.4047).toFixed(2) + ' hectare';
  document.getElementById('sim-invest-val').textContent = fmtINR(invest);
  const gap = invest - recommendedCost;
  document.getElementById('sim-invest-hint').textContent =
    Math.abs(gap) < recommendedCost*0.08 ? 'About right for this size'
    : gap < 0 ? fmtINR(Math.abs(gap)) + ' below what this crop needs'
              : fmtINR(gap) + ' above the usual requirement';

  /* bars — scaled against gross revenue so they stay comparable */
  const scaleMax = Math.max(revenue, cost, 1);
  setBar('fill-yield',  (yieldFactor*suitability/1.3)*100, false);
  setBar('fill-rev',    (revenue/scaleMax)*100, false);
  setBar('fill-cost',   (cost/scaleMax)*100, false);
  setBar('fill-profit', (Math.abs(net)/scaleMax)*100, net < 0);

  countUp(document.getElementById('sim-yield'), totalYield, v => v.toFixed(1) + ' qtl');
  countUp(document.getElementById('sim-rev'),   revenue,    v => fmtINR(v));
  countUp(document.getElementById('sim-cost'),  cost,       v => fmtINR(v));
  countUp(document.getElementById('sim-net'),   net,        v => fmtINR(v));
  countUp(document.getElementById('sim-profit'),net,        v => fmtINR(v), 750);
  countUp(document.getElementById('sim-roi'),   roi,        v => (v>=0?'+':'') + v.toFixed(0) + '%', 750);

  const hero = document.getElementById('sim-hero');
  hero.classList.toggle('loss', net < 0);
  document.getElementById('sim-profit-sub').textContent =
    'over one season' + (simState.crop.maturity ? ' (~' + simState.crop.maturity + ' days)' : '');

  /* chips */
  document.getElementById('chip-yield').textContent = econ.yieldQtl + ' qtl';
  document.getElementById('chip-price').textContent = '₹' + priceInfo.price.toLocaleString('en-IN') +
    ' (' + priceInfo.source + ')';
  document.getElementById('chip-days').textContent  = (simState.crop.maturity || '—') + ' days';
  document.getElementById('chip-water').textContent = capWords(econ.water || simState.crop.waterNeeds || '—');

  renderVerdict(net, roi, inputRatio, suitability);

  if(animate && net > 0){
    ['row-yield','row-rev','row-cost','row-profit'].forEach((id,i)=>{
      const r = document.getElementById(id);
      setTimeout(()=>{ r.classList.add('pop'); setTimeout(()=>r.classList.remove('pop'), 320); }, i*80);
    });
  }
}

function capWords(s){
  return String(s).replace(/(^|[\s-])(\w)/g, (m,a,b)=>a+b.toUpperCase());
}

function setBar(id, pct, negative){
  const el = document.getElementById(id);
  if(!el) return;
  el.classList.toggle('neg', !!negative);
  el.style.width = Math.max(0, Math.min(100, pct)) + '%';
}

function renderVerdict(net, roi, inputRatio, suitability){
  const icon = document.getElementById('sim-verdict-icon');
  const text = document.getElementById('sim-verdict-text');
  const name = simState.crop.name;
  let emoji, msg;

  if(inputRatio < 0.2){
    emoji = '<i class="fas fa-circle-exclamation" style="color:#b91c1c"></i>';
    msg = `<strong>The crop will not establish.</strong> Below about a fifth of the normal input cost there is not enough for seed, land preparation and basic fertiliser, so ${name} would largely fail. Farming a smaller area properly beats farming a large area on nothing.`;
  } else if(inputRatio < 0.45){
    emoji = '<i class="fas fa-triangle-exclamation" style="color:var(--saffron)"></i>';
    msg = `<strong>Seriously under-invested.</strong> ${name} would yield well below its potential here. Note that stretching the same money across fewer acres usually earns more than spreading it thin — try reducing the farm size slider and watch the profit rise.`;
  } else if(net < 0){
    emoji = '<i class="fas fa-arrow-trend-down" style="color:#b91c1c"></i>';
    msg = `<strong>Likely loss of ${fmtINR(Math.abs(net))}.</strong> At this farm size and price, ${name} does not cover its costs. Try increasing investment toward the recommended level, or look at a higher-ranked crop.`;
  } else if(roi >= 90){
    emoji = '<i class="fas fa-trophy" style="color:var(--saffron)"></i>';
    msg = `<strong>Strong return.</strong> ${name} suits your soil and climate well, and at this input level you would roughly ${(1+roi/100).toFixed(1)}× your money back over one season. Confirm mandi prices before you commit.`;
  } else if(roi >= 40){
    emoji = '<i class="fas fa-wheat-awn" style="color:var(--green-600)"></i>';
    msg = `<strong>Healthy margin.</strong> ${name} returns about ${roi.toFixed(0)}% on what you put in. Pushing investment slightly higher may raise yield, but returns flatten past the recommended cost.`;
  } else if(roi >= 10){
    emoji = '<i class="fas fa-seedling" style="color:var(--green-600)"></i>';
    msg = `<strong>Modest but positive.</strong> ${name} clears its costs with roughly ${roi.toFixed(0)}% left over. Worth comparing against the other recommended crops before deciding.`;
  } else {
    emoji = '<i class="fas fa-scale-balanced" style="color:var(--text-mid)"></i>';
    msg = `<strong>Thin margin.</strong> ${name} barely covers costs here. Small swings in mandi price or weather could push this into a loss.`;
  }

  if(suitability < 0.72){
    msg += ` Note that your soil and climate match for ${name} is on the lower side, which already reduces the yield estimate above.`;
  }
  icon.innerHTML = emoji;
  icon.style.animation = 'none';
  void icon.offsetWidth;
  icon.style.animation = '';
  text.innerHTML = msg;
  retranslate(text);
}

/* wire sliders */
document.addEventListener('DOMContentLoaded', ()=>{
  const size = document.getElementById('sim-size');
  const inv  = document.getElementById('sim-invest');
  let plotTimer;
  if(size) size.addEventListener('input', e=>{
    simState.acres = parseFloat(e.target.value);
    recalcSim(false);
    clearTimeout(plotTimer);
    plotTimer = setTimeout(renderPlots, 140);
  });
  if(inv) inv.addEventListener('input', e=>{
    simState.investPct = parseInt(e.target.value);
    recalcSim(false);
  });
  if(inv) inv.addEventListener('change', e=>{
    recalcSim(true);
    const hero = document.getElementById('sim-hero');
    const netTxt = document.getElementById('sim-profit').textContent;
    if(!netTxt.includes('-')) coinBurst(hero, 7);
  });
  document.getElementById('farm-sim')?.addEventListener('click', e=>{
    if(e.target.id === 'farm-sim') closeFarmSim();
  });
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape' && document.getElementById('farm-sim')?.classList.contains('open')) closeFarmSim();
  });

  /* login + onboarding language buttons */
  document.getElementById('login-lang-btn')?.addEventListener('click', e=>{
    e.stopPropagation();
    toggleOverlayLang('login-lang-dropdown','login-lang-search','login-lang-scroll');
  });
  document.getElementById('onboarding-lang-btn')?.addEventListener('click', e=>{
    e.stopPropagation();
    toggleOverlayLang('ob-lang-dropdown','ob-lang-search','ob-lang-scroll');
  });
});


/* ══════════════════════════════════════════════════════════
   MEMBERSHIPS · QUOTAS · ADMIN CONSOLE
   ──────────────────────────────────────────────────────────
   IMPORTANT, READ THIS:
   Everything below runs in the browser. It shapes the product
   and is fine for a demo, a pitch, or a trusted user base — but
   it is NOT security. Anyone can open DevTools and change a plan
   or reset a counter. Real enforcement has to live on a server
   that holds the API keys and checks entitlement before it calls
   Sarvam / Roboflow / data.gov.in on the user's behalf.
   ══════════════════════════════════════════════════════════ */

const ADMIN_EMAILS = ['aaravstudy4122@gmail.com'];

const PLANS = {
  free: {
    label:'Free', price:0,
    limits:{ fetch:3, croplens:5, pest:1 },
    features:{ simulator:false, market:false },
    cycleHours:null              // never refills
  },
  pro: {
    label:'Pro', price:99,
    limits:{ fetch:25, croplens:50, pest:15 },
    features:{ simulator:true, market:true },
    cycleHours:5                 // credits refill every 5 hours
  },
  max: {
    label:'Max', price:699,
    limits:{ fetch:Infinity, croplens:Infinity, pest:Infinity },
    features:{ simulator:true, market:true },
    cycleHours:null              // unlimited, nothing to refill
  }
};

const QUOTA_META = {
  fetch:    {name:'Satellite fetches', icon:'fa-satellite'},
  croplens: {name:'CropLens AI',       icon:'fa-comments'},
  pest:     {name:'Pest Patrol scans', icon:'fa-bug'}
};

/* ── identity helpers ── */
function userKey(){
  if(typeof currentUser !== 'undefined' && currentUser){
    return currentUser.email || currentUser.username || currentUser.phone || 'guest';
  }
  return 'guest';
}
function isAdmin(){
  if(typeof currentUser === 'undefined' || !currentUser) return false;
  if(currentUser.role === 'admin') return true;
  return ADMIN_EMAILS.includes((currentUser.email||'').toLowerCase());
}
function currentPlan(){
  if(typeof currentUser === 'undefined' || !currentUser) return 'free';
  if(ADMIN_EMAILS.includes((currentUser.email||'').toLowerCase())) return 'max';
  return PLANS[currentUser.plan] ? currentUser.plan : 'free';
}
function planCfg(){ return PLANS[currentPlan()]; }

/* ── usage storage ── */
function usageStoreKey(key){ return 'soilscope_usage_' + (key || userKey()); }

function getUsage(key){
  try{
    const raw = localStorage.getItem(usageStoreKey(key));
    const u = raw ? JSON.parse(raw) : null;
    if(u) return u;
  }catch(e){}
  return { fetch:0, croplens:0, pest:0, cycleStart: Date.now() };
}
function saveUsage(u, key){
  try{ localStorage.setItem(usageStoreKey(key), JSON.stringify(u)); }catch(e){}
}

/* Rolls the credit cycle forward if the window has elapsed (Pro only) */
function rollCycle(u, plan){
  const cfg = PLANS[plan || currentPlan()];
  if(!cfg.cycleHours) return u;
  const ms = cfg.cycleHours * 3600 * 1000;
  const elapsed = Date.now() - (u.cycleStart || 0);
  if(elapsed >= ms){
    const cycles = Math.floor(elapsed / ms);
    u.fetch = 0; u.croplens = 0; u.pest = 0;
    u.cycleStart = (u.cycleStart || Date.now()) + cycles * ms;
    saveUsage(u);
  }
  return u;
}

function remaining(kind){
  const cfg = planCfg();
  const lim = cfg.limits[kind];
  if(lim === Infinity) return Infinity;
  const u = rollCycle(getUsage());
  return Math.max(0, lim - (u[kind] || 0));
}

function msUntilRefill(){
  const cfg = planCfg();
  if(!cfg.cycleHours) return null;
  const u = rollCycle(getUsage());
  const ms = cfg.cycleHours * 3600 * 1000;
  return Math.max(0, (u.cycleStart + ms) - Date.now());
}

function fmtDuration(ms){
  if(ms == null) return '—';
  const t = Math.max(0, Math.floor(ms/1000));
  const h = Math.floor(t/3600), m = Math.floor((t%3600)/60), s = t%60;
  return (h>0 ? h+'h ' : '') + m+'m ' + String(s).padStart(2,'0') + 's';
}

/* ── the gate every limited feature calls ── */
function consume(kind){
  const cfg = planCfg();
  const lim = cfg.limits[kind];
  if(lim === Infinity) return true;

  const u = rollCycle(getUsage());
  const used = u[kind] || 0;
  if(used >= lim){
    blockedByQuota(kind);
    return false;
  }
  u[kind] = used + 1;
  saveUsage(u);
  renderCredits();
  updateFab();

  const left = lim - u[kind];
  if(left === 0){
    showToast(QUOTA_META[kind].name + ': that was your last one on the ' + cfg.label + ' plan');
  } else if(left <= 2){
    showToast(left + ' ' + QUOTA_META[kind].name.toLowerCase() + ' left');
  }
  return true;
}

function blockedByQuota(kind){
  const plan = currentPlan();
  const name = QUOTA_META[kind].name;
  if(plan === 'free'){
    showToast(name + ' limit reached on Free — upgrade for more', true);
  } else {
    showToast(name + ' credits used up. Refills in ' + fmtDuration(msUntilRefill()), true);
  }
  setTimeout(openPlans, 700);
}

function featureAllowed(feat){
  return !!planCfg().features[feat];
}
function requireFeature(feat, label){
  if(featureAllowed(feat)) return true;
  showToast(label + ' is available on Pro and Max', true);
  setTimeout(openPlans, 500);
  return false;
}

/* ── plans modal ── */
function openPlans(){
  const plan = currentPlan();
  document.getElementById('tag-free').style.display = plan==='free' ? '' : 'none';
  document.getElementById('tag-max').style.display  = plan==='max'  ? '' : 'none';
  const proTag = document.getElementById('tag-pro');
  proTag.textContent = plan==='pro' ? 'Current plan' : 'Most popular';
  proTag.style.background = plan==='pro' ? 'var(--sky)' : 'var(--green-600)';
  proTag.style.color = plan==='pro' ? '#04353f' : '#fff';

  ['free','pro','max'].forEach(p=>{
    const card = document.getElementById('plan-card-'+p);
    if(card) card.classList.toggle('current', p===plan);
  });
  document.getElementById('plans-modal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closePlans(){
  document.getElementById('plans-modal').classList.remove('open');
  document.body.style.overflow='';
}

function requestUpgrade(plan){
  if(currentPlan() === plan){ showToast('You are already on ' + PLANS[plan].label); return; }
  /* No payment gateway is wired up. In production this is where you would
     open Razorpay / Stripe checkout and only apply the plan after the
     server confirms the payment webhook. */
  setPlanForCurrentUser(plan);
  closePlans();
  showToast('Switched to ' + PLANS[plan].label + ' (demo — no payment taken)');
}

function setPlanForCurrentUser(plan){
  if(typeof currentUser === 'undefined' || !currentUser){ showToast('Please sign in first', true); return; }
  currentUser.plan = plan;
  const u = getUsage();
  u.cycleStart = Date.now();
  saveUsage(u);
  persistCurrentUser();
  renderCredits();
  updateFab();
  applyPlanGating();
}

function persistCurrentUser(){
  try{
    localStorage.setItem('soilscope_current_user', JSON.stringify(currentUser));
    const accs = getAllAccounts();
    const k = userKey();
    accs[k] = { ...(accs[k]||{}), ...currentUser };
    saveAllAccounts(accs);
    if(typeof fbSaveAccount === 'function') fbSaveAccount(k, accs[k]);
  }catch(e){ console.warn('persist failed', e); }
}

/* ── upgrade FAB ── */
function updateFab(){
  const fab = document.getElementById('upgrade-fab');
  if(!fab) return;
  const signedIn = (typeof currentUser !== 'undefined' && currentUser);
  fab.style.display = signedIn ? 'flex' : 'none';
  const plan = currentPlan();
  fab.classList.toggle('is-pro', plan==='pro');
  fab.classList.toggle('is-max', plan==='max');
  const t = document.getElementById('fab-text');
  const ico = fab.querySelector('.fab-ico i');
  if(plan==='free'){ t.textContent='Upgrade Now'; ico.className='fas fa-bolt'; }
  else if(plan==='pro'){ t.textContent='Pro — view plans'; ico.className='fas fa-star'; }
  else { t.textContent='Max plan'; ico.className='fas fa-crown'; }
}

/* ── credits panel (Pro sees the live counter) ── */
let _creditTimer = null;
function renderCredits(){
  const host = document.getElementById('credits-panel');
  if(!host) return;
  const plan = currentPlan();
  const cfg  = PLANS[plan];

  if(plan === 'free'){ host.style.display='none'; return; }
  host.style.display='block';

  const timerHtml = cfg.cycleHours
    ? `<div class="credits-timer"><i class="fas fa-circle"></i><span>Refills in <span id="credit-countdown">${fmtDuration(msUntilRefill())}</span></span></div>`
    : `<div class="credits-timer" style="background:rgba(124,58,237,0.1);border-color:rgba(124,58,237,0.24);color:#7c3aed"><i class="fas fa-infinity" style="animation:none"></i><span>No limits on Max</span></div>`;

  const items = Object.keys(QUOTA_META).map(kind=>{
    const lim = cfg.limits[kind];
    if(lim === Infinity){
      return `<div class="credit-item unlimited">
        <div class="credit-top"><span class="credit-name"><i class="fas ${QUOTA_META[kind].icon}" style="margin-right:6px"></i>${QUOTA_META[kind].name}</span><span class="credit-count">∞</span></div>
        <div class="credit-track"><div class="credit-fill"></div></div></div>`;
    }
    const left = remaining(kind);
    const pct  = lim>0 ? (left/lim)*100 : 0;
    const cls  = left===0 ? 'out' : (pct<=25 ? 'low' : '');
    return `<div class="credit-item">
      <div class="credit-top"><span class="credit-name"><i class="fas ${QUOTA_META[kind].icon}" style="margin-right:6px"></i>${QUOTA_META[kind].name}</span><span class="credit-count">${left} / ${lim}</span></div>
      <div class="credit-track"><div class="credit-fill ${cls}" style="width:${pct}%"></div></div></div>`;
  }).join('');

  host.innerHTML = `<div class="credits-head">
      <div class="credits-title">Your ${cfg.label} credits</div>${timerHtml}
    </div><div class="credits-grid">${items}</div>`;

  retranslate(host);
  clearInterval(_creditTimer);
  if(cfg.cycleHours){
    _creditTimer = setInterval(()=>{
      const el = document.getElementById('credit-countdown');
      if(!el){ clearInterval(_creditTimer); return; }
      const ms = msUntilRefill();
      el.textContent = fmtDuration(ms);
      if(ms <= 0){ rollCycle(getUsage()); renderCredits(); }
    }, 1000);
  }
}

/* ── lock/unlock gated pages ── */
function applyPlanGating(){
  gatePage('market-trends', 'market', 'Market Prices & MSP',
    'Live mandi prices and the MSP comparison are part of Pro. See what your crop is worth before you sell it.');
  const admLink = document.querySelector('.sidebar-link[data-page="admin"]');
  if(admLink) admLink.parentElement.style.display = isAdmin() ? '' : 'none';
  updateFab();
  renderCredits();
}

function gatePage(pageId, feat, title, blurb){
  const page = document.getElementById(pageId);
  if(!page) return;
  let card = page.querySelector(':scope > .locked-card');

  if(featureAllowed(feat)){
    if(card) card.remove();
    // restore the real content
    Array.from(page.children).forEach(c=>{
      if(c.dataset && c.dataset.lockedHidden === '1'){
        c.style.display = c.dataset.lockedPrevDisplay || '';
        delete c.dataset.lockedHidden;
        delete c.dataset.lockedPrevDisplay;
      }
    });
    return;
  }

  if(card) return;

  // hide the real content rather than blurring over it — an absolute
  // overlay on a tall page centres its message far below the fold
  Array.from(page.children).forEach(c=>{
    if(c.classList.contains('locked-card')) return;
    c.dataset.lockedPrevDisplay = c.style.display || '';
    c.dataset.lockedHidden = '1';
    c.style.display = 'none';
  });

  card = document.createElement('div');
  card.className = 'locked-card';
  card.innerHTML = `<div class="locked-icon"><i class="fas fa-lock"></i></div>
    <h3>${title}</h3><p>${blurb}</p>
    <button class="locked-btn" onclick="openPlans()"><i class="fas fa-bolt" style="margin-right:8px"></i>See plans</button>
    <div class="locked-foot">Included with Pro (\u20b999/month) and Max</div>`;
  page.appendChild(card);
  retranslate(card);
}

/* ══════════════════════════════════════════════════════════
   ADMIN CONSOLE
   ══════════════════════════════════════════════════════════ */
let _adminAccounts = [];
let _adminEditKey = null;

async function loadAdminAccounts(){
  const map = {};
  try{
    const local = getAllAccounts();
    Object.entries(local).forEach(([k,v])=>{ map[k] = {...v, _src:'local'}; });
  }catch(e){}
  if(typeof fbDB !== 'undefined' && fbDB){
    try{
      const snap = await fbDB.ref('accounts').once('value');
      const val = snap.val() || {};
      Object.entries(val).forEach(([k,v])=>{
        map[k] = { ...(map[k]||{}), ...v, _src: map[k] ? 'both' : 'cloud' };
      });
    }catch(e){ console.warn('Admin cloud read failed:', e.message); }
  }
  _adminAccounts = Object.entries(map).map(([k,v])=>({key:k, ...v}));
  renderAdminTable();
}

function renderAdminTable(filter){
  const host = document.getElementById('admin-table-body');
  if(!host) return;
  const q = (filter || document.getElementById('admin-search')?.value || '').toLowerCase().trim();
  const rows = _adminAccounts.filter(a=>{
    if(!q) return true;
    return [a.name,a.email,a.phone,a.username,a.key].some(v=>String(v||'').toLowerCase().includes(q));
  });

  document.getElementById('admin-count').innerHTML = '<strong>'+_adminAccounts.length+'</strong> accounts';
  const paid = _adminAccounts.filter(a=>a.plan==='pro'||a.plan==='max').length;
  document.getElementById('admin-paid').innerHTML = '<strong>'+paid+'</strong> on paid plans';

  if(!rows.length){
    host.innerHTML = '<tr><td colspan="5"><div class="admin-empty">No accounts match that search.</div></td></tr>';
    return;
  }

  host.innerHTML = rows.map(a=>{
    const plan = ADMIN_EMAILS.includes((a.email||'').toLowerCase()) ? 'max' : (a.plan || 'free');
    const admin = a.role==='admin' || ADMIN_EMAILS.includes((a.email||'').toLowerCase());
    const initial = (a.name||a.email||'?').charAt(0).toUpperCase();
    const u = getUsage(a.key);
    const avatar = a.photo
      ? `<div class="admin-avatar"><img src="${a.photo}" alt=""></div>`
      : `<div class="admin-avatar">${initial}</div>`;
    const locked = ADMIN_EMAILS.includes((a.email||'').toLowerCase());
    return `<tr>
      <td><div class="admin-user">${avatar}
        <div class="admin-user-meta"><strong>${a.name||'Unnamed'}</strong>
        <span>${a.email||a.phone||a.key}</span></div></div></td>
      <td>
        <select class="admin-plan-sel" onchange="adminSetPlan('${a.key.replace(/'/g,"\\'")}',this.value)" ${locked?'disabled':''}>
          <option value="free" ${plan==='free'?'selected':''}>Free</option>
          <option value="pro"  ${plan==='pro' ?'selected':''}>Pro</option>
          <option value="max"  ${plan==='max' ?'selected':''}>Max</option>
        </select>
      </td>
      <td>${admin?'<span class="plan-badge admin">Admin</span>':'<span style="color:var(--text-light);font-size:12px">User</span>'}</td>
      <td style="font-size:11.5px;color:var(--text-mid);white-space:nowrap">
        ${u.fetch||0}f · ${u.croplens||0}c · ${u.pest||0}p
        <div style="font-size:10.5px;color:var(--text-light);margin-top:2px">${a._src}${a.provider?' · '+a.provider:''}</div>
      </td>
      <td><div class="admin-actions">
        <button class="admin-btn" onclick="openAdminEdit('${a.key.replace(/'/g,"\\'")}')"><i class="fas fa-pen"></i> Edit</button>
        <button class="admin-btn gold" onclick="adminToggleAdmin('${a.key.replace(/'/g,"\\'")}')" ${locked?'disabled':''}>${admin?'Revoke':'Make admin'}</button>
        <button class="admin-btn" onclick="adminResetUsage('${a.key.replace(/'/g,"\\'")}')">Reset credits</button>
      </div></td>
    </tr>`;
  }).join('');
}

function findAccount(key){ return _adminAccounts.find(a=>a.key===key); }

function adminPersist(acc){
  try{
    const accs = getAllAccounts();
    accs[acc.key] = { ...(accs[acc.key]||{}), ...acc };
    delete accs[acc.key]._src;
    saveAllAccounts(accs);
    if(typeof fbSaveAccount === 'function') fbSaveAccount(acc.key, accs[acc.key]);
    // if the edited account is the signed-in one, refresh the session
    if(acc.key === userKey() && typeof currentUser !== 'undefined' && currentUser){
      Object.assign(currentUser, accs[acc.key]);
      persistCurrentUser();
      applyPlanGating();
    }
  }catch(e){ console.warn('admin persist failed', e); }
}

function adminSetPlan(key, plan){
  const a = findAccount(key); if(!a) return;
  a.plan = plan;
  const u = getUsage(key); u.cycleStart = Date.now(); saveUsage(u, key);
  adminPersist(a);
  showToast((a.name||key) + ' moved to ' + PLANS[plan].label);
  renderAdminTable();
}

function adminToggleAdmin(key){
  const a = findAccount(key); if(!a) return;
  if(ADMIN_EMAILS.includes((a.email||'').toLowerCase())){
    showToast('The owner account cannot be demoted from here', true); return;
  }
  a.role = (a.role === 'admin') ? 'user' : 'admin';
  adminPersist(a);
  showToast((a.name||key) + (a.role==='admin' ? ' is now an administrator' : ' is now a standard user'));
  renderAdminTable();
}

function adminResetUsage(key){
  saveUsage({fetch:0, croplens:0, pest:0, cycleStart:Date.now()}, key);
  showToast('Credits reset');
  if(key === userKey()) renderCredits();
  renderAdminTable();
}

function openAdminEdit(key){
  const a = findAccount(key); if(!a) return;
  _adminEditKey = key;
  document.getElementById('ae-title').textContent = 'Edit ' + (a.name || 'account');
  document.getElementById('ae-sub').textContent = a.email || a.phone || key;
  document.getElementById('ae-name').value  = a.name || '';
  document.getElementById('ae-phone').value = a.phone || '';
  document.getElementById('ae-plan').value  = a.plan || 'free';
  document.getElementById('ae-role').value  = (a.role==='admin') ? 'admin' : 'user';
  document.getElementById('ae-password').value = '';

  const pwField = document.getElementById('ae-password');
  const note = document.getElementById('ae-password-note');
  const isFirebaseAccount = !!(a.provider === 'google' || a.provider === 'email' || a.uid);
  if(isFirebaseAccount){
    pwField.disabled = true;
    pwField.placeholder = 'Managed by Firebase Auth';
    note.innerHTML = 'This account signs in through '+(a.provider==='google'?'Google':'Firebase email')+
      '. Passwords for these accounts are never stored by SoilScope and cannot be set from the browser — '+
      '<a href="#" onclick="adminSendReset(\''+key.replace(/'/g,"\\'")+'\');return false" style="color:var(--green-600)">send a reset email</a> instead.';
  } else {
    pwField.disabled = false;
    pwField.placeholder = 'Leave blank to keep unchanged';
    note.textContent = 'Legacy phone account. Setting a password here overwrites the one stored on this device.';
  }
  document.getElementById('admin-edit').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeAdminEdit(){
  document.getElementById('admin-edit').classList.remove('open');
  document.body.style.overflow='';
  _adminEditKey = null;
}

function saveAdminEdit(){
  const a = findAccount(_adminEditKey); if(!a){ closeAdminEdit(); return; }
  const locked = ADMIN_EMAILS.includes((a.email||'').toLowerCase());
  a.name  = document.getElementById('ae-name').value.trim() || a.name;
  a.phone = document.getElementById('ae-phone').value.trim();
  if(!locked){
    a.plan = document.getElementById('ae-plan').value;
    a.role = document.getElementById('ae-role').value;
  }
  const pw = document.getElementById('ae-password');
  if(!pw.disabled && pw.value.trim()){ a.password = pw.value.trim(); }
  adminPersist(a);
  closeAdminEdit();
  renderAdminTable();
  showToast('Account updated');
}

async function adminSendReset(key){
  const a = findAccount(key);
  if(!a || !a.email){ showToast('No email address on this account', true); return; }
  if(typeof fbAuth === 'undefined' || !fbAuth){ showToast('Firebase Auth is not configured', true); return; }
  try{
    await fbAuth.sendPasswordResetEmail(a.email);
    showToast('Reset link sent to ' + a.email);
  }catch(e){ showToast(authError(e), true); }
}

function exportAccountsCSV(){
  const head = ['key','name','email','phone','plan','role','provider','source'];
  const rows = _adminAccounts.map(a=>[a.key,a.name||'',a.email||'',a.phone||'',
    a.plan||'free',a.role||'user',a.provider||'',a._src||''].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','));
  const blob = new Blob([head.join(',')+'\n'+rows.join('\n')], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = 'soilscope-accounts.csv'; link.click();
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
}

/* ── boot the membership layer once the session is known ── */
function initMembership(){
  if(typeof currentUser !== 'undefined' && currentUser){
    const em = (currentUser.email||'').toLowerCase();
    if(ADMIN_EMAILS.includes(em)){
      currentUser.plan = 'max';
      currentUser.role = 'admin';
      persistCurrentUser();
    } else if(!currentUser.plan){
      currentUser.plan = 'free';
      persistCurrentUser();
    }
  }
  applyPlanGating();
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('plans-modal')?.addEventListener('click', e=>{
    if(e.target.id === 'plans-modal') closePlans();
  });
  document.getElementById('admin-edit')?.addEventListener('click', e=>{
    if(e.target.id === 'admin-edit') closeAdminEdit();
  });
  document.getElementById('admin-search')?.addEventListener('input', e=>renderAdminTable(e.target.value));
  document.addEventListener('keydown', e=>{
    if(e.key !== 'Escape') return;
    if(document.getElementById('plans-modal')?.classList.contains('open')) closePlans();
    if(document.getElementById('admin-edit')?.classList.contains('open')) closeAdminEdit();
  });
  setTimeout(initMembership, 600);
});


/* One-time purge: earlier builds cached failed translations as the English
   original. Those entries look like {"Edit":"Edit"} and would keep the UI
   half-English forever, so drop identity mappings once per browser. */
(function purgePoisonedTranslCache(){
  try{
    if(localStorage.getItem('soilscope_transl_purged_v2')) return;
    const raw = localStorage.getItem('translCache');
    if(raw){
      const cache = JSON.parse(raw);
      Object.keys(cache).forEach(lang=>{
        const dom = cache[lang] && cache[lang]._dom;
        if(!dom) return;
        Object.keys(dom).forEach(src=>{ if(dom[src] === src) delete dom[src]; });
      });
      localStorage.setItem('translCache', JSON.stringify(cache));
    }
    localStorage.setItem('soilscope_transl_purged_v2','1');
  }catch(e){ console.warn('cache purge skipped:', e.message); }
})();
