import { motion } from 'framer-motion'

export default function Home() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen relative bg-gradient-to-br from-#000000-900 via-gray-900 to-#000000-900 overflow-hidden">
      
      {/* Advanced Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(188, 218, 71, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            backgroundPosition: 'center center'
          }}
        />
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Animated Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-soft-light filter blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-soft-light filter blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-600 rounded-full mix-blend-soft-light filter blur-3xl opacity-15"
        />
      </div>

      {/* Main Content - Improved Layout */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
            
            {/* Text Content - Better Spacing */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="flex-1 text-center lg:text-left max-w-2xl"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg rounded-full px-4 py-2 border border-white/20 mb-8"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-300">Available for new projects</span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              >
                <span className="block text-white">Hi, I'm</span>
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mt-2">
                  Wajahat
                </span>
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mt-1">
                  Hussain
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-8"
              >
                <div className="flex items-center justify-center lg:justify-start gap-3 text-xl md:text-2xl text-gray-300 mb-4">
                  <span>Full Stack Developer</span>
                  <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                  <span>AI Enthusiast</span>
                </div>
                <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
                  I craft <span className="text-purple-400 font-semibold">digital experiences</span> that blend 
                  innovation with elegant design. Transforming ideas into 
                  <span className="text-pink-400"> interactive reality</span>.
                </p>
              </motion.div>

              {/* Tech Stack Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
              >
                {['React', 'Node.js', 'TypeScript', 'Python', 'Three.js', 'AI/ML'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full text-white border border-white/20 hover:border-purple-400 transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px -10px rgba(236, 72, 153, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToProjects}
                  className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-semibold text-lg overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Explore My Work
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="group-hover:translate-x-1 transition-transform"
                    >
                      →
                    </motion.span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToAbout}
                  className="px-8 py-4 border-2 border-white/30 rounded-xl text-white font-semibold text-lg backdrop-blur-lg hover:bg-white/10 transition-all duration-300"
                >
                  My Journey
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10"
              >
                {[
                  { number: '2+', label: 'Years Experience' },
                  { number: '30+', label: 'Projects Delivered' },
                  { number: '100%', label: 'Client Satisfaction' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <div className="text-2xl md:text-3xl font-bold text-purple-400">{stat.number}</div>
                    <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Profile Image - Centered and Enhanced */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex-1 flex justify-center lg:justify-center"
            >
              <div className="relative">
                {/* Main Profile Container */}
                <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                  
                  {/* Outer Glow Rings */}
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 4, repeat: Infinity }
                    }}
                    className="absolute inset-0 rounded-full border-2 border-purple-400/30"
                  />
                  
                  <motion.div
                    animate={{
                      rotate: [0, -360],
                      scale: [1.1, 1, 1.1],
                    }}
                    transition={{
                      rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                      scale: { duration: 5, repeat: Infinity }
                    }}
                    className="absolute inset-4 rounded-full border-2 border-pink-400/20"
                  />

                  {/* Animated Background Glow */}
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 80px rgba(139, 92, 246, 0.4)',
                        '0 0 120px rgba(139, 92, 246, 0.6)',
                        '0 0 80px rgba(139, 92, 246, 0.4)'
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-2xl opacity-30"
                  />
                  
                  {/* Profile Frame */}
                  <div className="relative w-full h-full rounded-full border-4 border-white/20 backdrop-blur-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-3">
                    
                    {/* Profile Image Container */}
                    <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/30 bg-gray-800 group">
                      <img 
                        src="/profile.png" 
                        alt="Wajahat Hussain - Full Stack Developer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* Overlay Effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>

                  {/* Floating Tech Elements */}
                  <motion.div
                    animate={{ 
                      y: [0, -20, 0],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl px-4 py-2 border border-white/20 shadow-2xl"
                  >
                    <span className="text-white font-mono text-sm font-bold whitespace-nowrap">🚀 Available</span>
                  </motion.div>
                  
                  <motion.div
                    animate={{ 
                      y: [0, 15, 0],
                      rotate: [0, -3, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                    className="absolute -bottom-4 -left-4 bg-gray-800/90 backdrop-blur-lg rounded-2xl px-4 py-2 border border-white/20"
                  >
                    <span className="text-white font-mono text-sm">React Expert</span>
                  </motion.div>

                  {/* Floating Code Elements */}
                  <motion.div
                    animate={{ 
                      x: [0, 10, 0],
                      y: [0, -10, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute top-8 -left-8 bg-blue-500/20 backdrop-blur-lg rounded-lg px-3 py-1 border border-blue-400/30"
                  >
                    <span className="text-blue-300 font-mono text-xs">{`</>`}</span>
                  </motion.div>

                  <motion.div
                    animate={{ 
                      x: [0, -8, 0],
                      y: [0, 12, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity, delay: 2 }}
                    className="absolute bottom-12 -right-6 bg-green-500/20 backdrop-blur-lg rounded-lg px-3 py-1 border border-green-400/30"
                  >
                    <span className="text-green-300 font-mono text-xs">{`{}`}</span>
                  </motion.div>
                </div>

                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="flex justify-center gap-4 mt-8"
                >
                  {[
                    { name: 'GitHub', icon: '💻', color: 'hover:bg-gray-700' },
                    { name: 'LinkedIn', icon: '💼', color: 'hover:bg-blue-600' },
                    { name: 'Twitter', icon: '🐦', color: 'hover:bg-sky-500' },
                    { name: 'Email', icon: '📧', color: 'hover:bg-red-500' }
                  ].map((social, index) => (
                    <motion.a
                      key={social.name}
                      href="#"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.4 + index * 0.1 }}
                      whileHover={{ scale: 1.2, y: -5 }}
                      className={`w-12 h-12 bg-white/10 backdrop-blur-lg rounded-xl flex items-center justify-center text-white border border-white/20 transition-all duration-300 ${social.color}`}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={scrollToAbout}
      >
        <div className="flex flex-col items-center text-white/80 hover:text-white transition-colors group">
          <span className="text-sm mb-3 font-mono tracking-widest opacity-80 group-hover:opacity-100">DISCOVER MORE</span>
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center group-hover:border-purple-400 transition-colors">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2 group-hover:bg-purple-400 transition-colors"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}