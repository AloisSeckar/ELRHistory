<template>
  <h1 class="mb-2 ml-2 font-bold text-2xl text-navy">
    {{ baseTitle + (titleData.page ? " - " + titleData.page : "") }}
    <div v-if="useLoginStore().user && titleData.link" class="inline text-xl text-green-500 hover:text-yellow-400">
      <NuxtLink :to="{ path: '/admin/add/' + titleData.link }" :title="titleData.text">
        <BaseIcon icon="plus" size="3rem" />
      </NuxtLink>
    </div>
  </h1>
</template>

<script setup lang="ts">
const baseTitle = useRuntimeConfig().public.webTitle

const titleData = computed(() => {
  if (useRoute().path.includes('article')) {
    return {
      link: 'article',
      page: useT('menu.articles'),
      text: useTAdmin('ADD', 'article'),
    }
  } else if (useRoute().path.includes('galler')) {
    return {
      link: 'gallery',
      page: useT('menu.galleries'),
      text: useTAdmin('ADD', 'gallery'),
    }
  } else if (useRoute().path.includes('image')) {
    return {
      link: 'image',
      page: useT('images.title'),
      text: useTAdmin('ADD', 'image'),
    }
  } else if (useRoute().path.includes('book')) {
    return {
      link: 'book',
      page: useT('menu.books'),
      text: useTAdmin('ADD', 'book'),
    }
  } else if (useRoute().path.includes('link')) {
    return {
      link: 'link',
      page: useT('menu.links'),
      text: useTAdmin('ADD', 'link'),
    }
  } else if (useRoute().path.includes('news')) {
    return {
      link: 'news',
      page: useT('news.title'),
      text: useTAdmin('ADD', 'news'),
    }
  } else if (useRoute().path.includes('timeline')) {
    return {
      link: 'timeline',
      page: useT('menu.timeline'),
      text: useTAdmin('ADD', 'timeline'),
    }
  } else if (useRoute().path.includes('map')) {
    return {
      link: 'map',
      page: useT('menu.map'),
      text: useTAdmin('ADD', 'map'),
    }
  } else if (useRoute().path.includes('admin')) {
    return {
      page: useT('admin.index'),
    }
  } else {
    return {}
  }
})
</script>
