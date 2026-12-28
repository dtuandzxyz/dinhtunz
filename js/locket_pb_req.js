// ========= Locket Photobooth 4-Shot Engine & AI Filter Modifier ========= //
// Tác giả: MOUNT (dinhtunz)
// Đã dọn sạch, ghép đủ map + helpers + request/response cho Shadowrocket
// Worker API: https://locket-vip.dinhtuanvpbq.workers.dev/generateFilteredImage
// Kho ảnh:    https://locket.dinhtuanvpbq.workers.dev
// ========================================================================= //

(function () {
  "use strict";

  const WORKER_HOST = "https://locket.dinhtuanvpbq.workers.dev";
  const FILTER_WORKER_HOST = "locket-vip.dinhtuanvpbq.workers.dev";
  const TARGET_URL = `https://${FILTER_WORKER_HOST}/generateFilteredImage`;
  const URL_FIELDS = ["outputUrl", "output_url", "url", "imageUrl", "image_url"];

  // 1. Map ID sticker (gốc + tên ngắn) & 58 frame sang ID chuẩn
  const STICKER_ID_MAP = {
    // --- Stickers ---
    "stk_dio_disco": "disco_lights",
    "disco": "disco_lights",
    "disco_lights": "disco_lights",
    "stk_dio_pm2": "locket",
    "pm2": "locket",
    "stk_dio_cash": "cash_money",
    "cash": "cash_money",
    "stk_dio_wedding": "wedding",
    "wedding": "wedding",
    "stk_dio_cowboy": "cowboy_cowgirl",
    "cowboy": "cowboy_cowgirl",
    "stk_dio_looksmaxing": "looks_maxxing",
    "looksmaxing": "looks_maxxing",
    "stk_dio_orange_wig": "okay_wig",
    "orange_wig": "okay_wig",
    "stk_dio_bleached_hair": "blonde_bleached",
    "bleached_hair": "blonde_bleached",
    "stk_dio_bob": "bob_cut",
    "bob": "bob_cut",
    "stk_dio_bearded": "beard",
    "bearded": "beard",
    "stk_dio_bearded_holiday": "bearded",
    "stk_dio_sweat_hearts": "sweet_hearts",
    "sweat_hearts": "sweet_hearts",
    "stk_dio_elf": "elf_cutout",
    "elf": "elf_cutout",
    "stk_dio_santa": "santa_cutout",
    "santa": "santa_cutout",
    "stk_dio_easter_bunny": "easter_bunney_cutout",
    "easter_bunny": "easter_bunney_cutout",
    "stk_dio_easter_chick": "easter_chick_cutout",
    "easter_chick": "easter_chick_cutout",
    "stk_dio_toothless": "toothless",
    "toothless": "toothless",
    "stk_dio_bye_brows": "bye_brows",
    "bye_brows": "bye_brows",
    "stk_dio_bowling_ball": "bowling_ball",
    "bowling_ball": "bowling_ball",
    "stk_dio_buns": "buns",
    "buns": "buns",
    "stk_dio_tatted": "tatted",
    "tatted": "tatted",
    "stk_dio_mohawk": "mohawk",
    "mohawk": "mohawk",
    "stk_dio_braces": "braces",
    "braces": "braces",
    "stk_dio_slimed": "slimed",
    "slimed": "slimed",
    "stk_dio_princess": "princess",
    "princess": "princess",
    "stk_dio_happy_birthday": "happy_birthday",
    "happy_birthday": "happy_birthday",
    "stk_dio_cutesy": "cutesy",
    "cutesy": "cutesy",
    "stk_dio_sticker_face": "sticker_face",
    "sticker_face": "sticker_face",
    "stk_dio_flower_crown": "flower_crown",
    "flower_crown": "flower_crown",
    "stk_dio_love_bug": "love_bug",
    "love_bug": "love_bug",
    "stk_dio_giraffe": "giraffe",
    "giraffe": "giraffe",
    "stk_dio_clown": "clown",
    "clown": "clown",
    "stk_dio_leprechaun": "leprechaun",
    "leprechaun": "leprechaun",
    "stk_dio_lucky_face": "lucky_face",
    "lucky_face": "lucky_face",
    "stk_dio_frosty": "frosty",
    "frosty": "frosty",
    "stk_dio_influencer": "influencer",
    "influencer": "influencer",

    // --- Frames (1/2/3/4 ảnh) ---
    "pb1_bank_notif": "pb1_bank_notif",
    "pb1_breaking_news": "pb1_breaking_news",
    "pb1_cctv_night": "pb1_cctv_night",
    "pb1_digicam_y2k": "pb1_digicam_y2k",
    "pb1_music_player": "pb1_music_player",
    "pb1_polaroid_cream": "pb1_polaroid_cream",
    "pb1_wanted_poster": "pb1_wanted_poster",
    "pb1_pixel_gameboy": "pb1_pixel_gameboy",
    "pb1_instax_sky": "pb1_instax_sky",
    "pb1_magazine_vogue": "pb1_magazine_vogue",
    "pb1_id_card_cute": "pb1_id_card_cute",
    "pb2_love_postcard": "pb2_love_postcard",
    "pb2_soulmate_editorial": "pb2_soulmate_editorial",
    "pb2_haru_minimal": "pb2_haru_minimal",
    "pb2_ribbon_lace": "pb2_ribbon_lace",
    "pb2_train_ticket": "pb2_train_ticket",
    "pb2_split_day_night": "pb2_split_day_night",
    "pb3_film35mm_strip": "pb3_film35mm_strip",
    "pb3_newspaper_vintage": "pb3_newspaper_vintage",
    "pb3_receipt_trend": "pb3_receipt_trend",
    "pb3_scrapbook_kraft": "pb3_scrapbook_kraft",
    "pb3_gingham_picnic": "pb3_gingham_picnic",
    "pb3_cyber_pixel": "pb3_cyber_pixel",
    "pb3_postage_stamps": "pb3_postage_stamps",
    "pb4_grid_denim_y2k": "pb4_grid_denim_y2k",
    "pb4_grid_pastel": "pb4_grid_pastel",
    "pb4_strip_coquette": "pb4_strip_coquette",
    "pb4_strip_noir_minimal": "pb4_strip_noir_minimal",
    "pb4_y2k_chrome_holo": "pb4_y2k_chrome_holo",
    "pb4_haru_sky_blue": "pb4_haru_sky_blue",
    "pb4_purikura_star": "pb4_purikura_star",
    "pb4_black_gold_vip": "pb4_black_gold_vip",
    "pb4_strawberry_milk": "pb4_strawberry_milk",
    "pb4_coffee_latte": "pb4_coffee_latte",
    "tet1_khai_xuan_stamp": "tet1_khai_xuan_stamp",
    "tet1_li_xi_gold": "tet1_li_xi_gold",
    "tet2_xuan_sum_vay": "tet2_xuan_sum_vay",
    "tet3_du_xuan_strip": "tet3_du_xuan_strip",
    "tet4_grid_mai_vang": "tet4_grid_mai_vang",
    "tet4_strip_hoa_dao": "tet4_strip_hoa_dao",
    "tet4_strip_hoai_co_xua": "tet4_strip_hoai_co_xua",
    "trend1_boarding_pass": "trend1_boarding_pass",
    "trend1_mood_battery": "trend1_mood_battery",
    "trend1_pinned_comment": "trend1_pinned_comment",
    "trend1_retro_os_popup": "trend1_retro_os_popup",
    "trend2_yearbook_card": "trend2_yearbook_card",
    "trend3_calendar_2027": "trend3_calendar_2027",
    "trend4_checker_matcha": "trend4_checker_matcha",
    "cap_ig_lightning": "cap_ig_lightning",
    "cap_ig_sunset_pink": "cap_ig_sunset_pink",
    "cap_spotify_dark": "cap_spotify_dark",
    "cap_spotify_mosaic": "cap_spotify_mosaic",
    "cap_apple_glass": "cap_apple_glass",
    "cap_vinyl_record": "cap_vinyl_record",
    "cap_doodle_cute": "cap_doodle_cute",
    "cap_tiktok_live": "cap_tiktok_live",
    "cap_messenger_bubble": "cap_messenger_bubble",
    "cap_youtube_mini": "cap_youtube_mini",

    // --- Hello Kitty Frames ---
    "hk_1photo_01_strawberry_bow": "hk_1photo_01_strawberry_bow",
    "hk_1photo_02_coquette_ribbon": "hk_1photo_02_coquette_ribbon",
    "hk_1photo_03_cherry_pastel_y2k": "hk_1photo_03_cherry_pastel_y2k",
    "hk_1photo_04_dreamy_starlight": "hk_1photo_04_dreamy_starlight",
    "hk_2photo_01_vertical_stack": "hk_2photo_01_vertical_stack",
    "hk_2photo_02_horizontal_duo": "hk_2photo_02_horizontal_duo",
    "hk_2photo_03_diagonal_offset": "hk_2photo_03_diagonal_offset",
    "hk_2photo_04_filmstrip_duo": "hk_2photo_04_filmstrip_duo",
    "hk_3photo_01_hero_two_mini": "hk_3photo_01_hero_two_mini",
    "hk_3photo_02_three_row_strip": "hk_3photo_02_three_row_strip",
    "hk_3photo_03_l_grid_coquette": "hk_3photo_03_l_grid_coquette",
    "hk_3photo_04_left_hero_stack": "hk_3photo_04_left_hero_stack",
    "hk_4photo_01_classic_2x2_gingham": "hk_4photo_01_classic_2x2_gingham",
    "hk_4photo_02_pastel_filmstrip_2x2": "hk_4photo_02_pastel_filmstrip_2x2",
    "hk_4photo_03_stairstep_4cut": "hk_4photo_03_stairstep_4cut",
    "hk_4photo_04_y2k_kawaii_grid": "hk_4photo_04_y2k_kawaii_grid",

    // --- 12 Con Giáp Frames ---
    "zodiac_01_ty_rat": "zodiac_01_ty_rat",
    "zodiac_02_suu_ox": "zodiac_02_suu_ox",
    "zodiac_03_dan_tiger": "zodiac_03_dan_tiger",
    "zodiac_04_mao_rabbit": "zodiac_04_mao_rabbit",
    "zodiac_05_thin_dragon": "zodiac_05_thin_dragon",
    "zodiac_06_ty_snake": "zodiac_06_ty_snake",
    "zodiac_07_ngo_horse": "zodiac_07_ngo_horse",
    "zodiac_08_mui_goat": "zodiac_08_mui_goat",
    "zodiac_09_than_monkey": "zodiac_09_than_monkey",
    "zodiac_10_dau_rooster": "zodiac_10_dau_rooster",
    "zodiac_11_tuat_dog": "zodiac_11_tuat_dog",
    "zodiac_12_hoi_pig": "zodiac_12_hoi_pig"
  };

  // 2. Prompt AI tương ứng từng ID chuẩn
  const AI_PROMPTS = {
    // --- Stickers ---
    "disco_lights": "Show the persons in the photo with the exact same pose and background, with multicolored disco lighting effects cast across the scene in a modern iPhone camera look.",
    "locket": "Show the person in the photo with the exact same pose and background, with a dreamy purple twilight glow and soft magical sparkle particles in a modern iPhone camera look.",
    "influencer": "Show the persons in the photo with the exact same pose and background, with sculpted brows, dramatic lashes, and glossy lips while preserving identity and natural skin texture.",
    "princess": "Show the person in the photo with the exact same pose and background, portrayed as a prince charming or fairytale princess with a delicate tiara.",
    "looks_maxxing": "Show the person in the photo with the exact same pose and background, with a sharp, clean studio-lit look, subtle contour, and crisp modern iPhone camera detail.",
    "beard": "Show the persons in the photo with the exact same pose and background, adding a natural full beard matching their hair color and texture.",
    "bearded": "Show the persons in the photo with the exact same pose and background, adding a natural full beard matching their hair color and texture.",
    "slimed": "Show the persons in the photo with the exact same pose and background, with thick glossy green slime splashing from above in a modern iPhone camera look.",
    "cowboy_cowgirl": "Show the persons in the photo with the exact same pose and background, dressed in classic Western cowboy or cowgirl attire with a hat.",
    "clown": "Show the persons in the photo with the exact same pose and background, styled with a colorful curly clown wig, red nose, and playful costume.",
    "tatted": "Show the persons in the photo with the exact same pose and background, adding realistic face tattoos: \"Locket\" in blackletter script across the forehead and a small heart under the outer corner of the eye.",
    "bye_brows": "Show the persons in the photo with the exact same pose and background, with only the eyebrow hair naturally removed while keeping realistic skin texture.",
    "bowling_ball": "Show the persons in the photo with the exact same pose and background, with a realistic smooth bald head while keeping the exact head shape.",
    "blonde_bleached": "Show the persons in the photo with the exact same pose and background, with a short buzzed bleached blonde hairstyle.",
    "bob_cut": "Show the persons in the photo with the exact same pose and background, with hair styled into a chin-length bob cut keeping the original color and texture.",
    "mohawk": "Show the persons in the photo with the exact same pose and background, with a mohawk hairstyle featuring shaved sides and a raised center strip.",
    "braces": "Show the persons in the photo with the exact same pose and background, adding multicolored orthodontic braces visible on the teeth.",
    "flower_crown": "Show the persons in the photo with the exact same pose and background, wearing a natural mixed wildflower crown.",
    "giraffe": "Show the persons in the photo with the exact same pose and background, wearing a plush giraffe onesie costume with hood above the forehead.",
    "leprechaun": "Show the person in the photo with the exact same pose and background, dressed in a leprechaun costume with a green top hat and gold buckle.",
    "lucky_face": "Show the person in the photo with the exact same pose and background, adding subtle freckles and small green clover stickers on both cheeks.",
    "elf_cutout": "Show the person in the photo with the exact same pose and background, dressed up as a festive holiday elf.",
    "santa_cutout": "Show the person in the photo with the exact same pose and background, dressed up as Santa Claus.",
    "easter_chick_cutout": "Show the persons in the photo with the exact same pose and background, wearing a fluffy yellow Easter chick onesie hood costume.",
    "easter_bunney_cutout": "Show the persons in the photo with the exact same pose and background, wearing a fluffy white Easter bunny onesie hood costume.",
    "cash_money": "Show the person in the photo with the exact same pose and background, with floating dollar bills fluttering around the scene.",
    "wedding": "Show the persons in the photo with the exact same pose and background, dressed in classic wedding attire (white gown or tuxedo).",
    "okay_wig": "Show the person in the photo with the exact same pose and background, wearing a bright orange bob wig.",
    "toothless": "Show the person in the photo with the exact same pose and background, smiling with a playful missing front tooth.",
    "buns": "Show the person in the photo with the exact same pose and background, with hair styled into cute double space buns.",
    "happy_birthday": "Show the person in the photo with the exact same pose and background, surrounded by colorful birthday confetti and party streamers.",
    "cutesy": "Show the person in the photo with the exact same pose and background, with soft rosy blush, delicate shimmer, and a cute pastel aesthetic.",
    "sticker_face": "Show the person in the photo with the exact same pose and background, decorated with cute sparkly heart stickers on the cheeks.",
    "love_bug": "Show the person in the photo with the exact same pose and background, wearing a playful heart-antenna headband.",
    "sweet_hearts": "Show the person in the photo with the exact same pose and background, with soft pastel candy heart lighting and cute Valentine accents.",
    "frosty": "Show the person in the photo with the exact same pose and background, with delicate snowflakes and crisp frosty winter lighting.",

    // --- Frames ---
    "pb1_bank_notif": "Keep the exact same pose and subject, framed as a clean modern bank notification card aesthetic.",
    "pb1_breaking_news": "Keep the exact same pose and subject, framed as a bold TV breaking news broadcast overlay.",
    "pb1_cctv_night": "Keep the exact same pose and subject, framed as a gritty night-vision CCTV security camera feed.",
    "pb1_digicam_y2k": "Keep the exact same pose and subject, framed with a nostalgic Y2K digital camera display look.",
    "pb1_music_player": "Keep the exact same pose and subject, framed inside a sleek modern music player interface.",
    "pb1_polaroid_cream": "Keep the exact same pose and subject, framed in a warm cream instant Polaroid photo border.",
    "pb1_wanted_poster": "Keep the exact same pose and subject, framed as a vintage Western wanted poster.",
    "pb1_pixel_gameboy": "Keep the exact same pose and subject, framed inside a retro handheld pixel GameBoy screen.",
    "pb1_instax_sky": "Keep the exact same pose and subject, framed in a pastel sky-blue instant Instax photo border with soft clouds.",
    "pb1_magazine_vogue": "Keep the exact same pose and subject, framed as a minimalist high-fashion magazine cover.",
    "pb1_id_card_cute": "Keep the exact same pose and subject, framed inside a cute Korean pastel student ID card.",
    "pb2_love_postcard": "Keep the exact same pose and subject, framed as a romantic pastel love postcard.",
    "pb2_soulmate_editorial": "Keep the exact same pose and subject, framed in a minimalist high-fashion editorial magazine layout.",
    "pb2_haru_minimal": "Keep the exact same pose and subject, framed in a clean minimalist oatmeal Haru Film 2-cut layout.",
    "pb2_ribbon_lace": "Keep the exact same pose and subject, framed in a soft coquette pink lace and satin ribbon 2-cut layout.",
    "pb2_train_ticket": "Keep the exact same pose and subject, framed as a vintage Seoul to Tokyo express train ticket.",
    "pb2_split_day_night": "Keep the exact same pose and subject, framed in a golden day and starry night split 2-cut layout.",
    "pb3_film35mm_strip": "Keep the exact same pose and subject, framed inside a classic 35mm film strip border.",
    "pb3_newspaper_vintage": "Keep the exact same pose and subject, framed as a vintage printed newspaper front page.",
    "pb3_receipt_trend": "Keep the exact same pose and subject, framed as a trendy printed store receipt collage.",
    "pb3_scrapbook_kraft": "Keep the exact same pose and subject, framed on textured kraft paper scrapbook background.",
    "pb3_gingham_picnic": "Keep the exact same pose and subject, framed in a matcha gingham picnic 3-cut photobooth strip.",
    "pb3_cyber_pixel": "Keep the exact same pose and subject, framed in a Y2K cyber chrome camcorder 3-cut strip.",
    "pb3_postage_stamps": "Keep the exact same pose and subject, framed as three perforated vintage airmail postage stamps.",
    "pb4_grid_denim_y2k": "Keep the exact same pose and subject, framed in a Y2K denim grid photobooth layout.",
    "pb4_grid_pastel": "Keep the exact same pose and subject, framed in a soft pastel multi-grid photobooth layout.",
    "pb4_strip_coquette": "Keep the exact same pose and subject, framed in a cute coquette bow photobooth strip.",
    "pb4_strip_noir_minimal": "Keep the exact same pose and subject, framed in a minimalist black-and-white noir photobooth strip.",
    "pb4_y2k_chrome_holo": "Keep the exact same pose and subject, framed with iridescent Y2K chrome holographic accents.",
    "pb4_haru_sky_blue": "Keep the exact same pose and subject, framed in a pastel sky-blue Haru Film 4-cut vertical strip.",
    "pb4_purikura_star": "Keep the exact same pose and subject, framed in a cute Y2K Japanese Purikura 2x2 grid with sparkles.",
    "pb4_black_gold_vip": "Keep the exact same pose and subject, framed in a luxury matte black and gold 2x2 photobooth grid.",
    "pb4_strawberry_milk": "Keep the exact same pose and subject, framed in a strawberry milk gingham coquette 4-cut strip.",
    "pb4_coffee_latte": "Keep the exact same pose and subject, framed in a warm espresso and cream cafe latte 2x2 grid.",
    "tet1_khai_xuan_stamp": "Keep the exact same pose and subject, framed with a festive red Vietnamese New Year khai xuan stamp.",
    "tet1_li_xi_gold": "Keep the exact same pose and subject, framed in a red and gold lucky envelope Tet theme.",
    "tet2_xuan_sum_vay": "Keep the exact same pose and subject, framed with a warm Tet family reunion border.",
    "tet3_du_xuan_strip": "Keep the exact same pose and subject, framed in a festive spring outing Tet photobooth strip.",
    "tet4_grid_mai_vang": "Keep the exact same pose and subject, framed with bright yellow apricot blossom Tet grid border.",
    "tet4_strip_hoa_dao": "Keep the exact same pose and subject, framed with soft pink peach blossom Tet strip border.",
    "tet4_strip_hoai_co_xua": "Keep the exact same pose and subject, framed with a nostalgic vintage Tet photobooth strip.",
    "trend1_boarding_pass": "Keep the exact same pose and subject, framed as a stylish airport boarding pass ticket.",
    "trend1_mood_battery": "Keep the exact same pose and subject, framed with a playful mood battery indicator overlay.",
    "trend1_pinned_comment": "Keep the exact same pose and subject, framed with a social media pinned comment bubble.",
    "trend1_retro_os_popup": "Keep the exact same pose and subject, framed inside a retro desktop OS popup window.",
    "trend2_yearbook_card": "Keep the exact same pose and subject, framed as a classic high school yearbook photo card.",
    "trend3_calendar_2027": "Keep the exact same pose and subject, framed as a sleek 2027 desk calendar card.",
    "trend4_checker_matcha": "Keep the exact same pose and subject, framed with a trendy green matcha checkerboard border.",
    "cap_ig_lightning": "Keep the exact same pose and subject, framed inside a glowing electric blue lightning Instagram post card.",
    "cap_ig_sunset_pink": "Keep the exact same pose and subject, framed inside a dreamy pink sunset Instagram post card with soft clouds.",
    "cap_spotify_dark": "Keep the exact same pose and subject, framed inside a sleek dark floating Spotify-style music player card.",
    "cap_spotify_mosaic": "Keep the exact same pose and subject, framed inside a frosted glass Spotify player over a curved album cover mosaic.",
    "cap_apple_glass": "Keep the exact same pose and subject, framed inside a pastel translucent Liquid Glass music player card.",
    "cap_vinyl_record": "Keep the exact same pose and subject, framed as a vintage cream vinyl record LP sleeve with peeking disc and tonearm.",
    "cap_doodle_cute": "Keep the exact same pose and subject, framed with playful colorful neon hand-drawn doodles and bubbly Vietnamese title.",
    "cap_tiktok_live": "Keep the exact same pose and subject, framed inside a neon cyan and pink TikTok LIVE broadcast interface.",
    "cap_messenger_bubble": "Keep the exact same pose and subject, framed inside a cute pastel chat message bubble with reactions.",
    "cap_youtube_mini": "Keep the exact same pose and subject, framed inside a sleek dark YouTube-style mini video player card.",

    // --- Hello Kitty Frames ---
    "hk_1photo_01_strawberry_bow": "Keep the exact same pose and subject, framed in a pink polka-dot scalloped Hello Kitty border with pink bows, cherries, and strawberry.",
    "hk_1photo_02_coquette_ribbon": "Keep the exact same pose and subject, framed in a pastel pink pearl-beaded coquette Hello Kitty ribbon and heart border.",
    "hk_1photo_03_cherry_pastel_y2k": "Keep the exact same pose and subject, framed in a pastel pink gingham Y2K Hello Kitty border with cherries, stars, and hearts.",
    "hk_1photo_04_dreamy_starlight": "Keep the exact same pose and subject, framed in a dreamy pink-to-lavender scalloped Hello Kitty border with crescent moon, clouds, and stars.",
    "hk_2photo_01_vertical_stack": "Keep the exact same pose and subject, framed in a pink polka-dot Hello Kitty 2-cut vertical stack photobooth layout.",
    "hk_2photo_02_horizontal_duo": "Keep the exact same pose and subject, framed in a pink gingham Hello Kitty 2-cut side-by-side duo photobooth layout.",
    "hk_2photo_03_diagonal_offset": "Keep the exact same pose and subject, framed in a pastel pink and lavender Hello Kitty 2-cut diagonal offset collage layout.",
    "hk_2photo_04_filmstrip_duo": "Keep the exact same pose and subject, framed in a pink striped Hello Kitty 2-cut memory filmstrip layout.",
    "hk_3photo_01_hero_two_mini": "Keep the exact same pose and subject, framed in a pink striped Hello Kitty 3-cut layout with one wide hero photo and two mini squares.",
    "hk_3photo_02_three_row_strip": "Keep the exact same pose and subject, framed in a pink gingham Hello Kitty 3-cut vertical filmstrip layout.",
    "hk_3photo_03_l_grid_coquette": "Keep the exact same pose and subject, framed in a pink gingham Hello Kitty 3-cut L-grid coquette layout.",
    "hk_3photo_04_left_hero_stack": "Keep the exact same pose and subject, framed in a mint polka-dot Hello Kitty 3-cut layout with a tall left frame and two stacked mini frames.",
    "hk_4photo_01_classic_2x2_gingham": "Keep the exact same pose and subject, framed in a classic pink gingham Hello Kitty 2x2 photobooth grid.",
    "hk_4photo_02_pastel_filmstrip_2x2": "Keep the exact same pose and subject, framed in a pastel rainbow Hello Kitty twin filmstrip 2x2 photobooth layout.",
    "hk_4photo_03_stairstep_4cut": "Keep the exact same pose and subject, framed in a pink polka-dot Hello Kitty staggered 4-cut photobooth grid.",
    "hk_4photo_04_y2k_kawaii_grid": "Keep the exact same pose and subject, framed in a pastel gradient scalloped Y2K kawaii Hello Kitty 2x2 grid with butterflies.",

    // --- 12 Con Giáp Frames ---
    "zodiac_01_ty_rat": "Keep the exact same pose and subject, framed in a cream-yellow polka-dot scalloped Year of the Rat zodiac border with cheese and gold coins.",
    "zodiac_02_suu_ox": "Keep the exact same pose and subject, framed in a warm beige stitched Year of the Ox zodiac border with lucky clovers, bells, and daisies.",
    "zodiac_03_dan_tiger": "Keep the exact same pose and subject, framed in a peach-orange polka-dot scalloped Year of the Tiger zodiac border with paw prints and stars.",
    "zodiac_04_mao_rabbit": "Keep the exact same pose and subject, framed in a pastel pink polka-dot scalloped Year of the Rabbit zodiac border with sakura blossoms and crescent moon.",
    "zodiac_05_thin_dragon": "Keep the exact same pose and subject, framed in a mint-jade stitched Year of the Dragon zodiac border with clouds and gold coins.",
    "zodiac_06_ty_snake": "Keep the exact same pose and subject, framed in a pastel lavender polka-dot scalloped Year of the Snake zodiac border with blossoms and hearts.",
    "zodiac_07_ngo_horse": "Keep the exact same pose and subject, framed in a soft peach stitched Year of the Horse zodiac border with golden horseshoes and daisies.",
    "zodiac_08_mui_goat": "Keep the exact same pose and subject, framed in a pastel sky-blue scalloped Year of the Goat zodiac border with fluffy clouds and daisies.",
    "zodiac_09_than_monkey": "Keep the exact same pose and subject, framed in a warm coral polka-dot scalloped Year of the Monkey zodiac border with peaches and hearts.",
    "zodiac_10_dau_rooster": "Keep the exact same pose and subject, framed in a butter-yellow stitched Year of the Rooster zodiac border with coral stars and daisies.",
    "zodiac_11_tuat_dog": "Keep the exact same pose and subject, framed in a warm cream polka-dot scalloped Year of the Dog zodiac border with paw prints and bones.",
    "zodiac_12_hoi_pig": "Keep the exact same pose and subject, framed in a strawberry-pink polka-dot scalloped Year of the Pig zodiac border with gold coins, sakura, and bows."
  };

  // 3. Đường dẫn trực tiếp tới 94 ảnh PNG trên Cloudflare Worker
  const ASSET_URL_MAP = {
    // --- Stickers ---
    "stk_dio_bearded": `${WORKER_HOST}/stickers/stk_dio_bearded.png`,
    "stk_dio_bearded_holiday": `${WORKER_HOST}/stickers/stk_dio_bearded.png`,
    "stk_dio_bleached_hair": `${WORKER_HOST}/stickers/stk_dio_bleached_hair.png`,
    "stk_dio_bob": `${WORKER_HOST}/stickers/stk_dio_bob.png`,
    "stk_dio_bowling_ball": `${WORKER_HOST}/stickers/stk_dio_bowling_ball.png`,
    "stk_dio_braces": `${WORKER_HOST}/stickers/stk_dio_braces.png`,
    "stk_dio_buns": `${WORKER_HOST}/stickers/stk_dio_buns.png`,
    "stk_dio_bye_brows": `${WORKER_HOST}/stickers/stk_dio_bye_brows.png`,
    "stk_dio_cash": `${WORKER_HOST}/stickers/stk_dio_cash.png`,
    "stk_dio_clown": `${WORKER_HOST}/stickers/stk_dio_clown.png`,
    "stk_dio_cowboy": `${WORKER_HOST}/stickers/stk_dio_cowboy.png`,
    "stk_dio_cutesy": `${WORKER_HOST}/stickers/stk_dio_cutesy.png`,
    "stk_dio_disco": `${WORKER_HOST}/stickers/stk_dio_disco.png`,
    "disco_lights": `${WORKER_HOST}/stickers/stk_dio_disco.png`,
    "stk_dio_easter_bunny": `${WORKER_HOST}/stickers/stk_dio_easter_bunny.png`,
    "stk_dio_easter_chick": `${WORKER_HOST}/stickers/stk_dio_easter_chick.png`,
    "stk_dio_elf": `${WORKER_HOST}/stickers/stk_dio_elf.png`,
    "stk_dio_flower_crown": `${WORKER_HOST}/stickers/stk_dio_flower_crown.png`,
    "stk_dio_frosty": `${WORKER_HOST}/stickers/stk_dio_frosty.png`,
    "stk_dio_giraffe": `${WORKER_HOST}/stickers/stk_dio_giraffe.png`,
    "stk_dio_happy_birthday": `${WORKER_HOST}/stickers/stk_dio_happy_birthday.png`,
    "stk_dio_influencer": `${WORKER_HOST}/stickers/stk_dio_influencer.png`,
    "stk_dio_leprechaun": `${WORKER_HOST}/stickers/stk_dio_leprechaun.png`,
    "stk_dio_looksmaxing": `${WORKER_HOST}/stickers/stk_dio_looksmaxing.png`,
    "stk_dio_love_bug": `${WORKER_HOST}/stickers/stk_dio_love_bug.png`,
    "stk_dio_lucky_face": `${WORKER_HOST}/stickers/stk_dio_lucky_face.png`,
    "stk_dio_mohawk": `${WORKER_HOST}/stickers/stk_dio_mohawk.png`,
    "stk_dio_orange_wig": `${WORKER_HOST}/stickers/stk_dio_orange_wig.png`,
    "stk_dio_pm2": `${WORKER_HOST}/stickers/stk_dio_pm2.png`,
    "stk_dio_princess": `${WORKER_HOST}/stickers/stk_dio_princess.png`,
    "stk_dio_santa": `${WORKER_HOST}/stickers/stk_dio_santa.png`,
    "stk_dio_slimed": `${WORKER_HOST}/stickers/stk_dio_slimed.png`,
    "stk_dio_sticker_face": `${WORKER_HOST}/stickers/stk_dio_sticker_face.png`,
    "stk_dio_sweat_hearts": `${WORKER_HOST}/stickers/stk_dio_sweat_hearts.png`,
    "stk_dio_tatted": `${WORKER_HOST}/stickers/stk_dio_tatted.png`,
    "stk_dio_toothless": `${WORKER_HOST}/stickers/stk_dio_toothless.png`,
    "stk_dio_wedding": `${WORKER_HOST}/stickers/stk_dio_wedding.png`,

    // --- Frames ---
    "pb1_bank_notif": `${WORKER_HOST}/frames/pb1_bank_notif.png`,
    "pb1_breaking_news": `${WORKER_HOST}/frames/pb1_breaking_news.png`,
    "pb1_cctv_night": `${WORKER_HOST}/frames/pb1_cctv_night.png`,
    "pb1_digicam_y2k": `${WORKER_HOST}/frames/pb1_digicam_y2k.png`,
    "pb1_music_player": `${WORKER_HOST}/frames/pb1_music_player.png`,
    "pb1_polaroid_cream": `${WORKER_HOST}/frames/pb1_polaroid_cream.png`,
    "pb1_wanted_poster": `${WORKER_HOST}/frames/pb1_wanted_poster.png`,
    "pb1_pixel_gameboy": `${WORKER_HOST}/frames/pb1_pixel_gameboy.png`,
    "pb1_instax_sky": `${WORKER_HOST}/frames/pb1_instax_sky.png`,
    "pb1_magazine_vogue": `${WORKER_HOST}/frames/pb1_magazine_vogue.png`,
    "pb1_id_card_cute": `${WORKER_HOST}/frames/pb1_id_card_cute.png`,
    "pb2_love_postcard": `${WORKER_HOST}/frames/pb2_love_postcard.png`,
    "pb2_soulmate_editorial": `${WORKER_HOST}/frames/pb2_soulmate_editorial.png`,
    "pb2_haru_minimal": `${WORKER_HOST}/frames/pb2_haru_minimal.png`,
    "pb2_ribbon_lace": `${WORKER_HOST}/frames/pb2_ribbon_lace.png`,
    "pb2_train_ticket": `${WORKER_HOST}/frames/pb2_train_ticket.png`,
    "pb2_split_day_night": `${WORKER_HOST}/frames/pb2_split_day_night.png`,
    "pb3_film35mm_strip": `${WORKER_HOST}/frames/pb3_film35mm_strip.png`,
    "pb3_newspaper_vintage": `${WORKER_HOST}/frames/pb3_newspaper_vintage.png`,
    "pb3_receipt_trend": `${WORKER_HOST}/frames/pb3_receipt_trend.png`,
    "pb3_scrapbook_kraft": `${WORKER_HOST}/frames/pb3_scrapbook_kraft.png`,
    "pb3_gingham_picnic": `${WORKER_HOST}/frames/pb3_gingham_picnic.png`,
    "pb3_cyber_pixel": `${WORKER_HOST}/frames/pb3_cyber_pixel.png`,
    "pb3_postage_stamps": `${WORKER_HOST}/frames/pb3_postage_stamps.png`,
    "pb4_grid_denim_y2k": `${WORKER_HOST}/frames/pb4_grid_denim_y2k.png`,
    "pb4_grid_pastel": `${WORKER_HOST}/frames/pb4_grid_pastel.png`,
    "pb4_strip_coquette": `${WORKER_HOST}/frames/pb4_strip_coquette.png`,
    "pb4_strip_noir_minimal": `${WORKER_HOST}/frames/pb4_strip_noir_minimal.png`,
    "pb4_y2k_chrome_holo": `${WORKER_HOST}/frames/pb4_y2k_chrome_holo.png`,
    "pb4_haru_sky_blue": `${WORKER_HOST}/frames/pb4_haru_sky_blue.png`,
    "pb4_purikura_star": `${WORKER_HOST}/frames/pb4_purikura_star.png`,
    "pb4_black_gold_vip": `${WORKER_HOST}/frames/pb4_black_gold_vip.png`,
    "pb4_strawberry_milk": `${WORKER_HOST}/frames/pb4_strawberry_milk.png`,
    "pb4_coffee_latte": `${WORKER_HOST}/frames/pb4_coffee_latte.png`,
    "tet1_khai_xuan_stamp": `${WORKER_HOST}/frames/tet1_khai_xuan_stamp.png`,
    "tet1_li_xi_gold": `${WORKER_HOST}/frames/tet1_li_xi_gold.png`,
    "tet2_xuan_sum_vay": `${WORKER_HOST}/frames/tet2_xuan_sum_vay.png`,
    "tet3_du_xuan_strip": `${WORKER_HOST}/frames/tet3_du_xuan_strip.png`,
    "tet4_grid_mai_vang": `${WORKER_HOST}/frames/tet4_grid_mai_vang.png`,
    "tet4_strip_hoa_dao": `${WORKER_HOST}/frames/tet4_strip_hoa_dao.png`,
    "tet4_strip_hoai_co_xua": `${WORKER_HOST}/frames/tet4_strip_hoai_co_xua.png`,
    "trend1_boarding_pass": `${WORKER_HOST}/frames/trend1_boarding_pass.png`,
    "trend1_mood_battery": `${WORKER_HOST}/frames/trend1_mood_battery.png`,
    "trend1_pinned_comment": `${WORKER_HOST}/frames/trend1_pinned_comment.png`,
    "trend1_retro_os_popup": `${WORKER_HOST}/frames/trend1_retro_os_popup.png`,
    "trend2_yearbook_card": `${WORKER_HOST}/frames/trend2_yearbook_card.png`,
    "trend3_calendar_2027": `${WORKER_HOST}/frames/trend3_calendar_2027.png`,
    "trend4_checker_matcha": `${WORKER_HOST}/frames/trend4_checker_matcha.png`,
    "cap_ig_lightning": `${WORKER_HOST}/frames/cap_ig_lightning.png`,
    "cap_ig_sunset_pink": `${WORKER_HOST}/frames/cap_ig_sunset_pink.png`,
    "cap_spotify_dark": `${WORKER_HOST}/frames/cap_spotify_dark.png`,
    "cap_spotify_mosaic": `${WORKER_HOST}/frames/cap_spotify_mosaic.png`,
    "cap_apple_glass": `${WORKER_HOST}/frames/cap_apple_glass.png`,
    "cap_vinyl_record": `${WORKER_HOST}/frames/cap_vinyl_record.png`,
    "cap_doodle_cute": `${WORKER_HOST}/frames/cap_doodle_cute.png`,
    "cap_tiktok_live": `${WORKER_HOST}/frames/cap_tiktok_live.png`,
    "cap_messenger_bubble": `${WORKER_HOST}/frames/cap_messenger_bubble.png`,
    "cap_youtube_mini": `${WORKER_HOST}/frames/cap_youtube_mini.png`,

    // --- Hello Kitty Frames ---
    "hk_1photo_01_strawberry_bow": `${WORKER_HOST}/frames/hk_1photo_01_strawberry_bow.png`,
    "hk_1photo_02_coquette_ribbon": `${WORKER_HOST}/frames/hk_1photo_02_coquette_ribbon.png`,
    "hk_1photo_03_cherry_pastel_y2k": `${WORKER_HOST}/frames/hk_1photo_03_cherry_pastel_y2k.png`,
    "hk_1photo_04_dreamy_starlight": `${WORKER_HOST}/frames/hk_1photo_04_dreamy_starlight.png`,
    "hk_2photo_01_vertical_stack": `${WORKER_HOST}/frames/hk_2photo_01_vertical_stack.png`,
    "hk_2photo_02_horizontal_duo": `${WORKER_HOST}/frames/hk_2photo_02_horizontal_duo.png`,
    "hk_2photo_03_diagonal_offset": `${WORKER_HOST}/frames/hk_2photo_03_diagonal_offset.png`,
    "hk_2photo_04_filmstrip_duo": `${WORKER_HOST}/frames/hk_2photo_04_filmstrip_duo.png`,
    "hk_3photo_01_hero_two_mini": `${WORKER_HOST}/frames/hk_3photo_01_hero_two_mini.png`,
    "hk_3photo_02_three_row_strip": `${WORKER_HOST}/frames/hk_3photo_02_three_row_strip.png`,
    "hk_3photo_03_l_grid_coquette": `${WORKER_HOST}/frames/hk_3photo_03_l_grid_coquette.png`,
    "hk_3photo_04_left_hero_stack": `${WORKER_HOST}/frames/hk_3photo_04_left_hero_stack.png`,
    "hk_4photo_01_classic_2x2_gingham": `${WORKER_HOST}/frames/hk_4photo_01_classic_2x2_gingham.png`,
    "hk_4photo_02_pastel_filmstrip_2x2": `${WORKER_HOST}/frames/hk_4photo_02_pastel_filmstrip_2x2.png`,
    "hk_4photo_03_stairstep_4cut": `${WORKER_HOST}/frames/hk_4photo_03_stairstep_4cut.png`,
    "hk_4photo_04_y2k_kawaii_grid": `${WORKER_HOST}/frames/hk_4photo_04_y2k_kawaii_grid.png`,

    // --- 12 Con Giáp Frames ---
    "zodiac_01_ty_rat": `${WORKER_HOST}/frames/zodiac_01_ty_rat.png`,
    "zodiac_02_suu_ox": `${WORKER_HOST}/frames/zodiac_02_suu_ox.png`,
    "zodiac_03_dan_tiger": `${WORKER_HOST}/frames/zodiac_03_dan_tiger.png`,
    "zodiac_04_mao_rabbit": `${WORKER_HOST}/frames/zodiac_04_mao_rabbit.png`,
    "zodiac_05_thin_dragon": `${WORKER_HOST}/frames/zodiac_05_thin_dragon.png`,
    "zodiac_06_ty_snake": `${WORKER_HOST}/frames/zodiac_06_ty_snake.png`,
    "zodiac_07_ngo_horse": `${WORKER_HOST}/frames/zodiac_07_ngo_horse.png`,
    "zodiac_08_mui_goat": `${WORKER_HOST}/frames/zodiac_08_mui_goat.png`,
    "zodiac_09_than_monkey": `${WORKER_HOST}/frames/zodiac_09_than_monkey.png`,
    "zodiac_10_dau_rooster": `${WORKER_HOST}/frames/zodiac_10_dau_rooster.png`,
    "zodiac_11_tuat_dog": `${WORKER_HOST}/frames/zodiac_11_tuat_dog.png`,
    "zodiac_12_hoi_pig": `${WORKER_HOST}/frames/zodiac_12_hoi_pig.png`
  };

  // --- Helpers: Lưu trữ (Shadowrocket / Surge / Quantumult X) ---
  function storeRead(key) {
    try {
      if (typeof $persistentStore !== "undefined") return $persistentStore.read(key) || "";
      if (typeof $prefs !== "undefined") return $prefs.valueForKey(key) || "";
    } catch (e) {}
    return "";
  }

  function storeWrite(key, val) {
    try {
      if (typeof $persistentStore !== "undefined") $persistentStore.write(String(val), key);
      else if (typeof $prefs !== "undefined") $prefs.setValueForKey(String(val), key);
    } catch (e) {}
  }

  // --- Helpers: Tra cứu ID & Asset ---
  function normalizeFilterId(fid) {
    if (!fid) return "";
    return STICKER_ID_MAP[fid] || fid;
  }

  function getAssetUrl(fid) {
    if (!fid) return "";
    if (ASSET_URL_MAP[fid]) return ASSET_URL_MAP[fid];

    const normalized = normalizeFilterId(fid);
    if (ASSET_URL_MAP[normalized]) return ASSET_URL_MAP[normalized];

    const keys = Object.keys(STICKER_ID_MAP);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (STICKER_ID_MAP[k] === normalized && ASSET_URL_MAP[k]) {
        return ASSET_URL_MAP[k];
      }
    }
    return "";
  }

  // --- Helpers: Phân loại số ô ảnh của frame ---
  const LEGACY_4SHOT_RE = /photobooth_4cut|photobooth_cute|pb_holo_4cut|pb_scrapbook_ripped_4cut|pb_ripped_paper_4cut|pb_denim_ripped_2x2|frame_classic_pb|frame_berry_days|frame_happy_snap|frame_sky_diary|pb_strawberry|pb_vintage|pb_galaxy|photoboot|4cut/i;
  const LEGACY_OVERLAY_RE = /^frame_|cmt_locket|custom_frame|sticker_b_nh_lu_n/i;

  function getFrameShotCount(fid) {
    if (!fid) return 0;
    const lower = String(fid).toLowerCase();

    const match = lower.match(/^(?:pb|tet|trend)([1-4])_/);
    if (match) return Number(match[1]);

    const hkMatch = lower.match(/^hk_([1-4])photo_/);
    if (hkMatch) return Number(hkMatch[1]);

    if (lower.startsWith("cap_") || lower.startsWith("pb_single_") || lower.startsWith("khung_") || lower.startsWith("zodiac_")) return 1;
    if (LEGACY_4SHOT_RE.test(lower)) return 4;
    if (LEGACY_OVERLAY_RE.test(lower)) return 1;

    return 0;
  }

  function isPhotoboothFilter(fid) {
    return getFrameShotCount(fid) === 4;
  }

  function isOverlayFrameFilter(fid) {
    return getFrameShotCount(fid) === 1;
  }

  // --- Helpers: Tạo & ghi đè response HTTP 200 ---
  function setUrlFields(obj, newUrl, onlyIfPresent) {
    if (!obj || typeof obj !== "object") return;
    for (let i = 0; i < URL_FIELDS.length; i++) {
      const field = URL_FIELDS[i];
      if (!onlyIfPresent || obj[field] !== undefined) {
        obj[field] = newUrl;
      }
    }
  }

  function buildMock200Response(outputUrl) {
    const data = {};
    setUrlFields(data, outputUrl, false);

    const result = Object.assign({}, data, { status: 200, data: data });
    return {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({ result: result })
    };
  }

  function setAllUrls(resObj, newUrl) {
    if (!resObj || typeof resObj !== "object") return;

    setUrlFields(resObj, newUrl, true);
    setUrlFields(resObj.data, newUrl, true);

    if (!resObj.result || typeof resObj.result !== "object") {
      resObj.result = {};
    }
    setUrlFields(resObj.result, newUrl, false);
    resObj.result.status = 200;

    if (resObj.result.data && typeof resObj.result.data === "object") {
      setUrlFields(resObj.result.data, newUrl, false);
    }
  }

  // =========================================================================
  // 1. CHIỀU REQUEST: GỬI THẲNG POST SANG WORKER BẰNG $httpClient (CHẶN LÊN LOCKET)
  // =========================================================================
  if (typeof $response === "undefined") {
    try {
      if (typeof $request === "undefined" || !$request) return $done({});

      const headers = {};
      const rawHeaders = $request.headers || {};
      const DROP_HEADERS = new Set([
        "host",
        "content-length",
        "accept-encoding",
        "connection",
        "keep-alive",
        "transfer-encoding",
        "proxy-connection",
        "x-locket-username"
      ]);
      for (const hk in rawHeaders) {
        if (!Object.prototype.hasOwnProperty.call(rawHeaders, hk)) continue;
        const lowerKey = hk.toLowerCase();
        // Bỏ pseudo-header HTTP/2 (:method, :path, :authority, :scheme) và header gây lỗi trên Shadowrocket mới
        if (lowerKey.startsWith(":") || DROP_HEADERS.has(lowerKey)) continue;
        headers[hk] = rawHeaders[hk];
      }

      try {
        const savedUser = storeRead("LOCKET_SELF_USERNAME") || storeRead("lk_my_username");
        if (savedUser) {
          headers["X-Locket-Username"] = String(savedUser).trim().replace(/^@+/, "");
        }
      } catch (e) {}

      if (typeof $httpClient !== "undefined" && typeof $httpClient.post === "function") {
        $httpClient.post(
          {
            url: TARGET_URL,
            headers: headers,
            body: $request.body || "",
            timeout: 35
          },
          function (err, resp, data) {
            if (err) {
              console.log("[Locket_PB] Worker error: " + err);
              return $done({
                response: {
                  status: 502,
                  headers: { "Content-Type": "application/json; charset=utf-8" },
                  body: JSON.stringify({ error: String(err) })
                }
              });
            }

            let outBody = "";
            const outStatus = Number((resp && (resp.status || resp.statusCode)) || 200);
            try {
              const parsed =
                typeof data === "string"
                  ? JSON.parse(data)
                  : data && typeof data === "object"
                  ? data
                  : null;
              if (parsed && typeof parsed === "object") {
                delete parsed.error;
                delete parsed.errors;
                const resNode = parsed.result && typeof parsed.result === "object" ? parsed.result : parsed;
                delete resNode.error;
                delete resNode.errors;
                const outUrl =
                  resNode.outputUrl ||
                  resNode.output_url ||
                  resNode.url ||
                  resNode.imageUrl ||
                  resNode.image_url ||
                  (resNode.data &&
                    (resNode.data.outputUrl ||
                      resNode.data.output_url ||
                      resNode.data.url ||
                      resNode.data.imageUrl ||
                      resNode.data.image_url)) ||
                  "";
                if (outUrl) {
                  outBody = JSON.stringify({
                    result: {
                      outputUrl: String(outUrl),
                      productUrl: null
                    }
                  });
                } else {
                  outBody = JSON.stringify(parsed);
                }
              } else if (typeof data === "string") {
                outBody = data;
              }
            } catch (e) {
              outBody = typeof data === "string" ? data : "";
            }

            return $done({
              response: {
                status: outStatus,
                headers: {
                  "Content-Type": "application/json; charset=utf-8"
                },
                body: outBody || "{}"
              }
            });
          }
        );
        return;
      }

      headers["Host"] = FILTER_WORKER_HOST;
      return $done({
        url: TARGET_URL,
        headers: headers
      });
    } catch (e) {
      console.log("[Locket_PB] Exception: " + e);
      return $done({});
    }
  }

  // =========================================================================
  // 2. CHIỀU RESPONSE: XÓA TRƯỜNG LỖI & CHUẨN HÓA PHẢN HỒI HTTP 200
  // =========================================================================
  try {
    if ($response && $response.body) {
      let resObj = null;
      try {
        resObj = JSON.parse($response.body);
      } catch (e) {
        // Không ghi đè thành {} nếu body không phải JSON hợp lệ
        return $done({});
      }

      if (!resObj || typeof resObj !== "object") {
        return $done({});
      }

      delete resObj.error;
      delete resObj.errors;
      if (resObj.result && typeof resObj.result === "object") {
        delete resObj.result.error;
        delete resObj.result.errors;
      }

      return $done({
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "no-store"
        },
        body: JSON.stringify(resObj)
      });
    }
  } catch (e) {}

  return $done({});
})();
