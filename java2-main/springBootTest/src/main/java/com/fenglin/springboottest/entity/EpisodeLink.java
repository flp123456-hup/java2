package com.fenglin.springboottest.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 分集播放链接实体，对应数据库表 episode_link
 */
@Data
@TableName("episode_link")
public class EpisodeLink {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 剧名 */
    private String dramaTitle;

    /** 集数 */
    private Integer episode;

    /** 播放地址 */
    private String playUrl;

    /** 来源名称 */
    private String sourceName;

    /** 来源页面URL */
    private String sourcePage;

    /** 是否启用 1/0 */
    private Integer enabled;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createTime;
}
