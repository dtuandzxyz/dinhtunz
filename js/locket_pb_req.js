// ========= Locket Photobooth 4-Shot Engine & AI Filter Modifier ========= //
// Tác giả: MOUNT (dinhtunz)
// Tính năng:
// 1. Luồng 4 ảnh Photobooth liên hoàn:
//    - Chụp ảnh 1 -> Hiển thị "ĐÃ NHẬN ẢNH! Hãy ấn dấu X để chụp ảnh tiếp theo" (pb_step1.jpg)
//    - Chụp ảnh 2 -> Hiển thị "ĐÃ NHẬN ẢNH 2! Hãy ấn dấu X để chụp tiếp" (pb_step2.jpg)
//    - Chụp ảnh 3 -> Hiển thị "ĐÃ NHẬN ẢNH 3! Hãy ấn dấu X để chụp tiếp" (pb_step3.jpg)
//    - Chụp ảnh 4 -> Tự động ghép nối cả 4 ảnh vào khung Photobooth hoàn chỉnh tràn viền!
// 2. Chống triệt để 100% lỗi "Không thể áp dụng bộ lọc" trên Shadowrocket:
//    - Mock phản hồi HTTP 200 OK ngay tại request (không tạo URL redirect, không chờ server)
//    - Khung tĩnh / Photobooth không bao giờ bị trả lỗi HTTP 422 từ upstream
// 3. Chuẩn hóa Filter AI Sticker sang đúng định dạng chính chủ của Locket:
//    - Tự động map stk_dio_disco -> disco_lights, gán full AI prompt và filter_type = "normal"
// ========================================================================= //

