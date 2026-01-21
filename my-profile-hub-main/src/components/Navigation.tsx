import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleDownloadCV = () => {
    // Create a simple CV download - in production, replace with actual CV file
    const cvContent = `
MUHAMMAD AHMED
Full Stack Developer

CONTACT
Email: ahmed@example.com
Phone: +92 300 1234567
Location: Karachi, Pakistan

EXPERIENCE
Senior Developer at Tech Corp (2021-Present)
- Led development of enterprise applications
- Managed team of 5 developers

Full Stack Developer at StartupXYZ (2019-2021)
- Built scalable web applications
- Implemented CI/CD pipelines

SKILLS
React, TypeScript, Node.js, Python, PostgreSQL, AWS
    `;
    const blob = new Blob([cvContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Muhammad_Ahmed_CV.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-card"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#"
          className="text-2xl font-heading font-bold gradient-text"
          whileHover={{ scale: 1.05 }}
        >
          MA
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {item.label}
            </motion.a>
          ))}
          <Button
            onClick={handleDownloadCV}
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
          >
            <Download className="w-4 h-4" />
            Download CV
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass-card border-t border-border"
        >
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-primary transition-colors font-medium py-2"
              >
                {item.label}
              </a>
            ))}
            <Button
              onClick={handleDownloadCV}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 w-full"
            >
              <Download className="w-4 h-4" />
              Download CV
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navigation;
