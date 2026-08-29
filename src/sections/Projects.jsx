import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects } from "../constants/Project.js";

function ProjectCard({ project, index }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [12, -12]),
    { stiffness: 200, damping: 20 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-12, 12]),
    { stiffness: 200, damping: 20 }
  );

  const imageX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const imageY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isVideo = project.image?.toLowerCase().endsWith(".mp4");

  return (
    <div
      className="relative"
      style={{
        perspective: "1200px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.7,
          delay: index * 0.12,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full group cursor-pointer"
      >
        {/* 3D Shadow */}
        <div
          className="absolute inset-4 rounded-3xl bg-purple-600/30 blur-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-500"
          style={{
            transform: "translateZ(-60px)",
          }}
        />

        {/* Main Card */}
        <div
          className="relative h-full overflow-hidden rounded-3xl
          bg-white/[0.07] backdrop-blur-xl
          border border-white/20
          shadow-2xl
          transition-all duration-300
          group-hover:border-purple-400/50"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {/* Top Glow */}
          <div
            className="absolute -top-20 left-1/2 -translate-x-1/2
            w-40 h-40 bg-purple-500/30 rounded-full blur-3xl
            opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              transform: "translateZ(50px)",
            }}
          />

          {/* Project Media */}
          <div
            className="relative h-56 overflow-hidden bg-black"
            style={{
              transform: "translateZ(35px)",
              transformStyle: "preserve-3d",
            }}
          >
            {isVideo ? (
              <video
                src={project.image}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <motion.img
                src={project.image}
                alt={project.title}
                style={{
                  x: imageX,
                  y: imageY,
                  scale: 1.08,
                }}
                className="w-full h-full object-cover"
              />
            )}

            {/* Media Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Featured Badge */}
            {project.featured && (
              <div
                className="absolute top-4 right-4 px-4 py-1.5
                rounded-full bg-yellow-400 text-black
                text-xs font-bold shadow-lg"
                style={{
                  transform: "translateZ(60px)",
                }}
              >
                ★ FEATURED
              </div>
            )}

            {/* Project Number */}
            <div
              className="absolute bottom-3 left-5
              text-5xl font-black text-white/20"
              style={{
                transform: "translateZ(45px)",
              }}
            >
              {String(project.id).padStart(2, "0")}
            </div>
          </div>

          {/* Content */}
          <div
            className="relative p-6"
            style={{
              transform: "translateZ(30px)",
              transformStyle: "preserve-3d",
            }}
          >
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
              {project.title}
            </h3>

            <p className="text-gray-300 text-sm leading-relaxed mb-5 line-clamp-3">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full
                  bg-white/10 border border-white/10
                  text-gray-200 text-xs
                  backdrop-blur-md
                  group-hover:bg-purple-500/20
                  transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* GitHub */}
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.04,
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="flex items-center justify-center gap-2
              w-full py-3 rounded-xl
              bg-white/10 hover:bg-purple-500/30
              border border-white/20
              text-white font-semibold text-sm
              transition-colors"
            >
              <span>View Project</span>
              <span>↗</span>
            </motion.a>
          </div>

          {/* Bottom 3D Edge */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1
            bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500
            opacity-40 group-hover:opacity-100 transition-opacity"
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen py-28 overflow-hidden
      bg-gradient-to-br from-black via-[#080b1a] to-blue-950"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">

        <div
          className="absolute top-20 left-[10%]
          w-72 h-72 rounded-full
          bg-purple-600/20 blur-[120px]"
        />

        <div
          className="absolute bottom-20 right-[10%]
          w-72 h-72 rounded-full
          bg-blue-600/20 blur-[120px]"
        />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-purple-400 font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            My Work
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white mb-5">
            Featured <span className="text-purple-400">Projects</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A collection of projects showcasing my experience in
            full-stack development, AI, web, and mobile applications.
          </p>

          <div className="w-28 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-7 rounded-full" />
        </motion.div>

        {/* Projects */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          style={{
            perspective: "1500px",
          }}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex justify-center mt-20"
        >
          <motion.a
            href="https://github.com/wasti786"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="px-8 py-4 rounded-full
            border border-white/20
            bg-white/5 backdrop-blur-xl
            text-white font-semibold
            hover:bg-purple-500/20
            hover:border-purple-400/50
            transition-all"
          >
            Explore More Projects →
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}