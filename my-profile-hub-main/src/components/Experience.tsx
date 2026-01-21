import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    period: "2022 - Present",
    description:
      "Leading development of enterprise-level applications, mentoring junior developers, and implementing best practices for scalable architecture.",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    period: "2020 - 2022",
    description:
      "Built and maintained multiple web applications from scratch, collaborated with cross-functional teams, and improved system performance by 40%.",
    technologies: ["Vue.js", "Python", "MongoDB", "Docker"],
  },
  {
    title: "Frontend Developer",
    company: "Digital Agency Pro",
    period: "2019 - 2020",
    description:
      "Developed responsive and interactive user interfaces for various clients, ensuring cross-browser compatibility and optimal performance.",
    technologies: ["React", "TypeScript", "SASS", "REST APIs"],
  },
  {
    title: "Junior Developer",
    company: "WebDev Studio",
    period: "2018 - 2019",
    description:
      "Started my professional journey building websites and learning modern development practices under senior guidance.",
    technologies: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-border lg:-translate-x-0.5" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative flex flex-col lg:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-primary glow-effect -translate-x-1/2 lg:-translate-x-1/2 z-10" />

              {/* Content */}
              <div
                className={`lg:w-1/2 ml-16 lg:ml-0 ${
                  index % 2 === 0 ? "lg:pr-16" : "lg:pl-16"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">{exp.period}</span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                    {exp.title}
                  </h3>

                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <Briefcase className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
