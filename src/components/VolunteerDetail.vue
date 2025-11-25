<script setup>
import { ref } from "vue"

const volunteer = ref({
  id: 1,
  name: "Иван Петров",
  age: 17,
  phone: "+7 (900) 123-45-67",
  email: "ivan.petrov@example.com",
  city: "Санкт-Петербург",
  skills: ["Организация мероприятий", "Работа с детьми"],
  avatar: "https://placehold.co/200x200",
  bio: "Активно участвует в волонтёрских проектах с 2022 года. Любит помогать людям и вести образовательные активности."
})
</script>

<template>
  <div class="volunteer-detail">
    <img :src="volunteer.avatar" alt="" class="avatar">

    <h1>{{ volunteer.name }}</h1>
    <p><strong>Возраст:</strong> {{ volunteer.age }}</p>
    <p><strong>Город:</strong> {{ volunteer.city }}</p>

    <p><strong>Телефон:</strong> {{ volunteer.phone }}</p>
    <p><strong>Email:</strong> {{ volunteer.email }}</p>

    <h3>Навыки:</h3>
    <ul>
      <li v-for="skill in volunteer.skills" :key="skill">{{ skill }}</li>
    </ul>

    <h3>О себе:</h3>
    <p>{{ volunteer.bio }}</p>
  </div>
</template>
