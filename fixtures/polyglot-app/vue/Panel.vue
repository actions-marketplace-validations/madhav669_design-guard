<template>
  <div>
    <Modal :title.sync="pageTitle" />
    <li v-for="item in items">{{ item }}</li>
    <img src="/banner.png" />
    <button>Submit</button>
  </div>
</template>

<style scoped>
div {
  color: #3b82f6;
}
</style>
