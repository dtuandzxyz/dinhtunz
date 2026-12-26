// ============================================================
// Locket Remote Config Rewrite
// Endpoint: firebaseremoteconfig.googleapis.com
// Dùng cho: Loon / Quantumult X / Surge / Shadowrocket
// Locket Gold & Remote Config Unlocker VIP (Updated: Removed Certification Captions)
// ============================================================

var ua = (typeof $request !== "undefined" && $request && $request.headers) ? ($request.headers["User-Agent"] || $request.headers["user-agent"] || "") : "";
var obj = {};
try {
    obj = JSON.parse((typeof $response !== "undefined" && $response && $response.body) || "{}");
} catch (e) {
    obj = {};
}

if (!obj || typeof obj !== "object") {
    obj = {};
}
// Ép trạng thái cập nhật và phiên bản mới nhất theo thời gian thực để vô hiệu hóa cache cũ của iOS
obj.state = "UPDATE";
obj.templateVersion = String(Date.now());

obj.Attention = "Chúc mừng bạn! Vui lòng không bán hoặc chia sẻ cho người khác!";
obj.entries = obj.entries || {};
obj.entries.cache_ttl_seconds = "0";
obj.entries.client_cache_ttl_sec = "0";

// ============================================================
// ============================================================
// 1. CẤU HÌNH GOLD, FEATURE GATES & PAYWALL
// ============================================================
Object.assign(obj.entries, {
    feature_gates: JSON.stringify({
        app_icon_picker: "enabled",
        camera_roll: "enabled",
        camera_roll_video: "enabled",
        camera_roll_video_30s: "enabled",
        camera_roll_video_upload: "enabled",
        camera_roll_video_upload_30s: "enabled",
        camera_roll_longer_video: "enabled",
        camera_roll_longer_video_30s: "enabled",
        camera_theme: "enabled",
        locket_views: "enabled",
        long_captions: "enabled",
        longer_video: "enabled",
        longer_video_30s: "enabled",
        extended_video_30s: "enabled",
        photo_library_video: "enabled",
        photo_library_video_30s: "enabled",
        gallery_video: "enabled",
        gallery_video_30s: "enabled",
        can_upload_30s_video: "enabled",
        can_record_30s_video: "enabled",
        allow_longer_video_upload: "enabled",
        longer_video_upload: "enabled",
        unlimited_friends: "enabled",
        priority_support: "enabled",
        profile_badge: "enabled",
        profileBadge: "enabled",
        gold_since_badge: "enabled",
        goldSinceBadge: "enabled",
        gold_badge_profile_menu: "enabled",
        remove_ads: "enabled",
        video: "enabled",
        video_15s: "enabled",
        video_30s: "enabled",
        video_40s: "enabled",
        video_60s: "enabled",
        video_upload: "enabled",
        video_upload_30s: "enabled",
        custom_widget_frames: "enabled",
        streak_recovery: "enabled",
        streakRecovery: "enabled",
        streaks: "enabled",
        streak: "enabled",
        streak_visualizations: "enabled",
        streak_badge: "enabled",
        groups: "enabled",
        private_mode: "enabled",
        viewer_mode: "enabled",
        close_friends: "enabled",
        camera_filter_sheet: "enabled",
        camera_filters: "enabled",
        camera_filter: "enabled",
        filter: "enabled",
        filters: "enabled",
        photo_filters: "enabled",
        ai_filters: "enabled",
        holiday_effects: "enabled",
        holiday_filters: "enabled",
        holiday_filter: "enabled",
        ar_filters: "enabled",
        face_filters: "enabled",
        profile_cover: "enabled",
        profile_cover_photo: "enabled",
        profile_customization: "enabled"
    }),
    upsell_features: JSON.stringify({
        app_icon_picker: false,
        camera_roll: false,
        camera_theme: false,
        locket_views: false,
        remove_ads: false,
        custom_widget_frames: false,
        filter: false,
        filters: false,
        camera_filter: false,
        camera_filters: false,
        holiday_filter: false,
        holiday_filters: false,
        holiday_effects: false,
        ai_filter: false,
        ai_filters: false
    }),
    paywall_presentation_config: JSON.stringify({
        uid: "paywall_testflight",
        onboarding: false,
        after_sent_moment: false,
        after_moment: false,
        after_capture: false,
        on_foreground: false,
        holiday_effects: false,
        camera_filters: false,
        camera_filter: false,
        filters: false,
        filter: false,
        ai_filter: false,
        ai_filters: false,
        filtered_image: false,
        filtered_images: false,
        generate_filtered_image: false,
        interval: 2592000,
        profile_banner: true
    }),
    feature_discovery_popup_config: JSON.stringify({
        tag: "LOCKET GOLD MOUNT",
        tag_gradient: true,
        tag_style: "gold_gradient",
        title: "Đã Kich Hoạt 💛",
        feature_set: [
            {
                title: "TikTok @_user.2karr7 ✨",
                    body: "Cấm Mang Đi Bán Dưới Mọi Hình Thức 💛",
                    imageURL: "https://i.postimg.cc/TPxG3cTJ/Meo-den-om-trai-tim-vang.png"
            }
        ],
        primary_button_title: "Xong",
        campaign: "locket_gold_welcome_v3",
        start_at: "2020-01-01T00:00:00",
        end_at: "2099-12-31T23:59:59",
        use_local_time_zone: true
    }),
    android_subscribe_gold_button_enabled: "false",
    profile_badge_visible: "true",
    lunar_new_year_app_icon_enabled: "true",
  

    // BỘ CỜ MỞ KHÓA BỘ LỌC GOLD & TOÀN DIỆN
    country_code: "US",
    region_code: "US",
    is_us_user: "true",
    camera_filters_enabled: "true",
    camera_filter_enabled: "true",
    holiday_filters_enabled: "true",
    ai_filters_enabled: "true",
    camera_filter_gold_only: "false",
    camera_filters_gold_only: "false",
    holiday_filters_gold_only: "false",
    filter_gold_only: "false",
    filters_gold_only: "false",
    ai_filter_gold_only: "false",
    ai_filters_gold_only: "false",
    filter_paywall_enabled: "false",
    camera_filter_paywall_enabled: "false",
    filter_upsell_enabled: "false",
    require_gold_for_filters: "false",
    require_gold_for_filter: "false",
    requires_gold_for_filters: "false",
    requires_gold_for_filter: "false",
    requires_gold_for_camera_filters: "false",
    camera_filter_requires_gold: "false",
    camera_filters_require_gold: "false",
    ai_filter_requires_gold: "false",
    ai_filters_require_gold: "false",
    filter_requires_gold: "false",
    filters_require_gold: "false",
    filtered_image_requires_gold: "false",
    filtered_images_require_gold: "false",
    filtered_image_gold_only: "false",
    filtered_images_gold_only: "false",
    free_filters_enabled: "true",
    filter_selection_enabled: "true",
    camera_filter_sheet_selection_enabled: "true",
    sheet_filters_selectable: "true",
    dismiss_filter_sheet_on_select: "true",
    is_gold: "true",
    has_gold: "true",
    is_gold_user: "true",
    user_is_gold: "true",
    gold_user: "true",
    gold_active: "true",
    all_filters_free: "true",
    unlocked_filters: "true",
    camera_filter_max_count: "68",
    max_camera_filters: "68"
});

// 2. CHẶN QUẢNG CÁO & TẮT TRACKING (SENTRY)
// ============================================================
Object.assign(obj.entries, {
    history_ads_mode: "off",
    history_ads_prefetch_count: "0",
    history_ads_prefetch_immediate: "false",
    history_ads_prefetch_reroute: "false",
    history_ads_dynamic_insertion: "false",
    history_ads_refresh_prefetch_on_foreground: "false",
    history_ads_floor_price: "0",
    history_ads_floor_price_att: "0",
    history_ad_log_displayed_on_background: "false",
    history_ads_debug_menu: "false",
    sentry_sample_rate: "0",
    sentry_network_tracing: "false",
    sentry_performance_tracking: "false",
    sentry_trace_sample_rate: "0",
    sentry_profiles_sample_rate: "0"
});

// ============================================================
// ============================================================
// 3. CAMERA, VIDEO, FILTERS & UPLOAD QUALITY (CHIP 45 GIÂY & BỘ LỌC PHOTOBOOTH)
// ============================================================
var MY_VIDEO_DURATION = 45.0;
var MAX_DURATION = MY_VIDEO_DURATION;
var QUALITY_MBPS = 0.6;
var durationStr = MY_VIDEO_DURATION.toString();
var MAX_SIZE_BYTES = 104857600; // 100MB

var cameraConfig = {
    gold_max_duration: MY_VIDEO_DURATION,
    goldMaxDuration: MY_VIDEO_DURATION,
    max_duration: MY_VIDEO_DURATION,
    maxDuration: MY_VIDEO_DURATION,
    ultra_wide: true,
    ultraWide: true,
    volume_button: true,
    volumeButton: true,
    flash_button: true,
    telephoto: true,
    srgb: true,
    lanczos: true,
    quality_mbps: 0.6,
    qualityMbps: 0.6
};

var cameraRollConfig = {
    gold_max_duration: MY_VIDEO_DURATION,
    goldMaxDuration: MY_VIDEO_DURATION,
    video_max_duration: MY_VIDEO_DURATION,
    videoMaxDuration: MY_VIDEO_DURATION,
    max_duration: MY_VIDEO_DURATION,
    maxDuration: MY_VIDEO_DURATION,
    trim_max_duration: MY_VIDEO_DURATION,
    trimMaxDuration: MY_VIDEO_DURATION,
    camera_roll_max_duration: MY_VIDEO_DURATION,
    camera_roll_video_max_duration: MY_VIDEO_DURATION,
    max_file_size: MAX_SIZE_BYTES,
    max_upload_bytes: MAX_SIZE_BYTES,
    max_size_bytes: MAX_SIZE_BYTES,
    quality_mbps: 0.6,
    qualityMbps: 0.6,
    flash_button: true
};

obj.entries.camera = JSON.stringify(cameraConfig);
obj.entries.camera_roll = JSON.stringify(cameraRollConfig);

// --- BỘ LỌC & KHUNG CHỈ DÙNG ẢNH TRONG THƯ MỤC LOCKET (48 FRAMES + 35 STICKERS / 36 MỤC) ---
// Domain: https://locket.dinhtuanvpbq.workers.dev
// LƯU Ý: Hãy tắt Cloudflare Access trên Worker nếu muốn app Locket tải được ảnh trực tiếp.

