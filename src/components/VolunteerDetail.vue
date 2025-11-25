<script setup>
import { ref } from "vue"
import VolunteerView from "./VolunteerView.vue"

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

function updateVolunteer(updated) {
  console.log("Изменённый волонтёр:", updated)
  volunteer.value = updated
}
</script>

<template>
  <a href="/">Назад</a>
  <VolunteerView :volunteer="volunteer" @update="updateVolunteer" />
</template>
