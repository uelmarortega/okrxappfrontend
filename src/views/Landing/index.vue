<template>
  <PerfectScrollbar class="h-full" id="main-content">
    <div class="min-h-screen">
      <LandingPageHeader class="fixed top-0 left-0 right-0 z-50" />
      <main>
        <HeroSection />
        <ChallengeSection />
        <RemFramework />
        <Features />
        <Testimonial />
        <Numbers />
        <BillingSection />
        <ResultsDeliverySection />
        <FaqSection />
        <TransformationSection />
        <Resources />
      </main>
      <LandingFooter />
    </div>
  </PerfectScrollbar>
</template>

<script setup lang="ts">
import LandingPageHeader from './components/Header.vue'
import HeroSection from './components/HeroSection.vue'
import ChallengeSection from './components/ChallengeSection.vue'
import RemFramework from './components/RemFramework.vue'
import Features from './components/Features.vue'
import Testimonial from './components/Testimonial.vue'
import LandingFooter from './components/Footer.vue'
import BillingSection from './components/BillingSection.vue'
import Numbers from './components/Numbers.vue'
import ResultsDeliverySection from './components/ResultsDeliverySection.vue'
import FaqSection from './components/FaqSection.vue'
import TransformationSection from './components/TransformationSection.vue'
import Resources from './components/Resources.vue'
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style> 