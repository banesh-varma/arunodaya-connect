import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, GraduationCap, CheckCircle } from "lucide-react";

const CoursesArts = () => {
  const subjects = [
    { name: "Political Science", description: "Political Theory, Comparative Politics, and International Relations" },
    { name: "Economics", description: "Micro & Macro Economics, Development Economics" },
    { name: "Public Administration", description: "management and implementation of public policies and government programs" },
    // { name: "History", description: "World History, Indian History, and Cultural Studies" },
    // { name: "Sociology", description: "Social Theory, Research Methods, and Social Issues" },
  ];

  const features = [
    "Comprehensive curriculum covering humanities and social sciences",
    "Expert faculty with research experience",
    "Opportunities for internships and field work",
    "Access to extensive library resources",
    "Preparation for competitive exams and higher studies",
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
            <div className="h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-primary">Bachelor of Arts (B.A.)</h1>
              <p className="text-muted-foreground">Explore humanities and social sciences</p>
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
                    The Bachelor of Arts program offers students a comprehensive understanding of humanities and social sciences. Our curriculum is designed to develop critical thinking, analytical skills, and a deep appreciation for cultural and societal issues.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Students can choose from various specializations and combinations, allowing them to tailor their education to their interests and career goals. The program prepares graduates for diverse career paths in education, public service, media, research, and more.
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
                        <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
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
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-6 w-6" />
                    <h3 className="font-bold text-lg">Duration</h3>
                  </div>
                  <p className="text-2xl font-bold">3 Years</p>
                  <p className="text-sm text-primary-foreground/80">Full-time Program</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="bg-secondary text-secondary-foreground">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="h-6 w-6" />
                    <h3 className="font-bold text-lg">Eligibility</h3>
                  </div>
                  <p className="text-sm">10+2 or equivalent examination from a recognized board</p>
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
                    <li>• Civil Services</li>
                    <li>• Teaching & Education</li>
                    <li>• Journalism & Media</li>
                    <li>• Social Work</li>
                    <li>• Research & Academia</li>
                    <li>• Public Relations</li>
                    <li>• Content Writing</li>
                    <li>• NGO Management</li>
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

export default CoursesArts;
