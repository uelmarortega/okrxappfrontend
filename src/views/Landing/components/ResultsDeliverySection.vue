<template>
  <section class="w-full bg-white py-24 dark:bg-black-900">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-12 w-full md:w-[60%] mx-auto">
        <p class="text-lg mb-8 text-gray-700 dark:text-black-400">WE'VE NAILED THE FORMULA</p>
        <h2 class="text-2xl md:text-5xl font-bold text-center mb-8 text-gray-900 dark:text-white">What makes it effective in results delivery</h2>
        <p class="text-md md:text-lg text-gray-900 leading-relaxed dark:text-black-400">
          The framework enables organizations to provide unique perspective on <span class="text-primary dark:text-white">mindset, skillset and toolset</span> to deliver breakthroughs at work and in life.
        </p>
      </div>

      <!-- Results Cards -->
      <div class="space-y-8">
        <!-- Top Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Know the Goal Card -->
          <div class="bg-[#F3F4FF] rounded-3xl overflow-hidden h-[400px] md:h-[500px] dark:bg-black-800">
            <div class="p-8 md:p-12 pb-8 mx-auto text-center">
              <h4 class="text-xl md:text-2xl font-bold text-gray-900 mb-6 dark:text-white">Know the Goal</h4>
              <p class="text-gray-900 text-md md:text-lg w-full md:w-[80%] mx-auto dark:text-black-400">
                Clearly define and align on Objectives and Key Results (OKRs) to ensure everyone understands the "what" and "why" behind their work.
              </p>
            </div>
            <div class="pr-10">
              <img 
                src="@/assets/images/landing/formula/goal.png" 
                alt="Know the Goal" 
                class="w-full"
              />
            </div>
          </div>

          <!-- Hold Accountable Card -->
          <div class="bg-[#F0FBF7] rounded-3xl overflow-hidden h-[360px] md:h-[500px] dark:bg-black-800">
            <div class="p-8 md:p-12 pb-8 mx-auto text-center">
              <h4 class="text-xl md:text-2xl font-bold text-gray-900 mb-6 dark:text-white">Hold each other accountable</h4>
              <p class="text-gray-900 text-md md:text-lg w-full md:w-[80%] mx-auto dark:text-black-400">
                Foster a culture of ownership through regular check-ins, transparent progress tracking, and peer accountability.
              </p>
            </div>
            <div class="px-10">
              <img 
                src="@/assets/images/landing/formula/accountable.png" 
                alt="Hold Accountable" 
                class="w-full"
              />
            </div>
          </div>
        </div>

        <!-- Bottom Row - Keep Score -->
        <div class="bg-[#FFF7F3] rounded-3xl p-8 md:p-10 md:flex overflow-hidden h-[380px] md:h-full dark:bg-black-800">
          <div class="w-full md:w-1/2 md:p-12 md:pb-8 mx-auto text-center flex justify-center items-center">
            <div class="pb-8 md:pb-0">
              <h4 class="text-xl md:text-2xl font-bold text-gray-900 mb-6 dark:text-white">Keep Score</h4>
              <p class="text-gray-900 text-md md:text-lg w-full md:w-[80%] mx-auto dark:text-black-400">
                Foster a culture of ownership through regular check-ins, transparent progress tracking, and peer accountability.
              </p>
            </div>
          </div>
          <div class="w-full md:w-1/2 flex justify-end items-end relative">
            <img 
              src="@/assets/images/landing/formula/score.png" 
              alt="Keep Score" 
              class="w-full"
            />
          </div>
        </div>
      </div>

    </div>
  </section>
</template>