<script setup>
import { computed } from 'vue'
import { structureEntries, structureEntryBookCount } from '../data/structure-entries'
import { books } from '../data/books'

const total = computed(() => structureEntryBookCount)
const firstBook = computed(() => book(structureEntries[0].books[0].bookId))

function book(id) {
  return books.find(b => b.id === id) || null
}
// 首本书名用于「从《X》开始」按钮，取不到时降级成通用文案
function firstTitle(entry) {
  const b = book(entry.books[0].bookId)
  return b ? b.title : ''
}
</script>

<template>
  <!-- 结构化思维 · 四道入口：一页看完，一分钟决定读哪本 -->
  <section class="bg-gradient-to-b from-brand to-brand-dark text-white">
    <div class="container-px py-12 lg:py-16">
      <nav class="text-sm text-white/60">
        <router-link to="/" class="hover:text-gold">首页</router-link>
        <span class="mx-2">/</span>
        <router-link to="/paths" class="hover:text-gold">阅读路径</router-link>
        <span class="mx-2">/</span>
        <span class="text-gold-light">结构化思维 · 四道入口</span>
      </nav>
      <p class="eyebrow mt-5 text-gold-light">结构化思维 · 四道入口</p>
      <h1 class="mt-2 text-3xl font-bold leading-tight sm:text-4xl">你卡住的，是哪一类问题？</h1>
      <p class="mt-4 max-w-2xl leading-relaxed text-white/70">
        结构化思维不是一个能力，是四个毛病的四个解法。写东西没重点、容易被观点带走、问题反复出现、信息不全还要决定——先认出自己是哪一道，只读那道入口的两三本。四道全走完，才算把这套东西装进手里。
      </p>
      <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
        <span><b class="text-base text-gold-light">{{ structureEntries.length }}</b> 道入口</span>
        <span><b class="text-base text-gold-light">{{ total }}</b> 本书</span>
        <span>按顺序读，不跳</span>
        <router-link to="/paths/structure-track" class="font-medium text-gold hover:text-gold-light">完整精读顺序（{{ total }} 步）→</router-link>
      </div>
    </div>
  </section>

  <!-- 分不清自己属于哪一道时的兜底建议 -->
  <section class="container-px mt-8">
    <div class="rounded-xl border border-line bg-paper/60 px-5 py-4 text-sm leading-relaxed text-muted">
      分不清是哪一道？先读「入口一」——
      <router-link :to="`/book/${structureEntries[0].books[0].bookId}`" class="font-medium text-brand hover:text-gold-dark">《{{ firstBook?.title }}》</router-link>。
      说不清，通常先卡在结构上；结构搭起来，后面三道才有地方落。
    </div>
  </section>

  <!-- 四道入口 -->
  <section class="container-px mt-6 pb-4">
    <div class="grid gap-5 lg:grid-cols-2">
      <article v-for="e in structureEntries" :key="e.id" class="card flex flex-col p-6">
        <div class="flex items-center gap-3">
          <span class="shrink-0 rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold tracking-widest text-gold-light">{{ e.no }}</span>
          <h2 class="text-xl font-bold text-brand">{{ e.title }}</h2>
        </div>

        <p class="mt-4 border-l-2 border-gold pl-3 text-sm leading-relaxed text-ink/80">{{ e.symptom }}</p>

        <p class="mt-4 text-sm leading-relaxed text-muted">
          <span class="font-semibold text-muted">本质 · </span>{{ e.essence }}
        </p>
        <p class="mt-2 text-sm leading-relaxed text-ink">
          <span class="font-semibold text-gold-dark">解法 · </span>{{ e.fix }}
        </p>

        <div class="mt-5 flex-1"></div>

        <div class="mt-2 border-t border-line pt-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-muted">按这个顺序读 · {{ e.books.length }} 本</p>
          <div class="mt-3 flex flex-wrap gap-x-2.5 gap-y-3">
            <router-link
              v-for="bk in e.books"
              :key="bk.bookId"
              :to="`/book/${bk.bookId}`"
              class="group w-[92px] shrink-0"
            >
              <div
                class="flex h-14 items-end rounded-md p-1.5 transition group-hover:-translate-y-0.5 group-hover:shadow-md"
                :style="{ background: book(bk.bookId)?.cover || '#1A2B45' }"
              >
                <span class="line-clamp-2 text-[11px] font-bold leading-[1.2] text-white/95">{{ book(bk.bookId)?.title || bk.bookId }}</span>
              </div>
              <span class="mt-1 block line-clamp-2 text-[10px] leading-snug text-muted">{{ bk.role }}</span>
            </router-link>
          </div>
          <router-link
            :to="`/book/${e.books[0].bookId}`"
            class="mt-3 inline-flex items-center text-sm font-medium text-gold-dark transition hover:text-brand"
          >
            从《{{ firstTitle(e) }}》开始 →
          </router-link>
        </div>
      </article>
    </div>
  </section>

  <!-- 收口 -->
  <section class="container-px py-12">
    <div class="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-lg font-bold text-brand">四道走完 = {{ total }} 本，按顺序、别跳</p>
        <p class="mt-1 text-sm leading-relaxed text-muted">每本都配了读书笔记、实战研报和可下载工具；读完一章就能动手用一次。</p>
      </div>
      <div class="flex shrink-0 flex-wrap gap-3">
        <router-link to="/paths/structure-track" class="btn-gold">完整精读顺序</router-link>
        <router-link to="/themes/structure" class="btn-outline">主题书单</router-link>
      </div>
    </div>
  </section>
</template>
