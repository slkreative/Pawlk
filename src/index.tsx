import { Hono } from 'hono'
import { renderer } from './renderer'
import { walkers, services, testimonials } from './data'

const app = new Hono()
app.use(renderer)

// ─── Navbar Component ─────────────────────────────────────────────────────────
const Navbar = () => (
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <a href="/" class="flex items-center gap-2 font-black text-2xl text-orange-500">
          <span class="text-3xl">🐾</span>
          <span>Pawlk</span>
        </a>
        <div class="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <a href="/walkers" class="hover:text-orange-500 transition-colors">Find Walkers</a>
          <a href="/services" class="hover:text-orange-500 transition-colors">Services</a>
          <a href="/become-walker" class="hover:text-orange-500 transition-colors">Become a Walker</a>
        </div>
        <div class="flex items-center gap-3">
          <a href="/cart" class="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
            <i class="fas fa-shopping-bag text-xl"></i>
            <span id="cart-count" class="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hidden">0</span>
          </a>
          <a href="/login" class="hidden md:inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:border-orange-500 hover:text-orange-500 transition-all">
            <i class="fas fa-user"></i> Log in
          </a>
          <a href="/signup" class="hidden md:inline-flex bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-all shadow-md">
            Sign up
          </a>
          <button id="mobile-menu-btn" class="md:hidden p-2 text-gray-600 hover:text-orange-500">
            <i class="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </div>
    {/* Mobile Menu */}
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
      <a href="/walkers" class="block text-gray-700 font-medium hover:text-orange-500">Find Walkers</a>
      <a href="/services" class="block text-gray-700 font-medium hover:text-orange-500">Services</a>
      <a href="/become-walker" class="block text-gray-700 font-medium hover:text-orange-500">Become a Walker</a>
      <div class="flex gap-3 pt-2">
        <a href="/login" class="flex-1 text-center border border-gray-300 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">Log in</a>
        <a href="/signup" class="flex-1 text-center bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Sign up</a>
      </div>
    </div>
  </nav>
)

