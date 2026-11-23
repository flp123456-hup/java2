package com.fenglin.springboottest.controller;

import com.fenglin.springboottest.entity.EpisodeLink;
import com.fenglin.springboottest.service.EpisodeLinkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 分集播放链接接口（供 Vue 前端按剧名 + 集数取播放地址）
 *
 *   GET /api/episode?title=长月烬明&ep=1    查某一集的播放链接
 *   GET /api/episode/list?title=长月烬明     查某剧全部集数
 */
@RestController
@RequestMapping("/api/episode")
@CrossOrigin
public class EpisodeLinkController {

    @Autowired
    private EpisodeLinkService episodeLinkService;

    /** 查某一集；查不到时 data 为 null，前端可据此回退本地兜底 */
    @GetMapping
    public Map<String, Object> one(
            @RequestParam(required = false) String title,
            @RequestParam(required = false, defaultValue = "1") Integer ep) {
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("msg", "success");
        EpisodeLink link = null;
        if (title != null && !title.trim().isEmpty()) {
            link = episodeLinkService.findOne(title.trim(), ep);
        }
        result.put("data", link);
        return result;
    }

    /** 查全部启用的链接（前端启动时一次性缓存） */
    @GetMapping("/all")
    public Map<String, Object> all() {
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("msg", "success");
        result.put("data", episodeLinkService.listAllEnabled());
        return result;
    }

    /** 查某剧全部集数 */
    @GetMapping("/list")
    public Map<String, Object> list(@RequestParam(required = false) String title) {
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("msg", "success");
        List<EpisodeLink> list = (title != null && !title.trim().isEmpty())
                ? episodeLinkService.listByDrama(title.trim())
                : java.util.Collections.emptyList();
        result.put("data", list);
        return result;
    }
}
