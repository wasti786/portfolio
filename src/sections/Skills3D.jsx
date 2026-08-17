import { motion } from 'framer-motion'
import { skills } from '../constants/skills'

export default function Skills3D() {
  const categories = {
    frontend: 'Frontend',
    backend: 'Backend',
    language: 'Languages',
    database: 'Databases',
    tool: 'Tools',
    cloud: 'Cloud'
  }

  return (
    <section id="skills" className="min-h-screen py-20 bg-gradient-to-br from-#000000-900 to-gray-900 relative overflow-hidden">
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills & Technologies</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Technologies I use to bring ideas to life
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4"></div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {Object.entries(categories).map(([key, title]) => {
            const categorySkills = skills.filter(skill => skill.category === key)
            
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
              >
                <h3 className="text-xl font-bold text-white mb-4 text-center">{title}</h3>
                <div className="space-y-4">
                  {categorySkills.map((skill, index) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-gray-300 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="h-2 rounded-full relative overflow-hidden"
                          style={{ backgroundColor: skill.color }}
                        >
                          <motion.div
                            animate={{
                              x: ['0%', '100%', '0%'],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="absolute inset-0 rounded-full bg-white/30"
                          />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Always Learning</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm constantly exploring new technologies and frameworks to stay at the forefront 
              of web development. Currently diving deeper into AI/ML integration and advanced 
              3D web experiences.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Next.js 14', 'TensorFlow.js', 'WebAssembly', 'GraphQL', 'Serverless'].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full text-white border border-purple-400/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}