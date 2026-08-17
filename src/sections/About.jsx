import { motion } from 'framer-motion'

export default function About() {
  const skills = [
    { name: 'React/Next.js/React-Native', level: 90 },
    { name: 'Node.js/Express', level: 85 },
    { name: 'JavaScript/Jquery/python', level: 88 },
    { name: 'Graphic Designer', level: 82 },
    { name: 'MongoDB/firebase', level: 80 },
    { name: 'UI/UX ', level: 75 }
  ]

  return (
    <section id="about" className="min-h-screen py-20 bg-gradient-to-br from-gray-900 to-#000000-900 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">
              Passionate Developer & <span className="text-purple-400">Problem Solver</span>
            </h3>
            
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                Hello! I'm Wajahat Hussain, a passionate Full Stack Developer with expertise in 
                modern web technologies. I love turning complex problems into simple, beautiful designs.
              </p>
              
              <p>
                My journey in web development started 4+ years ago, and since then I've been 
                constantly learning and adapting to new technologies. I believe in writing clean, 
                efficient code and creating user experiences that are both functional and delightful.
              </p>

              <p> 
                When I'm not coding, you can find me exploring new AI technologies, contributing to 
                open-source projects, or enjoying a good cup of coffee while brainstorming my next project.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: 'Email', value: 'wastii786@gmail.com' },
                { label: 'Phone', value: '+92 XXX XXXXXX' },
                { label: 'Location', value: 'Pakistan' },
                { label: 'Freelance', value: 'Available' }
              ].map((item, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20">
                  <div className="text-purple-400 font-semibold">{item.label}</div>
                  <div className="text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h4 className="text-2xl font-bold text-white text-center lg:text-left">My Skills</h4>
            
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-semibold">{skill.name}</span>
                    <span className="text-gray-300">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                      className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Download Resume Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center lg:text-left pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-semibold text-lg shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
              >
                Download Resume
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}