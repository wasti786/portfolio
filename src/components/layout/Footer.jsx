import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-black/80 backdrop-blur-lg border-t border-white/10">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-gray-400 mb-4 md:mb-0 text-center md:text-left"
          >
            © {currentYear} Wajahat Hussain. All rights reserved.
          </motion.div>

          {/* Made with love */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 text-gray-400 mb-4 md:mb-0"
          >
            Made with 
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-red-500"
            >
              ❤️
            </motion.span>
            and lots of 
            <span className="text-yellow-500">☕</span>
          </motion.div>

          {/* Back to top */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            onClick={scrollToTop}
            className="px-6 py-2 bg-white/10 rounded-full text-white font-semibold text-sm border border-white/20 hover:bg-white/20 transition-all flex items-center gap-2"
          >
            Back to Top
            <motion.span
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ↑
            </motion.span>
          </motion.button>
        </div>

        {/* Bottom Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/10 mt-6"
        >
          <div className="text-gray-500 text-sm mb-4 md:mb-0">
            Built with React, Three.js & Tailwind CSS
          </div>
          
          <div className="flex gap-6 text-sm">
            {[
              { name: 'Privacy', href: '#' },
              { name: 'Terms', href: '#' },
              { name: 'Sitemap', href: '#' }
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-500 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}