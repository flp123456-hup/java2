package com.fenglin.springboottest.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.fenglin.springboottest.entity.EpisodeLink;

import java.util.List;

/**
 * 分集播放链接 Service 接口
 */
public interface EpisodeLinkService extends IService<EpisodeLink> {

    /** 按剧名 + 集数查一条播放链接（只取启用的） */
    EpisodeLink findOne(String dramaTitle, Integer episode);

    /** 按剧名查全部集数（按集数升序，只取启用的） */
    List<EpisodeLink> listByDrama(String dramaTitle);

    /** 查全部启用的链接（供前端一次性加载到内存缓存） */
    List<EpisodeLink> listAllEnabled();
}
