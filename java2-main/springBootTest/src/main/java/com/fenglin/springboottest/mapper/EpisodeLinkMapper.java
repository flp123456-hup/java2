package com.fenglin.springboottest.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fenglin.springboottest.entity.EpisodeLink;
import org.apache.ibatis.annotations.Mapper;

/**
 * 分集播放链接 Mapper
 */
@Mapper
public interface EpisodeLinkMapper extends BaseMapper<EpisodeLink> {
}
