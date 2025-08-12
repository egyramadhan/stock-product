<script setup>
import ProductList from './components/ProductList.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-white shadow">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold text-gray-800">Product Management System</h1>
      </div>
    </header>
    
    <main class="container mx-auto py-6">
      <ProductList />
    </main>
  </div>
</template>

<style>
/* Global styles are handled by Tailwind CSS */
</style>
