import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Redesign",
    category: "Web Development",
    image: "/images/project1.jpg",
  },
  {
    title: "AI Chat Automation",
    category: "AI Integration",
    image: "/images/project2.jpg",
  },
  {
    title: "Brand Identity Kit",
    category: "Branding",
    image: "/images/project3.jpg",
  },
  {
    title: "Real Estate Website",
    category: "Web Design",
    image: "/images/project4.jpg",
  },
];

export default function Projects() {
  return (
    <section className="w-full py-28 bg-white dark:bg-black" id="projects">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg">
            A showcase of our latest work in web design, branding & AI automation.
          </p>
        </motion.div>

        {/* Floating Project Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg bg-gray-100 dark:bg-gray-900">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover rounded-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 rounded-2xl flex items-center justify-center">
                  <span className="text-white text-xl font-semibold">
                    View Project →
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="mt-5 text-xl font-bold text-black dark:text-white">
                {project.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">{project.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
