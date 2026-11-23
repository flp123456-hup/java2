<template>
  <!-- 首页：全屏星空，不再套用登录页的草地/云朵容器 -->
  <HomeView v-if="mode === 'home'" :username="currentUser" :start-drama="startDrama" :start-ep="startEp" @logout="onLogout" @open-admin="onOpenAdmin" @open-media="onOpenMedia" @open-video="onOpenVideoFromHome" @open-brain="onOpenBrain" @search="onSearch" />

  <!-- 脑力运动：高数闯关答题 -->
  <BrainTraining v-else-if="mode === 'brain'" @close="onBrainClose" />

  <!-- 搜索页：热度榜 / 排行榜 + 搜索结果 -->
  <SearchResults v-else-if="mode === 'search'" :keyword="searchKw" @back="onSearchBack" />

  <!-- 后台管理系统：登录页（仅登录，无注册） -->
  <AdminLogin v-else-if="mode === 'admin-login'" @admin-login-success="onAdminLoginSuccess" @back="onBackFromAdmin" />

  <!-- 后台管理系统：仪表盘 -->
  <AdminDashboard v-else-if="mode === 'admin'" @logout="onAdminLogout" />

  <!-- 电视剧（原影视中心） -->
  <MediaCenter v-else-if="mode === 'media'" @close="onMediaClose" @open-short-video="onOpenShortVideo" />

  <!-- 短视频：竖屏滑动信息流（首页 / 电视剧页都能进，返回来源页） -->
  <ShortVideo v-else-if="mode === 'video'" :back-text="videoFrom === 'home' ? '返回首页' : '返回电视剧'" @close="onVideoClose" />

  <!-- 登录 / 注册：熊猫背景场景 -->
  <div class="page" v-else>
    <LoginCard v-if="mode === 'login'" @switch-register="mode = 'register'" @login-success="onLoginSuccess" @enter-demo="onEnterDemo" />
    <RegisterCard v-else-if="mode === 'register'" @switch-login="mode = 'login'" @register-success="onRegisterSuccess" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { readShareParams } from './shareLink.js'
import { loadEpisodeLinks } from './episodeLinks.js'
import LoginCard from './components/LoginCard.vue'
import RegisterCard from './components/RegisterCard.vue'
import HomeView from './components/HomeView.vue'
import AdminLogin from './components/AdminLogin.vue'
import AdminDashboard from './components/AdminDashboard.vue'
import SearchResults from './components/SearchResults.vue'
import MediaCenter from './components/MediaCenter.vue'
import ShortVideo from './components/ShortVideo.vue'
import BrainTraining from './components/BrainTraining.vue'

// 'login' / 'register' / 'home' / 'admin-login' / 'admin' / 'search' / 'video'
const mode = ref('login')
const currentUser = ref('')
const searchKw = ref('')
// 记录短视频是从哪个页面进的（'home' 首页 / 'media' 电视剧页），关闭时返回对应页面
const videoFrom = ref('home')

// 分享链接：点开 ?drama=剧名&ep=集数 时直接进入首页并自动播放指定集
const startDrama = ref('')
const startEp = ref(1)
onMounted(async () => {
  // 先把数据库里的分集播放链接加载到内存（后端未启动也不影响本地兜底）
  await loadEpisodeLinks()
  const p = readShareParams()
  if (p.drama) {
    startDrama.value = p.drama
    startEp.value = p.ep
    currentUser.value = '游客'
    mode.value = 'home'
  }
})

function onLoginSuccess(name) {
  currentUser.value = name // 记录登录用户名
  mode.value = 'home'       // 登录成功后跳转到首页
}

function onEnterDemo() {
  // 后端未启动时的体验入口：直接进入首页（游客身份）
  currentUser.value = '游客'
  mode.value = 'home'
}

function onRegisterSuccess() {
  mode.value = 'login' // 注册成功后跳回登录页
}

function onLogout() {
  currentUser.value = ''
  mode.value = 'login' // 退出登录回到登录页
}

// ===== 搜索页 =====
function onSearch(kw) {
  searchKw.value = kw || ''
  mode.value = 'search' // 从首页进入搜索页（含热度榜 / 排行榜 / 搜索结果）
}
function onSearchBack() {
  mode.value = 'home' // 从搜索页返回首页
}

// ===== 后台管理系统 =====
function onOpenAdmin() {
  mode.value = 'admin-login' // 从首页进入后台登录页
}

function onOpenMedia() {
  mode.value = 'media'      // 进入电视剧
}

function onMediaClose() {
  mode.value = 'home'       // 电视剧返回首页
}

function onOpenShortVideo() {
  videoFrom.value = 'media'    // 电视剧页进入短视频
  mode.value = 'video'
}

// 首页功能栏点「视频」进入短视频
function onOpenVideoFromHome() {
  videoFrom.value = 'home'
  mode.value = 'video'
}

// ===== 脑力运动（高数闯关）=====
function onOpenBrain() {
  mode.value = 'brain'
}
function onBrainClose() {
  mode.value = 'home'
}

function onVideoClose() {
  // 返回进入前的页面：从首页进就回首页，从电视剧页进就回电视剧
  mode.value = videoFrom.value === 'media' ? 'media' : 'home'
}

function onAdminLoginSuccess() {
  mode.value = 'admin'        // 后台登录成功进入仪表盘
}

function onBackFromAdmin() {
  mode.value = 'home'         // 后台登录页返回首页
}

function onAdminLogout() {
  mode.value = 'home'         // 后台退出，回到首页
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 熊猫背景图：铺满全屏，居中显示 */
  background: url('./assets/panda.jpg') no-repeat center center;
  background-size: cover;
  position: relative;
  overflow: hidden;
}
</style>
