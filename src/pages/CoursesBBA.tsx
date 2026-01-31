import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Clock, GraduationCap, CheckCircle } from "lucide-react";

const CoursesBBA = () => {
  const subjects = [
    { name: "Business Administration", description: "Core Administration  principles and organizational behavior" },
    // { name: "Marketing", description: "Marketing strategies, digital marketing and consumer behaviour" },
    // { name: "Finance", description: "Financial accounting, corporate finance and banking" },
    // { name: "Human Resource", description: "HRM, labor laws and organisational development" },
    // { name: "Entrepreneurship", description: "Startup fundamentals, business planning and incubation" },
  ];

  const features = [
    "Practical, industry-oriented curriculum",
    "Internships and corporate exposure",
    "Entrepreneurship and incubation support",
    "Placement assistance and soft-skills training",
    "Experienced faculty from business and industry",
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
            <div className="h-16 w-16 bg-accent/10 rounded-lg flex items-center justify-center">
              <Briefcase className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-primary">Bachelor of Business Administration (B.B.A.)</h1>
              <p className="text-muted-foreground">Professional program focusing on management, marketing and entrepreneurship</p>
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
                    The B.B.A. program is designed to prepare students for managerial roles and entrepreneurship. The curriculum balances theoretical knowledge and practical exposure through case studies, projects and industry internships.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Graduates are prepared for careers in management, marketing, finance, HR and startups, with strong emphasis on communication and leadership skills.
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
                    <li>• Management Trainee Programs</li>
                    <li>• Marketing & Sales</li>
                    <li>• Financial Services</li>
                    <li>• HR & Talent Management</li>
                    <li>• Business Analyst</li>
                    <li>• Entrepreneurship & Startups</li>
                    <li>• Operations & Supply Chain</li>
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

export default CoursesBBA;
