package com.fenglin.springboottest.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.fenglin.springboottest.entity.EpisodeLink;
import com.fenglin.springboottest.mapper.EpisodeLinkMapper;
import com.fenglin.springboottest.service.EpisodeLinkService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 分集播放链接 Service 实现
 */
@Service
public class EpisodeLinkServiceImpl extends ServiceImpl<EpisodeLinkMapper, EpisodeLink>
        implements EpisodeLinkService {

    @Override
    public EpisodeLink findOne(String dramaTitle, Integer episode) {
        QueryWrapper<EpisodeLink> qw = new QueryWrapper<>();
        qw.eq("drama_title", dramaTitle)
          .eq("episode", episode)
          .eq("enabled", 1)
          .last("LIMIT 1");
        return this.getOne(qw);
    }

    @Override
    public List<EpisodeLink> listByDrama(String dramaTitle) {
        QueryWrapper<EpisodeLink> qw = new QueryWrapper<>();
        qw.eq("drama_title", dramaTitle)
          .eq("enabled", 1)
          .orderByAsc("episode");
        return this.list(qw);
    }

    @Override
    public List<EpisodeLink> listAllEnabled() {
        QueryWrapper<EpisodeLink> qw = new QueryWrapper<>();
        qw.eq("enabled", 1);
        return this.list(qw);
    }
}
