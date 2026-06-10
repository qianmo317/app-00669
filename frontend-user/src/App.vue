<template>
  <div class="app">
    <Navbar />
    <main>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <TestimonialsSection />
      <CtaSection />
    </main>
    <FooterSection />
    <Toast 
      :show="toastState.show" 
      :message="toastState.message" 
      :type="toastState.type"
      @close="hideToast"
    />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import CtaSection from './components/CtaSection.vue'
import FooterSection from './components/FooterSection.vue'
import Toast from './components/Toast.vue'
import { useToast } from './composables/useToast'

const { toastState, hideToast } = useToast()
</script>

<style lang="scss">
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