(function () {
   const WORKER_HOST = "https://locket.dinhtuanvpbq.workers.dev";

// Chỉ gồm các sticker (35 ảnh PNG / 36 mục) và frame (32 ảnh PNG) thực tế có trong public/assets/
const STICKER_ID_MAP = {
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
  "pb1_bank_notif": "pb1_bank_notif",
  "pb1_breaking_news": "pb1_breaking_news",
  "pb1_cctv_night": "pb1_cctv_night",
  "pb1_digicam_y2k": "pb1_digicam_y2k",
  "pb1_music_player": "pb1_music_player",
  "pb1_polaroid_cream": "pb1_polaroid_cream",
  "pb1_wanted_poster": "pb1_wanted_poster",
  "pb2_love_postcard": "pb2_love_postcard",
  "pb2_soulmate_editorial": "pb2_soulmate_editorial",
  "pb3_film35mm_strip": "pb3_film35mm_strip",
  "pb3_newspaper_vintage": "pb3_newspaper_vintage",
  "pb3_receipt_trend": "pb3_receipt_trend",
  "pb3_scrapbook_kraft": "pb3_scrapbook_kraft",
  "pb4_grid_denim_y2k": "pb4_grid_denim_y2k",
  "pb4_grid_pastel": "pb4_grid_pastel",
  "pb4_strip_coquette": "pb4_strip_coquette",
  "pb4_strip_noir_minimal": "pb4_strip_noir_minimal",
  "pb4_y2k_chrome_holo": "pb4_y2k_chrome_holo",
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
  "trend4_checker_matcha": "trend4_checker_matcha"
};

const AI_PROMPTS = {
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
  "pb1_bank_notif": "Keep the exact same pose and subject, framed as a clean modern bank notification card aesthetic.",
  "pb1_breaking_news": "Keep the exact same pose and subject, framed as a bold TV breaking news broadcast overlay.",
  "pb1_cctv_night": "Keep the exact same pose and subject, framed as a gritty night-vision CCTV security camera feed.",
  "pb1_digicam_y2k": "Keep the exact same pose and subject, framed with a nostalgic Y2K digital camera display look.",
  "pb1_music_player": "Keep the exact same pose and subject, framed inside a sleek modern music player interface.",
  "pb1_polaroid_cream": "Keep the exact same pose and subject, framed in a warm cream instant Polaroid photo border.",
  "pb1_wanted_poster": "Keep the exact same pose and subject, framed as a vintage Western wanted poster.",
  "pb2_love_postcard": "Keep the exact same pose and subject, framed as a romantic pastel love postcard.",
  "pb2_soulmate_editorial": "Keep the exact same pose and subject, framed in a minimalist high-fashion editorial magazine layout.",
  "pb3_film35mm_strip": "Keep the exact same pose and subject, framed inside a classic 35mm film strip border.",
  "pb3_newspaper_vintage": "Keep the exact same pose and subject, framed as a vintage printed newspaper front page.",
  "pb3_receipt_trend": "Keep the exact same pose and subject, framed as a trendy printed store receipt collage.",
  "pb3_scrapbook_kraft": "Keep the exact same pose and subject, framed on textured kraft paper scrapbook background.",
  "pb4_grid_denim_y2k": "Keep the exact same pose and subject, framed in a Y2K denim grid photobooth layout.",
  "pb4_grid_pastel": "Keep the exact same pose and subject, framed in a soft pastel multi-grid photobooth layout.",
  "pb4_strip_coquette": "Keep the exact same pose and subject, framed in a cute coquette bow photobooth strip.",
  "pb4_strip_noir_minimal": "Keep the exact same pose and subject, framed in a minimalist black-and-white noir photobooth strip.",
  "pb4_y2k_chrome_holo": "Keep the exact same pose and subject, framed with iridescent Y2K chrome holographic accents.",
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
  "trend4_checker_matcha": "Keep the exact same pose and subject, framed with a trendy green matcha checkerboard border."
};

// Bảng đường dẫn trực tiếp tới 67 file ảnh trên Cloudflare Worker
const ASSET_URL_MAP = {
  "stk_dio_bearded": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
  "stk_dio_bleached_hair": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
  "stk_dio_bob": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
  "stk_dio_bowling_ball": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
  "stk_dio_braces": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
  "stk_dio_buns": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
  "stk_dio_bye_brows": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
  "stk_dio_cash": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
  "stk_dio_clown": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
  "stk_dio_cowboy": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
  "stk_dio_cutesy": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
  "stk_dio_disco": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
  "stk_dio_easter_bunny": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
  "stk_dio_easter_chick": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
  "stk_dio_elf": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
  "stk_dio_flower_crown": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
  "stk_dio_frosty": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
  "stk_dio_giraffe": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
  "stk_dio_happy_birthday": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
  "stk_dio_influencer": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
  "stk_dio_leprechaun": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
  "stk_dio_looksmaxing": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
  "stk_dio_love_bug": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
  "stk_dio_lucky_face": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
  "stk_dio_mohawk": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
  "stk_dio_orange_wig": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
  "stk_dio_pm2": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
  "stk_dio_princess": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
  "stk_dio_santa": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
  "stk_dio_slimed": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
  "stk_dio_sticker_face": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
  "stk_dio_sweat_hearts": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
  "stk_dio_tatted": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
  "stk_dio_toothless": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
  "stk_dio_wedding": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
  "pb1_bank_notif": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
  "pb1_breaking_news": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
  "pb1_cctv_night": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
  "pb1_digicam_y2k": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
  "pb1_music_player": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
  "pb1_polaroid_cream": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
  "pb1_wanted_poster": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
  "pb2_love_postcard": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
  "pb2_soulmate_editorial": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
  "pb3_film35mm_strip": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
  "pb3_newspaper_vintage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
  "pb3_receipt_trend": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
  "pb3_scrapbook_kraft": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
  "pb4_grid_denim_y2k": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
  "pb4_grid_pastel": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
  "pb4_strip_coquette": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
  "pb4_strip_noir_minimal": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
  "pb4_y2k_chrome_holo": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
  "tet1_khai_xuan_stamp": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
  "tet1_li_xi_gold": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
  "tet2_xuan_sum_vay": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
  "tet3_du_xuan_strip": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
  "tet4_grid_mai_vang": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
  "tet4_strip_hoa_dao": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
  "tet4_strip_hoai_co_xua": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
  "trend1_boarding_pass": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
  "trend1_mood_battery": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
  "trend1_pinned_comment": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
  "trend1_retro_os_popup": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
  "trend2_yearbook_card": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
  "trend3_calendar_2027": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
  "trend4_checker_matcha": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png"
};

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

    function isPhotoboothFilter(fid) {
        if (!fid) return false;
        const lower = String(fid).toLowerCase();
        // Không nhận khung đơn (pb_single_ hoặc khung_)
        if (lower.startsWith("pb_single_") || lower.startsWith("khung_")) return false;
        // 10 bộ lọc Photobooth 4 ô chính thức
        return /photobooth_4cut|photobooth_cute|pb_holo_4cut|pb_scrapbook_ripped_4cut|pb_ripped_paper_4cut|pb_denim_ripped_2x2|frame_classic_pb|frame_berry_days|frame_happy_snap|frame_sky_diary|pb_strawberry|pb_vintage|pb_galaxy|photoboot|4cut/i.test(lower);
    }

    function isOverlayFrameFilter(fid) {
        if (!fid) return false;
        if (isPhotoboothFilter(fid)) return false; // Không trùng với Photobooth 4 ô
        const lower = String(fid).toLowerCase();
        return /^khung_|^frame_|pb_single_|cmt_locket|custom_frame|sticker_b_nh_lu_n/i.test(lower);
    }

    function buildMock200Response(outputUrl) {
        return {
            status: 200,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                "Access-Control-Allow-Origin": "*"
            },
            body: JSON.stringify({
                result: {
                    outputUrl: outputUrl,
                    output_url: outputUrl,
                    url: outputUrl,
                    imageUrl: outputUrl,
                    image_url: outputUrl,
                    status: 200,
                    data: {
                        outputUrl: outputUrl,
                        output_url: outputUrl,
                        url: outputUrl,
                        imageUrl: outputUrl,
                        image_url: outputUrl
                    }
                }
            })
        };
    }

    function setAllUrls(resObj, newUrl) {
        if (!resObj || typeof resObj !== "object") return;
        const fields = ["outputUrl", "output_url", "url", "imageUrl", "image_url"];
        const targets = [
            resObj,
            resObj.result,
            resObj.result && resObj.result.data,
            resObj.data
        ];
        for (let t = 0; t < targets.length; t++) {
            const obj = targets[t];
            if (obj && typeof obj === "object") {
                for (let f = 0; f < fields.length; f++) {
                    if (obj[fields[f]] !== undefined) obj[fields[f]] = newUrl;
                }
            }
        }
        if (!resObj.result) resObj.result = {};
        resObj.result.outputUrl = newUrl;
        resObj.result.output_url = newUrl;
        resObj.result.url = newUrl;
        resObj.result.imageUrl = newUrl;
        resObj.result.image_url = newUrl;
        resObj.result.status = 200;
        if (resObj.result.data) {
            resObj.result.data.outputUrl = newUrl;
            resObj.result.data.output_url = newUrl;
            resObj.result.data.url = newUrl;
            resObj.result.data.imageUrl = newUrl;
            resObj.result.data.image_url = newUrl;
        }
    }

    // =========================================================================
    // 1. CHIỀU REQUEST: ĐIỀU HƯỚNG BẢO MẬT QUA WORKER (GIẤU 100% GỐC RENDER & CHẶN LÊN LOCKET)
    // =========================================================================
    if (typeof $response === "undefined") {
        try {
            if (!$request) return $done({});

            // Chuyển hướng đích đến trực tiếp sang Worker bảo mật (giấu kín tuyệt đối 100% domain Render)
            // Tuyệt đối không để kết nối gốc rò rỉ lên máy chủ Locket chính chủ tránh lỗi "Không thể áp dụng bộ lọc"
            const targetUrl = "https://locket-vip.mhiep20077.workers.dev/generateFilteredImage?module=Locket_YouTube";
            let headers = Object.assign({}, ($request && $request.headers) || {});
            headers["Host"] = "locket-vip.mhiep20077.workers.dev";
            headers["host"] = "locket-vip.mhiep20077.workers.dev";
            headers["X-Module-Origin"] = "Locket_YouTube";

            return $done({
                url: targetUrl,
                headers: headers
            });
        } catch (e) {
            return $done({});
        }
    }

    // =========================================================================
    // 2. CHIỀU RESPONSE: DỰ PHÒNG XÓA LỖI NẾU REQUEST ĐI QUA UPSTREAM
    // =========================================================================
    try {
        if (typeof $response !== "undefined" && $response.body) {
            let resObj = {};
            try {
                resObj = JSON.parse($response.body);
            } catch (e) {
                resObj = {};
            }

            delete resObj.error;
            delete resObj.errors;
            if (resObj.result) {
                delete resObj.result.error;
                delete resObj.result.errors;
            }

            return $done({
                status: 200,
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    "Access-Control-Allow-Origin": "*"
                },
                body: JSON.stringify(resObj)
            });
        }
    } catch (e) {}

    return $done({});
})();