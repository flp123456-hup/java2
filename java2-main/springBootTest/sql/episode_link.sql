-- ============================================================
--  分集播放链接表  episode_link
--  ------------------------------------------------------------
--  作用：按「剧名 + 集数」存放每一集的播放地址，供前端分集播放器读取。
--        一部剧的每一集各占一行，换集时前端按剧名+集数查这张表拿链接。
--
--  导入顺序：先 xiyangyang.sql（建库），再导入本文件。
--  库名与 application-dev.properties 保持一致：xiyangyang
-- ============================================================
CREATE DATABASE IF NOT EXISTS xiyangyang DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE xiyangyang;

-- ----------------------------
-- 表结构
-- ----------------------------
CREATE TABLE IF NOT EXISTS `episode_link` (
  `id`          BIGINT       NOT NULL AUTO_INCREMENT COMMENT '主键',
  `drama_title` VARCHAR(100) NOT NULL DEFAULT '' COMMENT '剧名，如 长月烬明',
  `episode`     INT          NOT NULL DEFAULT 1  COMMENT '集数，从 1 开始',
  `play_url`    VARCHAR(500) NOT NULL DEFAULT '' COMMENT '播放地址：本地如 /videos/changyue.mp4；或 m3u8/mp4 直链',
  `source_name` VARCHAR(100) NULL DEFAULT '' COMMENT '来源名称，如 本站演示 / 你的CDN',
  `source_page` VARCHAR(500) NULL DEFAULT '' COMMENT '来源页面URL（记录链接出处，非直接播放地址）',
  `enabled`     TINYINT      NOT NULL DEFAULT 1  COMMENT '是否启用：1 启用 0 停用',
  `create_time` DATETIME     NULL DEFAULT CURRENT_TIMESTAMP COMMENT '录入时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_drama_ep` (`drama_title`, `episode`),
  KEY `idx_drama` (`drama_title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='分集播放链接表';

-- ----------------------------
-- 示例数据：长月烬明 第 1 集
-- ------------------------------------------------------------
--  说明：
--   * play_url 暂用项目自带的合法演示视频 /videos/changyue.mp4（长月烬明片头），
--     保证现在点开就能播。
--   * source_page 记录你给的来源页链接；这类影视聚合站的片源多为未授权内容，
--     正式使用请把它换成你有版权/已授权的 m3u8 或 mp4 直链，例如：
--       UPDATE episode_link SET play_url='https://你的CDN/长月烬明/1.m3u8'
--        WHERE drama_title='长月烬明' AND episode=1;
-- ----------------------------
INSERT INTO `episode_link`
  (`drama_title`, `episode`, `play_url`, `source_name`, `source_page`, `enabled`)
VALUES
  ('长月烬明', 1, '/videos/changyue.mp4', '本站演示', 'https://www.willhacker.net/play/334100800/6/1.html', 1)
ON DUPLICATE KEY UPDATE
  `play_url`    = VALUES(`play_url`),
  `source_page` = VALUES(`source_page`),
  `enabled`     = VALUES(`enabled`);

-- 核对
SELECT id, drama_title, episode, play_url, source_name FROM episode_link ORDER BY drama_title, episode;
