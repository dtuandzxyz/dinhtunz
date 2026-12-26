-- Schema Cloudflare D1 cho DinhTunz AI Filter Server (3.000đ/lượt + Tự động duyệt VietQR/SePay)
-- Chạy khởi tạo trong Cloudflare Dashboard -> D1 -> dinhtunz-ai-db -> Console

CREATE TABLE IF NOT EXISTS users (
  user_id TEXT PRIMARY KEY,
  account_key TEXT UNIQUE NOT NULL,
  ip_hash TEXT,
  free_used INTEGER NOT NULL DEFAULT 0,
  free_limit INTEGER NOT NULL DEFAULT 2,
  paid_credits INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ip_quota (
  ip_hash TEXT PRIMARY KEY,
  free_used INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  order_code TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  credits INTEGER NOT NULL,
  unit_price INTEGER NOT NULL,
  amount_vnd INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending' | 'paid' | 'expired'
  provider TEXT DEFAULT '',
  provider_tx_id TEXT DEFAULT '',
  paid_amount INTEGER DEFAULT 0,
  paid_at TEXT DEFAULT '',
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

CREATE TABLE IF NOT EXISTS payment_events (
  provider_tx_id TEXT PRIMARY KEY,
  order_code TEXT NOT NULL,
  amount_vnd INTEGER NOT NULL,
  raw_content TEXT DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS generations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  filter_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  source TEXT NOT NULL, -- 'free' | 'paid'
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_generations_user_id ON generations(user_id);

CREATE TABLE IF NOT EXISTS redeem_codes (
  code TEXT PRIMARY KEY,
  credits INTEGER NOT NULL,
  max_uses INTEGER NOT NULL DEFAULT 1,
  used_count INTEGER NOT NULL DEFAULT 0,
  note TEXT DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS redemptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  user_id TEXT NOT NULL,
  credits INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(code, user_id)
);
