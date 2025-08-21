import { Code, Computer, Database } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-16 px-4 sm:px-8 md:px-12 lg:px-20 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-2xl font-semibold">
              Passionate CSE Student & MERN Stack Developer
            </h3>

            <p className="text-muted-foreground">
              I am a Computer Science student with expertise in MERN Stack and strong foundations in DSA. 
              I love solving challenging problems, developing impactful projects, and exploring new technologies.
            </p>

            <p className="text-muted-foreground">
              I have built projects like a Doctor Appointment Booking System (with Razorpay Integration) 
              and a BBSBEC Complaints Center Portal. My goal is to become a skilled software engineer 
              and contribute to innovative solutions.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="/Dhiraj_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                View CV
              </a>
            </div>
          </div>

          {/* Right Side Skills */}
          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Computer className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Web Development</h4>
                  <p className="text-muted-foreground">
                    Building responsive full-stack applications with MERN & modern frameworks.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Problem Solving (DSA)</h4>
                  <p className="text-muted-foreground">
                    Strong in Data Structures, Algorithms & competitive programming.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Database className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Database Management</h4>
                  <p className="text-muted-foreground">
                    Hands-on with MongoDB & MySQL for efficient data storage & retrieval.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
