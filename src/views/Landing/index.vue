<template>
  <PerfectScrollbar class="h-full" id="main-content">
    <div class="min-h-screen">
      <!-- Header -->
      <header class="w-full bg-white rounded-b-2xl shadow-sm">
        <nav class="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <!-- Logo -->
          <div class="flex items-center space-x-2">
            <img src="@/assets/logo.png" alt="multiplai OKRx" class="h-10 w-auto" />
            <span class="font-bold text-xl text-gray-900">multiplai <span class="text-[#4F23E2]">OKRx</span></span>
          </div>
          <!-- Nav Links -->
          <div class="hidden md:flex items-center space-x-8">
            <a href="#platform" class="text-gray-700 hover:text-[#4F23E2] font-medium">Platform</a>
            <a href="#pricing" class="text-gray-700 hover:text-[#4F23E2] font-medium">Pricing</a>
            <a href="#contact" class="text-gray-700 hover:text-[#4F23E2] font-medium">Contact Us</a>
          </div>
          <!-- Buttons -->
          <div class="flex items-center space-x-4">
            <router-link to="/" class="border border-[#4F23E2] text-[#4F23E2] px-6 py-2 rounded-full font-semibold hover:bg-[#4F23E2] hover:text-white transition">Sign In</router-link>
            <router-link to="/signup" class="bg-[#4F23E2] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#3a1bb3] transition flex items-center space-x-2">
              <span>Sign Up</span>
              <font-awesome-icon :icon="['fas', 'arrow-right']" />
            </router-link>
          </div>
        </nav>
      </header>

      <!-- Main Content (block layout) -->
      <main>
        <!-- Hero Section -->
        <section class="relative min-h-[90vh] flex flex-col items-center justify-center py-16 px-6 overflow-hidden bg-[url('@/assets/images/hero-bg.png')] bg-no-repeat bg-cover">
          <!-- Content with higher z-index -->
          <div class="max-w-7xl w-full mx-auto relative z-10">
            <!-- Main Content -->
            <div class="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
              <!-- Left: Text -->
              <div class="flex-1 flex flex-col items-start justify-center text-left text-white">
                <h1 class="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                  Transform Your Organization<br />
                  and become <span class="text-white">World-Class</span> in<br />
                  Employee Engagement
                </h1>
                <p class="text-lg md:text-xl mb-8 text-white/90">
                  If you believe engagement and morale is the foundation for results delivery, then we have developed a framework as your doorway to extreme results.
                </p>
                <div class="flex flex-col sm:flex-row items-center gap-4 mb-10">
                  <router-link to="/signup" class="bg-white text-[#4F23E2] font-bold px-8 py-3 rounded-full shadow hover:bg-gray-100 transition">Sign up for FREE</router-link>
                  <button class="flex items-center text-white/90 font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition">
                    <font-awesome-icon :icon="['fas', 'circle-play']" class="text-2xl mr-2" />
                    Watch Demo Video
                  </button>
                </div>
              </div>
              <!-- Right: Image/Video Mockup -->
              <div class="flex-1 flex justify-center items-center">
                <div class="relative bg-white rounded-3xl shadow-xl p-6 w-[370px] md:w-[420px] flex items-center justify-center">
                  <div class="absolute -top-6 left-6 bg-[#F43F5E] text-white text-xs px-3 py-1 rounded-full shadow">OKRx Scoreboards</div>
                  <div class="absolute top-6 right-6 bg-[#22D3EE] text-white text-xs px-3 py-1 rounded-full shadow">AI Coach</div>
                  <div class="absolute bottom-6 left-6 bg-[#FACC15] text-white text-xs px-3 py-1 rounded-full shadow">1:1 Meetings</div>
                  <div class="absolute bottom-6 right-6 bg-white text-[#4F23E2] text-xs px-3 py-1 rounded-full shadow flex items-center">
                    <font-awesome-icon :icon="['fas', 'bolt']" class="mr-1" /> 15 Power Moves
                  </div>
                  <img src="https://placehold.co/350x220" alt="Demo" class="rounded-xl w-full h-auto" />
                  <button class="absolute inset-0 flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'circle-play']" class="text-5xl text-white/90 bg-black/40 rounded-full p-2" />
                  </button>
                </div>
              </div>
            </div>
            <!-- Company Logos -->
            <div class="flex flex-col items-center">
              <h3 class="text-white text-lg font-semibold mb-4">Delivering Results with high performing teams at</h3>
              <div class="flex flex-wrap justify-center items-center gap-8">
                <img src="https://placehold.co/120x40?text=goteam" alt="goteam" class="h-10" />
                <img src="https://placehold.co/120x40?text=simplerent" alt="simplerent" class="h-10" />
                <img src="https://placehold.co/120x40?text=ceo+coaching" alt="ceo coaching" class="h-10" />
                <img src="https://placehold.co/120x40?text=multiplier" alt="multiplier" class="h-10" />
              </div>
            </div>
          </div>
        </section>

        <!-- The Challenge Section -->
        <section class="w-full bg-white py-24 flex flex-col items-center">
          <div class="max-w-4xl w-full mx-auto text-center mb-12">
            <div class="uppercase text-gray-500 tracking-widest text-sm mb-2">The Challenge</div>
            <h2 class="text-3xl md:text-5xl font-extrabold text-[#232B45]">Everyone Deserves Like They Are Winning</h2>
          </div>
          <div class="max-w-5xl w-full bg-[#E7EAFE] rounded-3xl flex flex-col md:flex-row items-center p-8 md:p-12 gap-8 shadow">
            <!-- Left: Text -->
            <div class="flex-1 text-left">
              <h3 class="text-2xl font-bold text-[#232B45] mb-4">Does your organization suffer low engagement & morale?</h3>
              <p class="text-[#232B45] mb-6">In today's fast-paced workplace, maintaining high employee engagement and morale is crucial for productivity and retention.</p>
              <div class="flex items-end mb-2">
                <span class="text-3xl md:text-4xl font-extrabold text-[#232B45] mr-2">Only 23%</span>
                <span class="text-[#232B45] mb-1">of employees are actively engaged at work</span>
              </div>
              <div class="flex space-x-2 mt-6">
                <button class="w-8 h-8 flex items-center justify-center rounded-full bg-white text-[#4F23E2] border border-[#E7EAFE] shadow hover:bg-[#edeaff] transition">
                  <font-awesome-icon :icon="['fas', 'chevron-left']" />
                </button>
                <button class="w-8 h-8 flex items-center justify-center rounded-full bg-[#4F23E2] text-white shadow hover:bg-[#3a1bb3] transition">
                  <font-awesome-icon :icon="['fas', 'chevron-right']" />
                </button>
              </div>
            </div>
            <!-- Right: Image -->
            <div class="flex-1 flex justify-center items-center">
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=400&h=300&q=80" alt="Stressed Employee" class="rounded-2xl object-cover w-full max-w-xs h-60" />
            </div>
          </div>
        </section>

        <!-- R.E.M Framework Section -->
        <section class="rem-framework bg-white py-16">
          <div class="max-w-7xl w-full mx-auto">
            <h2 class="text-4xl font-bold text-center mb-8">Results Engagement & Morale (R.E.M) Framework</h2>
            <p class="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
              Our comprehensive framework designed to enhance organizational performance through strategic alignment and employee engagement.
            </p>
            
            <div class="flex flex-col md:flex-row gap-20">
              <!-- Interactive Butterfly Diagram -->
              <div class="w-full md:w-1/2">
                <div class="relative aspect-square">
                  <!-- Center Rectangle -->
                  <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40%] h-[45%] bg-[#4F23E2] rounded-2xl flex flex-col items-center justify-center text-center z-20">
                    <h3 class="text-white text-xl font-bold leading-tight">Career Mastery<br />&<br />Results Delivery</h3>
                  </div>
                  
                  <!-- Circular Sections -->
                  <button 
                    @click="setActiveSection('impact')"
                    class="absolute top-3 left-[12px] w-[55%] h-[55%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('impact'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('impact') }"
                  >

                    <button 
                    @click="setActiveSection('impact')"
                    class="absolute bottom-[5rem] right-[5.1rem] w-[50%] h-[50%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('impact'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('impact') }"
                    >
                    </button>
                  </button>
                  
                  <button 
                    @click="setActiveSection('game')"
                    class="absolute top-3 right-[12px] w-[55%] h-[55%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('game'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('game') }"
                  >

                    <button 
                    @click="setActiveSection('game')"
                    class="absolute bottom-[5rem] right-[5.1rem] w-[50%] h-[50%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('game'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('game') }"
                    >
                  
                    </button>
                  </button>
                  






                  <!-- Circular Sections -->
                  <button 
                    @click="setActiveSection('heard')"
                    class="absolute bottom-[10px] left-[12px] w-[55%] h-[55%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('heard'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('heard') }"
                  >

                    <button 
                    @click="setActiveSection('heard')"
                    class="absolute bottom-[5.2rem] right-[5.1rem] w-[50%] h-[50%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('heard'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('heard') }"
                    >
                    </button>
                  </button>
                  
                  <button 
                    @click="setActiveSection('future')"
                    class="absolute bottom-[10px] right-[12px] w-[55%] h-[55%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('future'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('future') }"
                  >

                    <button 
                    @click="setActiveSection('future')"
                    class="absolute bottom-[5.2rem] right-[5.1rem] w-[50%] h-[50%] rounded-full border-2 border-[#4F23E2] transition-all duration-300 overflow-hidden group"
                    :class="{ 'bg-[#4F23E2]/10': isActive('future'), 'bg-transparent hover:bg-[#4F23E2]/5': !isActive('future') }"
                    >
                  
                    </button>
                  </button>
                  
                </div>
              </div>
              
              <!-- Description Area -->
              <div class="w-full md:w-1/2">
                <div class="relative pl-8">
                  <!-- Continuous vertical line -->
                  <div class="absolute left-0 top-0 bottom-0 w-[2px] bg-gray-200"></div>
                  
                  <!-- Sections -->
                  <div class="divide-y divide-transparent">
                    <!-- Delivering Impact -->
                    <div 
                      class="relative cursor-pointer group h-[140px] flex flex-col justify-center"
                      @click="setActiveSection('impact')"
                    >
                      <!-- Active indicator -->
                      <div 
                        class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                        :class="{ 'bg-[#4F23E2]': isActive('impact') }"
                      ></div>
                      <h3 class="text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2]': isActive('impact'), 'text-gray-800': !isActive('impact') }">Delivering Impact</h3>
                      <p class="text-gray-600 line-clamp-2">Having a meaningful influence in the role, achieving results that matter and creating value through the work delivered.</p>
                    </div>

                    <!-- Winnable Game -->
                    <div 
                      class="relative cursor-pointer group h-[140px] flex flex-col justify-center"
                      @click="setActiveSection('game')"
                    >
                      <!-- Active indicator -->
                      <div 
                        class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                        :class="{ 'bg-[#4F23E2]': isActive('game') }"
                      ></div>
                      <h3 class="text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2]': isActive('game'), 'text-gray-800': !isActive('game') }">Winnable Game</h3>
                      <p class="text-gray-600 line-clamp-2">Focuses on playing with strengths, setting achievable goals, and working within an environment or strategy that positions the organization for success.</p>
                    </div>

                    <!-- Be Seen & Feel Heard -->
                    <div 
                      class="relative cursor-pointer group h-[140px] flex flex-col justify-center"
                      @click="setActiveSection('heard')"
                    >
                      <!-- Active indicator -->
                      <div 
                        class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                        :class="{ 'bg-[#4F23E2]': isActive('heard') }"
                      ></div>
                      <h3 class="text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2]': isActive('heard'), 'text-gray-800': !isActive('heard') }">Be Seen & Feel Heard</h3>
                      <p class="text-gray-600 line-clamp-2">Emphasizes visibility and communication, ensuring that contributions are recognized and effective engaging with others in professional environment.</p>
                    </div>

                    <!-- Designed Future -->
                    <div 
                      class="relative cursor-pointer group h-[140px] flex flex-col justify-center"
                      @click="setActiveSection('future')"
                    >
                      <!-- Active indicator -->
                      <div 
                        class="absolute -left-8 top-0 h-full w-[2px] transition-colors duration-300"
                        :class="{ 'bg-[#4F23E2]': isActive('future') }"
                      ></div>
                      <h3 class="text-2xl font-bold mb-3" :class="{ 'text-[#4F23E2]': isActive('future'), 'text-gray-800': !isActive('future') }">Designed Future</h3>
                      <p class="text-gray-600 line-clamp-2">Relates to having a clear vision and plan for your future, intentionally shaping career paths and setting long-term goals that guide decisions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Features Section -->
        <section class="w-full bg-white py-24">
          <div class="max-w-7xl mx-auto px-6">

            <div class="text-center max-w-4xl mx-auto">
              <p class="text-gray-600 text-lg mb-4">WE BUILT THE PLATFORM</p>
              <h2 class="text-4xl md:text-6xl font-bold text-[#232B45] mb-8">Become the Productivity Machine</h2>
              <p class="text-xl text-gray-700 leading-relaxed">
                Our AI-powered platform transforms individuals and the organizations into stewards
                of high performance, data driven, decision making, and meaningful work.
              </p>
            </div>
              



            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <!-- Scoreboards & Daily Huddles -->
              <div class="bg-purple-50 p-8 rounded-2xl cursor-pointer group transition-all hover:shadow-lg">
                <div class="w-12 h-12 bg-purple-100 rounded-xl mb-6 flex items-center justify-center">
                  <div class="w-6 h-6 bg-purple-500 rounded-lg"></div>
                </div>
                <h3 class="text-xl font-semibold text-purple-600 mb-3">Scoreboards & Daily Huddles</h3>
                <p class="text-gray-600">Every day strategic activity to sync up on their work</p>
              </div>

              <!-- 1:1 Meeting -->
              <div class="bg-orange-50 p-8 rounded-2xl cursor-pointer group transition-all hover:shadow-lg">
                <div class="w-12 h-12 bg-orange-100 rounded-xl mb-6 flex items-center justify-center">
                  <div class="w-6 h-6 bg-orange-500 rounded-lg"></div>
                </div>
                <h3 class="text-xl font-semibold text-orange-600 mb-3">1:1 Meeting</h3>
                <p class="text-gray-600">A dedicated time for a leader and team member</p>
              </div>

              <!-- WIN:WIN Agreements -->
              <div class="bg-yellow-50 p-8 rounded-2xl cursor-pointer group transition-all hover:shadow-lg">
                <div class="w-12 h-12 bg-yellow-100 rounded-xl mb-6 flex items-center justify-center">
                  <div class="w-6 h-6 bg-yellow-500 rounded-lg"></div>
                </div>
                <h3 class="text-xl font-semibold text-yellow-600 mb-3">WIN:WIN Agreements</h3>
                <p class="text-gray-600">Evaluate employees performance and productivity</p>
              </div>

              <!-- Retrospectives -->
              <div class="bg-blue-50 p-8 rounded-2xl cursor-pointer group transition-all hover:shadow-lg">
                <div class="w-12 h-12 bg-blue-100 rounded-xl mb-6 flex items-center justify-center">
                  <div class="w-6 h-6 bg-blue-500 rounded-lg"></div>
                </div>
                <h3 class="text-xl font-semibold text-blue-600 mb-3">Retrospectives</h3>
                <p class="text-gray-600">Think about improving future performance</p>
              </div>

              <!-- Goal Canvas -->
              <div class="bg-indigo-50 p-8 rounded-2xl cursor-pointer group transition-all hover:shadow-lg">
                <div class="w-12 h-12 bg-indigo-100 rounded-xl mb-6 flex items-center justify-center">
                  <div class="w-6 h-6 bg-indigo-500 rounded-lg"></div>
                </div>
                <h3 class="text-xl font-semibold text-indigo-600 mb-3">Goal Canvas</h3>
                <p class="text-gray-600">Spend time on work that actually drives results</p>
              </div>

              <!-- Reports Out -->
              <div class="bg-green-50 p-8 rounded-2xl cursor-pointer group transition-all hover:shadow-lg">
                <div class="w-12 h-12 bg-green-100 rounded-xl mb-6 flex items-center justify-center">
                  <div class="w-6 h-6 bg-green-500 rounded-lg"></div>
                </div>
                <h3 class="text-xl font-semibold text-green-600 mb-3">Reports Out</h3>
                <p class="text-gray-600">Consideration and often with revisions of objectives</p>
              </div>
            </div>
          </div>
        </section>

      </main>
      <footer class="py-8 text-center text-white/70">
        <p>&copy; 2024 multiplai OKRx. All rights reserved.</p>
      </footer>
    </div>
  </PerfectScrollbar>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'LandingPage',
  setup() {
    const activeSection = ref(null)
    
    const setActiveSection = (section) => {
      activeSection.value = section
    }

    const isActive = (section) => {
      return activeSection.value === section
    }

    return {
      activeSection,
      setActiveSection,
      isActive
    }
  }
}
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

/* SVG Text Styles */
svg text {
  font-size: 4px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

svg path {
  stroke: transparent;
}

/* Adjust circle sizes and positions */
.butterfly-circle {
  width: 180px;
  height: 180px;
}

/* Center content vertically */
.butterfly-container {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style> 