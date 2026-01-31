import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FlaskConical, Clock, GraduationCap, CheckCircle } from "lucide-react";

const CoursesScience = () => {
  const subjects = [
    { name: "Mathematics", description: "Calculus, Algebra, Statistics, and Applied Mathematics" },
    { name: "Statistics", description: "Plant Biology, Ecology, Genetics, and Biotechnology" },
    { name: "Computer Science", description: "Programming, Data Structures, Algorithms, and Software Development" },
    { name: "Physics", description: "Classical Mechanics, Electromagnetism, Quantum Physics" },
    { name: "Data Science", description: "Organic, Inorganic, Physical, and Analytical Chemistry" },
    // { name: "Zoology", description: "Animal Biology, Physiology, Ecology, and Evolution" },
  ];

  const features = [
    "Modern laboratories with latest equipment",
    "Hands-on practical sessions and experiments",
    "Industry-relevant curriculum",
    "Research opportunities and projects",
    "Guest lectures from industry experts",
    "Preparation for competitive exams (IIT-JAM, GATE, etc.)",
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-16 w-16 bg-success/10 rounded-lg flex items-center justify-center">
              <FlaskConical className="h-8 w-8 text-success" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-success">Bachelor of Science (B.Sc.)</h1>
              <p className="text-muted-foreground">Explore the world of scientific discovery</p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Program Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    The Bachelor of Science program provides students with a solid foundation in scientific principles and methodologies. Our curriculum combines theoretical knowledge with extensive practical experience in state-of-the-art laboratories.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Students can specialize in various combinations of subjects, developing critical thinking and problem-solving skills essential for careers in research, technology, healthcare, and education. The program emphasizes hands-on learning and prepares students for both professional careers and advanced studies.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Subjects Offered</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subjects.map((subject, index) => (
                      <motion.div
                        key={subject.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                        className="flex gap-3"
                      >
                        <div className="h-2 w-2 rounded-full bg-success mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-foreground">{subject.name}</h4>
                          <p className="text-sm text-muted-foreground">{subject.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-success text-success-foreground">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-6 w-6" />
                    <h3 className="font-bold text-lg">Duration</h3>
                  </div>
                  <p className="text-2xl font-bold">3 Years</p>
                  <p className="text-sm text-success-foreground/80">Full-time Program</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="h-6 w-6" />
                    <h3 className="font-bold text-lg">Eligibility</h3>
                  </div>
                  <p className="text-sm">10+2 with Science stream (Physics, Chemistry, Biology/Mathematics)</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Career Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Research Scientist</li>
                    <li>• Laboratory Technician</li>
                    <li>• Software Developer</li>
                    <li>• Data Analyst</li>
                    <li>• Environmental Scientist</li>
                    <li>• Quality Control Analyst</li>
                    <li>• Biotechnology Specialist</li>
                    <li>• Academic & Teaching</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesScience;
