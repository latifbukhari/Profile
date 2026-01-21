import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Coffee, Heart, Rocket } from "lucide-react";

const stats = [
  { icon: Code2, value: "50+", label: "Projects Completed" },
  { icon: Coffee, value: "5+", label: "Years Experience" },
  { icon: Heart, value: "30+", label: "Happy Clients" },
  { icon: Rocket, value: "10+", label: "Technologies" },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Assalam-u-Alaikum! I'm Muhammad Ahmed, a passionate Full Stack Developer 
              based in Karachi, Pakistan. With over 5 years of experience in web 
              development, I specialize in creating robust and scalable applications 
              using modern technologies.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey in tech started when I was curious about how websites work. 
              Today, I've had the privilege of working with startups, agencies, and 
              large corporations to deliver solutions that make a real impact.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, 
              contributing to open-source projects, or enjoying a good cup of chai 
              while reading about the latest tech trends.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-heading font-semibold mb-4 text-foreground">
                Quick Facts
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Based in Karachi, Pakistan 🇵🇰
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Open for remote opportunities worldwide
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Bachelor's in Computer Science
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 rounded-2xl text-center glow-effect"
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h4 className="text-3xl font-heading font-bold gradient-text">
                  {stat.value}
                </h4>
                <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