const Footer = () => (
  <footer class="bg-gray-900 text-gray-300 pt-16 pb-8 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div>
          <a href="/" class="flex items-center gap-2 font-black text-2xl text-orange-400 mb-4">
            <span class="text-3xl">🐾</span><span>Pawlk</span>
          </a>
          <p class="text-sm text-gray-400 leading-relaxed">Find trusted, vetted dog walkers near you. Book in minutes, track in real time.</p>
          <div class="flex gap-4 mt-5">
            {['facebook-f','twitter','instagram','tiktok'].map(s => (
              <a key={s} href="#" class="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition-colors">
                <i class={`fab fa-${s} text-sm`}></i>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 class="font-bold text-white mb-4">Dog Owners</h4>
          <ul class="space-y-2 text-sm">
            {['Find a Walker','How it Works','Safety Promise','Dog Walking','Pet Sitting'].map(l => (
              <li key={l}><a href="#" class="hover:text-orange-400 transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-white mb-4">Dog Walkers</h4>
          <ul class="space-y-2 text-sm">
            {['Become a Walker','Walker Resources','Insurance & Safety','Earnings Calculator','Walker Academy'].map(l => (
              <li key={l}><a href="#" class="hover:text-orange-400 transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-white mb-4">Support</h4>
          <ul class="space-y-2 text-sm">
            {['Help Centre','Contact Us','Terms of Service','Privacy Policy','Cookie Policy'].map(l => (
              <li key={l}><a href="#" class="hover:text-orange-400 transition-colors">{l}</a></li>
            ))}
          </ul>
          <div class="mt-6">
            <p class="text-xs text-gray-500 mb-3">Download the app</p>
            <div class="flex flex-col gap-2">
              <a href="#" class="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 rounded-lg px-3 py-2 transition-colors">
                <i class="fab fa-apple text-xl"></i><div><p class="text-xs text-gray-400">Download on the</p><p class="text-sm font-semibold text-white">App Store</p></div>
              </a>
              <a href="#" class="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 rounded-lg px-3 py-2 transition-colors">
                <i class="fab fa-google-play text-xl text-green-400"></i><div><p class="text-xs text-gray-400">Get it on</p><p class="text-sm font-semibold text-white">Google Play</p></div>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm text-gray-500">© 2026 Pawlk Ltd. All rights reserved.</p>
        <div class="flex items-center gap-2 text-sm text-gray-500">
          <i class="fas fa-lock text-green-400"></i>
          <span>All walkers are background-checked & insured</span>
        </div>
      </div>
    </div>
  </footer>
)

// ─── Star Rating Component ────────────────────────────────────────────────────
const Stars = ({ rating, size = 'sm' }: { rating: number; size?: string }) => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const sizeClass = size === 'lg' ? 'text-lg' : 'text-sm'
  return (
    <span class={`${sizeClass} text-yellow-400`}>
      {Array.from({length: 5}, (_, i) => {
        if (i < full) return <i key={i} class="fas fa-star"></i>
        if (i === full && half) return <i key={i} class="fas fa-star-half-alt"></i>
        return <i key={i} class="far fa-star"></i>
      })}
    </span>
  )
}

// ─── Walker Card Component ────────────────────────────────────────────────────
const WalkerCard = ({ walker }: { walker: typeof walkers[0] }) => (
  <a href={`/walker/${walker.id}`} class="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-200 hover:-translate-y-1">
    <div class="relative h-48 bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center overflow-hidden">
      <img src={walker.gallery[0]} alt={walker.name} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      {walker.badge && (
        <span class="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
          {walker.badge === 'Top Rated' ? '⭐ ' : walker.badge === 'Certified Trainer' ? '🎓 ' : walker.badge === 'Vet Nurse' ? '🏥 ' : '🐾 '}{walker.badge}
        </span>
      )}
      {walker.verified && (
        <span class="absolute top-3 right-3 bg-white text-green-600 text-xs font-bold px-2 py-1 rounded-full shadow flex items-center gap-1">
          <i class="fas fa-check-circle"></i> Verified
        </span>
      )}
    </div>
    <div class="p-5">
      <div class="flex items-start gap-3 mb-3">
        <img src={walker.avatar} alt={walker.name} class="w-12 h-12 rounded-full border-2 border-orange-200 bg-orange-50" />
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-gray-900 text-lg leading-tight">{walker.name}</h3>
          <p class="text-gray-500 text-sm flex items-center gap-1"><i class="fas fa-map-marker-alt text-orange-400"></i>{walker.location}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 mb-3">
        <Stars rating={walker.rating} />
        <span class="font-bold text-gray-800">{walker.rating}</span>
        <span class="text-gray-400 text-sm">({walker.reviews})</span>
        <span class="text-gray-300">·</span>
        <span class="text-gray-500 text-sm"><i class="fas fa-route mr-1 text-orange-300"></i>{walker.distance}</span>
      </div>
      <div class="flex flex-wrap gap-1 mb-4">
        {walker.services.slice(0, 3).map(s => (
          <span key={s} class="bg-orange-50 text-orange-700 text-xs px-2 py-1 rounded-full font-medium">{s}</span>
        ))}
        {walker.services.length > 3 && <span class="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">+{walker.services.length - 3}</span>}
      </div>
      <div class="flex items-center justify-between pt-3 border-t border-gray-100">
        <div>
          <span class="text-xs text-gray-400">From</span>
          <p class="text-xl font-black text-gray-900">£{walker.pricePerWalk}<span class="text-sm font-normal text-gray-400">/walk</span></p>
        </div>
        <span class="bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-orange-600 transition-colors">
          Book Now
        </span>
      </div>
    </div>
  </a>
)

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
app.get('/', (c) => {
  const topWalkers = walkers.slice(0, 4)
  return c.render(
    <>
      <Navbar />
      {/* Hero */}
      <section class="relative pt-16 bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400 overflow-hidden min-h-screen flex items-center">
        <div class="absolute inset-0 opacity-10" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"></div>
        <div class="absolute top-20 right-0 w-1/2 h-full hidden lg:block">
          <div class="relative w-full h-full">
            <div class="absolute top-10 right-10 w-80 h-80 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=600&fit=crop" alt="Happy dogs" class="w-full h-full object-cover" />
            </div>
            <div class="absolute top-48 right-64 w-52 h-52 rounded-2xl overflow-hidden shadow-xl -rotate-6 hover:rotate-0 transition-transform duration-500">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop" alt="Dog walking" class="w-full h-full object-cover" />
            </div>
            <div class="absolute top-5 right-80 w-36 h-36 rounded-2xl overflow-hidden shadow-lg rotate-12 hover:rotate-0 transition-transform duration-500">
              <img src="https://images.unsplash.com/photo-1534361960057-19f4434c0b4e?w=300&h=300&fit=crop" alt="Dog" class="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-white/30">
              <span class="flex w-2 h-2 rounded-full bg-green-300 animate-pulse"></span>
              500+ verified walkers available now
            </div>
            <h1 class="text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
              Your dog<br />deserves the<br /><span class="text-yellow-200">best walks.</span>
            </h1>
            <p class="text-xl text-orange-50 mb-10 leading-relaxed max-w-lg">
              Find trusted, background-checked dog walkers near you. Book in minutes, track in real time, and keep your pup happy. 🐶
            </p>
            {/* Search Bar */}
            <div class="bg-white rounded-2xl shadow-2xl p-4 flex flex-col sm:flex-row gap-3">
              <div class="flex-1 flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3">
                <i class="fas fa-map-marker-alt text-orange-500 text-lg"></i>
                <input type="text" placeholder="Enter your postcode or area..." class="flex-1 outline-none text-gray-700 text-sm font-medium placeholder-gray-400" id="search-location" />
              </div>
              <div class="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 sm:w-40">
                <i class="fas fa-paw text-orange-500"></i>
                <select class="flex-1 outline-none text-gray-700 text-sm font-medium bg-transparent">
                  <option>Any Service</option>
                  <option>Dog Walking</option>
                  <option>Pet Sitting</option>
                  <option>Boarding</option>
                  <option>Daycare</option>
                </select>
              </div>
              <a href="/walkers" class="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg">
                <i class="fas fa-search"></i> Find Walkers
              </a>
            </div>
            <div class="flex flex-wrap gap-4 mt-6">
              {['🔒 Background Checked', '⭐ 4.9 Avg Rating', '🛡️ Insured & Safe', '📍 GPS Tracking'].map(badge => (
                <span key={badge} class="text-white/90 text-sm font-medium flex items-center gap-1">{badge}</span>
              ))}
            </div>
          </div>
        </div>
        <div class="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 0C480 0 240 80 0 40L0 80Z" fill="#F9FAFB"/>
          </svg>
        </div>
      </section>

      {/* Trust Stats */}
      <section class="bg-gray-50 py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '🐾', value: '500+', label: 'Verified Walkers' },
              { icon: '⭐', value: '4.9/5', label: 'Average Rating' },
              { icon: '🦮', value: '50K+', label: 'Walks Completed' },
              { icon: '😊', value: '98%', label: 'Happy Dog Owners' },
            ].map(stat => (
              <div key={stat.label} class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div class="text-4xl mb-2">{stat.icon}</div>
                <div class="text-3xl font-black text-gray-900">{stat.value}</div>
                <div class="text-gray-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section class="py-20 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-14">
            <span class="text-orange-500 font-bold text-sm uppercase tracking-widest">Our Services</span>
            <h2 class="text-4xl font-black text-gray-900 mt-2">Everything your dog needs</h2>
            <p class="text-gray-500 mt-3 text-lg max-w-xl mx-auto">From daily walks to overnight boarding – find the right service for your pup.</p>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
            {services.map(service => (
              <a key={service.id} href={`/walkers?service=${service.id}`} class="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 hover:border-orange-200">
                <div class="text-4xl mb-4">{service.icon}</div>
                <h3 class="font-bold text-gray-900 text-lg mb-2">{service.name}</h3>
                <p class="text-gray-500 text-sm mb-3">{service.description}</p>
                <p class="text-orange-500 font-bold text-sm">From £{service.from}/session <i class="fas fa-arrow-right text-xs"></i></p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Walkers */}
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-end justify-between mb-12">
            <div>
              <span class="text-orange-500 font-bold text-sm uppercase tracking-widest">Top Walkers</span>
              <h2 class="text-4xl font-black text-gray-900 mt-2">Trusted in your area</h2>
            </div>
            <a href="/walkers" class="hidden md:flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600">
              View all walkers <i class="fas fa-arrow-right"></i>
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topWalkers.map(w => <WalkerCard key={w.id} walker={w} />)}
          </div>
          <div class="text-center mt-8 md:hidden">
            <a href="/walkers" class="inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors">
              View all walkers <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section class="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <span class="text-orange-500 font-bold text-sm uppercase tracking-widest">How It Works</span>
            <h2 class="text-4xl font-black text-gray-900 mt-2">Book a walk in 3 easy steps</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: 'fa-search', title: 'Search nearby walkers', desc: 'Enter your location and choose the service you need. Browse profiles, reviews, and prices.' },
              { step: '02', icon: 'fa-calendar-check', title: 'Book instantly', desc: 'Pick a date and time, select your dog, confirm the booking. Secure payment in seconds.' },
              { step: '03', icon: 'fa-map-marked-alt', title: 'Track in real time', desc: 'Your walker picks up your dog. Track the walk live on the map and receive photo updates!' },
            ].map((s, i) => (
              <div key={i} class="relative bg-white rounded-3xl p-8 shadow-lg text-center">
                <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white font-black text-lg w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
                  {s.step}
                </div>
                <div class="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5 mt-3">
                  <i class={`fas ${s.icon} text-2xl text-orange-500`}></i>
                </div>
                <h3 class="font-bold text-xl text-gray-900 mb-3">{s.title}</h3>
                <p class="text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-14">
            <span class="text-orange-500 font-bold text-sm uppercase tracking-widest">Reviews</span>
            <h2 class="text-4xl font-black text-gray-900 mt-2">Happy dogs, happy owners</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} class="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:shadow-lg transition-shadow">
                <div class="flex mb-4">
                  {Array.from({length: 5}).map((_, j) => <i key={j} class="fas fa-star text-yellow-400"></i>)}
                </div>
                <p class="text-gray-700 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div class="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} class="w-12 h-12 rounded-full bg-orange-100" />
                  <div>
                    <p class="font-bold text-gray-900">{t.name}</p>
                    <p class="text-gray-400 text-sm"><i class="fas fa-map-marker-alt mr-1"></i>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section class="py-20 bg-gray-900">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div class="text-6xl mb-6">🐾</div>
          <h2 class="text-4xl md:text-5xl font-black text-white mb-6">Ready to find your dog's perfect walker?</h2>
          <p class="text-gray-400 text-xl mb-10">Join 25,000+ dog owners who trust Pawlk every day.</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/walkers" class="bg-orange-500 text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-orange-600 transition-all shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1">
              <i class="fas fa-search mr-2"></i>Find a Walker
            </a>
            <a href="/become-walker" class="border-2 border-white/20 text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-white/10 transition-all">
              <i class="fas fa-paw mr-2"></i>Become a Walker
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <script dangerouslySetInnerHTML={{__html: `
        // Mobile menu
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        // Cart count from localStorage
        function updateCartCount() {
          const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          const count = cart.length;
          const badge = document.getElementById('cart-count');
          if (count > 0) { badge.textContent = count; badge.classList.remove('hidden'); }
          else { badge.classList.add('hidden'); }
        }
        updateCartCount();
      `}} />
    </>,
    { title: 'Pawlk – Find Trusted Dog Walkers Near You' }
  )
})

// ─── WALKERS LISTING PAGE ─────────────────────────────────────────────────────
app.get('/walkers', (c) => {
  const serviceFilter = c.req.query('service') || ''
  const sortBy = c.req.query('sort') || 'rating'

  let filtered = [...walkers]
  if (serviceFilter) {
    const serviceMap: Record<string, string> = {
      walking: 'Dog Walking', sitting: 'Pet Sitting', boarding: 'Dog Boarding',
      daycare: 'Doggy Daycare', training: 'Dog Training', dropin: 'Drop-in Visits'
    }
    const serviceName = serviceMap[serviceFilter]
    if (serviceName) filtered = filtered.filter(w => w.services.includes(serviceName))
  }
  if (sortBy === 'price') filtered.sort((a, b) => a.pricePerWalk - b.pricePerWalk)
  else if (sortBy === 'distance') filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
  else filtered.sort((a, b) => b.rating - a.rating)

  return c.render(
    <>
      <Navbar />
      <div class="pt-16 bg-gray-50 min-h-screen">
        {/* Search Header */}
        <div class="bg-white shadow-sm sticky top-16 z-40">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div class="flex flex-col sm:flex-row items-center gap-3">
              <div class="flex-1 flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
                <i class="fas fa-map-marker-alt text-orange-500"></i>
                <input type="text" placeholder="Your location..." class="flex-1 outline-none bg-transparent text-sm text-gray-700 placeholder-gray-400" value="London, UK" />
              </div>
              <div class="flex gap-2 flex-wrap">
                {[['rating', 'Top Rated'], ['price', 'Lowest Price'], ['distance', 'Nearest']].map(([val, lbl]) => (
                  <a key={val} href={`/walkers?sort=${val}${serviceFilter ? '&service=' + serviceFilter : ''}`}
                    class={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${sortBy === val ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'}`}>
                    {lbl}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside class="w-full lg:w-64 flex-shrink-0">
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-36">
                <h3 class="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
                  <i class="fas fa-sliders-h text-orange-500"></i> Filters
                </h3>
                {/* Service Filter */}
                <div class="mb-6">
                  <p class="font-semibold text-gray-700 text-sm mb-3">Service Type</p>
                  <div class="space-y-2">
                    <a href="/walkers" class={`flex items-center gap-2 text-sm p-2 rounded-lg ${!serviceFilter ? 'bg-orange-50 text-orange-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                      All Services
                    </a>
                    {services.map(s => (
                      <a key={s.id} href={`/walkers?service=${s.id}`} class={`flex items-center gap-2 text-sm p-2 rounded-lg ${serviceFilter === s.id ? 'bg-orange-50 text-orange-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <span>{s.icon}</span> {s.name}
                      </a>
                    ))}
                  </div>
                </div>
                {/* Price Filter */}
                <div class="mb-6">
                  <p class="font-semibold text-gray-700 text-sm mb-3">Price per Walk</p>
                  <div class="space-y-2">
                    {['Under £10', '£10 – £15', '£15 – £20', '£20+'].map(p => (
                      <label key={p} class="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-orange-500">
                        <input type="checkbox" class="accent-orange-500" /> {p}
                      </label>
                    ))}
                  </div>
                </div>
                {/* Dog Size */}
                <div class="mb-6">
                  <p class="font-semibold text-gray-700 text-sm mb-3">Dog Size</p>
                  <div class="flex flex-wrap gap-2">
                    {['Small', 'Medium', 'Large', 'Extra Large'].map(size => (
                      <button key={size} class="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-orange-400 hover:text-orange-500 transition-colors">{size}</button>
                    ))}
                  </div>
                </div>
                {/* Verification */}
                <div>
                  <p class="font-semibold text-gray-700 text-sm mb-3">Trust & Safety</p>
                  <div class="space-y-2">
                    <label class="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input type="checkbox" class="accent-orange-500" /> ✅ Verified only
                    </label>
                    <label class="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input type="checkbox" class="accent-orange-500" /> ⭐ 4.5+ rating
                    </label>
                    <label class="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input type="checkbox" class="accent-orange-500" /> 🎓 Certified trainer
                    </label>
                  </div>
                </div>
              </div>
            </aside>

            {/* Results */}
            <div class="flex-1">
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-xl font-bold text-gray-900">
                  <span class="text-orange-500">{filtered.length}</span> walkers found
                  {serviceFilter && <span class="text-gray-500 font-normal ml-2">for {services.find(s => s.id === serviceFilter)?.name}</span>}
                </h2>
              </div>
              {filtered.length === 0 ? (
                <div class="text-center py-20 bg-white rounded-2xl">
                  <div class="text-6xl mb-4">🐾</div>
                  <h3 class="text-xl font-bold text-gray-700 mb-2">No walkers found</h3>
                  <p class="text-gray-400 mb-6">Try adjusting your filters or location.</p>
                  <a href="/walkers" class="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600">Clear Filters</a>
                </div>
              ) : (
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map(w => <WalkerCard key={w.id} walker={w} />)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <script dangerouslySetInnerHTML={{__html: `
        function updateCartCount() {
          const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          const badge = document.getElementById('cart-count');
          if (cart.length > 0) { badge.textContent = cart.length; badge.classList.remove('hidden'); }
        }
        updateCartCount();
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.toggle('hidden');
        });
      `}} />
    </>,
    { title: 'Find Dog Walkers Near You – Pawlk' }
  )
})

// ─── WALKER PROFILE PAGE ──────────────────────────────────────────────────────
app.get('/walker/:id', (c) => {
  const id = c.req.param('id')
  const walker = walkers.find(w => w.id === id)
  if (!walker) return c.redirect('/walkers')

  const similar = walkers.filter(w => w.id !== id).slice(0, 3)

  return c.render(
    <>
      <Navbar />
      <div class="pt-16 bg-gray-50 min-h-screen">
        {/* Gallery Header */}
        <div class="bg-gray-900 relative h-72 overflow-hidden">
          <div class="grid grid-cols-3 h-full gap-1">
            {walker.gallery.slice(0, 3).map((img, i) => (
              <div key={i} class={`relative overflow-hidden ${i === 0 ? 'col-span-2' : ''}`}>
                <img src={img} alt="Gallery" class="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity hover:scale-105 duration-300" />
              </div>
            ))}
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
          <div class="absolute bottom-4 right-4">
            <button class="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-colors">
              <i class="fas fa-images mr-2"></i>View all photos
            </button>
          </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex flex-col lg:flex-row gap-8">
            {/* Main Info */}
            <div class="flex-1">
              {/* Profile Header */}
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <div class="flex flex-col sm:flex-row items-start gap-5">
                  <div class="relative">
                    <img src={walker.avatar} alt={walker.name} class="w-24 h-24 rounded-2xl border-4 border-orange-100 bg-orange-50" />
                    {walker.verified && (
                      <span class="absolute -bottom-2 -right-2 bg-green-500 text-white w-7 h-7 rounded-full flex items-center justify-center shadow-lg text-xs">
                        <i class="fas fa-check"></i>
                      </span>
                    )}
                  </div>
                  <div class="flex-1">
                    <div class="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h1 class="text-3xl font-black text-gray-900">{walker.name}</h1>
                        <p class="text-gray-500 flex items-center gap-2 mt-1">
                          <i class="fas fa-map-marker-alt text-orange-400"></i>{walker.location}
                          <span class="text-gray-300">·</span>
                          <i class="fas fa-route text-orange-300"></i>{walker.distance} away
                        </p>
                      </div>
                      {walker.badge && (
                        <span class="bg-orange-100 text-orange-700 font-bold px-4 py-2 rounded-full text-sm">
                          {walker.badge === 'Top Rated' ? '⭐ ' : walker.badge === 'Certified Trainer' ? '🎓 ' : walker.badge === 'Vet Nurse' ? '🏥 ' : '🐾 '}{walker.badge}
                        </span>
                      )}
                    </div>
                    <div class="flex flex-wrap items-center gap-4 mt-3">
                      <div class="flex items-center gap-2">
                        <Stars rating={walker.rating} size="lg" />
                        <span class="font-black text-xl text-gray-900">{walker.rating}</span>
                        <span class="text-gray-400">({walker.reviews} reviews)</span>
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                      <span class="flex items-center gap-1.5"><i class="fas fa-briefcase text-orange-400"></i>{walker.experience} experience</span>
                      <span class="flex items-center gap-1.5"><i class="fas fa-dog text-orange-400"></i>{walker.completedWalks.toLocaleString()} walks done</span>
                      <span class="flex items-center gap-1.5"><i class="fas fa-clock text-orange-400"></i>Responds {walker.responseTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* About */}
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4">About {walker.name.split(' ')[0]}</h2>
                <p class="text-gray-600 leading-relaxed">{walker.bio}</p>
              </div>

              {/* Services & Pricing */}
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4">Services & Pricing</h2>
                <div class="space-y-3">
                  {walker.services.map((service, i) => {
                    const serviceData = services.find(s => s.name === service)
                    const price = i === 0 ? walker.pricePerWalk : walker.pricePerHour + (i * 2)
                    return (
                      <div key={service} class="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-orange-50 transition-colors group">
                        <div class="flex items-center gap-3">
                          <span class="text-2xl">{serviceData?.icon || '🐾'}</span>
                          <div>
                            <p class="font-semibold text-gray-900">{service}</p>
                            <p class="text-gray-400 text-sm">{serviceData?.description || '30-60 min session'}</p>
                          </div>
                        </div>
                        <div class="text-right">
                          <p class="font-black text-xl text-gray-900">£{price}</p>
                          <p class="text-gray-400 text-xs">/session</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Dog Sizes */}
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h2 class="text-xl font-bold text-gray-900 mb-4">Accepted Dog Sizes</h2>
                <div class="flex flex-wrap gap-3">
                  {['Small', 'Medium', 'Large', 'Extra Large'].map(size => (
                    <div key={size} class={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 font-semibold text-sm ${walker.dogSizes.includes(size) ? 'border-green-400 bg-green-50 text-green-700' : 'border-gray-200 bg-gray-50 text-gray-400 opacity-60'}`}>
                      {walker.dogSizes.includes(size) ? <i class="fas fa-check-circle"></i> : <i class="fas fa-times-circle"></i>}
                      {size === 'Small' ? '🐩 ' : size === 'Medium' ? '🐕 ' : size === 'Large' ? '🦮 ' : '🐕‍🦺 '}{size}
                    </div>
                  ))}
                </div>
                <p class="text-gray-400 text-sm mt-4"><i class="fas fa-clock mr-2"></i>Availability: {walker.availability}</p>
              </div>

              {/* Reviews */}
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h2 class="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  Reviews <span class="bg-orange-100 text-orange-600 text-sm font-bold px-3 py-1 rounded-full">{walker.reviews} total</span>
                </h2>
                <div class="flex items-center gap-6 mb-8 p-5 bg-orange-50 rounded-2xl">
                  <div class="text-center">
                    <p class="text-6xl font-black text-gray-900">{walker.rating}</p>
                    <Stars rating={walker.rating} size="lg" />
                    <p class="text-gray-500 text-sm mt-1">out of 5</p>
                  </div>
                  <div class="flex-1">
                    {[5,4,3,2,1].map(star => (
                      <div key={star} class="flex items-center gap-2 mb-1">
                        <span class="text-xs w-4 text-gray-500">{star}</span>
                        <i class="fas fa-star text-yellow-400 text-xs"></i>
                        <div class="flex-1 bg-gray-200 rounded-full h-2">
                          <div class="bg-yellow-400 rounded-full h-2" style={`width: ${star === 5 ? 80 : star === 4 ? 15 : 5}%`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div class="space-y-6">
                  {walker.reviewsList.map(review => (
                    <div key={review.id} class="border-b border-gray-100 pb-6 last:border-0">
                      <div class="flex items-start gap-4">
                        <img src={review.avatar} alt={review.author} class="w-10 h-10 rounded-full bg-orange-100" />
                        <div class="flex-1">
                          <div class="flex items-center justify-between mb-1">
                            <p class="font-bold text-gray-900">{review.author}</p>
                            <span class="text-gray-400 text-sm">{review.date}</span>
                          </div>
                          <div class="flex items-center gap-2 mb-2">
                            <Stars rating={review.rating} />
                            <span class="text-gray-400 text-xs">· Walked {review.dogName}</span>
                          </div>
                          <p class="text-gray-600 leading-relaxed">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Similar Walkers */}
              <div class="mb-6">
                <h2 class="text-xl font-bold text-gray-900 mb-5">Similar walkers nearby</h2>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {similar.map(w => <WalkerCard key={w.id} walker={w} />)}
                </div>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div class="w-full lg:w-80 flex-shrink-0">
              <div class="sticky top-28">
                <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-4">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <p class="text-gray-400 text-sm">Starting from</p>
                      <p class="text-3xl font-black text-gray-900">£{walker.pricePerWalk}<span class="text-base font-normal text-gray-400">/walk</span></p>
                    </div>
                    <div class="text-right">
                      <div class="flex items-center gap-1 justify-end">
                        <i class="fas fa-star text-yellow-400"></i>
                        <span class="font-bold">{walker.rating}</span>
                      </div>
                      <p class="text-gray-400 text-xs">{walker.reviews} reviews</p>
                    </div>
                  </div>

                  <div class="space-y-3 mb-5">
                    {/* Service Select */}
                    <div>
                      <label class="text-sm font-semibold text-gray-700 mb-1.5 block">Service</label>
                      <select id="booking-service" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100">
                        {walker.services.map((s, i) => (
                          <option key={s} value={s}>
                            {s} – £{i === 0 ? walker.pricePerWalk : walker.pricePerHour + (i * 2)}
                          </option>
                        ))}
                      </select>
                    </div>
                    {/* Date */}
                    <div>
                      <label class="text-sm font-semibold text-gray-700 mb-1.5 block">Date</label>
                      <input type="date" id="booking-date" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                    </div>
                    {/* Time */}
                    <div>
                      <label class="text-sm font-semibold text-gray-700 mb-1.5 block">Time</label>
                      <select id="booking-time" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100">
                        {['07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'].map(t => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    {/* Dog Name */}
                    <div>
                      <label class="text-sm font-semibold text-gray-700 mb-1.5 block">Dog's Name</label>
                      <input type="text" id="booking-dog" placeholder="e.g. Max, Bella, Charlie..." class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                    </div>
                  </div>

                  <button onclick={`addToCart('${walker.id}', '${walker.name}', '${walker.avatar}')`}
                    class="w-full bg-orange-500 text-white font-bold py-3.5 rounded-xl hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-200 text-lg">
                    <i class="fas fa-shopping-bag mr-2"></i>Add to Cart
                  </button>
                  <div id="booking-success" class="hidden mt-3 bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl text-center">
                    <i class="fas fa-check-circle mr-2"></i>Added to cart! <a href="/cart" class="font-bold underline">View cart</a>
                  </div>

                  <div class="flex items-center justify-center gap-4 mt-5 pt-5 border-t border-gray-100">
                    <button class="flex items-center gap-2 text-gray-500 text-sm hover:text-orange-500 transition-colors">
                      <i class="far fa-heart"></i> Save
                    </button>
                    <span class="text-gray-200">|</span>
                    <button class="flex items-center gap-2 text-gray-500 text-sm hover:text-orange-500 transition-colors">
                      <i class="fas fa-share-alt"></i> Share
                    </button>
                    <span class="text-gray-200">|</span>
                    <button class="flex items-center gap-2 text-gray-500 text-sm hover:text-orange-500 transition-colors">
                      <i class="fas fa-flag"></i> Report
                    </button>
                  </div>
                </div>
                {/* Safety Card */}
                <div class="bg-green-50 rounded-2xl border border-green-200 p-5">
                  <h4 class="font-bold text-green-800 mb-3 flex items-center gap-2"><i class="fas fa-shield-alt"></i> Pawlk Safety Promise</h4>
                  <ul class="space-y-2 text-sm text-green-700">
                    <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i> Background checked</li>
                    <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i> Identity verified</li>
                    <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i> Insurance covered</li>
                    <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i> Secure payment</li>
                    <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i> 24/7 support</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <script dangerouslySetInnerHTML={{__html: `
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        // Set min date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('booking-date').min = today;
        document.getElementById('booking-date').value = today;

        function addToCart(walkerId, walkerName, walkerAvatar) {
          const service = document.getElementById('booking-service').value;
          const date = document.getElementById('booking-date').value;
          const time = document.getElementById('booking-time').value;
          const dog = document.getElementById('booking-dog').value;

          if (!date) { alert('Please select a date!'); return; }

          const priceMatch = service.match(/£(\\d+)/);
          const price = priceMatch ? parseInt(priceMatch[1]) : ${walker.pricePerWalk};
          const serviceName = service.split(' – ')[0];

          const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          const item = {
            id: Date.now().toString(),
            walkerId, walkerName, walkerAvatar,
            service: serviceName, date, time,
            dogName: dog || 'My dog',
            price
          };
          cart.push(item);
          localStorage.setItem('pawlk_cart', JSON.stringify(cart));

          document.getElementById('booking-success').classList.remove('hidden');
          const badge = document.getElementById('cart-count');
          badge.textContent = cart.length;
          badge.classList.remove('hidden');
        }

        function updateCartCount() {
          const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          const badge = document.getElementById('cart-count');
          if (cart.length > 0) { badge.textContent = cart.length; badge.classList.remove('hidden'); }
        }
        updateCartCount();
      `}} />
    </>,
    { title: `${walker.name} – Dog Walker in ${walker.location} | Pawlk` }
  )
})

// ─── CART PAGE ────────────────────────────────────────────────────────────────
app.get('/cart', (c) => {
  return c.render(
    <>
      <Navbar />
      <div class="pt-16 bg-gray-50 min-h-screen">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 class="text-3xl font-black text-gray-900 mb-8 flex items-center gap-3">
            <i class="fas fa-shopping-bag text-orange-500"></i> Your Bookings
          </h1>

          <div class="flex flex-col lg:flex-row gap-8">
            <div class="flex-1">
              <div id="cart-empty" class="hidden text-center py-20 bg-white rounded-2xl shadow-sm">
                <div class="text-6xl mb-4">🛒</div>
                <h3 class="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h3>
                <p class="text-gray-400 mb-6">Find a walker and book a service for your pup!</p>
                <a href="/walkers" class="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors inline-block">
                  <i class="fas fa-search mr-2"></i>Find Walkers
                </a>
              </div>
              <div id="cart-items" class="space-y-4"></div>
            </div>

            <div class="w-full lg:w-80 flex-shrink-0">
              <div id="order-summary" class="hidden">
                <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4 sticky top-24">
                  <h3 class="font-bold text-lg text-gray-900 mb-5">Order Summary</h3>
                  <div class="space-y-3 mb-5" id="summary-items"></div>
                  <div class="border-t border-gray-100 pt-4 space-y-2">
                    <div class="flex justify-between text-sm text-gray-600">
                      <span>Subtotal</span><span id="subtotal" class="font-semibold">£0</span>
                    </div>
                    <div class="flex justify-between text-sm text-gray-600">
                      <span>Service fee</span><span id="fee" class="font-semibold">£0</span>
                    </div>
                    <div class="flex justify-between font-black text-lg text-gray-900 pt-2 border-t border-gray-100">
                      <span>Total</span><span id="total" class="text-orange-500">£0</span>
                    </div>
                  </div>
                  <button onclick="checkout()" class="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-all shadow-lg mt-5 text-lg">
                    <i class="fas fa-lock mr-2"></i>Checkout Securely
                  </button>
                  <div class="flex items-center justify-center gap-3 mt-4 text-xs text-gray-400">
                    <i class="fab fa-cc-visa text-xl text-blue-600"></i>
                    <i class="fab fa-cc-mastercard text-xl text-red-500"></i>
                    <i class="fab fa-cc-paypal text-xl text-blue-500"></i>
                    <i class="fab fa-apple-pay text-xl text-gray-700"></i>
                  </div>
                  <p class="text-center text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
                    <i class="fas fa-lock text-green-500"></i> Secured by Stripe
                  </p>
                </div>
                <div class="bg-orange-50 rounded-2xl border border-orange-100 p-4">
                  <p class="text-sm text-orange-700 flex items-center gap-2"><i class="fas fa-info-circle"></i>Free cancellation up to 24 hours before the walk.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <script dangerouslySetInnerHTML={{__html: `
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.toggle('hidden');
        });

        function renderCart() {
          const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          const cartItems = document.getElementById('cart-items');
          const cartEmpty = document.getElementById('cart-empty');
          const orderSummary = document.getElementById('order-summary');
          const badge = document.getElementById('cart-count');

          if (cart.length === 0) {
            cartEmpty.classList.remove('hidden');
            orderSummary.classList.add('hidden');
            badge.classList.add('hidden');
            return;
          }

          cartEmpty.classList.add('hidden');
          orderSummary.classList.remove('hidden');
          badge.textContent = cart.length;
          badge.classList.remove('hidden');

          cartItems.innerHTML = cart.map(item => \`
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-4 items-start">
              <img src="\${item.walkerAvatar}" alt="\${item.walkerName}" class="w-16 h-16 rounded-xl bg-orange-50 border-2 border-orange-100 flex-shrink-0" />
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <h3 class="font-bold text-gray-900 text-lg">\${item.walkerName}</h3>
                    <p class="text-orange-500 font-semibold">\${item.service}</p>
                  </div>
                  <p class="text-2xl font-black text-gray-900 flex-shrink-0">£\${item.price}</p>
                </div>
                <div class="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                  <span class="flex items-center gap-1.5"><i class="fas fa-calendar text-orange-300"></i>\${new Date(item.date).toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long'})}</span>
                  <span class="flex items-center gap-1.5"><i class="fas fa-clock text-orange-300"></i>\${item.time}</span>
                  <span class="flex items-center gap-1.5"><i class="fas fa-dog text-orange-300"></i>\${item.dogName}</span>
                </div>
                <div class="flex items-center gap-4 mt-4">
                  <a href="/walker/\${item.walkerId}" class="text-sm text-orange-500 hover:text-orange-600 font-semibold">View profile</a>
                  <button onclick="removeItem('\${item.id}')" class="text-sm text-red-400 hover:text-red-600 font-semibold flex items-center gap-1">
                    <i class="fas fa-trash-alt"></i> Remove
                  </button>
                </div>
              </div>
            </div>
          \`).join('');

          // Summary
          const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
          const fee = Math.round(subtotal * 0.1);
          const total = subtotal + fee;
          document.getElementById('subtotal').textContent = '£' + subtotal;
          document.getElementById('fee').textContent = '£' + fee;
          document.getElementById('total').textContent = '£' + total;
          document.getElementById('summary-items').innerHTML = cart.map(item => \`
            <div class="flex justify-between text-sm text-gray-600">
              <span class="truncate mr-2">\${item.walkerName} – \${item.service}</span>
              <span class="font-semibold flex-shrink-0">£\${item.price}</span>
            </div>
          \`).join('');
        }

        function removeItem(id) {
          let cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          cart = cart.filter(item => item.id !== id);
          localStorage.setItem('pawlk_cart', JSON.stringify(cart));
          renderCart();
        }

        function checkout() {
          window.location.href = '/checkout';
        }

        renderCart();
      `}} />
    </>,
    { title: 'Your Bookings – Pawlk' }
  )
})

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
app.get('/checkout', (c) => {
  return c.render(
    <>
      <Navbar />
      <div class="pt-16 bg-gray-50 min-h-screen">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Steps */}
          <div class="flex items-center justify-center gap-4 mb-10">
            {[['1','Cart'], ['2','Details'], ['3','Payment']].map(([n, lbl], i) => (
              <div key={n} class="flex items-center gap-2">
                <div class={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i <= 1 ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>{n}</div>
                <span class={`text-sm font-semibold ${i <= 1 ? 'text-orange-500' : 'text-gray-400'}`}>{lbl}</span>
                {i < 2 && <i class="fas fa-chevron-right text-gray-300 text-xs ml-2"></i>}
              </div>
            ))}
          </div>

          <div class="flex flex-col lg:flex-row gap-8">
            {/* Form */}
            <div class="flex-1 space-y-6">
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2"><i class="fas fa-user text-orange-500"></i> Your Details</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[['First Name','text','John'],['Last Name','text','Doe'],['Email','email','john@example.com'],['Phone','tel','+44 7700 900000']].map(([lbl, type, ph]) => (
                    <div key={lbl}>
                      <label class="block text-sm font-semibold text-gray-700 mb-1.5">{lbl}</label>
                      <input type={type} placeholder={ph} class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                    </div>
                  ))}
                </div>
              </div>

              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2"><i class="fas fa-dog text-orange-500"></i> Your Dog's Info</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Dog's Name</label>
                    <input type="text" placeholder="Max" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Breed</label>
                    <input type="text" placeholder="Golden Retriever" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Size</label>
                    <select class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400">
                      <option>Small (under 10kg)</option>
                      <option>Medium (10-25kg)</option>
                      <option selected>Large (25-40kg)</option>
                      <option>Extra Large (40kg+)</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Age</label>
                    <select class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400">
                      <option>Puppy (0-1 year)</option>
                      <option>Young (1-3 years)</option>
                      <option selected>Adult (3-8 years)</option>
                      <option>Senior (8+ years)</option>
                    </select>
                  </div>
                </div>
                <div class="mt-4">
                  <label class="block text-sm font-semibold text-gray-700 mb-1.5">Special Instructions (optional)</label>
                  <textarea rows={3} placeholder="Any allergies, medical needs, or things the walker should know..." class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-none"></textarea>
                </div>
              </div>

              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 class="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2"><i class="fas fa-credit-card text-orange-500"></i> Payment</h2>
                <div class="flex gap-3 mb-5">
                  {[['fab fa-cc-visa text-blue-600','Visa'],['fab fa-cc-mastercard text-red-500','Mastercard'],['fab fa-paypal text-blue-500','PayPal'],['fab fa-apple-pay text-gray-800','Apple Pay']].map(([icon, name]) => (
                    <button key={name} class="flex-1 border border-gray-200 rounded-xl p-3 flex flex-col items-center gap-1 hover:border-orange-400 transition-colors">
                      <i class={`${icon} text-2xl`}></i>
                      <span class="text-xs text-gray-500">{name}</span>
                    </button>
                  ))}
                </div>
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">Card Number</label>
                    <div class="border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
                      <i class="fas fa-credit-card text-gray-400"></i>
                      <input type="text" placeholder="1234 5678 9012 3456" class="flex-1 outline-none text-sm text-gray-700" maxlength={19} />
                      <i class="fab fa-cc-visa text-2xl text-blue-600"></i>
                    </div>
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-1.5">Expiry Date</label>
                      <input type="text" placeholder="MM / YY" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                    </div>
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-1.5">CVV</label>
                      <div class="border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-2 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
                        <input type="text" placeholder="123" class="flex-1 outline-none text-sm text-gray-700" maxlength={3} />
                        <i class="fas fa-question-circle text-gray-300"></i>
                      </div>
                    </div>
                  </div>
                  <label class="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" class="accent-orange-500 w-4 h-4" />
                    <span class="text-sm text-gray-600">Save card for future bookings</span>
                  </label>
                </div>
              </div>

              <button onclick="placeOrder()" class="w-full bg-orange-500 text-white font-black text-xl py-5 rounded-2xl hover:bg-orange-600 transition-all shadow-xl hover:shadow-orange-200 hover:-translate-y-0.5">
                <i class="fas fa-lock mr-2"></i>Complete Booking
              </button>
              <p class="text-center text-xs text-gray-400 flex items-center justify-center gap-2">
                <i class="fas fa-shield-alt text-green-500"></i>
                Your payment is 100% secure. We never store card details.
              </p>
            </div>

            {/* Order Summary */}
            <div class="w-full lg:w-72 flex-shrink-0">
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <h3 class="font-bold text-lg text-gray-900 mb-5">Booking Summary</h3>
                <div id="checkout-items" class="space-y-4 mb-5"></div>
                <div class="border-t border-gray-100 pt-4 space-y-2">
                  <div class="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span id="co-subtotal" class="font-semibold">£0</span></div>
                  <div class="flex justify-between text-sm text-gray-600"><span>Service fee (10%)</span><span id="co-fee" class="font-semibold">£0</span></div>
                  <div class="flex justify-between font-black text-xl text-gray-900 pt-2 border-t border-gray-100">
                    <span>Total</span><span class="text-orange-500" id="co-total">£0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <script dangerouslySetInnerHTML={{__html: `
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        function updateCartCount() {
          const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          const badge = document.getElementById('cart-count');
          if (cart.length > 0) { badge.textContent = cart.length; badge.classList.remove('hidden'); }
        }
        updateCartCount();

        const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
        if (cart.length === 0) window.location.href = '/cart';

        const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
        const fee = Math.round(subtotal * 0.1);
        const total = subtotal + fee;

        document.getElementById('co-subtotal').textContent = '£' + subtotal;
        document.getElementById('co-fee').textContent = '£' + fee;
        document.getElementById('co-total').textContent = '£' + total;
        document.getElementById('checkout-items').innerHTML = cart.map(item => \`
          <div class="flex gap-3 items-start pb-4 border-b border-gray-50">
            <img src="\${item.walkerAvatar}" alt="" class="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100" />
            <div class="flex-1 min-w-0">
              <p class="font-bold text-gray-900 text-sm truncate">\${item.walkerName}</p>
              <p class="text-orange-500 text-sm">\${item.service}</p>
              <p class="text-gray-400 text-xs">\${new Date(item.date).toLocaleDateString('en-GB')} · \${item.time}</p>
            </div>
            <p class="font-black text-gray-900 flex-shrink-0">£\${item.price}</p>
          </div>
        \`).join('');

        function placeOrder() {
          localStorage.removeItem('pawlk_cart');
          window.location.href = '/order-confirmed';
        }
      `}} />
    </>,
    { title: 'Checkout – Pawlk' }
  )
})

// ─── ORDER CONFIRMED PAGE ─────────────────────────────────────────────────────
app.get('/order-confirmed', (c) => {
  return c.render(
    <>
      <Navbar />
      <div class="pt-16 bg-gray-50 min-h-screen flex items-center justify-center py-20">
        <div class="max-w-lg mx-auto px-4 text-center">
          <div class="bg-white rounded-3xl shadow-xl p-12 border border-gray-100">
            <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <i class="fas fa-check text-4xl text-green-500"></i>
            </div>
            <h1 class="text-3xl font-black text-gray-900 mb-3">Booking Confirmed! 🎉</h1>
            <p class="text-gray-500 text-lg mb-8">Your dog's walk is all set! You'll receive a confirmation email and your walker will be in touch shortly.</p>
            <div class="bg-orange-50 rounded-2xl p-5 mb-8 text-left border border-orange-100">
              <p class="text-sm font-bold text-orange-700 mb-3 flex items-center gap-2"><i class="fas fa-info-circle"></i> What happens next?</p>
              <ul class="space-y-2 text-sm text-gray-600">
                <li class="flex items-center gap-2"><span class="w-5 h-5 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>Walker confirms your booking within 1 hour</li>
                <li class="flex items-center gap-2"><span class="w-5 h-5 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>You'll get a reminder the day before</li>
                <li class="flex items-center gap-2"><span class="w-5 h-5 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>Walker picks up your dog & you can track live</li>
                <li class="flex items-center gap-2"><span class="w-5 h-5 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>Receive walk report & photos after the walk</li>
              </ul>
            </div>
            <div class="flex flex-col sm:flex-row gap-3">
              <a href="/walkers" class="flex-1 bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors">
                <i class="fas fa-search mr-2"></i>Book Another Walk
              </a>
              <a href="/" class="flex-1 border border-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors">
                <i class="fas fa-home mr-2"></i>Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{__html: `
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        document.getElementById('cart-count').classList.add('hidden');
      `}} />
    </>,
    { title: 'Booking Confirmed – Pawlk' }
  )
})

// ─── BECOME A WALKER PAGE ─────────────────────────────────────────────────────
app.get('/become-walker', (c) => {
  return c.render(
    <>
      <Navbar />
      <div class="pt-16">
        {/* Hero */}
        <div class="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-24 px-4">
          <div class="max-w-4xl mx-auto text-center">
            <span class="bg-orange-500/20 text-orange-300 text-sm font-bold px-4 py-2 rounded-full border border-orange-500/30 mb-6 inline-block">🐾 Join 500+ Walkers</span>
            <h1 class="text-5xl md:text-6xl font-black mb-6">Turn your love for<br/><span class="text-orange-400">dogs into income</span></h1>
            <p class="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Set your own schedule, work in your neighbourhood, and earn up to £800/month walking dogs you love.</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              {[['£800+', 'Avg monthly earnings'], ['⭐ 4.9', 'Average walker rating'], ['2 days', 'To get started']].map(([v, l]) => (
                <div key={v} class="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                  <p class="text-2xl font-black text-white">{v}</p>
                  <p class="text-gray-400 text-sm mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits */}
        <section class="py-20 bg-gray-50">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-14">
              <h2 class="text-4xl font-black text-gray-900">Why walk with Pawlk?</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: '💰', title: 'Earn great money', desc: 'Set your own prices. Keep 85% of every booking. Get paid directly to your bank account every week.' },
                { icon: '🗓️', title: 'Total flexibility', desc: 'Work when you want, where you want. Accept only the bookings that suit your schedule.' },
                { icon: '🛡️', title: 'We\'ve got you covered', desc: 'Free insurance for every walk. 24/7 support from our team. DBS check assistance included.' },
                { icon: '📱', title: 'Simple app', desc: 'Manage all your bookings from one app. GPS tracking, client messaging, walk reports all built-in.' },
                { icon: '🌟', title: 'Build your reputation', desc: 'Collect reviews, earn badges, and grow a loyal client base in your local area.' },
                { icon: '🎓', title: 'Free training', desc: 'Access Pawlk Academy – free online dog behaviour and first aid courses to boost your profile.' },
              ].map(b => (
                <div key={b.title} class="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                  <div class="text-4xl mb-4">{b.icon}</div>
                  <h3 class="font-bold text-xl text-gray-900 mb-3">{b.title}</h3>
                  <p class="text-gray-500 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section class="py-20 bg-white">
          <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-10">
              <h2 class="text-4xl font-black text-gray-900">Start your application</h2>
              <p class="text-gray-500 mt-3">Takes less than 5 minutes. We'll review and get back to you within 48 hours.</p>
            </div>
            <form class="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-5" onsubmit="submitApplication(event)">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">First Name *</label>
                  <input type="text" required placeholder="Sarah" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                </div>
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2">Last Name *</label>
                  <input type="text" required placeholder="Johnson" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                <input type="email" required placeholder="sarah@example.com" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                <input type="tel" required placeholder="+44 7700 900000" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Your Area / Postcode *</label>
                <input type="text" required placeholder="e.g. Soho, W1D" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Experience with dogs</label>
                <select class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400">
                  <option>I'm a dog lover but a beginner</option>
                  <option>I've had dogs at home</option>
                  <option>1-2 years professional experience</option>
                  <option>3-5 years professional experience</option>
                  <option>5+ years professional experience</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-3">Services you'd like to offer</label>
                <div class="grid grid-cols-2 gap-2">
                  {['Dog Walking', 'Pet Sitting', 'Dog Boarding', 'Doggy Daycare', 'Dog Training', 'Drop-in Visits'].map(s => (
                    <label key={s} class="flex items-center gap-2 text-sm text-gray-600 cursor-pointer p-2 rounded-lg hover:bg-orange-50 transition-colors">
                      <input type="checkbox" class="accent-orange-500 w-4 h-4" /> {s}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2">Tell us about yourself</label>
                <textarea rows={4} placeholder="Why do you love dogs? What makes you the perfect walker?..." class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-none"></textarea>
              </div>
              <label class="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" required class="accent-orange-500 w-4 h-4 mt-0.5" />
                <span class="text-sm text-gray-600">I agree to the <a href="#" class="text-orange-500 hover:underline">Terms of Service</a> and <a href="#" class="text-orange-500 hover:underline">Privacy Policy</a>. I consent to a background check.</span>
              </label>
              <button type="submit" class="w-full bg-orange-500 text-white font-black text-lg py-4 rounded-xl hover:bg-orange-600 transition-all shadow-lg">
                <i class="fas fa-paw mr-2"></i>Apply to Become a Walker
              </button>
            </form>
          </div>
        </section>

        {/* How it works for walkers */}
        <section class="py-20 bg-gray-900 text-white">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl font-black mb-14">How it works for walkers</h2>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { n: '1', icon: '📝', title: 'Apply', desc: 'Fill in the form above in under 5 minutes' },
                { n: '2', icon: '🔍', title: 'Get Verified', desc: 'We run a background check and verify your identity' },
                { n: '3', icon: '📸', title: 'Set up your profile', desc: 'Add photos, set prices, and list your availability' },
                { n: '4', icon: '💰', title: 'Start Earning', desc: 'Accept bookings and get paid weekly' },
              ].map(s => (
                <div key={s.n} class="relative">
                  <div class="bg-orange-500 text-white font-black text-lg w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">{s.n}</div>
                  <div class="text-4xl mb-3">{s.icon}</div>
                  <h3 class="font-bold text-xl mb-2">{s.title}</h3>
                  <p class="text-gray-400 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <script dangerouslySetInnerHTML={{__html: `
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        function updateCartCount() {
          const cart = JSON.parse(localStorage.getItem('pawlk_cart') || '[]');
          const badge = document.getElementById('cart-count');
          if (cart.length > 0) { badge.textContent = cart.length; badge.classList.remove('hidden'); }
        }
        updateCartCount();
        function submitApplication(e) {
          e.preventDefault();
          alert('🎉 Thank you for applying! We will review your application and get back to you within 48 hours.');
          e.target.reset();
        }
      `}} />
    </>,
    { title: 'Become a Dog Walker – Earn Money Walking Dogs | Pawlk' }
  )
})

// ─── SERVICES PAGE ────────────────────────────────────────────────────────────
app.get('/services', (c) => {
  return c.redirect('/walkers')
})

// ─── API ROUTES ───────────────────────────────────────────────────────────────
app.get('/api/walkers', (c) => {
  return c.json({ walkers, total: walkers.length })
})

app.get('/api/walkers/:id', (c) => {
  const walker = walkers.find(w => w.id === c.req.param('id'))
  if (!walker) return c.json({ error: 'Walker not found' }, 404)
  return c.json(walker)
})

export default app