var customPhotoboothFilters = [
  {
    "uid": "pb1_bank_notif",
    "id": "pb1_bank_notif",
    "name": "Thông Báo Ngân Hàng",
    "category": "Photobooth",
    "prompt": "pb1_bank_notif",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
    "tintColor": "#0EA5E9",
    "colors": [
      "#0EA5E9",
      "#38BDF8"
    ],
    "captureButtonColors": [
      "#0EA5E9",
      "#38BDF8"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_bank_notif.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_breaking_news",
    "id": "pb1_breaking_news",
    "name": "Breaking News",
    "category": "Photobooth",
    "prompt": "pb1_breaking_news",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
    "tintColor": "#DC2626",
    "colors": [
      "#DC2626",
      "#F87171"
    ],
    "captureButtonColors": [
      "#DC2626",
      "#F87171"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_breaking_news.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_cctv_night",
    "id": "pb1_cctv_night",
    "name": "CCTV Ban Đêm",
    "category": "Photobooth",
    "prompt": "pb1_cctv_night",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
    "tintColor": "#1E293B",
    "colors": [
      "#1E293B",
      "#22C55E"
    ],
    "captureButtonColors": [
      "#1E293B",
      "#22C55E"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_cctv_night.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_digicam_y2k",
    "id": "pb1_digicam_y2k",
    "name": "Digicam Y2K",
    "category": "Photobooth",
    "prompt": "pb1_digicam_y2k",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
    "tintColor": "#64748B",
    "colors": [
      "#64748B",
      "#CBD5E1"
    ],
    "captureButtonColors": [
      "#64748B",
      "#CBD5E1"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_digicam_y2k.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_music_player",
    "id": "pb1_music_player",
    "name": "Music Player",
    "category": "Photobooth",
    "prompt": "pb1_music_player",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
    "tintColor": "#7C3AED",
    "colors": [
      "#7C3AED",
      "#EC4899"
    ],
    "captureButtonColors": [
      "#7C3AED",
      "#EC4899"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_music_player.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_polaroid_cream",
    "id": "pb1_polaroid_cream",
    "name": "Polaroid Kem",
    "category": "Photobooth",
    "prompt": "pb1_polaroid_cream",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
    "tintColor": "#F5EBDD",
    "colors": [
      "#F5EBDD",
      "#D6C3A5"
    ],
    "captureButtonColors": [
      "#F5EBDD",
      "#D6C3A5"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_polaroid_cream.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_wanted_poster",
    "id": "pb1_wanted_poster",
    "name": "Wanted Poster",
    "category": "Photobooth",
    "prompt": "pb1_wanted_poster",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
    "tintColor": "#B45309",
    "colors": [
      "#B45309",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#B45309",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_wanted_poster.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_pixel_gameboy",
    "id": "pb1_pixel_gameboy",
    "name": "GameBoy Pixel",
    "category": "Photobooth",
    "prompt": "pb1_pixel_gameboy",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_pixel_gameboy.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_pixel_gameboy.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_pixel_gameboy.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_pixel_gameboy.png",
    "tintColor": "#3B4454",
    "colors": [
      "#3B4454",
      "#C9346F"
    ],
    "captureButtonColors": [
      "#3B4454",
      "#C9346F"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_pixel_gameboy.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_pixel_gameboy.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_pixel_gameboy.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_instax_sky",
    "id": "pb1_instax_sky",
    "name": "Instax Sky",
    "category": "Photobooth",
    "prompt": "pb1_instax_sky",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_instax_sky.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_instax_sky.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_instax_sky.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_instax_sky.png",
    "tintColor": "#60A5FA",
    "colors": [
      "#60A5FA",
      "#BAE6FD"
    ],
    "captureButtonColors": [
      "#60A5FA",
      "#BAE6FD"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_instax_sky.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_instax_sky.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_instax_sky.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_magazine_vogue",
    "id": "pb1_magazine_vogue",
    "name": "Tạp Chí Vogue",
    "category": "Photobooth",
    "prompt": "pb1_magazine_vogue",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_magazine_vogue.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_magazine_vogue.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_magazine_vogue.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_magazine_vogue.png",
    "tintColor": "#1F1D1A",
    "colors": [
      "#1F1D1A",
      "#D6CFC2"
    ],
    "captureButtonColors": [
      "#1F1D1A",
      "#D6CFC2"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_magazine_vogue.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_magazine_vogue.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_magazine_vogue.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb1_id_card_cute",
    "id": "pb1_id_card_cute",
    "name": "Thẻ Học Sinh Cute",
    "category": "Photobooth",
    "prompt": "pb1_id_card_cute",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_id_card_cute.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_id_card_cute.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_id_card_cute.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_id_card_cute.png",
    "tintColor": "#F472B6",
    "colors": [
      "#F472B6",
      "#C4B5FD"
    ],
    "captureButtonColors": [
      "#F472B6",
      "#C4B5FD"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_id_card_cute.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_id_card_cute.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb1_id_card_cute.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb2_love_postcard",
    "id": "pb2_love_postcard",
    "name": "Love Postcard",
    "category": "Photobooth",
    "prompt": "pb2_love_postcard",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
    "tintColor": "#FB7185",
    "colors": [
      "#FB7185",
      "#FECDD3"
    ],
    "captureButtonColors": [
      "#FB7185",
      "#FECDD3"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_love_postcard.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb2_soulmate_editorial",
    "id": "pb2_soulmate_editorial",
    "name": "Soulmate Editorial",
    "category": "Photobooth",
    "prompt": "pb2_soulmate_editorial",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
    "tintColor": "#111827",
    "colors": [
      "#111827",
      "#E5E7EB"
    ],
    "captureButtonColors": [
      "#111827",
      "#E5E7EB"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_soulmate_editorial.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb2_haru_minimal",
    "id": "pb2_haru_minimal",
    "name": "Haru Minimal",
    "category": "Photobooth",
    "prompt": "pb2_haru_minimal",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_haru_minimal.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_haru_minimal.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_haru_minimal.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_haru_minimal.png",
    "tintColor": "#8C8070",
    "colors": [
      "#8C8070",
      "#E8DFD3"
    ],
    "captureButtonColors": [
      "#8C8070",
      "#E8DFD3"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_haru_minimal.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_haru_minimal.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_haru_minimal.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb2_ribbon_lace",
    "id": "pb2_ribbon_lace",
    "name": "Ribbon Lace",
    "category": "Photobooth",
    "prompt": "pb2_ribbon_lace",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_ribbon_lace.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_ribbon_lace.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_ribbon_lace.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_ribbon_lace.png",
    "tintColor": "#F48CB3",
    "colors": [
      "#F48CB3",
      "#FFD1E2"
    ],
    "captureButtonColors": [
      "#F48CB3",
      "#FFD1E2"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_ribbon_lace.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_ribbon_lace.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_ribbon_lace.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb2_train_ticket",
    "id": "pb2_train_ticket",
    "name": "Vé Tàu Express",
    "category": "Photobooth",
    "prompt": "pb2_train_ticket",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_train_ticket.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_train_ticket.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_train_ticket.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_train_ticket.png",
    "tintColor": "#285C63",
    "colors": [
      "#285C63",
      "#F3EAD8"
    ],
    "captureButtonColors": [
      "#285C63",
      "#F3EAD8"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_train_ticket.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_train_ticket.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_train_ticket.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb2_split_day_night",
    "id": "pb2_split_day_night",
    "name": "Day & Night",
    "category": "Photobooth",
    "prompt": "pb2_split_day_night",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_split_day_night.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_split_day_night.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_split_day_night.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_split_day_night.png",
    "tintColor": "#1F2448",
    "colors": [
      "#1F2448",
      "#FDE047"
    ],
    "captureButtonColors": [
      "#1F2448",
      "#FDE047"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_split_day_night.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_split_day_night.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb2_split_day_night.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb3_film35mm_strip",
    "id": "pb3_film35mm_strip",
    "name": "Film 35mm Strip",
    "category": "Photobooth",
    "prompt": "pb3_film35mm_strip",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
    "tintColor": "#1F2937",
    "colors": [
      "#1F2937",
      "#F59E0B"
    ],
    "captureButtonColors": [
      "#1F2937",
      "#F59E0B"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_film35mm_strip.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb3_newspaper_vintage",
    "id": "pb3_newspaper_vintage",
    "name": "Báo Cổ Điển",
    "category": "Photobooth",
    "prompt": "pb3_newspaper_vintage",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
    "tintColor": "#78716C",
    "colors": [
      "#78716C",
      "#E7E5E4"
    ],
    "captureButtonColors": [
      "#78716C",
      "#E7E5E4"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_newspaper_vintage.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb3_receipt_trend",
    "id": "pb3_receipt_trend",
    "name": "Hóa Đơn Trend",
    "category": "Photobooth",
    "prompt": "pb3_receipt_trend",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
    "tintColor": "#334155",
    "colors": [
      "#334155",
      "#F1F5F9"
    ],
    "captureButtonColors": [
      "#334155",
      "#F1F5F9"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_receipt_trend.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb3_scrapbook_kraft",
    "id": "pb3_scrapbook_kraft",
    "name": "Scrapbook Kraft",
    "category": "Photobooth",
    "prompt": "pb3_scrapbook_kraft",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
    "tintColor": "#A16207",
    "colors": [
      "#A16207",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#A16207",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_scrapbook_kraft.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb3_gingham_picnic",
    "id": "pb3_gingham_picnic",
    "name": "Gingham Picnic",
    "category": "Photobooth",
    "prompt": "pb3_gingham_picnic",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_gingham_picnic.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_gingham_picnic.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_gingham_picnic.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_gingham_picnic.png",
    "tintColor": "#6B8759",
    "colors": [
      "#6B8759",
      "#CFE1C0"
    ],
    "captureButtonColors": [
      "#6B8759",
      "#CFE1C0"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_gingham_picnic.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_gingham_picnic.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_gingham_picnic.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb3_cyber_pixel",
    "id": "pb3_cyber_pixel",
    "name": "Cyber Pixel",
    "category": "Photobooth",
    "prompt": "pb3_cyber_pixel",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_cyber_pixel.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_cyber_pixel.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_cyber_pixel.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_cyber_pixel.png",
    "tintColor": "#1E293B",
    "colors": [
      "#1E293B",
      "#22D3EE"
    ],
    "captureButtonColors": [
      "#1E293B",
      "#22D3EE"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_cyber_pixel.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_cyber_pixel.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_cyber_pixel.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb3_postage_stamps",
    "id": "pb3_postage_stamps",
    "name": "Tem Bưu Điện",
    "category": "Photobooth",
    "prompt": "pb3_postage_stamps",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_postage_stamps.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_postage_stamps.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_postage_stamps.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_postage_stamps.png",
    "tintColor": "#B91C1C",
    "colors": [
      "#B91C1C",
      "#1E3A8A"
    ],
    "captureButtonColors": [
      "#B91C1C",
      "#1E3A8A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_postage_stamps.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_postage_stamps.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb3_postage_stamps.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_grid_denim_y2k",
    "id": "pb4_grid_denim_y2k",
    "name": "Grid Denim Y2K",
    "category": "Photobooth",
    "prompt": "pb4_grid_denim_y2k",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
    "tintColor": "#2563EB",
    "colors": [
      "#2563EB",
      "#93C5FD"
    ],
    "captureButtonColors": [
      "#2563EB",
      "#93C5FD"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_denim_y2k.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_grid_pastel",
    "id": "pb4_grid_pastel",
    "name": "Grid Pastel",
    "category": "Photobooth",
    "prompt": "pb4_grid_pastel",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
    "tintColor": "#F9A8D4",
    "colors": [
      "#F9A8D4",
      "#BFDBFE"
    ],
    "captureButtonColors": [
      "#F9A8D4",
      "#BFDBFE"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_grid_pastel.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_strip_coquette",
    "id": "pb4_strip_coquette",
    "name": "Strip Coquette",
    "category": "Photobooth",
    "prompt": "pb4_strip_coquette",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
    "tintColor": "#F472B6",
    "colors": [
      "#F472B6",
      "#FCE7F3"
    ],
    "captureButtonColors": [
      "#F472B6",
      "#FCE7F3"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_coquette.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_strip_noir_minimal",
    "id": "pb4_strip_noir_minimal",
    "name": "Strip Noir Minimal",
    "category": "Photobooth",
    "prompt": "pb4_strip_noir_minimal",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
    "tintColor": "#0F172A",
    "colors": [
      "#0F172A",
      "#64748B"
    ],
    "captureButtonColors": [
      "#0F172A",
      "#64748B"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strip_noir_minimal.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_y2k_chrome_holo",
    "id": "pb4_y2k_chrome_holo",
    "name": "Y2K Chrome Holo",
    "category": "Photobooth",
    "prompt": "pb4_y2k_chrome_holo",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
    "tintColor": "#C4B5FD",
    "colors": [
      "#C4B5FD",
      "#E0E7FF"
    ],
    "captureButtonColors": [
      "#C4B5FD",
      "#E0E7FF"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_y2k_chrome_holo.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_haru_sky_blue",
    "id": "pb4_haru_sky_blue",
    "name": "Haru Sky Blue",
    "category": "Photobooth",
    "prompt": "pb4_haru_sky_blue",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_haru_sky_blue.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_haru_sky_blue.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_haru_sky_blue.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_haru_sky_blue.png",
    "tintColor": "#3B6FA0",
    "colors": [
      "#3B6FA0",
      "#CFE5FA"
    ],
    "captureButtonColors": [
      "#3B6FA0",
      "#CFE5FA"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_haru_sky_blue.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_haru_sky_blue.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_haru_sky_blue.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_purikura_star",
    "id": "pb4_purikura_star",
    "name": "Purikura Star",
    "category": "Photobooth",
    "prompt": "pb4_purikura_star",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_purikura_star.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_purikura_star.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_purikura_star.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_purikura_star.png",
    "tintColor": "#EC4899",
    "colors": [
      "#EC4899",
      "#93C5FD"
    ],
    "captureButtonColors": [
      "#EC4899",
      "#93C5FD"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_purikura_star.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_purikura_star.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_purikura_star.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_black_gold_vip",
    "id": "pb4_black_gold_vip",
    "name": "Noir Gold VIP",
    "category": "Photobooth",
    "prompt": "pb4_black_gold_vip",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_black_gold_vip.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_black_gold_vip.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_black_gold_vip.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_black_gold_vip.png",
    "tintColor": "#15161B",
    "colors": [
      "#15161B",
      "#D4B16A"
    ],
    "captureButtonColors": [
      "#15161B",
      "#D4B16A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_black_gold_vip.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_black_gold_vip.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_black_gold_vip.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_strawberry_milk",
    "id": "pb4_strawberry_milk",
    "name": "Strawberry Milk",
    "category": "Photobooth",
    "prompt": "pb4_strawberry_milk",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strawberry_milk.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strawberry_milk.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strawberry_milk.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strawberry_milk.png",
    "tintColor": "#EC4899",
    "colors": [
      "#EC4899",
      "#FFC9DC"
    ],
    "captureButtonColors": [
      "#EC4899",
      "#FFC9DC"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strawberry_milk.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strawberry_milk.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_strawberry_milk.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "pb4_coffee_latte",
    "id": "pb4_coffee_latte",
    "name": "Café Latte",
    "category": "Photobooth",
    "prompt": "pb4_coffee_latte",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_coffee_latte.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_coffee_latte.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_coffee_latte.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_coffee_latte.png",
    "tintColor": "#4A3325",
    "colors": [
      "#4A3325",
      "#D6BFA6"
    ],
    "captureButtonColors": [
      "#4A3325",
      "#D6BFA6"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_coffee_latte.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_coffee_latte.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/pb4_coffee_latte.png",
      "sfSymbol": "square.grid.2x2",
      "symbol": "square.grid.2x2",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "tet1_khai_xuan_stamp",
    "id": "tet1_khai_xuan_stamp",
    "name": "Khai Xuân Stamp",
    "category": "Tết",
    "prompt": "tet1_khai_xuan_stamp",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
    "tintColor": "#DC2626",
    "colors": [
      "#DC2626",
      "#FACC15"
    ],
    "captureButtonColors": [
      "#DC2626",
      "#FACC15"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_khai_xuan_stamp.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "tet1_li_xi_gold",
    "id": "tet1_li_xi_gold",
    "name": "Lì Xì Vàng",
    "category": "Tết",
    "prompt": "tet1_li_xi_gold",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
    "tintColor": "#B91C1C",
    "colors": [
      "#B91C1C",
      "#FBBF24"
    ],
    "captureButtonColors": [
      "#B91C1C",
      "#FBBF24"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/tet1_li_xi_gold.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "tet2_xuan_sum_vay",
    "id": "tet2_xuan_sum_vay",
    "name": "Xuân Sum Vầy",
    "category": "Tết",
    "prompt": "tet2_xuan_sum_vay",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
    "tintColor": "#EF4444",
    "colors": [
      "#EF4444",
      "#FDE047"
    ],
    "captureButtonColors": [
      "#EF4444",
      "#FDE047"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/tet2_xuan_sum_vay.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "tet3_du_xuan_strip",
    "id": "tet3_du_xuan_strip",
    "name": "Du Xuân Strip",
    "category": "Tết",
    "prompt": "tet3_du_xuan_strip",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
    "tintColor": "#DC2626",
    "colors": [
      "#DC2626",
      "#FB7185"
    ],
    "captureButtonColors": [
      "#DC2626",
      "#FB7185"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/tet3_du_xuan_strip.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "tet4_grid_mai_vang",
    "id": "tet4_grid_mai_vang",
    "name": "Grid Mai Vàng",
    "category": "Tết",
    "prompt": "tet4_grid_mai_vang",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
    "tintColor": "#EAB308",
    "colors": [
      "#EAB308",
      "#FEF08A"
    ],
    "captureButtonColors": [
      "#EAB308",
      "#FEF08A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_grid_mai_vang.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "tet4_strip_hoa_dao",
    "id": "tet4_strip_hoa_dao",
    "name": "Strip Hoa Đào",
    "category": "Tết",
    "prompt": "tet4_strip_hoa_dao",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
    "tintColor": "#EC4899",
    "colors": [
      "#EC4899",
      "#FBCFE8"
    ],
    "captureButtonColors": [
      "#EC4899",
      "#FBCFE8"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoa_dao.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "tet4_strip_hoai_co_xua",
    "id": "tet4_strip_hoai_co_xua",
    "name": "Strip Hoài Cổ Xưa",
    "category": "Tết",
    "prompt": "tet4_strip_hoai_co_xua",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
    "tintColor": "#92400E",
    "colors": [
      "#92400E",
      "#FCD34D"
    ],
    "captureButtonColors": [
      "#92400E",
      "#FCD34D"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/tet4_strip_hoai_co_xua.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "trend1_boarding_pass",
    "id": "trend1_boarding_pass",
    "name": "Boarding Pass",
    "category": "Trend",
    "prompt": "trend1_boarding_pass",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
    "tintColor": "#0284C7",
    "colors": [
      "#0284C7",
      "#BAE6FD"
    ],
    "captureButtonColors": [
      "#0284C7",
      "#BAE6FD"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_boarding_pass.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "trend1_mood_battery",
    "id": "trend1_mood_battery",
    "name": "Mood Battery",
    "category": "Trend",
    "prompt": "trend1_mood_battery",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
    "tintColor": "#22C55E",
    "colors": [
      "#22C55E",
      "#86EFAC"
    ],
    "captureButtonColors": [
      "#22C55E",
      "#86EFAC"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_mood_battery.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "trend1_pinned_comment",
    "id": "trend1_pinned_comment",
    "name": "Pinned Comment",
    "category": "Trend",
    "prompt": "trend1_pinned_comment",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
    "tintColor": "#1F2937",
    "colors": [
      "#1F2937",
      "#94A3B8"
    ],
    "captureButtonColors": [
      "#1F2937",
      "#94A3B8"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_pinned_comment.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "trend1_retro_os_popup",
    "id": "trend1_retro_os_popup",
    "name": "Retro OS Popup",
    "category": "Trend",
    "prompt": "trend1_retro_os_popup",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
    "tintColor": "#3B82F6",
    "colors": [
      "#3B82F6",
      "#E2E8F0"
    ],
    "captureButtonColors": [
      "#3B82F6",
      "#E2E8F0"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/trend1_retro_os_popup.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "trend2_yearbook_card",
    "id": "trend2_yearbook_card",
    "name": "Yearbook Card",
    "category": "Trend",
    "prompt": "trend2_yearbook_card",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
    "tintColor": "#1E3A8A",
    "colors": [
      "#1E3A8A",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#1E3A8A",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/trend2_yearbook_card.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "trend3_calendar_2027",
    "id": "trend3_calendar_2027",
    "name": "Calendar 2027",
    "category": "Trend",
    "prompt": "trend3_calendar_2027",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
    "tintColor": "#0F172A",
    "colors": [
      "#0F172A",
      "#F97316"
    ],
    "captureButtonColors": [
      "#0F172A",
      "#F97316"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/trend3_calendar_2027.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "trend4_checker_matcha",
    "id": "trend4_checker_matcha",
    "name": "Checker Matcha",
    "category": "Trend",
    "prompt": "trend4_checker_matcha",
    "style": "cutout",
    "type": "normal",
    "filterType": "cutout",
    "overlay": true,
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png",
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png",
    "tintColor": "#65A30D",
    "colors": [
      "#65A30D",
      "#ECFCCB"
    ],
    "captureButtonColors": [
      "#65A30D",
      "#ECFCCB"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/frames/trend4_checker_matcha.png",
      "sfSymbol": "sparkles",
      "symbol": "sparkles",
      "emoji": ""
    },
    "outputUrl": null,
    "productUrl": null,
    "textColor": "#FFFFFF",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true
  },
  {
    "uid": "stk_dio_pm2",
    "id": "stk_dio_pm2",
    "name": "Practical Magic 2",
    "prompt": "locket",
    "productUrl": null,
    "colors": [
      "#7C3AED",
      "#C4B5FD"
    ],
    "captureButtonColors": [
      "#7C3AED",
      "#C4B5FD"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_pm2.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_looksmaxing",
    "id": "stk_dio_looksmaxing",
    "name": "Looks-Maxxing",
    "prompt": "looks_maxxing",
    "productUrl": null,
    "colors": [
      "#F59E0B",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#F59E0B",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_looksmaxing.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_influencer",
    "id": "stk_dio_influencer",
    "name": "Influencer",
    "prompt": "influencer",
    "productUrl": null,
    "colors": [
      "#EC4899",
      "#F9A8D4"
    ],
    "captureButtonColors": [
      "#EC4899",
      "#F9A8D4"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_influencer.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_toothless",
    "id": "stk_dio_toothless",
    "name": "Toothless",
    "prompt": "toothless",
    "productUrl": null,
    "colors": [
      "#0F172A",
      "#64748B"
    ],
    "captureButtonColors": [
      "#0F172A",
      "#64748B"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_toothless.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_orange_wig",
    "id": "stk_dio_orange_wig",
    "name": "Okay Wig",
    "prompt": "okay_wig",
    "productUrl": null,
    "colors": [
      "#F97316",
      "#FDBA74"
    ],
    "captureButtonColors": [
      "#F97316",
      "#FDBA74"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_orange_wig.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_bye_brows",
    "id": "stk_dio_bye_brows",
    "name": "Bye Brows",
    "prompt": "bye_brows",
    "productUrl": null,
    "colors": [
      "#A8A29E",
      "#E7E5E4"
    ],
    "captureButtonColors": [
      "#A8A29E",
      "#E7E5E4"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bye_brows.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_braces",
    "id": "stk_dio_braces",
    "name": "Braces",
    "prompt": "braces",
    "productUrl": null,
    "colors": [
      "#38BDF8",
      "#E0F2FE"
    ],
    "captureButtonColors": [
      "#38BDF8",
      "#E0F2FE"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_braces.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_tatted",
    "id": "stk_dio_tatted",
    "name": "Tatted",
    "prompt": "tatted",
    "productUrl": null,
    "colors": [
      "#111827",
      "#6B7280"
    ],
    "captureButtonColors": [
      "#111827",
      "#6B7280"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_tatted.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_bearded",
    "id": "stk_dio_bearded",
    "name": "Beard",
    "prompt": "beard",
    "productUrl": null,
    "colors": [
      "#78350F",
      "#D6A36A"
    ],
    "captureButtonColors": [
      "#78350F",
      "#D6A36A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_buns",
    "id": "stk_dio_buns",
    "name": "Buns",
    "prompt": "buns",
    "productUrl": null,
    "colors": [
      "#F472B6",
      "#FBCFE8"
    ],
    "captureButtonColors": [
      "#F472B6",
      "#FBCFE8"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_buns.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_mohawk",
    "id": "stk_dio_mohawk",
    "name": "Mohawk",
    "prompt": "mohawk",
    "productUrl": null,
    "colors": [
      "#EF4444",
      "#FCA5A5"
    ],
    "captureButtonColors": [
      "#EF4444",
      "#FCA5A5"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_mohawk.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_bob",
    "id": "stk_dio_bob",
    "name": "Bob Cut",
    "prompt": "bob_cut",
    "productUrl": null,
    "colors": [
      "#1F2937",
      "#9CA3AF"
    ],
    "captureButtonColors": [
      "#1F2937",
      "#9CA3AF"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bob.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_bowling_ball",
    "id": "stk_dio_bowling_ball",
    "name": "Bowling Ball",
    "prompt": "bowling_ball",
    "productUrl": null,
    "colors": [
      "#111827",
      "#4B5563"
    ],
    "captureButtonColors": [
      "#111827",
      "#4B5563"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bowling_ball.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_bleached_hair",
    "id": "stk_dio_bleached_hair",
    "name": "Blond & Bleached",
    "prompt": "blonde_bleached",
    "productUrl": null,
    "colors": [
      "#FACC15",
      "#FEF3C7"
    ],
    "captureButtonColors": [
      "#FACC15",
      "#FEF3C7"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bleached_hair.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_princess",
    "id": "stk_dio_princess",
    "name": "Princess",
    "prompt": "princess",
    "productUrl": null,
    "colors": [
      "#F472B6",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#F472B6",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_princess.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_cash",
    "id": "stk_dio_cash",
    "name": "Ca$h Money",
    "prompt": "cash_money",
    "productUrl": null,
    "colors": [
      "#22C55E",
      "#BBF7D0"
    ],
    "captureButtonColors": [
      "#22C55E",
      "#BBF7D0"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cash.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_slimed",
    "id": "stk_dio_slimed",
    "name": "Slimed",
    "prompt": "slimed",
    "productUrl": null,
    "colors": [
      "#84CC16",
      "#D9F99D"
    ],
    "captureButtonColors": [
      "#84CC16",
      "#D9F99D"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_slimed.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_happy_birthday",
    "id": "stk_dio_happy_birthday",
    "name": "Happy Birthday",
    "prompt": "happy_birthday",
    "productUrl": null,
    "colors": [
      "#F97316",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#F97316",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_happy_birthday.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "disco_lights",
    "id": "disco_lights",
    "name": "Disco",
    "prompt": "Show the persons in the photo with the exact same pose and background, but with disco-style lighting effects cast across the scene, captured with a modern iPhone camera look.\n\nAdd dynamic, multicolored disco light patterns projected onto the subject and background, including soft circular light spots and scattered beams in colors like red, blue, green, and purple. The lights should appear as if coming from an off-camera rotating disco ball or party light, with varying intensity and size across the frame.\n\nEnsure the light spots wrap naturally over the contours of the face, clothing, and environment, slightly warping with surface curvature. Some lights can appear sharper while others are softly diffused depending on depth of field and distance. Include subtle motion blur or variation in brightness to suggest movement without overwhelming the image.\n\nThe lighting should interact realistically with the existing scene, blending with the original light sources rather than replacing them. Maintain proper shadow behavior and avoid flattening the subject.\n\nApply modern iPhone camera characteristics across the entire image: natural HDR, crisp subject detail, balanced highlights and shadows, and slightly vibrant but realistic colors. The disco lights should inherit this same processing so they feel captured in-camera.\n\nDo not alter the person’s face, expression, identity, or pose. Keep the background, framing, depth of field, and image quality exactly the same, with the lighting effect appearing as a natural part of the scene. Do not change the overall compsition of the photo, do not add new people to the photo, only show each person in the photo one time.",
    "productUrl": null,
    "colors": [
      "#8B5CF6",
      "#C4B5FD"
    ],
    "captureButtonColors": [
      "#8B5CF6",
      "#C4B5FD"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_disco.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_flower_crown",
    "id": "stk_dio_flower_crown",
    "name": "Flower Crown",
    "prompt": "flower_crown",
    "productUrl": null,
    "colors": [
      "#FB7185",
      "#BBF7D0"
    ],
    "captureButtonColors": [
      "#FB7185",
      "#BBF7D0"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_flower_crown.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_cutesy",
    "id": "stk_dio_cutesy",
    "name": "Cutesy",
    "prompt": "cutesy",
    "productUrl": null,
    "colors": [
      "#F9A8D4",
      "#FCE7F3"
    ],
    "captureButtonColors": [
      "#F9A8D4",
      "#FCE7F3"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cutesy.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_sticker_face",
    "id": "stk_dio_sticker_face",
    "name": "Sticker Face",
    "prompt": "sticker_face",
    "productUrl": null,
    "colors": [
      "#FBBF24",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#FBBF24",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sticker_face.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_love_bug",
    "id": "stk_dio_love_bug",
    "name": "Love Bug",
    "prompt": "love_bug",
    "productUrl": null,
    "colors": [
      "#F43F5E",
      "#FECDD3"
    ],
    "captureButtonColors": [
      "#F43F5E",
      "#FECDD3"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_love_bug.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_cowboy",
    "id": "stk_dio_cowboy",
    "name": "Cowboy & Cowgirl",
    "prompt": "cowboy_cowgirl",
    "productUrl": null,
    "colors": [
      "#B45309",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#B45309",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_cowboy.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_giraffe",
    "id": "stk_dio_giraffe",
    "name": "Giraffe",
    "prompt": "giraffe",
    "productUrl": null,
    "colors": [
      "#D97706",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#D97706",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_giraffe.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_wedding",
    "id": "stk_dio_wedding",
    "name": "Wedding",
    "prompt": "wedding",
    "productUrl": null,
    "colors": [
      "#F8FAFC",
      "#E2E8F0"
    ],
    "captureButtonColors": [
      "#F8FAFC",
      "#E2E8F0"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_wedding.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_clown",
    "id": "stk_dio_clown",
    "name": "Clown",
    "prompt": "clown",
    "productUrl": null,
    "colors": [
      "#EF4444",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#EF4444",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_clown.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_sweat_hearts",
    "id": "stk_dio_sweat_hearts",
    "name": "Sweet Hearts",
    "prompt": "sweet_hearts",
    "productUrl": null,
    "colors": [
      "#FB7185",
      "#FCE7F3"
    ],
    "captureButtonColors": [
      "#FB7185",
      "#FCE7F3"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_sweat_hearts.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_bearded_holiday",
    "id": "stk_dio_bearded_holiday",
    "name": "Bearded",
    "prompt": "bearded",
    "productUrl": null,
    "colors": [
      "#78350F",
      "#D6A36A"
    ],
    "captureButtonColors": [
      "#78350F",
      "#D6A36A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_bearded.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_frosty",
    "id": "stk_dio_frosty",
    "name": "Frosty",
    "prompt": "frosty",
    "productUrl": null,
    "colors": [
      "#38BDF8",
      "#E0F2FE"
    ],
    "captureButtonColors": [
      "#38BDF8",
      "#E0F2FE"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_frosty.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_elf",
    "id": "stk_dio_elf",
    "name": "Elf",
    "prompt": "elf_cutout",
    "productUrl": null,
    "colors": [
      "#16A34A",
      "#FACC15"
    ],
    "captureButtonColors": [
      "#16A34A",
      "#FACC15"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_elf.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_santa",
    "id": "stk_dio_santa",
    "name": "Santa",
    "prompt": "santa_cutout",
    "productUrl": null,
    "colors": [
      "#DC2626",
      "#F8FAFC"
    ],
    "captureButtonColors": [
      "#DC2626",
      "#F8FAFC"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_santa.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_easter_bunny",
    "id": "stk_dio_easter_bunny",
    "name": "Easter Bunny",
    "prompt": "easter_bunney_cutout",
    "productUrl": null,
    "colors": [
      "#F9A8D4",
      "#E9D5FF"
    ],
    "captureButtonColors": [
      "#F9A8D4",
      "#E9D5FF"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_bunny.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_leprechaun",
    "id": "stk_dio_leprechaun",
    "name": "Leprechaun",
    "prompt": "leprechaun",
    "productUrl": null,
    "colors": [
      "#15803D",
      "#FACC15"
    ],
    "captureButtonColors": [
      "#15803D",
      "#FACC15"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_leprechaun.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_easter_chick",
    "id": "stk_dio_easter_chick",
    "name": "Easter Chick",
    "prompt": "easter_chick_cutout",
    "productUrl": null,
    "colors": [
      "#FACC15",
      "#FDE68A"
    ],
    "captureButtonColors": [
      "#FACC15",
      "#FDE68A"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_easter_chick.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  },
  {
    "uid": "stk_dio_lucky_face",
    "id": "stk_dio_lucky_face",
    "name": "Lucky Face",
    "prompt": "lucky_face",
    "productUrl": null,
    "colors": [
      "#22C55E",
      "#BBF7D0"
    ],
    "captureButtonColors": [
      "#22C55E",
      "#BBF7D0"
    ],
    "icon": {
      "url": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
      "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
      "remoteImage": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
      "sfSymbol": "sparkles",
      "emoji": ""
    },
    "textColor": "#FFFFFF",
    "style": "cutout",
    "overlay": true,
    "overlayImageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
    "overlayImageURL": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
    "imageUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
    "iconUrl": "https://locket.dinhtuanvpbq.workers.dev/stickers/stk_dio_lucky_face.png",
    "referenceImages": [],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true,
    "allowsTryFilter": true,
    "allows_try_filter": true,
    "tryButtonEnabled": true,
    "try_button_enabled": true,
    "type": "normal",
    "filterType": "cutout"
  }
];

var customFilterGroups = [
  {
    "id": "group_photobooth",
    "title": {
      "en": "Khung & Photobooth 📸",
      "vi": "Khung & Photobooth 📸"
    },
    "filterIds": [
      "pb1_bank_notif",
      "pb1_breaking_news",
      "pb1_cctv_night",
      "pb1_digicam_y2k",
      "pb1_music_player",
      "pb1_polaroid_cream",
      "pb1_wanted_poster",
      "pb1_pixel_gameboy",
      "pb1_instax_sky",
      "pb1_magazine_vogue",
      "pb1_id_card_cute",
      "pb2_love_postcard",
      "pb2_soulmate_editorial",
      "pb2_haru_minimal",
      "pb2_ribbon_lace",
      "pb2_train_ticket",
      "pb2_split_day_night",
      "pb3_film35mm_strip",
      "pb3_newspaper_vintage",
      "pb3_receipt_trend",
      "pb3_scrapbook_kraft",
      "pb3_gingham_picnic",
      "pb3_cyber_pixel",
      "pb3_postage_stamps",
      "pb4_grid_denim_y2k",
      "pb4_grid_pastel",
      "pb4_strip_coquette",
      "pb4_strip_noir_minimal",
      "pb4_y2k_chrome_holo",
      "pb4_haru_sky_blue",
      "pb4_purikura_star",
      "pb4_black_gold_vip",
      "pb4_strawberry_milk",
      "pb4_coffee_latte"
    ],
    "filter_ids": [
      "pb1_bank_notif",
      "pb1_breaking_news",
      "pb1_cctv_night",
      "pb1_digicam_y2k",
      "pb1_music_player",
      "pb1_polaroid_cream",
      "pb1_wanted_poster",
      "pb1_pixel_gameboy",
      "pb1_instax_sky",
      "pb1_magazine_vogue",
      "pb1_id_card_cute",
      "pb2_love_postcard",
      "pb2_soulmate_editorial",
      "pb2_haru_minimal",
      "pb2_ribbon_lace",
      "pb2_train_ticket",
      "pb2_split_day_night",
      "pb3_film35mm_strip",
      "pb3_newspaper_vintage",
      "pb3_receipt_trend",
      "pb3_scrapbook_kraft",
      "pb3_gingham_picnic",
      "pb3_cyber_pixel",
      "pb3_postage_stamps",
      "pb4_grid_denim_y2k",
      "pb4_grid_pastel",
      "pb4_strip_coquette",
      "pb4_strip_noir_minimal",
      "pb4_y2k_chrome_holo",
      "pb4_haru_sky_blue",
      "pb4_purikura_star",
      "pb4_black_gold_vip",
      "pb4_strawberry_milk",
      "pb4_coffee_latte"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_tet",
    "title": {
      "en": "Khung Tết 🧧",
      "vi": "Khung Tết 🧧"
    },
    "filterIds": [
      "tet1_khai_xuan_stamp",
      "tet1_li_xi_gold",
      "tet2_xuan_sum_vay",
      "tet3_du_xuan_strip",
      "tet4_grid_mai_vang",
      "tet4_strip_hoa_dao",
      "tet4_strip_hoai_co_xua"
    ],
    "filter_ids": [
      "tet1_khai_xuan_stamp",
      "tet1_li_xi_gold",
      "tet2_xuan_sum_vay",
      "tet3_du_xuan_strip",
      "tet4_grid_mai_vang",
      "tet4_strip_hoa_dao",
      "tet4_strip_hoai_co_xua"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_trend",
    "title": {
      "en": "Khung Trend ✨",
      "vi": "Khung Trend ✨"
    },
    "filterIds": [
      "trend1_boarding_pass",
      "trend1_mood_battery",
      "trend1_pinned_comment",
      "trend1_retro_os_popup",
      "trend2_yearbook_card",
      "trend3_calendar_2027",
      "trend4_checker_matcha"
    ],
    "filter_ids": [
      "trend1_boarding_pass",
      "trend1_mood_battery",
      "trend1_pinned_comment",
      "trend1_retro_os_popup",
      "trend2_yearbook_card",
      "trend3_calendar_2027",
      "trend4_checker_matcha"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_event",
    "title": {
      "en": "Sự kiện",
      "vi": "Sự kiện"
    },
    "filterIds": [
      "stk_dio_pm2"
    ],
    "filter_ids": [
      "stk_dio_pm2"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_mischief",
    "title": {
      "en": "Tinh nghịch",
      "vi": "Tinh nghịch"
    },
    "filterIds": [
      "stk_dio_looksmaxing",
      "stk_dio_influencer",
      "stk_dio_toothless",
      "stk_dio_orange_wig"
    ],
    "filter_ids": [
      "stk_dio_looksmaxing",
      "stk_dio_influencer",
      "stk_dio_toothless",
      "stk_dio_orange_wig"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_appearance",
    "title": {
      "en": "Ngoại hình",
      "vi": "Ngoại hình"
    },
    "filterIds": [
      "stk_dio_bye_brows",
      "stk_dio_braces",
      "stk_dio_tatted",
      "stk_dio_bearded",
      "stk_dio_buns",
      "stk_dio_mohawk",
      "stk_dio_bob",
      "stk_dio_bowling_ball",
      "stk_dio_bleached_hair"
    ],
    "filter_ids": [
      "stk_dio_bye_brows",
      "stk_dio_braces",
      "stk_dio_tatted",
      "stk_dio_bearded",
      "stk_dio_buns",
      "stk_dio_mohawk",
      "stk_dio_bob",
      "stk_dio_bowling_ball",
      "stk_dio_bleached_hair"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_celebrate",
    "title": {
      "en": "Ăn mừng",
      "vi": "Ăn mừng"
    },
    "filterIds": [
      "stk_dio_princess",
      "stk_dio_cash",
      "stk_dio_slimed",
      "stk_dio_happy_birthday",
      "disco_lights"
    ],
    "filter_ids": [
      "stk_dio_princess",
      "stk_dio_cash",
      "stk_dio_slimed",
      "stk_dio_happy_birthday",
      "disco_lights"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_cute",
    "title": {
      "en": "Dễ thương",
      "vi": "Dễ thương"
    },
    "filterIds": [
      "stk_dio_flower_crown",
      "stk_dio_cutesy",
      "stk_dio_sticker_face",
      "stk_dio_love_bug"
    ],
    "filter_ids": [
      "stk_dio_flower_crown",
      "stk_dio_cutesy",
      "stk_dio_sticker_face",
      "stk_dio_love_bug"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_costume",
    "title": {
      "en": "Trang phục",
      "vi": "Trang phục"
    },
    "filterIds": [
      "stk_dio_cowboy",
      "stk_dio_giraffe",
      "stk_dio_wedding",
      "stk_dio_clown"
    ],
    "filter_ids": [
      "stk_dio_cowboy",
      "stk_dio_giraffe",
      "stk_dio_wedding",
      "stk_dio_clown"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  },
  {
    "id": "group_holiday",
    "title": {
      "en": "Ngày lễ",
      "vi": "Ngày lễ"
    },
    "filterIds": [
      "stk_dio_sweat_hearts",
      "stk_dio_bearded_holiday",
      "stk_dio_frosty",
      "stk_dio_elf",
      "stk_dio_santa",
      "stk_dio_easter_bunny",
      "stk_dio_leprechaun",
      "stk_dio_easter_chick",
      "stk_dio_lucky_face"
    ],
    "filter_ids": [
      "stk_dio_sweat_hearts",
      "stk_dio_bearded_holiday",
      "stk_dio_frosty",
      "stk_dio_elf",
      "stk_dio_santa",
      "stk_dio_easter_bunny",
      "stk_dio_leprechaun",
      "stk_dio_easter_chick",
      "stk_dio_lucky_face"
    ],
    "requires_gold": false,
    "requiresGold": false,
    "is_gold": false,
    "isGold": false,
    "unlocked": true,
    "is_unlocked": true,
    "isUnlocked": true,
    "free": true
  }
];

var customPickerFilters = [
  "pb1_bank_notif",
  "pb1_breaking_news",
  "pb1_cctv_night",
  "pb1_digicam_y2k",
  "pb1_music_player",
  "pb1_polaroid_cream",
  "pb1_wanted_poster",
  "pb1_pixel_gameboy",
  "pb1_instax_sky",
  "pb1_magazine_vogue",
  "pb1_id_card_cute",
  "pb2_love_postcard",
  "pb2_soulmate_editorial",
  "pb2_haru_minimal",
  "pb2_ribbon_lace",
  "pb2_train_ticket",
  "pb2_split_day_night",
  "pb3_film35mm_strip",
  "pb3_newspaper_vintage",
  "pb3_receipt_trend",
  "pb3_scrapbook_kraft",
  "pb3_gingham_picnic",
  "pb3_cyber_pixel",
  "pb3_postage_stamps",
  "pb4_grid_denim_y2k",
  "pb4_grid_pastel",
  "pb4_strip_coquette",
  "pb4_strip_noir_minimal",
  "pb4_y2k_chrome_holo",
  "pb4_haru_sky_blue",
  "pb4_purikura_star",
  "pb4_black_gold_vip",
  "pb4_strawberry_milk",
  "pb4_coffee_latte",
  "tet1_khai_xuan_stamp",
  "tet1_li_xi_gold",
  "tet2_xuan_sum_vay",
  "tet3_du_xuan_strip",
  "tet4_grid_mai_vang",
  "tet4_strip_hoa_dao",
  "tet4_strip_hoai_co_xua",
  "trend1_boarding_pass",
  "trend1_mood_battery",
  "trend1_pinned_comment",
  "trend1_retro_os_popup",
  "trend2_yearbook_card",
  "trend3_calendar_2027",
  "trend4_checker_matcha",
  "stk_dio_pm2",
  "stk_dio_looksmaxing",
  "stk_dio_influencer",
  "stk_dio_toothless",
  "stk_dio_orange_wig",
  "stk_dio_bye_brows",
  "stk_dio_braces",
  "stk_dio_tatted",
  "stk_dio_bearded",
  "stk_dio_buns",
  "stk_dio_mohawk",
  "stk_dio_bob",
  "stk_dio_bowling_ball",
  "stk_dio_bleached_hair",
  "stk_dio_princess",
  "stk_dio_cash",
  "stk_dio_slimed",
  "stk_dio_happy_birthday",
  "disco_lights",
  "stk_dio_flower_crown",
  "stk_dio_cutesy",
  "stk_dio_sticker_face",
  "stk_dio_love_bug",
  "stk_dio_cowboy",
  "stk_dio_giraffe",
  "stk_dio_wedding",
  "stk_dio_clown",
  "stk_dio_sweat_hearts",
  "stk_dio_bearded_holiday",
  "stk_dio_frosty",
  "stk_dio_elf",
  "stk_dio_santa",
  "stk_dio_easter_bunny",
  "stk_dio_leprechaun",
  "stk_dio_easter_chick",
  "stk_dio_lucky_face"
];

var locketCameraFilterConfig = {
  showFilterButton: true,
  allowsCustomFilters: true,
  referenceImageAttachmentEnabled: true,
  sheetEnabled: true,
  openSheetImmediately: false,
  pickerFilters: customPickerFilters,
  picker_filters: customPickerFilters,
  filterGroups: customFilterGroups,
  filter_groups: customFilterGroups,
  sheetFilters: customFilterGroups,
  sheet_filters: customFilterGroups,
  remoteFilters: customPhotoboothFilters,
  remote_filters: customPhotoboothFilters,
  filters: customPhotoboothFilters,
  show_filter_button: true,
  allows_custom_filters: true,
  reference_image_attachment_enabled: true,
  sheet_enabled: true,
  open_sheet_immediately: false
};

var locketCelebrityFilterConfig = {
  celebrityUid: "locket_admin_custom",
  cameraFilterConfig: locketCameraFilterConfig
};

// Gán đầy đủ camera_filter_config & các key camera/live_photos/upload vào obj.entries
obj.entries.camera_filter_config = JSON.stringify(locketCameraFilterConfig);
obj.entries.camera_filter_fetch_cache_max_age_seconds = "0";
obj.entries.camera_filter_storage_bucket = "gs://locket-filters";
obj.entries.camera_filter_max_count = String(customPhotoboothFilters.length);
obj.entries.max_camera_filters = String(customPhotoboothFilters.length);
obj.entries.live_photos = JSON.stringify({
    capture: true,
    video: true,
    viewing: true,
    catch_up: true,
    widget_playback: true,
    widget_looping_mode: "never"
});
obj.entries.capture_classification_config = JSON.stringify({
    detection: true,
    debug_caption: false,
    expanded_sheet_legacy_support: true,
    display_reaction_suggestions: true
});
obj.entries.video_sound_enabled = "true";
obj.entries.microphone_enabled = "true";
obj.entries.camera_microphone_enabled = "true";
obj.entries.audio_session_deactivation_enabled = "true";
obj.entries.zoom_enabled = "true";
obj.entries.video_quality_mbps = String(QUALITY_MBPS);
obj.entries.max_file_size = String(MAX_SIZE_BYTES);
obj.entries.max_upload_bytes = String(MAX_SIZE_BYTES);
obj.entries.camera_roll_preview_enabled = "true";
obj.entries.camera_roll_video_enabled = "true";
obj.entries.camera_roll_video_upload_enabled = "true";
obj.entries.internal_camera_roll_video_upload_enabled = "true";
obj.entries.longer_camera_roll_videos_enabled = "true";
obj.entries.upload_main = "false";
obj.entries.upload_main_image_quality = "1.0";
obj.entries.upload_main_image_size = "1440";
obj.entries.upload_thumbnail_image_quality = "1.0";
obj.entries.upload_thumbnail_image_size = "1020";
obj.entries.upload_use_webp_thumbnails = "true";
obj.entries.cdn_domain_replacements_video = "true";

// 4. BẠN BÈ, GIỚI HẠN & ĐỀ XUẤT KẾT BẠN
// ============================================================
Object.assign(obj.entries, {
    max_friends_count: "999999999",
    friend_limit_mode: "0",
    soft_friend_limit_threshold_count: "999999999",
    show_friend_limit_on_cam: "false",
    signup_max_friends_count: "999999999",
    celebrity_inbox_limit: "999999999",
    celebrity_inbox_enabled: "true",
    celebrity_vip_qr_redemption_enabled: "true",
    friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
    friends_sheet_locket_count_config: JSON.stringify({
        items: [
            { threshold: 0, icon_name: "heart" },
            { threshold: 1, icon_name: "heart.fill" },
            { threshold: 10, emoji: "🤍" },
            { threshold: 100, emoji: "💛" },
            { threshold: 500, emoji: "❤️‍🔥" },
            { threshold: 1000, emoji: "🌟🫶🌟" },
            { threshold: 2000, emoji: "✨💟✨" },
            { threshold: 5000, emoji: "⚡️😵‍💫⚡" },
            { threshold: 10000, emoji: "✨⚡️😱⚡✨" }
        ]
    }),
    friend_locket_count_config: JSON.stringify({
        items: [
            { threshold: 0, icon_name: "heart" },
            { threshold: 1, icon_name: "heart.fill" },
            { threshold: 10, emoji: "🤍" },
            { threshold: 100, emoji: "💛" },
            { threshold: 500, emoji: "❤️‍🔥" },
            { threshold: 1000, emoji: "✨💗✨" },
            { threshold: 2000, emoji: "✨️⭐️✨" },
            { threshold: 5000, emoji: "✨💎✨" },
            { threshold: 10000, emoji: "✨🔐💛✨" }
        ]
    }),
    new_friends_monitoring_enabled: "true",
    improved_friend_suggestions: "true",
    show_friend_suggestions_by_default: "true",
    emoji_friend_suggestions: "true",
    friend_suggestions_v2: "true",
    prompt_contact_permissions_on_search: "true",
    populate_phone_numbers_from_suggest_friends: "true",
    hide_friends_enabled: "false",
    hide_invite_links: "false",
    hide_skip_contacts: "false",
    show_all_contacts: "true",
    show_invite_suggestions: "true",
    show_no_friends_bottom_sheet: "false",
    signup_allow_skip_add_friends: "true",
    signup_custom_profile_picture: "true",
    user_data_export_enabled: "true",
    username_suggestions_enabled: "true"
});

// ============================================================
// 5. MOMENTS, STREAK, CHAT & TƯƠNG TÁC
// ============================================================
try {
    var streak = JSON.parse(obj.entries.streak_config || "{}");
    streak.enabled = true;
    streak.show_streak = true;
    streak.minimum_recovery_count = 0;
    streak.minimum_display_count = 0;
    obj.entries.streak_config = JSON.stringify(streak);
} catch (e) { }

Object.assign(obj.entries, {
    moment_views_enabled: "true",
    moment_views_v2: "true",
    record_moment_views: "true",
    notify_moment_views: "true",
    get_moment_views_as_cloud_function: "true",
    moment_reactions_v2: "true",
    chat_reactions_enabled: "true",
    conversation_reactions: "true",
    typing_indicators_enabled: "true",
    unsend_message_enabled: "true",
    reply_prototype_enabled: "true",
    messages_integration: "true",
    conversations_enabled: "true",
    fetch_moments_in_conversation: "true",
    hide_chat_button: "false",
    groups_enabled: "true",
    group_contact_invites_enabled: "true",
    groups_onboarding_accept_invite_preview_enabled: "true",
    chat_hyperlink_enabled_mode: "always_enabled",
    conversation_drafts_enabled: "true",
    send_to_self_only_mode: "always_enabled",
    time_travel_rewind_v2_enabled: "true",
    calendar_delete_moment_enabled: "true",
    calendar_rewind_enabled: "false",
    locket_yearbook_story_sharing_encouraged: "true",
    rollcall_enabled: "true",
    rollcall_comment_actions: "true",
    rollcall_profile_button: "true",
    rollcall_prompt_export_after_share: "true",
    rollcall_confirm_skip_tagging: "false",
    rollcall_tap_to_tag_enabled: "false"
});

// 6. WIDGET SỰ KIỆN MỚI, KHUNG HOÀNG GIA & BẬT ĐỊA CHỈ + FOCUS
// ============================================================
Object.assign(obj.entries, {
    widget_frame_event_max_images: "10",
    android_widget_frame_event_enabled: "true",
    widget_badge_enabled: "true",
    widget_badge_v2: "true",
    widget_stale_state_enabled: "false",
    widget_last_sent_indicator: "false",
    widget_sync_token_reload_mode: "clearTokenNever",

    widget_frame_event: JSON.stringify({
        uid: "custom_frame_event_2026",
        url: "https://i.ibb.co/nsCfyHb5/shinchan-many-stickers-locket-frame.png",
        use_local_time_zone: true,
        placement: "below",
        start_at: "2020-01-01T00:00:00",
        end_at: "2099-12-31T23:59:59"
    }),

    custom_widget_frames: "enabled",
    custom_widget_frames_enabled: "true",

    widget_frames_config: JSON.stringify({
        enabled: true,
        allow_custom_frames: true,
        unlock_all_styles: true,
        default_style: "royal_gold_vip",
        styles: [
            {
                id: "royal_gold_vip",
                name: "👑 VIP Royal Gold",
                border_style: "ornate_gold",
                crown_badge: true,
                badge_text: "VIP",
                corner_radius: 28.0,
                glow_effect: true,
                glow_color: "#FFD700",
                overlay_asset: "royal_crown_frame"
            },
            {
                id: "verified_blue_vip",
                name: "💎 Tích Xanh Verified VIP",
                border_style: "ornate_gold",
                crown_badge: true,
                badge_text: "VERIFIED",
                corner_radius: 28.0,
                glow_effect: true,
                glow_color: "#1D9BF0",
                overlay_asset: "royal_crown_frame"
            }
        ]
    }),

    widget_frame_styles: JSON.stringify([
        "royal_gold_vip",
        "verified_blue_vip",
        "gold_luxury",
        "classic"
    ]),

    seasonal_frames_config: JSON.stringify({
        enabled: true,
        auto_rotate: false,
        override_default: true,
        current_season_theme: "royal_gold_vip"
    }),

    live_activity_onboarding: "true",
    live_activity_onboarding_variant: "friending",
    register_live_activity_push_to_start_token: "true",
    live_activity_remove_stale_start_token: "true",
    notification_preferences_live_activities: "true",
    notification_preferences: "true",
    notification_reply_body_visible: "true",
    prompt_notification_permissions_after_friending: "true",
    activity_bar_enabled: "true",
    journal_activity_bar_enabled: "true",

    // BẬT ĐỊA CHỈ (location: true) VÀ FOCUS NỘI DUNG ẢNH (focus_animation: true)
    journal_settings: JSON.stringify({
        debug_menu_enabled: false,
        focus_animation: true,
        compact_header: true,
        friends_button: true,
        reverse_scroll_direction: false,
        streak_visualization: true,
        streak_visualization_style: "gradient",
        streak_header_minimum_count: 0,
        streak_visualization_minimum_count: 1,
        overlay_indicators: {
            location: true,
            music: true,
            static_content: true,
            weather: true
        }
    }),

    qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
    custom_profile_pics: "true",
    profile_menu_v2_enabled: "true"
});

// ============================================================
// 7. HỆ THỐNG CDN, CACHE & STORAGE ĐẦY ĐỦ
// ============================================================
Object.assign(obj.entries, {
    storage_bucket: "gs://locket-img",
    storage_bucket_video: "gs://locket-video",
    image_cache_max_age_sec: "157680000",
    image_cache_max_size: "400000000",
    history_cache_age_days: "1000",
    user_cache_max_age_sec: "86400",
    friends_cache_max_age_sec: "86400",
    image_fetch_cache: "true",
    image_cache_use_shared: "true",
    use_doc_dir_for_image_cache: "true",
    efficient_history_cache_invalidation: "true",
    timestamp_based_history_fetches: "true",
    get_latest_moment_v2: "true",
    fetch_users_from_cloud_function: "true",
    refresh_interval: "60",
    firestore_refresh_v2: "true",
    firestore_refresh_v3: "true",
    keychain_access_retries: "true",
    blocked_users_cached_sync_enabled: "true",
    beta_features_enabled: "true",
    join_testflight_enabled: "true",
    safety_center: "true",
    help_center: "true",
    support_v2: "true",
    privacy_choices_setting: "true",
    request_att_permission: "true",
    invite_link_preview_variant: "4",
    share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
    share_history_prompt_enabled: "false",
    use_thumbnails_for_sharing: "true",
    use_thumbnails_in_timeline: "true",
    persist_onboarding_step: "true",
    onboarding_contact_permission_step: "true"
});

// ============================================================
// 8. OVERLAY & CUSTOM CAPTIONS
// ============================================================
Object.assign(obj.entries, {
    overlay_navigator_enabled: "true",
    overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
    captions_enabled: "true",
    music_caption_enabled: "true",
    music_caption_song_preview_enabled: "true",
    link_caption_link_enabled: "true",
    overlay_dynamic_captions: JSON.stringify([
        "standard", "poll", "color_palette", "review", "music", "location",
        "weather", "time", "streak", "star_sign", "party_time", "locket_count",
        "good_morning", "goodnight", "ootd", "miss_you", "custom", "phunu_2010", "halloween_2026"
    ]),
    overlay_items: JSON.stringify([
        {
                "section": "🎨 General",
                "items": [
                        {
                                "overlay_id": "caption:standard",
                                "source": "local",
                                "caption": {
                                        "type": "standard"
                                }
                        },
                        {
                                "overlay_id": "caption:link",
                                "source": "local",
                                "caption": {
                                        "type": "link"
                                },
                                "overlay_type": "caption"
                        },
                        {
                                "overlay_id": "caption:review",
                                "source": "local",
                                "caption": {
                                        "type": "review"
                                }
                        },
                        {
                                "overlay_id": "caption:music",
                                "source": "local",
                                "caption": {
                                        "type": "music"
                                }
                        },
                        {
                                "overlay_id": "caption:location",
                                "source": "local",
                                "caption": {
                                        "type": "location"
                                }
                        },
                        {
                                "overlay_id": "caption:weather",
                                "source": "local",
                                "caption": {
                                        "type": "weather"
                                }
                        },
                        {
                                "overlay_id": "caption:time",
                                "source": "local",
                                "caption": {
                                        "type": "time"
                                }
                        },
                        {
                                "overlay_id": "caption:streak",
                                "source": "local",
                                "caption": {
                                        "type": "streak"
                                }
                        },
                        {
                                "overlay_id": "caption:star_sign",
                                "source": "local",
                                "caption": {
                                        "type": "star_sign"
                                }
                        },
                        {
                                "overlay_id": "caption:poll",
                                "source": "local",
                                "caption": {
                                        "type": "poll"
                                }
                        },
                        {
                                "overlay_id": "caption:color_palette",
                                "source": "local",
                                "caption": {
                                        "type": "color_palette"
                                }
                        },
                        {
                                "overlay_id": "caption:live",
                                "source": "local",
                                "caption": {
                                        "type": "live"
                                }
                        },
                        {
                                "overlay_id": "caption:locket_count",
                                "source": "local",
                                "caption": {
                                        "type": "locket_count"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Tình yêu & Cơm chó 💕",
                "items": [
                        {
                                "overlay_id": "caption:em_nho_anhh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF6B81",
                                                        "#FF8E9E",
                                                        "#FFB3C6"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥺",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "em nhớ anhh",
                                        "text_color": "#8C1938",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:nho_anh_phien",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F0B5CB",
                                                        "#F6D0DF",
                                                        "#DCCAF0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥺",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "nhớ anh tới mức hơi phiền",
                                        "text_color": "#70445A",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:i_love_you",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF8FAB",
                                                        "#FFC2D1",
                                                        "#FFE5EC"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💗",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "i love you",
                                        "text_color": "#8A304F",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:yeu_cuc_dang",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F2B5C8",
                                                        "#F8D5D9",
                                                        "#F6E5D2"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎀",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "yêu cục dàng",
                                        "text_color": "#754454",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:yeu_emmm",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F2AFC6",
                                                        "#F7C9D9",
                                                        "#E5CFF4"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💗",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Yeu Emmm",
                                        "text_color": "#70445C",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:yeu_anhhh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#B8C9F2",
                                                        "#D5DDF8",
                                                        "#E8CFF0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🫶",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Yeu Anhhh",
                                        "text_color": "#414C72",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:baby_love",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFB6C1",
                                                        "#FF69B4",
                                                        "#FF1493"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🧸",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Baby Love 💖",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:muon_duoc_om",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF9A9E",
                                                        "#FECFEF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🫂",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Muốn được ôm",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cho_hun_mieng",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F3AFC7",
                                                        "#F8D0D8",
                                                        "#F4C9BB"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😘",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "cho hun miếng coi",
                                        "text_color": "#754252",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:me_anh_me_ngu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#C4C8EF",
                                                        "#DED3F4",
                                                        "#EBCDE4"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💤",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "mê anh hơn mê ngủ",
                                        "text_color": "#4F4770",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:be_be_can_do",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF8FAB",
                                                        "#FFC2D1",
                                                        "#FFE5EC"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎀",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "em bé cần được dỗ",
                                        "text_color": "#812D4A",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:iu_thi_noi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFD166",
                                                        "#FFE8A3",
                                                        "#FFF3D0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤭",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "iu thì nói, đừng có ngại",
                                        "text_color": "#704510",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:iu_hong_thi_bao",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF6B6B",
                                                        "#FF9999",
                                                        "#FFD1C9"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎀",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "iu hong thì bảo",
                                        "text_color": "#812626",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:anh_thuong_em",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#A0C4FF",
                                                        "#BDE0FE",
                                                        "#DFF3FF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥹",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "anh có thương em thiệt hong",
                                        "text_color": "#23466F",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:yeu_em_nhiem_vu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#B7E4C7",
                                                        "#D8F3DC",
                                                        "#F0FFF1"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🫡",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "yêu em là nhiệm vụ cả đời",
                                        "text_color": "#24563A",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:crush_nhin",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#CDB4DB",
                                                        "#E2CFEA",
                                                        "#F3E5F5"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🫠",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "crush nhìn em một cái là xong",
                                        "text_color": "#593B68",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ngoai_le_cua_em",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#80CBC4",
                                                        "#B2DFDB",
                                                        "#E0F2F1"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🫶",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "anh là ngoại lệ của em",
                                        "text_color": "#205953",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:dang_ban_tuong_tu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#1A2980",
                                                        "#26D0CE"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💭",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Đang bận tương tư",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:mac_bay_tinh_yeu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#EE9CA7",
                                                        "#FFDDE1"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💘",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Mắc bẫy tình yêu",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:minh_cuoi_nhau",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F0B8CD",
                                                        "#F7D4DF",
                                                        "#E7C9EF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💍",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "hông ấy mình cưới nhau đi",
                                        "text_color": "#70465B",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:wedding_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFE4E1",
                                                        "#E73C7E"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💍",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Wedding Time!",
                                        "localized_text": {
                                                "en": "Wedding Time!",
                                                "vn": "Đám cưới nè!"
                                        },
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:dating_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#E91E63",
                                                        "#F44336"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💕",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Dating Time!",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:tuong_love_hoa_ra_lop",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#C9184A",
                                                        "#FF4D6D",
                                                        "#FFB3C6"
                                                ]
                                        },
                                        "icon": {
                                                "data": "❤️🩹",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tưởng love hoá ra lốp",
                                        "text_color": "#64152F",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cam_thay_hanh_phuc",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#EC407A",
                                                        "#F8BBD0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🇻🇳",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cảm thấy hạnh phúc",
                                        "localized_text": {
                                                "en": "Feeling Happy",
                                                "vn": "Cảm thấy hạnh phúc"
                                        },
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Holiday Caption",
                "items": [
                        {
                                "overlay_id": "caption:halloween_2026",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#150804",
                                                        "#C8540D"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎃",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Halloween",
                                        "localized_text": {
                                                "en": "Halloween",
                                                "vn": "Halloween"
                                        },
                                        "text_color": "#FFB182",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:autumn_2026",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFE0A0",
                                                        "#F6A53A"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🍂",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Xin chào Mùa Thu",
                                        "localized_text": {
                                                "en": "Xin chào Mùa Thu",
                                                "vn": "Xin chào Mùa Thu"
                                        },
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:christmas_eve_2026",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2FA85F",
                                                        "#176B3A"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🕯️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Giáng sinh an lành",
                                        "localized_text": {
                                                "en": "Giáng sinh an lành",
                                                "vn": "Giáng sinh an lành"
                                        },
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:christmas_day_2026",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#E53935",
                                                        "#A81818"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎄",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Giáng sinh an lành",
                                        "localized_text": {
                                                "en": "Giáng sinh an lành",
                                                "vn": "Giáng sinh an lành"
                                        },
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:new_years_eve_2026",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFC64B",
                                                        "#FFEDBF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥂",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Xin chào 2027!",
                                        "localized_text": {
                                                "en": "Xin chào 2027!",
                                                "vn": "Xin chào 2027!"
                                        },
                                        "text_color": "#643F00",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:new_years_day_2027",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#3B00EC",
                                                        "#823FFF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💫",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Xin chào 2027!",
                                        "localized_text": {
                                                "en": "Xin chào 2027!",
                                                "vn": "Xin chào 2027!"
                                        },
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:new_years_day_2027_alternate",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF0062",
                                                        "#FF783F"
                                                ]
                                        },
                                        "max_lines": 1,
                                        "text": "2027",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Decorative by Locket",
                "items": [
                        {
                                "overlay_id": "caption:toi_nho_em",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFFFFF",
                                                        "#6D9EEB"
                                                ]
                                        },
                                        "max_lines": 1,
                                        "text": "보고 싶어 🥺",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:party_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#5EFFF5",
                                                        "#FCFF57"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🪩",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Party Time!",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:good_morning",
                                "source": "remote",
                                "daily_start_hour": 5,
                                "daily_end_hour": 10,
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#EF7402",
                                                        "#EABF0F"
                                                ]
                                        },
                                        "icon": {
                                                "data": "☀️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Good morning",
                                        "text_color": "#FFFFFFE5",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:goodnight",
                                "source": "remote",
                                "daily_start_hour": 19.5,
                                "daily_end_hour": 24,
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#370C6F",
                                                        "#575CD4"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌙",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Goodnight",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ootd",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFFFFF",
                                                        "#DBDBDB"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🕶",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "OOTD",
                                        "text_color": "#101010E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:miss_you",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#EC0C00",
                                                        "#FF493F"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥰",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Miss you",
                                        "text_color": "#FFFFFFDB",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Decorative by MinhHiep08",
                "items": [
                        {
                                "overlay_id": "caption:bunniesept nah",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF91B4",
                                                        "#FFB9CF",
                                                        "#FFE2ED"
                                                ]
                                        },
                                        "max_lines": 1,
                                        "text": " bunniesept nah 🐰 ",
                                        "text_color": "#77717A",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:MinhHiep08",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#B8E7FF",
                                                        "#A8F5D0",
                                                        "#DCCBFF"
                                                ]
                                        },
                                        "max_lines": 1,
                                        "text": "💻 MinhHiep08",
                                        "text_color": "#183153",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:Hieon",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#B8E7FF",
                                                        "#A8F5D0",
                                                        "#DCCBFF"
                                                ]
                                        },
                                        "max_lines": 1,
                                        "text": "Hieon",
                                        "text_color": "#183153",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:feeling_cute",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F8BBD0",
                                                        "#E91E63"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌷",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Feeling Cute",
                                        "localized_text": {
                                                "en": "Feeling Cute",
                                                "vn": "Cảm thấy dthw"
                                        },
                                        "text_color": "#FFFFFFE5",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFD6A5",
                                                        "#FFF1A8",
                                                        "#FFC4D6"
                                                ]
                                        },
                                        "max_lines": 1,
                                        "text": "Cu 🐎",
                                        "text_color": "#633B24",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:tuat",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2C1A0E",
                                                        "#5D4037",
                                                        "#D7A86E"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🐕",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tuất",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:coffee_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#4E342E",
                                                        "#8D6E63"
                                                ]
                                        },
                                        "icon": {
                                                "data": "☕",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Coffee Time!",
                                        "localized_text": {
                                                "en": "Coffee Time!",
                                                "vn": "Giờ uống cà phê!"
                                        },
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:snake_vibes",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2E7D32",
                                                        "#66BB6A"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🐍",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Snake Vibes",
                                        "localized_text": {
                                                "en": "Snake Vibes",
                                                "vn": "Chất rắn"
                                        },
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:mixue_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFF9C4",
                                                        "#F8BBD0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🍦",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Mixue Time!",
                                        "localized_text": {
                                                "en": "Mixue Time!",
                                                "vn": "Giờ Mixue!"
                                        },
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:locket_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#ECEFF1",
                                                        "#B3E5FC"
                                                ]
                                        },
                                        "icon": {
                                                "data": "📷",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Locket Time!",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cinema_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#1A237E",
                                                        "#455A64"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎬",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cinema Time!",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:graduation_day",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#1A237E",
                                                        "#283593"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎓",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Happy Graduation Day!",
                                        "localized_text": {
                                                "en": "Happy Graduation Day!",
                                                "vn": "Chúc mừng tốt nghiệp!"
                                        },
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:shopping_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#B3E5FC",
                                                        "#FFFFFF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🛍️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Shopping Time!",
                                        "localized_text": {
                                                "en": "Shopping Time!",
                                                "vn": "Giờ mua sắm!"
                                        },
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:dinner_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFCCBC",
                                                        "#FF8A80"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🍽️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Dinner Time!",
                                        "localized_text": {
                                                "en": "Dinner Time!",
                                                "vn": "Giờ ăn tối!"
                                        },
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:chilling_time",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#E1BEE7",
                                                        "#F8BBD0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌴",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Chilling Time!",
                                        "localized_text": {
                                                "en": "Chilling Time!",
                                                "vn": "Giờ thư giãn!"
                                        },
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Độc lạ đời sống",
                "items": [
                        {
                                "overlay_id": "caption:xin_vinh_biet_cu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#232526",
                                                        "#414345"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🕯️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Xin vĩnh biệt cụ",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:chay_ngay_di",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#D31027",
                                                        "#EA384D"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🏃💨",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Chạy ngay đi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:luc_nao_co_tien_thi_moi_di_a",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#0F2027",
                                                        "#203A43",
                                                        "#2C5364"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💸",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Lúc nào có tiền thì mới đi á",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cu_tu_tu_khoai_se_nhu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#56AB2F",
                                                        "#A8E063"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥔",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cứ từ từ khoai sẽ nhừ",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:kiem_tra_nhan_pham",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#654EA3",
                                                        "#EAAFC8"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎲",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Kiểm tra nhân phẩm",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:doc_so_tai_khoan",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#1E90FF",
                                                        "#00D4FF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💳",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "đọc số tài khoản",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ai_so_thi_di_ve",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#B71C1C",
                                                        "#FF5722"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🏃",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "ai sợ thì đi về",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:con_cai_nit",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#D7CCC8",
                                                        "#8D6E63"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🧶",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "còn cái nịt",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:canh_bao_co_hat",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#9C27B0",
                                                        "#E91E63"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎤",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "cảnh báo có hát",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:than_chua_ma_don",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#607D8B",
                                                        "#37474F"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😔",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Thân chưa mà dỡn",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ai_muon",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#E91E63",
                                                        "#F44336"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤔",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ai mượn?",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:hay_ra_de_qua_a",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFF59D",
                                                        "#80DEEA"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥺",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Hay ra dẻ quá à!",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:giam_suc_manh_con_tuong",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#4CAF50",
                                                        "#00BCD4"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎮",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Giảm sức mạnh con tướng",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:mac_co_qua_hai_oi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFB74D",
                                                        "#F8BBD0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😭",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Mắc cỡ quá hai ơi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:minh_la_lop",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#263238",
                                                        "#455A64"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🛞",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Mình là lốp",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:dep_trai_co_gi_sai",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF5722",
                                                        "#FFC107"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😎",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Đẹp trai có gì sai",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:mong_ton_hoa_sen",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#D8B4E2",
                                                        "#F8BBD0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🪷",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Mong tôn hoa sen thấy cảnh này",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:dam_nhau_khong",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#E53935",
                                                        "#FF7043"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥊",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "đấm nhau không",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:sieu_cap_ba_khi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#EC407A",
                                                        "#F44336"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🐉",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "siêu cấp bá khí",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:du_an_ma",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#263238",
                                                        "#455A64"
                                                ]
                                        },
                                        "icon": {
                                                "data": "👻",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "dự án ma",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:doi_roi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF5F6D",
                                                        "#FFC371"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😤",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Dỗi rồi",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:mo_hon_nhung_tam_hien",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFB75E",
                                                        "#ED8F03"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🐤",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Mỏ hỗn nhưng tâm hiền",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Trend TikTok (36 Caption)",
                "items": [
                        {
                                "overlay_id": "caption:hoi_chieu_troi_mua",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#546E7A",
                                                        "#263238"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌧️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Hồi chiều trời mưa...",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:con_vien_la_lan",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#12C2E9",
                                                        "#F64F59"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🍂",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "côn viên lá làn",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:gian_dang_iu_hong",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#3E2723",
                                                        "#6D4C41",
                                                        "#A1887F"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🪳",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Gián đáng iu hong",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:nau_xoi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#7B1FA2",
                                                        "#E91E63",
                                                        "#FFB74D"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🙀",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Nấu xói",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:co_tien_lam_phien_thien_ha",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#0F0C29",
                                                        "#302B63",
                                                        "#F7971E",
                                                        "#FFD200"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💰",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Có tiền làm phiền thiên hạ",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:nguoi_im_lang_gap_nguoi_hay_noi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#232526",
                                                        "#414345",
                                                        "#6C7A89",
                                                        "#B0BEC5"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤐",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Người im lặng gặp người hay nói",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:roi_let_luon",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF9A9E",
                                                        "#FECFEF",
                                                        "#FBC2EB",
                                                        "#A6C1EE"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💅",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "rồi lét luôn",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:roi_gay_luon",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF6EC7",
                                                        "#7873F5",
                                                        "#4ADEDE",
                                                        "#FFE66D"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌈",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "rồi gay luôn",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:tuyet_doi_khong_nghe",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF416C",
                                                        "#FF4B2B"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🙉",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tuyệt đối không nghe",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cha_nay_tu_luyen_ghe",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFDEE9",
                                                        "#B5FFFC",
                                                        "#FAD0C4",
                                                        "#FFD1FF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🪞",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cha này tự luyến ghê",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:co_bien_co_bien",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF512F",
                                                        "#F09819",
                                                        "#FFD200"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🚨",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Có biến có biến",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:hong_drama",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#8A2387",
                                                        "#E94057",
                                                        "#F27121"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🍿",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Hóng drama",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cuoi_vcl_m_oi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F7971E",
                                                        "#FFD200",
                                                        "#FFEE58"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😂",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cười vcl m oi",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:vl_m_oi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#1F1C2C",
                                                        "#928DAB",
                                                        "#C9D6FF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😳",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "vl m ơi?",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:noi_het_bi_mat_thi_co_yeu_hong",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#EE9CA7",
                                                        "#FFDDE1",
                                                        "#C6FFDD",
                                                        "#FBD786"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤫",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Nói hết bị mật thì có yêu hong",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:flex_den_hoi_tho_cuoi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F7971E",
                                                        "#FFD200"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💎",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Flex đến hơi thở cuối",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:overthinking_vai_chuong",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2C3E50",
                                                        "#4CA1AF"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤯",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Overthinking vai chưởng",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:chan_bo_may_di",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#870000",
                                                        "#190A05"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🙄",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Chan bố mày đi",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:oach_xa_lach",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#11998E",
                                                        "#38EF7D"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥬",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "oách xà lách",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:lai_phai_lo",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FBD3E9",
                                                        "#BB377D",
                                                        "#6A0572"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💔",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "lại phải lọ",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ua_alo_1",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#8E2DE2",
                                                        "#4A00E0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "📞",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ủa alo",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ke_chuyen_nghe_choi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#8A2387",
                                                        "#E94057"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🍿",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Kể chuyện nghe chơi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:hom_nay_toi_buon",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#141E30",
                                                        "#243B55"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥀",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "hôm nay tôi buồn",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:xinh_dep_tuyet_voi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FC5C7D",
                                                        "#6A82FB"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💅",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Xinh đẹp tuyệt vời",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:tram_cam_nhe",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#1F1C2C",
                                                        "#928DAB"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🫠",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Trầm cảm nhẹ",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:chua_du_wow",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF5349",
                                                        "#EB0C00"
                                                ]
                                        },
                                        "icon": {
                                                "data": "⭐",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Chưa đủ wow",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:boc_trung_sit_rit",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#9C27B0",
                                                        "#7B1FA2"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎁",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Bóc trúng sít rịt",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:hen_lam_moi_xui_duoc_vay_a",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#00BCD4",
                                                        "#0097A7"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😅",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Hên lắm mới xui được vậy á",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ra_duong_ne_moi_anh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2196F3",
                                                        "#1976D2"
                                                ]
                                        },
                                        "icon": {
                                                "data": "👤",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ra đường nể mỗi anh",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cung_cung_di",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFC107",
                                                        "#FFA000"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🚀",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cũng cứng đi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:tuyet_doi_dien_anh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#455A64",
                                                        "#263238"
                                                ]
                                        },
                                        "icon": {
                                                "data": "📷",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tuyệt đối điện ảnh",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:du_ba_khi_chua",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF5722",
                                                        "#E64A19"
                                                ]
                                        },
                                        "icon": {
                                                "data": "⚡",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Đủ bá khí chưa",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ua_alo_2",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#9C27B0",
                                                        "#7B1FA2"
                                                ]
                                        },
                                        "icon": {
                                                "data": "❓",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ủa alo?",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cai_gi_vay_troi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F44336",
                                                        "#D32F2F"
                                                ]
                                        },
                                        "icon": {
                                                "data": "❗",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cái gì vậy trời",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:nay_la_het_cuu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#607D8B",
                                                        "#455A64"
                                                ]
                                        },
                                        "icon": {
                                                "data": "❌",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Này là hết cứu",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:qua_la_dien_anh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#26A69A",
                                                        "#00897B"
                                                ]
                                        },
                                        "icon": {
                                                "data": "📷",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Quá là điện ảnh",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Gen Z Life 🩻",
                "items": [
                        {
                                "overlay_id": "caption:hao_han",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#114357",
                                                        "#F29492"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🗡️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Hảo hán",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:cam_lanh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2193B0",
                                                        "#6DD5ED"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤧",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cảm lạnh",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:bat_luc",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2C3E50",
                                                        "#3498DB"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🏳️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Bất lực",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:xin_lui_duoc_chua",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F6D365",
                                                        "#FDA085"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🥺",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Xin lũi được chưa",
                                        "text_color": "#000000",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:rot_nuoc_mat",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#1CB5E0",
                                                        "#000046"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😭",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Rớt nước mắt",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:guc_nga",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#3A1C71",
                                                        "#D76D77"
                                                ]
                                        },
                                        "icon": {
                                                "data": "📉",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Gục ngã",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:tien_dinh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#C33764",
                                                        "#1D2671"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌪️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tiền đình",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:che_manh",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF4E50",
                                                        "#F9D423"
                                                ]
                                        },
                                        "icon": {
                                                "data": "👎",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Chê mạnh",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:xinh_gai_an_phim_1",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F77062",
                                                        "#FE5196"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💅",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Xinh gái ấn phím 1",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:di_lam_vi_dam_me",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FDC830",
                                                        "#F37335"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤡",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Đi làm vì đam mê",
                                        "text_color": "#FFFFFF",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Meme vui nhộn",
                "items": [
                        {
                                "overlay_id": "caption:cuoi_xiu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFEB3B",
                                                        "#FF9800"
                                                ]
                                        },
                                        "icon": {
                                                "data": "😎",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cười xỉu",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:toang_that_roi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F44336",
                                                        "#B71C1C"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🐉",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Toang thật rồi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:toi_roi_toi_roi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#673AB7",
                                                        "#512DA8"
                                                ]
                                        },
                                        "icon": {
                                                "data": "❗",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tới rồi tới rồi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:khong_the_tin_noi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#00BCD4",
                                                        "#0097A7"
                                                ]
                                        },
                                        "icon": {
                                                "data": "❓",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Không thể tin nổi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Đời sống",
                "items": [
                        {
                                "overlay_id": "caption:ngay_moi_vui_ve",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#4CAF50",
                                                        "#2E7D32"
                                                ]
                                        },
                                        "icon": {
                                                "data": "☀️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ngày mới vui vẻ",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ngu_ngon",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#3F51B5",
                                                        "#1A237E"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌙",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ngủ ngon",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:an_com_chua",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF9800",
                                                        "#F57C00"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🍽️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ăn cơm chưa?",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:di_choi_khong",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#E91E63",
                                                        "#C2185B"
                                                ]
                                        },
                                        "icon": {
                                                "data": "✈️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Đi chơi không?",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Gen Z Slay",
                "items": [
                        {
                                "overlay_id": "caption:tinh_hoa_hoi_tu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFD700",
                                                        "#FF8C00"
                                                ]
                                        },
                                        "icon": {
                                                "data": "✨",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tinh hoa hội tụ",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:phu_tinh_khong_phu_ban",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#8E2DE2",
                                                        "#4A00E0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🕶️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Phụ tình không phụ bản",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ngoan_xinh_yeu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FFAFBD",
                                                        "#FFC3A0"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌸",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Ngoan xinh yêu của ai?",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:nhin_la_biet_uy_tin",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#2980B9",
                                                        "#2C3E50"
                                                ]
                                        },
                                        "icon": {
                                                "data": "👌",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Nhìn là biết uy tín",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Bất ổn & Khó đỡ",
                "items": [
                        {
                                "overlay_id": "caption:luon_vui_tuoi",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#00F2FE",
                                                        "#4FACFE"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🤡",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Luôn vui tươi",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:bat_on_that_su",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#636363",
                                                        "#A2AB58"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🫠",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Bất ổn thật sự",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:khong_cam_xuc",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#434343",
                                                        "#000000"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🗿",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Không cảm xúc",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:phu_huynh_dung_xem",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#FF0844",
                                                        "#FFB199"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🙈",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Phụ huynh đừng xem",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Check VAR & Hóng hớt",
                "items": [
                        {
                                "overlay_id": "caption:check_var",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#11998E",
                                                        "#38EF7D"
                                                ]
                                        },
                                        "icon": {
                                                "data": "📺",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Check VAR liền",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:qua_nhieu_su_de_thuong",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#F38181",
                                                        "#FCE38A"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🎀",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Quá nhiều sự dễ thương",
                                        "text_color": "#000000E6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:song_gio_phu_doi_trai",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#3A1C71",
                                                        "#D76D77"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🌪️",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Sóng gió phủ đời trai",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        },
        {
                "section": "🎨 Góc Deadline & Đi Làm",
                "items": [
                        {
                                "overlay_id": "caption:deadline_ruot",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#ED213A",
                                                        "#93291E"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🔥",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Deadline dí tụt quần",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:ca_o_ran_doc",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#0F2027",
                                                        "#1B5E20",
                                                        "#66BB6A"
                                                ]
                                        },
                                        "icon": {
                                                "data": "🐍",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cả ổ rắn độc",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:tien_dau_ma_tieu",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#11998E",
                                                        "#38EF7D"
                                                ]
                                        },
                                        "icon": {
                                                "data": "💸",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Tiền đâu mà tiêu",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        },
                        {
                                "overlay_id": "caption:nghien_cuu_khoa_hoc",
                                "source": "remote",
                                "caption": {
                                        "background": {
                                                "colors": [
                                                        "#0F2027",
                                                        "#2C5364"
                                                ]
                                        },
                                        "icon": {
                                                "data": "☕",
                                                "type": "emoji"
                                        },
                                        "max_lines": 1,
                                        "text": "Cần nạp cafein gấp",
                                        "text_color": "#FFFFFFE6",
                                        "type": "static_content"
                                }
                        }
                ]
        }
])
});

// ============================================================
// 9. BỔ SUNG TÍNH NĂNG ẨN LOCKET iOS 2.75.0 (CHƯA CÓ Ở BẢN CŨ)
// ============================================================
Object.assign(obj.entries, {
    // --- Giao diện & Điều hướng mới 2.75.0 ---
    liquid_glass_navigation_enabled: "true",        // Thanh điều hướng Liquid Glass (style iOS mới)
    history_undo_send_enabled: "true",              // Hoàn tác / thu hồi moment vừa gửi trên timeline History
    camera_viewfinder_shop_button_hidden: "true",   // Ẩn nút Shop thừa trên màn hình camera

    // --- Camera, Video & Camera Styles (13 bộ lọc film) ---
    camera_roll_video_trimming_enabled: "true",     // Cắt (trim) video trực tiếp khi chọn từ Thư viện
    camera_multitasking_access_enabled: "true",     // Dùng camera khi đa nhiệm (Split View / Slide Over / PiP)
    camera_volume_button_enabled: "true",           // Chụp ảnh bằng nút tăng/giảm âm lượng
    camera_try_again_button_enabled: "true",        // Hiện nút Try Again khi camera lỗi
    camera_styles_enabled: "true",                  // Bật bộ Camera Styles giả lập film (Digicam, Leica, Polaroid, VHS...)
    camera_styles_premium: "true",                  // Mở toàn bộ Camera Styles cao cấp

    // --- Caption & Overlay đầy đủ cho 2.75.0 ---
    overlays_config: JSON.stringify({               // Mở quyền GỬI Overlay (mặc định 2.75.0 tắt send_enabled)
        legacy_captions_enabled: true,
        send_enabled: true,
        view_enabled: true
    }),
    overlay_button_config: JSON.stringify({         // Hiệu ứng nút Overlay trên camera
        animation_style: 1,
        border_style: "sparkles",
        randomize_icons: false
    }),
    overlay_holiday_captions: "true",               // Bật nhóm Caption ngày lễ
    overlay_status_captions: "true",                // Bật nhóm Status Captions
    link_caption_enabled: "true",                   // Mở chèn link trong Caption (bổ sung cùng link_caption_link_enabled)
    review_caption_location_enabled: "true",        // Bật đánh giá/review địa điểm trên Location Caption
    caption_interaction_tips_enabled: "true",       // Hiện gợi ý tương tác trên Caption

    // --- Trả lời bài, Chat, Nhóm, Rollcall & Kỷ niệm ---
    history_activity_reply_enabled: "true",         // Nút trả lời bài trực tiếp từ History / hoạt động của bạn bè
    chat_read_receipts: "true",                     // Hiện trạng thái đã xem trong đoạn chat
    chat_read_receipts_mark_as_delivered_extension: "true", // Đánh dấu đã nhận trong chat
    chat_list_friend_request_reminders_enabled: "true",     // Nhắc lời mời kết bạn trong danh sách chat
    memory_share_enabled: "true",                   // Mở chia sẻ Memory (kỷ niệm)
    screenshot_history_sharing_enabled: "true",     // Chia sẻ ảnh chụp màn hình History
    rollcall_comment_replies: "true",               // Trả lời bình luận trên Rollcall
    rollcall_profile_memories_enabled: "true",      // Hiện kỷ niệm Rollcall trên trang cá nhân
    rollcall_memories_streaks_enabled: "true",      // Chuỗi kỷ niệm Rollcall
    group_creation_enabled: "true",                 // Cho phép tạo nhóm
    groups_user_limit: "100",                       // Nâng giới hạn thành viên mỗi nhóm (mặc định 16)
    friends_sheet_prioritize_pending_requests: "true", // Đưa lời mời kết bạn đang chờ lên đầu

    // --- Widget nâng cao & Chuỗi (Streak) ---
    widget_frame_events_disabled: "false",          // Đảm bảo không bị tắt sự kiện khung viền Widget
    widget_custom_frame: "true",                    // Mở khung viền tùy chỉnh trên Widget
    widget_looping_mode: "true",                    // Chế độ Widget tự động chuyển ảnh
    widget_pick_friend: "true",                     // Chọn bạn bè hiển thị trên Widget
    widget_pick_special: "true",                    // Chọn người đặc biệt trên Widget
    streak_reminders: "true",                       // Nhắc giữ chuỗi (top-level key)

    // --- Tài khoản, QR, Upload & Menu Debug ẩn ---
    debug_section_in_profile_menu: "true",          // Hiện mục Debug ẩn trong Profile/Settings (Remote Config Inspector)
    change_password_enabled: "true",                // Bật mục đổi mật khẩu trong Settings
    qr_code_discovery_tooltips_enabled: "true",     // Tooltip hướng dẫn QR Code
    join_community_enabled: "true",                 // Nút tham gia cộng đồng (Community)
    upload_use_webp_thumbnail: "true",              // Fix tên key chuẩn 2.75.0 (không có 's' ở cuối)
    upload_use_heif_thumbnail: "false"              // Giữ tắt HEIF để tương thích tối đa mọi máy nhận
});

// ============================================================
// 10. FORCE OVERRIDE CUỐI CÙNG (45S, CỜ GOLD & CHỐNG CACHE)
// ============================================================
function hamVaForceOverride(entries) {
    if (!entries || typeof entries !== "object") return;

    // 1. Ép thời lượng 45 giây vào mọi key video/duration
    var durationKeys = [
        "max_video_duration", "video_max_duration", "camera_roll_max_duration",
        "camera_roll_video_max_duration", "camera_roll_duration",
        "video_trim_max_duration", "trim_max_duration", "gold_max_duration", "goldMaxDuration"
    ];
    for (var i = 0; i < durationKeys.length; i++) {
        entries[durationKeys[i]] = durationStr;
    }

    // 2. Ép cờ Gold & miễn phí toàn bộ bộ lọc
    entries["is_gold"] = "true";
    entries["has_gold"] = "true";
    entries["is_gold_user"] = "true";
    entries["user_is_gold"] = "true";
    entries["gold_user"] = "true";
    entries["gold_active"] = "true";
    entries["all_filters_free"] = "true";
    entries["unlocked_filters"] = "true";
    entries["free_filters_enabled"] = "true";
    entries["filter_selection_enabled"] = "true";
    entries["require_gold_for_filters"] = "false";
    entries["requires_gold_for_filters"] = "false";
    entries["camera_filter_gold_only"] = "false";
    entries["camera_filters_gold_only"] = "false";
    entries["filter_gold_only"] = "false";
    entries["filters_gold_only"] = "false";
    entries["ai_filter_gold_only"] = "false";
    entries["ai_filters_gold_only"] = "false";
    entries["filter_paywall_enabled"] = "false";
    entries["camera_filter_paywall_enabled"] = "false";
    entries["filter_upsell_enabled"] = "false";

    // 3. Vô hiệu hóa cache cũ của iOS
    entries["cache_ttl_seconds"] = "0";
    entries["client_cache_ttl_sec"] = "0";
}
hamVaForceOverride(obj.entries);

var rawStatus = (typeof $response !== "undefined" && $response && ($response.status || $response.statusCode)) || 200;
var respStatus = (rawStatus === 304 || rawStatus >= 400) ? 200 : rawStatus;
var respHeaders = Object.assign({}, (typeof $response !== "undefined" && $response && $response.headers) || {});
for (var hk in respHeaders) {
    if (Object.prototype.hasOwnProperty.call(respHeaders, hk)) {
        if (["content-encoding", "content-length", "transfer-encoding", "etag"].indexOf(hk.toLowerCase()) !== -1) {
            delete respHeaders[hk];
        }
    }
}
respHeaders["content-type"] = "application/json; charset=utf-8";

$done({ status: respStatus, headers: respHeaders, body: JSON.stringify(obj) });
