// Extracted inline script 1

    (function () {
      "use strict";

      function $(id) {
        return document.getElementById(id);
      }

      // -----------------------------------------------------------------------
      // 1. EXACT 496-LANGUAGE CATALOG (DEFAULT: ENGLISH en-US -> ENGLISH en-US)
      // -----------------------------------------------------------------------
      const CORE_LANGUAGES = [
        { code: "en-US", name: "English (United States)", native: "English", region: "European", rtl: false },
        { code: "en-GB", name: "English (United Kingdom)", native: "English (UK)", region: "European", rtl: false },
        { code: "en-IN", name: "English (India)", native: "English (India)", region: "Indian", rtl: false },
        { code: "hi-IN", name: "Hindi", native: "हिन्दी", region: "Indian", rtl: false },
        { code: "bn-IN", name: "Bengali", native: "বাংলা", region: "Indian", rtl: false },
        { code: "te-IN", name: "Telugu", native: "తెలుగు", region: "Indian", rtl: false },
        { code: "mr-IN", name: "Marathi", native: "मराठी", region: "Indian", rtl: false },
        { code: "ta-IN", name: "Tamil", native: "தமிழ்", region: "Indian", rtl: false },
        { code: "ur-PK", name: "Urdu", native: "اردو", region: "Indian", rtl: true },
        { code: "gu-IN", name: "Gujarati", native: "ગુજરાતી", region: "Indian", rtl: false },
        { code: "kn-IN", name: "Kannada", native: "ಕನ್ನಡ", region: "Indian", rtl: false },
        { code: "ml-IN", name: "Malayalam", native: "മലയാളം", region: "Indian", rtl: false },
        { code: "pa-IN", name: "Punjabi", native: "ਪੰਜਾਬੀ", region: "Indian", rtl: false },
        { code: "or-IN", name: "Odia", native: "ଓଡ଼ିଆ", region: "Indian", rtl: false },
        { code: "as-IN", name: "Assamese", native: "অসমীয়া", region: "Indian", rtl: false },
        { code: "mai-IN", name: "Maithili", native: "मैथिली", region: "Indian", rtl: false },
        { code: "sa-IN", name: "Sanskrit", native: "संस्कृतम्", region: "Indian", rtl: false },
        { code: "ne-NP", name: "Nepali", native: "नेपाली", region: "Indian", rtl: false },
        { code: "si-LK", name: "Sinhala", native: "සිංහල", region: "Indian", rtl: false },
        { code: "sd-PK", name: "Sindhi", native: "سنڌي", region: "Indian", rtl: true },
        { code: "ks-IN", name: "Kashmiri", native: "कॉशुर / کٲشُر", region: "Indian", rtl: true },
        { code: "kok-IN", name: "Konkani", native: "कोंकणी", region: "Indian", rtl: false },
        { code: "doi-IN", name: "Dogri", native: "डोगरी", region: "Indian", rtl: false },
        { code: "mni-IN", name: "Manipuri (Meitei)", native: "মৈতৈলোন্", region: "Indian", rtl: false },
        { code: "sat-IN", name: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ", region: "Indian", rtl: false },
        { code: "brx-IN", name: "Bodo", native: "बड़ो", region: "Indian", rtl: false },
        { code: "bho-IN", name: "Bhojpuri", native: "भोजपुरी", region: "Indian", rtl: false },
        { code: "mag-IN", name: "Magahi", native: "मगही", region: "Indian", rtl: false },
        { code: "hne-IN", name: "Chhattisgarhi", native: "छत्तीसगढ़ी", region: "Indian", rtl: false },
        { code: "raj-IN", name: "Rajasthani", native: "राजस्थानी", region: "Indian", rtl: false },
        { code: "mwr-IN", name: "Marwari", native: "मारवाड़ी", region: "Indian", rtl: false },
        { code: "bgc-IN", name: "Haryanvi", native: "हरियाणवी", region: "Indian", rtl: false },
        { code: "awa-IN", name: "Awadhi", native: "अवधी", region: "Indian", rtl: false },
        { code: "tcy-IN", name: "Tulu", native: "ತುಳು", region: "Indian", rtl: false },
        { code: "lus-IN", name: "Mizo", native: "Mizo ṭawng", region: "Indian", rtl: false },
        { code: "kha-IN", name: "Khasi", native: "Ka Ktien Khasi", region: "Indian", rtl: false },
        { code: "grt-IN", name: "Garo", native: "A·chik", region: "Indian", rtl: false },
        { code: "dz-BT", name: "Dzongkha", native: "རྫོང་ཁ", region: "Indian", rtl: false },
        { code: "dv-MV", name: "Dhivehi", native: "ދިވެހި", region: "Indian", rtl: true },
        { code: "es-ES", name: "Spanish (Spain)", native: "Español", region: "European", rtl: false },
        { code: "es-MX", name: "Spanish (Mexico)", native: "Español (México)", region: "Americas", rtl: false },
        { code: "fr-FR", name: "French", native: "Français", region: "European", rtl: false },
        { code: "de-DE", name: "German", native: "Deutsch", region: "European", rtl: false },
        { code: "it-IT", name: "Italian", native: "Italiano", region: "European", rtl: false },
        { code: "pt-PT", name: "Portuguese (Portugal)", native: "Português", region: "European", rtl: false },
        { code: "pt-BR", name: "Portuguese (Brazil)", native: "Português (Brasil)", region: "Americas", rtl: false },
        { code: "ru-RU", name: "Russian", native: "Русский", region: "European", rtl: false },
        { code: "uk-UA", name: "Ukrainian", native: "Українська", region: "European", rtl: false },
        { code: "pl-PL", name: "Polish", native: "Polski", region: "European", rtl: false },
        { code: "nl-NL", name: "Dutch", native: "Nederlands", region: "European", rtl: false },
        { code: "sv-SE", name: "Swedish", native: "Svenska", region: "European", rtl: false },
        { code: "no-NO", name: "Norwegian", native: "Norsk", region: "European", rtl: false },
        { code: "da-DK", name: "Danish", native: "Dansk", region: "European", rtl: false },
        { code: "fi-FI", name: "Finnish", native: "Suomi", region: "European", rtl: false },
        { code: "el-GR", name: "Greek", native: "Ελληνικά", region: "European", rtl: false },
        { code: "cs-CZ", name: "Czech", native: "Čeština", region: "European", rtl: false },
        { code: "ro-RO", name: "Romanian", native: "Română", region: "European", rtl: false },
        { code: "hu-HU", name: "Hungarian", native: "Magyar", region: "European", rtl: false },
        { code: "bg-BG", name: "Bulgarian", native: "Български", region: "European", rtl: false },
        { code: "hr-HR", name: "Croatian", native: "Hrvatski", region: "European", rtl: false },
        { code: "sr-RS", name: "Serbian", native: "Српски", region: "European", rtl: false },
        { code: "sk-SK", name: "Slovak", native: "Slovenčina", region: "European", rtl: false },
        { code: "sl-SI", name: "Slovenian", native: "Slovenščina", region: "European", rtl: false },
        { code: "lt-LT", name: "Lithuanian", native: "Lietuvių", region: "European", rtl: false },
        { code: "lv-LV", name: "Latvian", native: "Latviešu", region: "European", rtl: false },
        { code: "et-EE", name: "Estonian", native: "Eesti", region: "European", rtl: false },
        { code: "ga-IE", name: "Irish", native: "Gaeilge", region: "European", rtl: false },
        { code: "cy-GB", name: "Welsh", native: "Cymraeg", region: "European", rtl: false },
        { code: "gd-GB", name: "Scottish Gaelic", native: "Gàidhlig", region: "European", rtl: false },
        { code: "eu-ES", name: "Basque", native: "Euskara", region: "European", rtl: false },
        { code: "ca-ES", name: "Catalan", native: "Català", region: "European", rtl: false },
        { code: "gl-ES", name: "Galician", native: "Galego", region: "European", rtl: false },
        { code: "is-IS", name: "Icelandic", native: "Íslenska", region: "European", rtl: false },
        { code: "mt-MT", name: "Maltese", native: "Malti", region: "European", rtl: false },
        { code: "sq-AL", name: "Albanian", native: "Shqip", region: "European", rtl: false },
        { code: "mk-MK", name: "Macedonian", native: "Македонски", region: "European", rtl: false },
        { code: "bs-BA", name: "Bosnian", native: "Bosanski", region: "European", rtl: false },
        { code: "be-BY", name: "Belarusian", native: "Беларуская", region: "European", rtl: false },
        { code: "zh-CN", name: "Chinese (Mandarin Simplified)", native: "简体中文", region: "Asian", rtl: false },
        { code: "zh-TW", name: "Chinese (Traditional)", native: "繁體中文", region: "Asian", rtl: false },
        { code: "yue-HK", name: "Cantonese", native: "廣東話", region: "Asian", rtl: false },
        { code: "ja-JP", name: "Japanese", native: "日本語", region: "Asian", rtl: false },
        { code: "ko-KR", name: "Korean", native: "한국어", region: "Asian", rtl: false },
        { code: "vi-VN", name: "Vietnamese", native: "Tiếng Việt", region: "Asian", rtl: false },
        { code: "th-TH", name: "Thai", native: "ไทย", region: "Asian", rtl: false },
        { code: "id-ID", name: "Indonesian", native: "Bahasa Indonesia", region: "Asian", rtl: false },
        { code: "ms-MY", name: "Malay", native: "Bahasa Melayu", region: "Asian", rtl: false },
        { code: "tl-PH", name: "Filipino (Tagalog)", native: "Tagalog", region: "Asian", rtl: false },
        { code: "ceb-PH", name: "Cebuano", native: "Sinugbuanong Binisaya", region: "Asian", rtl: false },
        { code: "ilo-PH", name: "Ilocano", native: "Ilokano", region: "Asian", rtl: false },
        { code: "jv-ID", name: "Javanese", native: "Basa Jawa", region: "Asian", rtl: false },
        { code: "su-ID", name: "Sundanese", native: "Basa Sunda", region: "Asian", rtl: false },
        { code: "my-MM", name: "Burmese", native: "မြန်မာစာ", region: "Asian", rtl: false },
        { code: "km-KH", name: "Khmer", native: "ភាសាខ្មែរ", region: "Asian", rtl: false },
        { code: "lo-LA", name: "Lao", native: "ພາສາລາວ", region: "Asian", rtl: false },
        { code: "mn-MN", name: "Mongolian", native: "Монгол", region: "Asian", rtl: false },
        { code: "bo-CN", name: "Tibetan", native: "བོད་སྐད", region: "Asian", rtl: false },
        { code: "ar-SA", name: "Arabic (Modern Standard)", native: "العربية", region: "MiddleEast", rtl: true },
        { code: "ar-EG", name: "Arabic (Egyptian)", native: "مصري", region: "MiddleEast", rtl: true },
        { code: "ar-AE", name: "Arabic (Gulf)", native: "خليجي", region: "MiddleEast", rtl: true },
        { code: "he-IL", name: "Hebrew", native: "עברית", region: "MiddleEast", rtl: true },
        { code: "fa-IR", name: "Persian (Farsi)", native: "فارسی", region: "MiddleEast", rtl: true },
        { code: "ps-AF", name: "Pashto", native: "پښتو", region: "MiddleEast", rtl: true },
        { code: "ku-TR", name: "Kurdish (Kurmanji)", native: "Kurmancî", region: "MiddleEast", rtl: false },
        { code: "ckb-IQ", name: "Kurdish (Sorani)", native: "سۆرانی", region: "MiddleEast", rtl: true },
        { code: "tr-TR", name: "Turkish", native: "Türkçe", region: "MiddleEast", rtl: false },
        { code: "az-AZ", name: "Azerbaijani", native: "Azərbaycan", region: "MiddleEast", rtl: false },
        { code: "ka-GE", name: "Georgian", native: "ქართული", region: "MiddleEast", rtl: false },
        { code: "hy-AM", name: "Armenian", native: "Հայերեն", region: "MiddleEast", rtl: false },
        { code: "kk-KZ", name: "Kazakh", native: "Қазақ тілі", region: "MiddleEast", rtl: false },
        { code: "uz-UZ", name: "Uzbek", native: "Oʻzbekcha", region: "MiddleEast", rtl: false },
        { code: "ky-KG", name: "Kyrgyz", native: "Кыргызча", region: "MiddleEast", rtl: false },
        { code: "tg-TJ", name: "Tajik", native: "Тоҷикӣ", region: "MiddleEast", rtl: false },
        { code: "tk-TM", name: "Turkmen", native: "Türkmençe", region: "MiddleEast", rtl: false },
        { code: "sw-KE", name: "Swahili", native: "Kiswahili", region: "African", rtl: false },
        { code: "am-ET", name: "Amharic", native: "አማርኛ", region: "African", rtl: false },
        { code: "ha-NG", name: "Hausa", native: "Hausa", region: "African", rtl: false },
        { code: "yo-NG", name: "Yoruba", native: "Yorùbá", region: "African", rtl: false },
        { code: "ig-NG", name: "Igbo", native: "Asụsụ Igbo", region: "African", rtl: false },
        { code: "zu-ZA", name: "Zulu", native: "isiZulu", region: "African", rtl: false },
        { code: "xh-ZA", name: "Xhosa", native: "isiXhosa", region: "African", rtl: false },
        { code: "af-ZA", name: "Afrikaans", native: "Afrikaans", region: "African", rtl: false },
        { code: "so-SO", name: "Somali", native: "Soomaali", region: "African", rtl: false },
        { code: "om-ET", name: "Oromo", native: "Afaan Oromoo", region: "African", rtl: false },
        { code: "ti-ER", name: "Tigrinya", native: "ትግርኛ", region: "African", rtl: false },
        { code: "rw-RW", name: "Kinyarwanda", native: "Ikinyarwanda", region: "African", rtl: false },
        { code: "sn-ZW", name: "Shona", native: "chiShona", region: "African", rtl: false },
        { code: "mg-MG", name: "Malagasy", native: "Malagasy", region: "African", rtl: false },
        { code: "qu-PE", name: "Quechua", native: "Runasimi", region: "Americas", rtl: false },
        { code: "gn-PY", name: "Guarani", native: "Avañe'ẽ", region: "Americas", rtl: false },
        { code: "ay-BO", name: "Aymara", native: "Aymar aru", region: "Americas", rtl: false },
        { code: "ht-HT", name: "Haitian Creole", native: "Kreyòl Ayisyen", region: "Americas", rtl: false },
        { code: "mi-NZ", name: "Maori", native: "Te Reo Māori", region: "Americas", rtl: false },
        { code: "sm-WS", name: "Samoan", native: "Gagana Samoa", region: "Americas", rtl: false },
        { code: "haw-US", name: "Hawaiian", native: "ʻŌlelo Hawaiʻi", region: "Americas", rtl: false },
        { code: "fj-FJ", name: "Fijian", native: "Vosa Vakaviti", region: "Americas", rtl: false },
        { code: "ase", name: "American Sign Language (ASL)", native: "ASL", region: "Sign", rtl: false },
        { code: "ins", name: "Indian Sign Language (ISL)", native: "ISL", region: "Sign", rtl: false },
        { code: "bfi", name: "British Sign Language (BSL)", native: "BSL", region: "Sign", rtl: false },
        { code: "asf", name: "Australian Sign Language (Auslan)", native: "Auslan", region: "Sign", rtl: false },
        { code: "jsl", name: "Japanese Sign Language (JSL)", native: "日本手話", region: "Sign", rtl: false },
        { code: "fsl", name: "French Sign Language (LSF)", native: "LSF", region: "Sign", rtl: false },
        { code: "gsg", name: "German Sign Language (DGS)", native: "DGS", region: "Sign", rtl: false },
        { code: "ils", name: "International Sign (IS)", native: "International Sign", region: "Sign", rtl: false }
      ];

      const EXTRA_REGIONAL_LIST = [
        ["Angika", "Indian"], ["Bajjika", "Indian"], ["Bundeli", "Indian"], ["Bagheli", "Indian"],
        ["Braj Bhasha", "Indian"], ["Garhwali", "Indian"], ["Kumaoni", "Indian"], ["Himachali (Pahari)", "Indian"],
        ["Kangri", "Indian"], ["Mandeali", "Indian"], ["Kullui", "Indian"], ["Chameali", "Indian"],
        ["Jaunsari", "Indian"], ["Sirmauri", "Indian"], ["Kinnauri", "Indian"], ["Ladakhi", "Indian"],
        ["Balti", "Indian"], ["Shina", "Indian"], ["Burushaski", "Indian"], ["Khowar", "Indian"],
        ["Hindko", "Indian"], ["Saraiki", "Indian"], ["Pothwari", "Indian"], ["Gojri", "Indian"],
        ["Mewati", "Indian"], ["Dhundhari", "Indian"], ["Harauti", "Indian"], ["Mewari", "Indian"],
        ["Shekhawati", "Indian"], ["Bagri", "Indian"], ["Malvi", "Indian"], ["Nimadi", "Indian"],
        ["Khandeshi (Ahirani)", "Indian"], ["Varhadi", "Indian"], ["Gondi", "Indian"], ["Kurukh (Oraon)", "Indian"],
        ["Mundari", "Indian"], ["Ho", "Indian"], ["Kharia", "Indian"], ["Bhili", "Indian"],
        ["Wagdi", "Indian"], ["Halbi", "Indian"], ["Bhatri", "Indian"], ["Duruwa", "Indian"],
        ["Koya", "Indian"], ["Kui", "Indian"], ["Kuvi", "Indian"], ["Savara (Sora)", "Indian"],
        ["Juang", "Indian"], ["Bhumij", "Indian"], ["Kodava (Coorgi)", "Indian"], ["Beary", "Indian"],
        ["Konkani (Goan)", "Indian"], ["Malvani", "Indian"], ["Dakhini", "Indian"], ["Saurashtra", "Indian"],
        ["Kutchi", "Indian"], ["Vaghri", "Indian"], ["Sylheti", "Indian"], ["Chittagonian", "Indian"],
        ["Rangpuri", "Indian"], ["Chakma", "Indian"], ["Tripuri (Kokborok)", "Indian"], ["Bishnupriya Manipuri", "Indian"],
        ["Karbi", "Indian"], ["Dimasa", "Indian"], ["Rabha", "Indian"], ["Tiwa", "Indian"],
        ["Mising", "Indian"], ["Deori", "Indian"], ["Nyishi", "Indian"], ["Adi", "Indian"],
        ["Galo", "Indian"], ["Apatani", "Indian"], ["Tagin", "Indian"], ["Mishmi", "Indian"],
        ["Monpa", "Indian"], ["Nocte", "Indian"], ["Wancho", "Indian"], ["Tangsa", "Indian"],
        ["Ao Naga", "Indian"], ["Angami Naga", "Indian"], ["Sema (Sumi)", "Indian"], ["Lotha", "Indian"],
        ["Tangkhul", "Indian"], ["Mao", "Indian"], ["Konyak", "Indian"], ["Chakhesang", "Indian"],
        ["Zeme", "Indian"], ["Rengma", "Indian"], ["Hmar", "Indian"], ["Paite", "Indian"],
        ["Thadou (Kuki)", "Indian"], ["Vaiphei", "Indian"], ["Simte", "Indian"], ["Mara", "Indian"],
        ["Lai", "Indian"], ["Lepcha", "Indian"], ["Limbu", "Indian"], ["Tamang", "Indian"],
        ["Newar (Nepal Bhasa)", "Indian"], ["Gurung", "Indian"], ["Magar", "Indian"], ["Rai", "Indian"],
        ["Sherpa", "Indian"], ["Tharu", "Indian"], ["Tshangla", "Indian"], ["Brahui", "Indian"],
        ["Luxembourgish", "European"], ["Faroese", "European"], ["Frisian (West)", "European"], ["Frisian (North)", "European"],
        ["Low German", "European"], ["Bavarian", "European"], ["Swabian", "European"], ["Swiss German", "European"],
        ["Alemannic", "European"], ["Alsatian", "European"], ["Occitan", "European"], ["Breton", "European"],
        ["Corsican", "European"], ["Sardinian", "European"], ["Sicilian", "European"], ["Neapolitan", "European"],
        ["Venetian", "European"], ["Lombard", "European"], ["Piedmontese", "European"], ["Ligurian", "European"],
        ["Friulian", "European"], ["Ladin", "European"], ["Romansh", "European"], ["Asturian", "European"],
        ["Aragonese", "European"], ["Leonese", "European"], ["Mirandese", "European"], ["Extremaduran", "European"],
        ["Manx", "European"], ["Cornish", "European"], ["Scots", "European"], ["Ulster Scots", "European"],
        ["Walloon", "European"], ["Picard", "European"], ["Norman", "European"], ["Franco-Provençal", "European"],
        ["Aromanian", "European"], ["Megleno-Romanian", "European"], ["Istro-Romanian", "European"], ["Rusyn", "European"],
        ["Silesian", "European"], ["Kashubian", "European"], ["Upper Sorbian", "European"], ["Lower Sorbian", "European"],
        ["Latgalian", "European"], ["Samogitian", "European"], ["Võro", "European"], ["Livonian", "European"],
        ["Karelian", "European"], ["Veps", "European"], ["Ingrian", "European"], ["Northern Sámi", "European"],
        ["Lule Sámi", "European"], ["Southern Sámi", "European"], ["Inari Sámi", "European"], ["Skolt Sámi", "European"],
        ["Komi", "European"], ["Udmurt", "European"], ["Mari (Meadow)", "European"], ["Mari (Hill)", "European"],
        ["Erzya", "European"], ["Moksha", "European"], ["Chuvash", "European"], ["Tatar", "European"],
        ["Bashkir", "European"], ["Kalmyk", "European"], ["Chechen", "European"], ["Ingush", "European"],
        ["Avar", "European"], ["Lezgian", "European"], ["Dargwa", "European"], ["Lak", "European"],
        ["Kabardian", "European"], ["Adyghe", "European"], ["Ossetian", "European"], ["Karachay-Balkar", "European"],
        ["Kumyk", "European"], ["Nogai", "European"], ["Crimean Tatar", "European"], ["Gagauz", "European"],
        ["Romani (Vlax)", "European"], ["Yiddish", "European"], ["Ladino", "European"], ["Hokkien (Min Nan)", "Asian"],
        ["Teochew", "Asian"], ["Hakka", "Asian"], ["Shanghainese (Wu)", "Asian"], ["Sichuanese", "Asian"],
        ["Gan Chinese", "Asian"], ["Xiang Chinese", "Asian"], ["Fuzhounese", "Asian"], ["Okinawan", "Asian"],
        ["Ainu", "Asian"], ["Jeju", "Asian"], ["Zhuang", "Asian"], ["Hmong", "Asian"],
        ["Mien (Yao)", "Asian"], ["Yi (Nuosu)", "Asian"], ["Bai", "Asian"], ["Naxi", "Asian"],
        ["Lisu", "Asian"], ["Lahu", "Asian"], ["Akha", "Asian"], ["Jingpho (Kachin)", "Asian"],
        ["Shan", "Asian"], ["Karen (S'gaw)", "Asian"], ["Mon", "Asian"], ["Chin (Hakha)", "Asian"],
        ["Rakhine", "Asian"], ["Wa", "Asian"], ["Khmu", "Asian"], ["Isan", "Asian"],
        ["Northern Thai", "Asian"], ["Southern Thai", "Asian"], ["Cham", "Asian"], ["Acehnese", "Asian"],
        ["Minangkabau", "Asian"], ["Batak Toba", "Asian"], ["Batak Karo", "Asian"], ["Banjarese", "Asian"],
        ["Buginese", "Asian"], ["Makassarese", "Asian"], ["Madurese", "Asian"], ["Balinese", "Asian"],
        ["Sasak", "Asian"], ["Betawi", "Asian"], ["Lampung", "Asian"], ["Dayak (Ngaju)", "Asian"],
        ["Iban", "Asian"], ["Kadazandusun", "Asian"], ["Bajau", "Asian"], ["Tausug", "Asian"],
        ["Maranao", "Asian"], ["Maguindanaon", "Asian"], ["Hiligaynon", "Asian"], ["Waray-Waray", "Asian"],
        ["Bikol", "Asian"], ["Kapampangan", "Asian"], ["Pangasinan", "Asian"], ["Chavacano", "Asian"],
        ["Tetum", "Asian"], ["Tok Pisin", "Asian"], ["Bislama", "Asian"], ["Buryat", "Asian"],
        ["Tuvan", "Asian"], ["Yakut (Sakha)", "Asian"], ["Altai", "Asian"], ["Khakas", "Asian"],
        ["Evenki", "Asian"], ["Manchu", "Asian"], ["Uyghur", "MiddleEast"], ["Balochi", "MiddleEast"],
        ["Dari", "MiddleEast"], ["Gilaki", "MiddleEast"], ["Mazanderani", "MiddleEast"], ["Luri", "MiddleEast"],
        ["Talysh", "MiddleEast"], ["Zazaki", "MiddleEast"], ["Abkhaz", "MiddleEast"], ["Mingrelian", "MiddleEast"],
        ["Svan", "MiddleEast"], ["Karakalpak", "MiddleEast"], ["Khorasani Turkic", "MiddleEast"], ["Qashqai", "MiddleEast"],
        ["Arabic (Levantine)", "MiddleEast"], ["Arabic (Moroccan)", "MiddleEast"], ["Arabic (Iraqi)", "MiddleEast"], ["Arabic (Sudanese)", "MiddleEast"],
        ["Tamazight (Berber)", "African"], ["Kabyle", "African"], ["Tachelhit", "African"], ["Riffian", "African"],
        ["Wolof", "African"], ["Fula (Pulaar)", "African"], ["Mandinka", "African"], ["Bambara", "African"],
        ["Akan (Twi)", "African"], ["Ewe", "African"], ["Ga", "African"], ["Fon", "African"],
        ["Mossi", "African"], ["Lingala", "African"], ["Kongo", "African"], ["Tshiluba", "African"],
        ["Luganda", "African"], ["Kikuyu", "African"], ["Luo", "African"], ["Kamba", "African"],
        ["Maasai", "African"], ["Kirundi", "African"], ["Chichewa (Nyanja)", "African"], ["Bemba", "African"],
        ["Tonga (Zambia)", "African"], ["Lozi", "African"], ["Tswana", "African"], ["Sesotho", "African"],
        ["Sepedi", "African"], ["Swati", "African"], ["Tsonga", "African"], ["Venda", "African"],
        ["Ndebele", "African"], ["Oshiwambo", "African"], ["Herero", "African"], ["Afar", "African"],
        ["Saho", "African"], ["Sidamo", "African"], ["Wolaytta", "African"], ["Kanuri", "African"],
        ["Tiv", "African"], ["Ibibio", "African"], ["Efik", "African"], ["Urhobo", "African"],
        ["Nahuatl", "Americas"], ["Maya (Yucatec)", "Americas"], ["K'iche'", "Americas"], ["Mam", "Americas"],
        ["Q'eqchi'", "Americas"], ["Zapotec", "Americas"], ["Mixtec", "Americas"], ["Otomi", "Americas"],
        ["Totonac", "Americas"], ["Navajo", "Americas"], ["Cherokee", "Americas"], ["Ojibwe", "Americas"],
        ["Cree", "Americas"], ["Inuktitut", "Americas"], ["Greenlandic (Kalaallisut)", "Americas"], ["Lakota", "Americas"],
        ["Dakota", "Americas"], ["Choctaw", "Americas"], ["Apache", "Americas"], ["Mapudungun", "Americas"],
        ["Wayuu", "Americas"], ["Papiamento", "Americas"], ["Sranan Tongo", "Americas"], ["Jamaican Patois", "Americas"],
        ["Tongan", "Americas"], ["Tahitian", "Americas"], ["Chamorro", "Americas"], ["Palauan", "Americas"],
        ["Marshallese", "Americas"], ["Gilbertese", "Americas"], ["Bislama (Vanuatu)", "Americas"], ["Tokelauan", "Americas"]
      ];

      function buildLanguageCatalog() {
        const list = CORE_LANGUAGES.slice();
        const usedCodes = new Set(list.map((l) => l.code));

        EXTRA_REGIONAL_LIST.forEach(([name, region], idx) => {
          const slug = name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 4) || "lang";
          const seqNumber = CORE_LANGUAGES.length + idx + 1;
          let code = `${slug}-${seqNumber}`;
          while (usedCodes.has(code)) {
            code += "x";
          }
          usedCodes.add(code);
          list.push({
            code,
            name,
            native: name,
            region,
            rtl: false
          });
        });

        return list;
      }

      const LANGUAGES = buildLanguageCatalog();

      // -----------------------------------------------------------------------
      // 2. UI LOCALIZATION DICTIONARY (UPDATES UI WHEN TARGET LANGUAGE CHANGES)
      // -----------------------------------------------------------------------
      const UI_I18N = {
        en: {
          brandSub: "Live Speech, Vision & Call Bridge",
          navMic: "Start Live Mic",
          navVision: "Scan Lens OCR",
          navCall: "Live Call Translator",
          navStranger: "Stranger Bridge",
          voiceBtn: "Voice",
          sourceCaption: "I Speak (Source)",
          targetCaption: "Translate To (Target)",
          micTitle: "Start Live Mic",
          micSubtitle: "Speak naturally or type any phrase for real-time translation and voice playback.",
          listenBtn: "Listen",
          autospeakLabel: "Auto-Speak",
          visionTitle: "Scan Lens OCR",
          visionSubtitle: "Click a photo with your camera, upload an image, or scan printed signs & documents to extract and translate text.",
          callTitle: "Live Call Translator",
          callSubtitle: "Turn on Live Call once: what the caller speaks transfers to your language, and what you speak transfers to theirs.",
          strangerTitle: "Stranger Bridge",
          strangerSubtitle: "Face-to-face split conversation screen with 180° top-card flip for across-the-table clarity."
        },
        hi: {
          brandSub: "लाइव स्पीच, विज़न और कॉल ब्रिज",
          navMic: "लाइव माइक शुरू करें",
          navVision: "स्कैन लेंस OCR",
          navCall: "लाइव कॉल अनुवादक",
          navStranger: "स्ट्रेंजर ब्रिज",
          voiceBtn: "आवाज़",
          sourceCaption: "मैं बोलता हूँ (स्रोत)",
          targetCaption: "अनुवाद भाषा (लक्ष्य)",
          micTitle: "लाइव माइक शुरू करें",
          micSubtitle: "रीयल-टाइम अनुवाद और आवाज़ प्लेबैक के लिए स्वाभाविक रूप से बोलें या कोई वाक्य लिखें।",
          listenBtn: "सुनें",
          autospeakLabel: "ऑटो-स्पीक",
          visionTitle: "स्कैन लेंस OCR",
          visionSubtitle: "टेक्स्ट निकालने और अनुवाद करने के लिए कैमरे से फ़ोटो लें, इमेज अपलोड करें या दस्तावेज़ स्कैन करें।",
          callTitle: "लाइव कॉल अनुवादक",
          callSubtitle: "एक बार लाइव कॉल चालू करें: कॉलर जो बोलता है वह आपकी भाषा में और आपकी बात उनकी भाषा में बदलेगी।",
          strangerTitle: "स्ट्रेंजर ब्रिज",
          strangerSubtitle: "आमने-सामने बातचीत के लिए 180° कार्ड फ्लिप के साथ स्प्लिट स्क्रीन।"
        },
        es: {
          brandSub: "Puente en vivo de voz, visión y llamadas",
          navMic: "Iniciar Micrófono",
          navVision: "Escáner OCR",
          navCall: "Traductor de Llamadas",
          navStranger: "Puente Cara a Cara",
          voiceBtn: "Voz",
          sourceCaption: "Yo hablo (Origen)",
          targetCaption: "Traducir a (Destino)",
          micTitle: "Iniciar Micrófono en Vivo",
          micSubtitle: "Habla con naturalidad o escribe cualquier frase para traducirla y escucharla al instante.",
          listenBtn: "Escuchar",
          autospeakLabel: "Voz automática",
          visionTitle: "Escáner OCR",
          visionSubtitle: "Toma una foto, sube una imagen o escanea carteles y documentos para extraer y traducir texto.",
          callTitle: "Traductor de Llamadas en Vivo",
          callSubtitle: "Activa la llamada en vivo una vez: lo que dice la otra persona pasa a tu idioma y lo tuyo al suyo.",
          strangerTitle: "Puente Cara a Cara",
          strangerSubtitle: "Pantalla dividida con giro de 180° para conversar frente a frente."
        },
        fr: {
          brandSub: "Pont vocal, vision et appels en direct",
          navMic: "Démarrer le Micro",
          navVision: "Scanner OCR",
          navCall: "Traducteur d'Appel",
          navStranger: "Pont Face à Face",
          voiceBtn: "Voix",
          sourceCaption: "Je parle (Source)",
          targetCaption: "Traduire vers (Cible)",
          micTitle: "Démarrer le Micro en Direct",
          micSubtitle: "Parlez naturellement ou saisissez une phrase pour une traduction et lecture vocale instantanées.",
          listenBtn: "Écouter",
          autospeakLabel: "Lecture auto",
          visionTitle: "Scanner OCR",
          visionSubtitle: "Prenez une photo, importez une image ou scannez des documents pour extraire et traduire le texte.",
          callTitle: "Traducteur d'Appel en Direct",
          callSubtitle: "Activez l'appel en direct : les paroles de votre interlocuteur sont traduites dans votre langue et inversement.",
          strangerTitle: "Pont Face à Face",
          strangerSubtitle: "Écran partagé avec rotation à 180° pour discuter face à face."
        },
        de: {
          brandSub: "Live-Sprach-, Kamera- & Anruf-Brücke",
          navMic: "Live-Mikro starten",
          navVision: "Scan-Linse OCR",
          navCall: "Live-Anrufübersetzer",
          navStranger: "Gesprächsbrücke",
          voiceBtn: "Stimme",
          sourceCaption: "Ich spreche (Quelle)",
          targetCaption: "Übersetzen in (Ziel)",
          micTitle: "Live-Mikro starten",
          micSubtitle: "Sprechen Sie natürlich oder geben Sie einen Satz für Echtzeit-Übersetzung und Sprachausgabe ein.",
          listenBtn: "Anhören",
          autospeakLabel: "Auto-Sprechen",
          visionTitle: "Scan-Linse OCR",
          visionSubtitle: "Foto aufnehmen, Bild hochladen oder Schilder und Dokumente scannen und übersetzen.",
          callTitle: "Live-Anrufübersetzer",
          callSubtitle: "Live-Anruf einmal einschalten: Eingehende Sprache wird in Ihre Sprache übertragen und umgekehrt.",
          strangerTitle: "Gesprächsbrücke",
          strangerSubtitle: "Geteilter Bildschirm mit 180°-Drehung für Gespräche am Tisch."
        },
        ar: {
          brandSub: "جسر الترجمة الفورية للصوت والكاميرا والمكالمات",
          navMic: "بدء الميكروفون المباشر",
          navVision: "ماسح الكاميرا OCR",
          navCall: "مترجم المكالمات المباشر",
          navStranger: "جسر المحادثة",
          voiceBtn: "الصوت",
          sourceCaption: "أتحدث (المصدر)",
          targetCaption: "الترجمة إلى (الهدف)",
          micTitle: "بدء الميكروفون المباشر",
          micSubtitle: "تحدث بشكل طبيعي أو اكتب أي عبارة للترجمة الفورية والنطق الصوتي.",
          listenBtn: "استماع",
          autospeakLabel: "نطق تلقائي",
          visionTitle: "ماسح الكاميرا OCR",
          visionSubtitle: "التقط صورة بالكاميرا أو ارفع صورة أو امسح المستندات لاستخراج النص وترجمته.",
          callTitle: "مترجم المكالمات المباشر",
          callSubtitle: "شغّل المكالمة المباشرة مرة واحدة: ينتقل كلام المتصل إلى لغتك وينتقل كلامك إلى لغته.",
          strangerTitle: "جسر المحادثة",
          strangerSubtitle: "شاشة مقسمة وجهاً لوجه مع قلب البطاقة العلوية 180 درجة."
        }
      };

      // -----------------------------------------------------------------------
      // 3. APPLICATION STATE & HELPERS
      // -----------------------------------------------------------------------
      const state = {
        theme: "ocean-light",
        sourceLang: "en-US",
        targetLang: "en-US",
        activePanel: "panel-mic",
        micListening: false,
        recognition: null,
        callActive: false,
        callMuted: false,
        pipMinimized: false,
        strangerFlipped: false,
        strangerSwapped: false,
        modalSlot: "target",
        modalRegion: "ALL",
        speechRate: 1.0,
        speechPitch: 1.0,
        visionStream: null,
        visionImageDataUrl: null,
        translationCache: new Map()
      };

      const SUN_ICON_SVG = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`;
      const MOON_ICON_SVG = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;

      function getLangObj(code) {
        return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
      }

      let toastTimer = null;
      function showToast(message) {
        const banner = $("toast-banner");
        if (!banner) return;
        banner.textContent = message;
        banner.classList.remove("hidden");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          banner.classList.add("hidden");
        }, 2600);
      }

      function applyTheme(themeName) {
        state.theme = themeName === "ocean-dark" ? "ocean-dark" : "ocean-light";
        document.documentElement.setAttribute("data-theme", state.theme);
        const iconHtml = state.theme === "ocean-dark" ? SUN_ICON_SVG : MOON_ICON_SVG;
        document.querySelectorAll(".theme-icon-slot").forEach((slot) => {
          slot.innerHTML = iconHtml;
        });
      }

      function toggleTheme() {
        applyTheme(state.theme === "ocean-light" ? "ocean-dark" : "ocean-light");
      }

      function copyText(text) {
        const clean = (text || "").trim();
        if (!clean) {
          showToast("Nothing to copy");
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(clean).then(() => {
            showToast("Copied to clipboard");
          }).catch(() => {
            fallbackCopy(clean);
          });
        } else {
          fallbackCopy(clean);
        }
      }

      function fallbackCopy(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("Copied to clipboard");
        } catch (err) {
          showToast("Copy unavailable");
        }
        document.body.removeChild(ta);
      }

      function speakText(text, langCode, rateOverride) {
        const clean = (text || "").trim();
        if (!clean || !("speechSynthesis" in window)) return;
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(clean);
          utter.lang = langCode || "en-US";
          utter.rate = typeof rateOverride === "number" ? rateOverride : state.speechRate;
          utter.pitch = state.speechPitch;
          const voices = window.speechSynthesis.getVoices();
          const basePrefix = (langCode || "en").split("-")[0].toLowerCase();
          const match =
            voices.find((v) => v.lang.toLowerCase() === (langCode || "").toLowerCase()) ||
            voices.find((v) => v.lang.toLowerCase().startsWith(basePrefix));
          if (match) utter.voice = match;
          window.speechSynthesis.speak(utter);
        } catch (err) {
          // Ignore speech synthesis errors on restricted environments
        }
      }

      // -----------------------------------------------------------------------
      // 4. TRANSLATION ENGINE (LIVE API + CACHE + SAME-LANGUAGE PASSTHROUGH)
      // -----------------------------------------------------------------------
      async function translateText(text, srcCode, dstCode) {
        const clean = (text || "").trim();
        if (!clean) return "";

        const srcObj = getLangObj(srcCode);
        const dstObj = getLangObj(dstCode);
        const srcBase = srcObj.code.split("-")[0].toLowerCase();
        const dstBase = dstObj.code.split("-")[0].toLowerCase();

        if (srcObj.code === dstObj.code || (srcBase === "en" && dstBase === "en")) {
          return clean;
        }

        const cacheKey = `${srcObj.code}|${dstObj.code}|${clean}`;
        if (state.translationCache.has(cacheKey)) {
          return state.translationCache.get(cacheKey);
        }

        try {
          const pair = `${encodeURIComponent(srcBase)}|${encodeURIComponent(dstBase)}`;
          const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${pair}`;
          const res = await fetch(url);
          if (res.ok) {
            const data = await res.json();
            const translated = data && data.responseData && data.responseData.translatedText;
            if (translated && !translated.toUpperCase().includes("INVALID LANGUAGE PAIR")) {
              state.translationCache.set(cacheKey, translated);
              return translated;
            }
          }
        } catch (err) {
          // Graceful offline/network fallback below
        }

        const fallback = `[${dstObj.native}] ${clean}`;
        state.translationCache.set(cacheKey, fallback);
        return fallback;
      }

      // -----------------------------------------------------------------------
      // 5. UI LOCALIZATION & SYNCHRONIZATION
      // -----------------------------------------------------------------------
      function localizeInterface(langObj) {
        const base = (langObj.code || "en").split("-")[0].toLowerCase();
        const pack = UI_I18N[base] || UI_I18N.en;

        document.documentElement.setAttribute("dir", langObj.rtl ? "rtl" : "ltr");

        if ($("ui-brand-sub")) $("ui-brand-sub").textContent = pack.brandSub;
        if ($("nav-label-mic")) $("nav-label-mic").textContent = pack.navMic;
        if ($("nav-label-vision")) $("nav-label-vision").textContent = pack.navVision;
        if ($("nav-label-call")) $("nav-label-call").textContent = pack.navCall;
        if ($("nav-label-stranger")) $("nav-label-stranger").textContent = pack.navStranger;
        if ($("ui-voice-btn")) $("ui-voice-btn").textContent = pack.voiceBtn;
        if ($("ui-source-caption")) $("ui-source-caption").textContent = pack.sourceCaption;
        if ($("ui-target-caption")) $("ui-target-caption").textContent = pack.targetCaption;
        if ($("ui-mic-title")) $("ui-mic-title").textContent = pack.micTitle;
        if ($("ui-mic-subtitle")) $("ui-mic-subtitle").textContent = pack.micSubtitle;
        if ($("ui-listen-btn")) $("ui-listen-btn").textContent = pack.listenBtn;
        if ($("ui-autospeak-label")) $("ui-autospeak-label").textContent = pack.autospeakLabel;
        if ($("ui-vision-title")) $("ui-vision-title").textContent = pack.visionTitle;
        if ($("ui-vision-subtitle")) $("ui-vision-subtitle").textContent = pack.visionSubtitle;
        if ($("ui-call-title")) $("ui-call-title").textContent = pack.callTitle;
        if ($("ui-call-subtitle")) $("ui-call-subtitle").textContent = pack.callSubtitle;
        if ($("ui-stranger-title")) $("ui-stranger-title").textContent = pack.strangerTitle;
        if ($("ui-stranger-subtitle")) $("ui-stranger-subtitle").textContent = pack.strangerSubtitle;

        if (!state.micListening && $("btn-live-mic-label")) {
          $("btn-live-mic-label").textContent = pack.navMic;
        }
      }

      function syncLanguageUI() {
        const src = getLangObj(state.sourceLang);
        const dst = getLangObj(state.targetLang);
        const exactCount = LANGUAGES.length;

        if ($("header-lang-count")) {
          $("header-lang-count").textContent = `${exactCount} Languages`;
        }
        if ($("lang-modal-subtitle")) {
          $("lang-modal-subtitle").textContent = `Search across ${exactCount} world, regional, indigenous & sign languages`;
        }
        if ($("vision-lang-note")) {
          $("vision-lang-note").textContent = `Supports camera photo capture, image upload OCR scanning, and instant translation across ${exactCount} languages.`;
        }

        $("source-lang-display").textContent = src.name;
        $("source-lang-code").textContent = src.code;
        $("target-lang-display").textContent = dst.name;
        $("target-lang-code").textContent = dst.code;

        $("mic-source-badge").textContent = `Source: ${src.name}`;
        $("mic-source-code").textContent = src.code;
        $("mic-target-badge").textContent = `Target: ${dst.name}`;
        $("mic-target-code").textContent = dst.code;
        $("mic-source-text").setAttribute("dir", src.rtl ? "rtl" : "ltr");
        $("mic-target-output").setAttribute("dir", dst.rtl ? "rtl" : "ltr");

        $("vision-target-badge").textContent = `Translated (${dst.name})`;
        $("vision-target-code").textContent = dst.code;
        $("vision-target-output").setAttribute("dir", dst.rtl ? "rtl" : "ltr");

        $("call-caller-lang-name").textContent = dst.name;
        $("call-your-lang-name").textContent = src.name;
        $("call-you-src-name").textContent = src.name;
        $("call-caller-dst-name").textContent = dst.name;
        $("pip-pair-label").textContent = `${src.name} ⇄ ${dst.name}`;

        $("stranger-target-lang-label").textContent = dst.name;
        $("stranger-source-lang-label").textContent = src.name;

        localizeInterface(dst);
      }

      function switchPanel(panelId) {
        state.activePanel = panelId;
        document.querySelectorAll(".workspace-panel").forEach((sec) => {
          sec.classList.toggle("hidden", sec.id !== panelId);
        });
        document.querySelectorAll(".tab-btn").forEach((btn) => {
          btn.classList.toggle("active", btn.getAttribute("data-panel") === panelId);
        });
      }

      // -----------------------------------------------------------------------
      // 6. MODULE 1: START LIVE MIC CONTROLLER
      // -----------------------------------------------------------------------
      async function runMicTranslation(autoSpeakOverride) {
        const input = $("mic-source-text").value;
        const t0 = performance.now();
        const translated = await translateText(input, state.sourceLang, state.targetLang);
        const ms = Math.max(1, Math.round(performance.now() - t0));

        $("mic-target-output").textContent = translated || "—";
        $("mic-latency-tag").textContent = `${ms}ms • ${state.sourceLang} → ${state.targetLang}`;

        const shouldSpeak =
          typeof autoSpeakOverride === "boolean"
            ? autoSpeakOverride
            : $("chk-mic-autospeak").checked;
        if (shouldSpeak && translated) {
          speakText(translated, state.targetLang);
        }
      }

      function toggleLiveMic() {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
          showToast("Live voice recognition requires Chrome/Edge; type text below to translate.");
          return;
        }

        if (state.micListening && state.recognition) {
          state.micListening = false;
          try {
            state.recognition.stop();
          } catch (e) {}
          updateMicButtonUI(false);
          return;
        }

        const rec = new SpeechRec();
        rec.lang = state.sourceLang;
        rec.continuous = true;
        rec.interimResults = true;

        rec.onstart = () => {
          state.micListening = true;
          updateMicButtonUI(true);
          showToast(`Listening in ${getLangObj(state.sourceLang).name}...`);
        };

        rec.onresult = (event) => {
          let transcript = "";
          let isFinal = false;
          for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
            if (event.results[i].isFinal) isFinal = true;
          }
          if (transcript.trim()) {
            $("mic-source-text").value = transcript.trim();
            runMicTranslation(isFinal && $("chk-mic-autospeak").checked);
          }
        };

        rec.onerror = (e) => {
          state.micListening = false;
          updateMicButtonUI(false);
          showToast(`Mic notice: ${e.error || "check microphone permission"}`);
        };

        rec.onend = () => {
          if (state.micListening) {
            try {
              rec.start();
            } catch (e) {
              state.micListening = false;
              updateMicButtonUI(false);
            }
          } else {
            updateMicButtonUI(false);
          }
        };

        state.recognition = rec;
        try {
          rec.start();
        } catch (err) {
          showToast("Could not start microphone");
        }
      }

      function updateMicButtonUI(active) {
        const eq = $("mic-eq");
        const label = $("btn-live-mic-label");
        const dot = $("mic-btn-dot");
        if (active) {
          eq.classList.add("eq-active");
          label.textContent = "Stop Live Mic";
          dot.style.backgroundColor = "#fbbf24";
        } else {
          eq.classList.remove("eq-active");
          const base = (getLangObj(state.targetLang).code || "en").split("-")[0].toLowerCase();
          const pack = UI_I18N[base] || UI_I18N.en;
          label.textContent = pack.navMic;
          dot.style.backgroundColor = "#ffffff";
        }
      }

      // -----------------------------------------------------------------------
      // 7. MODULE 2: SCAN LENS OCR (CLICK PHOTO, SCAN, UPLOAD IMAGE)
      // -----------------------------------------------------------------------
      async function startVisionCamera() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          showToast("Camera not available in this browser — use Upload Image instead.");
          return;
        }
        try {
          stopVisionCamera();
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment" },
            audio: false
          });
          state.visionStream = stream;
          const video = $("vision-video");
          video.srcObject = stream;
          $("vision-cam-wrapper").classList.remove("hidden");
          $("btn-vision-stop-cam").classList.remove("hidden");
          showToast("Camera active — tap Snap & Scan Photo");
        } catch (err) {
          showToast("Camera permission denied or unavailable.");
        }
      }

      function stopVisionCamera() {
        if (state.visionStream) {
          state.visionStream.getTracks().forEach((t) => t.stop());
          state.visionStream = null;
        }
        $("vision-cam-wrapper").classList.add("hidden");
        $("btn-vision-stop-cam").classList.add("hidden");
      }

      function captureVisionPhoto() {
        const video = $("vision-video");
        if (!video || !video.videoWidth) {
          showToast("Camera warming up, try again.");
          return;
        }
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        stopVisionCamera();
        loadVisionImagePreview(dataUrl, true);
      }

      function loadVisionImagePreview(dataUrl, autoScan) {
        state.visionImageDataUrl = dataUrl;
        $("vision-image-preview").src = dataUrl;
        $("vision-empty-drop").classList.add("hidden");
        $("vision-image-stage").classList.remove("hidden");
        $("vision-ocr-status").textContent = "Image loaded — ready to scan";
        if (autoScan) {
          runVisionOCR();
        }
      }

      function clearVisionImage() {
        state.visionImageDataUrl = null;
        $("vision-image-preview").src = "";
        $("vision-image-stage").classList.add("hidden");
        $("vision-empty-drop").classList.remove("hidden");
        $("vision-scan-beam").classList.add("hidden");
      }

      function handleVisionFile(file) {
        if (!file) return;
        if (file.type && file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            loadVisionImagePreview(ev.target.result, true);
          };
          reader.readAsDataURL(file);
        } else {
          const reader = new FileReader();
          reader.onload = (ev) => {
            $("vision-source-text").value = String(ev.target.result || "").slice(0, 4000);
            runVisionTranslation();
            showToast("Text document loaded & translated");
          };
          reader.readAsText(file);
        }
      }

      async function runVisionOCR() {
        if (!state.visionImageDataUrl) {
          await runVisionTranslation();
          return;
        }

        const beam = $("vision-scan-beam");
        const status = $("vision-ocr-status");
        beam.classList.remove("hidden");
        status.textContent = "Scanning image for text (OCR)...";

        try {
          if (window.Tesseract && typeof window.Tesseract.recognize === "function") {
            const result = await window.Tesseract.recognize(state.visionImageDataUrl, "eng");
            const extracted = (result && result.data && result.data.text ? result.data.text : "").trim();
            if (extracted) {
              $("vision-source-text").value = extracted;
              status.textContent = "Text extracted & translated";
              await runVisionTranslation();
              showToast("OCR scan complete");
            } else {
              status.textContent = "No printed text detected — you can type or edit below";
              showToast("No readable text detected in image");
            }
          } else {
            status.textContent = "OCR library unavailable — edit text below to translate";
          }
        } catch (err) {
          status.textContent = "Scan interrupted — edit text below to translate";
        } finally {
          beam.classList.add("hidden");
        }
      }

      async function runVisionTranslation() {
        const raw = $("vision-source-text").value;
        const translated = await translateText(raw, state.sourceLang, state.targetLang);
        $("vision-target-output").textContent = translated || "—";
      }

      // -----------------------------------------------------------------------
      // 8. MODULE 3: LIVE CALL TRANSLATOR + FLOATING PiP
      // -----------------------------------------------------------------------
      function appendCallLog(tag, original, translated) {
        const log = $("call-feed-log");
        if (!log) return;
        const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
        const row = document.createElement("div");
        row.className = "surface-card rounded-xl px-3 py-2 flex flex-col gap-0.5";
        row.innerHTML = `<div class="flex justify-between text-[10px] font-mono-code opacity-75"><span>${tag}</span><span>${time}</span></div><div class="font-semibold">${escapeHtml(translated)}</div>`;
        log.prepend(row);
      }

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      async function processIncomingCallSpeech() {
        const callerText = $("call-incoming-input").value;
        const translatedForYou = await translateText(callerText, state.targetLang, state.sourceLang);
        $("call-incoming-translated").textContent = translatedForYou || "—";
        $("pip-incoming-text").textContent = translatedForYou || "—";
        appendCallLog("CALLER → YOU", callerText, translatedForYou);
        if (!state.callMuted && translatedForYou) {
          speakText(translatedForYou, state.sourceLang);
        }
      }

      async function processOutgoingCallSpeech() {
        const yourText = $("call-outgoing-input").value;
        const translatedForCaller = await translateText(yourText, state.sourceLang, state.targetLang);
        $("call-outgoing-translated").textContent = translatedForCaller || "—";
        $("pip-outgoing-text").textContent = translatedForCaller || "—";
        appendCallLog("YOU → CALLER", yourText, translatedForCaller);
        if (!state.callMuted && translatedForCaller) {
          speakText(translatedForCaller, state.targetLang);
        }
      }

      function toggleLiveCall() {
        state.callActive = !state.callActive;
        const pill = $("call-live-pill");
        const label = $("btn-toggle-live-call-label");
        const dot = $("call-btn-dot");

        if (state.callActive) {
          pill.textContent = "LIVE ACTIVE";
          pill.style.backgroundColor = "var(--amber-soft)";
          pill.style.color = "var(--accent-secondary)";
          label.textContent = "End Live Call";
          dot.style.backgroundColor = "#fbbf24";
          $("floating-pip").classList.remove("hidden");
          processIncomingCallSpeech();
          processOutgoingCallSpeech();
          showToast("Live Call Bridge Active");
        } else {
          pill.textContent = "STANDBY";
          pill.style.backgroundColor = "var(--bg-surface-muted)";
          pill.style.color = "var(--text-secondary)";
          label.textContent = "Start Live Call";
          dot.style.backgroundColor = "#ffffff";
          showToast("Live Call Ended");
        }
      }

      function speakNowForCall() {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
          processOutgoingCallSpeech();
          return;
        }
        const rec = new SpeechRec();
        rec.lang = state.sourceLang;
        rec.interimResults = false;
        rec.onresult = (e) => {
          const text = e.results[0][0].transcript;
          if (text) {
            $("call-outgoing-input").value = text;
            processOutgoingCallSpeech();
          }
        };
        rec.onerror = () => processOutgoingCallSpeech();
        try {
          rec.start();
          showToast("Speak your call message...");
        } catch (e) {
          processOutgoingCallSpeech();
        }
      }

      // -----------------------------------------------------------------------
      // 9. MODULE 4: STRANGER BRIDGE (FACE-TO-FACE SPLIT SCREEN)
      // -----------------------------------------------------------------------
      async function sendStrangerYou() {
        const text = $("stranger-you-input").value;
        $("stranger-you-output").textContent = text || "—";
        const translated = await translateText(text, state.sourceLang, state.targetLang);
        $("stranger-partner-output").textContent = translated || "—";
        if (translated) speakText(translated, state.targetLang);
      }

      async function sendStrangerPartner() {
        const text = $("stranger-partner-input").value;
        if (!text.trim()) return;
        $("stranger-partner-output").textContent = text;
        const translated = await translateText(text, state.targetLang, state.sourceLang);
        $("stranger-you-output").textContent = translated || "—";
        if (translated) speakText(translated, state.sourceLang);
      }

      // -----------------------------------------------------------------------
      // 10. SEARCHABLE LANGUAGE PICKER MODAL
      // -----------------------------------------------------------------------
      function openLanguageModal(slot) {
        state.modalSlot = slot;
        $("lang-modal-title").textContent =
          slot === "source" ? "Select Source Language (I Speak)" : "Select Target Language (Translate To)";
        $("lang-modal-search").value = "";
        $("lang-modal").classList.remove("hidden");
        $("lang-modal").classList.add("flex");
        renderLanguageModalList();
        setTimeout(() => $("lang-modal-search").focus(), 40);
      }

      function closeLanguageModal() {
        $("lang-modal").classList.add("hidden");
        $("lang-modal").classList.remove("flex");
      }

      function renderLanguageModalList() {
        const container = $("lang-modal-list");
        if (!container) return;
        const q = ($("lang-modal-search").value || "").trim().toLowerCase();
        const region = state.modalRegion;
        const activeCode = state.modalSlot === "source" ? state.sourceLang : state.targetLang;

        const filtered = LANGUAGES.filter((item) => {
          if (region !== "ALL" && item.region !== region) return false;
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            item.native.toLowerCase().includes(q) ||
            item.code.toLowerCase().includes(q) ||
            item.region.toLowerCase().includes(q)
          );
        });

        if ($("lang-modal-subtitle")) {
          $("lang-modal-subtitle").textContent =
            filtered.length === LANGUAGES.length
              ? `Showing all ${LANGUAGES.length} world, regional, indigenous & sign languages`
              : `Showing ${filtered.length} of ${LANGUAGES.length} languages`;
        }

        container.innerHTML = filtered
          .map((lang) => {
            const isSelected = lang.code === activeCode;
            return `
              <button type="button" data-pick-code="${escapeHtml(lang.code)}"
                class="text-left px-3 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition ${
                  isSelected ? "btn-primary" : "surface-muted hover:opacity-90"
                }">
                <div class="min-w-0">
                  <div class="text-xs sm:text-sm font-bold truncate">${escapeHtml(lang.name)}</div>
                  <div class="text-[11px] opacity-80 truncate">${escapeHtml(lang.native)} • ${escapeHtml(lang.region)}</div>
                </div>
                <span class="font-mono-code text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0"
                  style="${isSelected ? "background: rgba(255,255,255,0.2); color: inherit;" : "background-color: var(--accent-soft); color: var(--accent-primary);"}">
                  ${escapeHtml(lang.code)}
                </span>
              </button>
            `;
          })
          .join("");
      }

      // -----------------------------------------------------------------------
      // 11. DRAGGABLE FLOATING PiP WINDOW
      // -----------------------------------------------------------------------
      function initDraggablePiP() {
        const pip = $("floating-pip");
        const handle = $("pip-drag-header");
        if (!pip || !handle) return;

        let dragging = false;
        let offsetX = 0;
        let offsetY = 0;

        handle.addEventListener("mousedown", (e) => {
          if (e.target.tagName === "BUTTON") return;
          dragging = true;
          const rect = pip.getBoundingClientRect();
          offsetX = e.clientX - rect.left;
          offsetY = e.clientY - rect.top;
          pip.style.right = "auto";
          pip.style.bottom = "auto";
          pip.style.left = `${rect.left}px`;
          pip.style.top = `${rect.top}px`;
        });

        window.addEventListener("mousemove", (e) => {
          if (!dragging) return;
          const maxX = window.innerWidth - pip.offsetWidth - 8;
          const maxY = window.innerHeight - pip.offsetHeight - 8;
          const nextX = Math.max(8, Math.min(maxX, e.clientX - offsetX));
          const nextY = Math.max(8, Math.min(maxY, e.clientY - offsetY));
          pip.style.left = `${nextX}px`;
          pip.style.top = `${nextY}px`;
        });

        window.addEventListener("mouseup", () => {
          dragging = false;
        });
      }

      // -----------------------------------------------------------------------
      // 12. EVENT BINDINGS & INITIALIZATION
      // -----------------------------------------------------------------------
      function bindEvents() {
        // Theme Sun/Moon button
        $("btn-theme-toggle").addEventListener("click", toggleTheme);

        // Module tabs
        document.querySelectorAll(".tab-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            switchPanel(btn.getAttribute("data-panel"));
          });
        });

        // Language selectors & swap
        $("btn-select-source").addEventListener("click", () => openLanguageModal("source"));
        $("btn-select-target").addEventListener("click", () => openLanguageModal("target"));
        $("btn-swap-langs").addEventListener("click", () => {
          const temp = state.sourceLang;
          state.sourceLang = state.targetLang;
          state.targetLang = temp;
          syncLanguageUI();
          runMicTranslation(false);
          runVisionTranslation();
          showToast("Swapped source and target languages");
        });

        // Language modal controls
        $("btn-close-lang-modal").addEventListener("click", closeLanguageModal);
        $("lang-modal").addEventListener("click", (e) => {
          if (e.target === $("lang-modal")) closeLanguageModal();
        });
        $("lang-modal-search").addEventListener("input", renderLanguageModalList);

        document.querySelectorAll(".region-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            state.modalRegion = chip.getAttribute("data-region");
            document.querySelectorAll(".region-chip").forEach((c) => {
              const active = c === chip;
              c.classList.toggle("btn-primary", active);
              c.classList.toggle("font-semibold", active);
              c.classList.toggle("btn-secondary", !active);
            });
            renderLanguageModalList();
          });
        });

        $("lang-modal-list").addEventListener("click", (e) => {
          const btn = e.target.closest("[data-pick-code]");
          if (!btn) return;
          const picked = btn.getAttribute("data-pick-code");
          if (state.modalSlot === "source") {
            state.sourceLang = picked;
          } else {
            state.targetLang = picked;
          }
          closeLanguageModal();
          syncLanguageUI();
          runMicTranslation(false);
          runVisionTranslation();
          if (state.callActive) {
            processIncomingCallSpeech();
            processOutgoingCallSpeech();
          }
        });

        // Module 1: Start Live Mic
        $("btn-live-mic-toggle").addEventListener("click", toggleLiveMic);
        $("btn-mic-translate-now").addEventListener("click", () => runMicTranslation());
        $("btn-mic-speak-target").addEventListener("click", () => {
          speakText($("mic-target-output").textContent, state.targetLang);
        });
        $("btn-mic-copy-target").addEventListener("click", () => {
          copyText($("mic-target-output").textContent);
        });
        $("btn-mic-clear").addEventListener("click", () => {
          $("mic-source-text").value = "";
          $("mic-target-output").textContent = "";
        });

        let micTypeTimer = null;
        $("mic-source-text").addEventListener("input", () => {
          clearTimeout(micTypeTimer);
          micTypeTimer = setTimeout(() => runMicTranslation(false), 320);
        });

        document.querySelectorAll(".quick-phrase-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            $("mic-source-text").value = btn.getAttribute("data-phrase") || "";
            runMicTranslation();
          });
        });

        // Module 2: Scan Lens OCR
        $("btn-vision-click-photo").addEventListener("click", startVisionCamera);
        $("btn-vision-drop-camera").addEventListener("click", startVisionCamera);
        $("btn-vision-stop-cam").addEventListener("click", stopVisionCamera);
        $("btn-vision-capture").addEventListener("click", captureVisionPhoto);
        $("btn-vision-scan-now").addEventListener("click", runVisionOCR);
        $("btn-vision-rescan").addEventListener("click", runVisionOCR);
        $("btn-vision-clear-image").addEventListener("click", clearVisionImage);
        $("btn-vision-translate").addEventListener("click", runVisionTranslation);
        $("btn-vision-speak").addEventListener("click", () => {
          speakText($("vision-target-output").textContent, state.targetLang);
        });
        $("btn-vision-copy").addEventListener("click", () => {
          copyText($("vision-target-output").textContent);
        });

        $("vision-image-input").addEventListener("change", (e) => {
          if (e.target.files && e.target.files[0]) handleVisionFile(e.target.files[0]);
        });
        $("vision-drop-file-input").addEventListener("change", (e) => {
          if (e.target.files && e.target.files[0]) handleVisionFile(e.target.files[0]);
        });

        const dropZone = $("vision-drop-zone");
        dropZone.addEventListener("dragover", (e) => {
          e.preventDefault();
          dropZone.style.borderColor = "var(--accent-primary)";
        });
        dropZone.addEventListener("dragleave", () => {
          dropZone.style.borderColor = "var(--border-strong)";
        });
        dropZone.addEventListener("drop", (e) => {
          e.preventDefault();
          dropZone.style.borderColor = "var(--border-strong)";
          if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleVisionFile(e.dataTransfer.files[0]);
          }
        });

        // Module 3: Live Call Translator & PiP
        $("btn-toggle-live-call").addEventListener("click", toggleLiveCall);
        $("btn-call-mute-toggle").addEventListener("click", () => {
          state.callMuted = !state.callMuted;
          $("btn-call-mute-toggle").textContent = state.callMuted ? "🔇 Muted" : "🔊 Voice On";
          if (state.callMuted && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
          }
        });
        $("btn-toggle-pip").addEventListener("click", () => {
          $("floating-pip").classList.toggle("hidden");
        });
        $("btn-pip-close").addEventListener("click", () => {
          $("floating-pip").classList.add("hidden");
        });
        $("btn-pip-minimize").addEventListener("click", () => {
          state.pipMinimized = !state.pipMinimized;
          $("pip-body").classList.toggle("hidden", state.pipMinimized);
          $("btn-pip-minimize").textContent = state.pipMinimized ? "+" : "−";
        });

        $("btn-call-translate-incoming").addEventListener("click", processIncomingCallSpeech);
        $("btn-call-sim-incoming").addEventListener("click", () => {
          const samples = [
            "Hello, I am outside the main entrance right now.",
            "Can you please confirm your apartment number?",
            "Thank you, I will arrive in five minutes."
          ];
          $("call-incoming-input").value = samples[Math.floor(Math.random() * samples.length)];
          processIncomingCallSpeech();
        });
        $("btn-call-play-incoming").addEventListener("click", () => {
          speakText($("call-incoming-translated").textContent, state.sourceLang);
        });
        $("btn-call-send-outgoing").addEventListener("click", processOutgoingCallSpeech);
        $("btn-call-mic-you").addEventListener("click", speakNowForCall);
        $("btn-call-replay-slow").addEventListener("click", () => {
          speakText($("call-outgoing-translated").textContent, state.targetLang, 0.75);
        });
        $("btn-call-copy-log").addEventListener("click", () => {
          copyText($("call-feed-log").innerText);
        });
        $("btn-call-clear-log").addEventListener("click", () => {
          $("call-feed-log").innerHTML = "";
        });

        // Module 4: Stranger Bridge
        $("btn-stranger-flip").addEventListener("click", () => {
          state.strangerFlipped = !state.strangerFlipped;
          $("stranger-partner-card").classList.toggle("stranger-flipped", state.strangerFlipped);
        });
        $("btn-stranger-swap").addEventListener("click", () => {
          state.strangerSwapped = !state.strangerSwapped;
          const grid = $("stranger-grid");
          if (state.strangerSwapped) {
            grid.appendChild($("stranger-partner-card"));
          } else {
            grid.appendChild($("stranger-you-card"));
          }
        });
        $("btn-stranger-you-send").addEventListener("click", sendStrangerYou);
        $("btn-stranger-partner-send").addEventListener("click", sendStrangerPartner);
        $("btn-stranger-partner-speak").addEventListener("click", () => {
          speakText($("stranger-partner-output").textContent, state.targetLang);
        });
        $("btn-stranger-you-speak").addEventListener("click", () => {
          speakText($("stranger-you-output").textContent, state.sourceLang);
        });

        // Voice & Audio Studio Modal
        $("btn-open-audio-studio").addEventListener("click", () => {
          $("audio-studio-modal").classList.remove("hidden");
          $("audio-studio-modal").classList.add("flex");
        });
        $("btn-close-audio-studio").addEventListener("click", () => {
          $("audio-studio-modal").classList.add("hidden");
          $("audio-studio-modal").classList.remove("flex");
        });
        $("audio-rate-slider").addEventListener("input", (e) => {
          state.speechRate = parseFloat(e.target.value);
          $("audio-rate-val").textContent = `${state.speechRate.toFixed(2)}x`;
        });
        $("audio-pitch-slider").addEventListener("input", (e) => {
          state.speechPitch = parseFloat(e.target.value);
          $("audio-pitch-val").textContent = state.speechPitch.toFixed(2);
        });
        $("btn-audio-test-play").addEventListener("click", () => {
          speakText("VaniSetu voice settings calibrated.", state.targetLang);
        });
      }

      function init() {
        applyTheme("ocean-light");
        syncLanguageUI();
        bindEvents();
        initDraggablePiP();
        runMicTranslation(false);
        runVisionTranslation();
      }

      window.addEventListener("DOMContentLoaded", init);
    })();
  