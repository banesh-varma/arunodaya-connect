import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Clock, GraduationCap, CheckCircle } from "lucide-react";

const CoursesCommerce = () => {
  const subjects = [
    { name: "General", description: "Principles of Accounting, Financial Statements, and Bookkeeping" },
    { name: "Computer Appilication", description: "Management Principles, Organizational Behavior, and Business Strategy" },
    // { name: "Economics", description: "Micro & Macro Economics, Economic Development, and Business Economics" },
    // { name: "Taxation", description: "Income Tax, GST, Corporate Taxation, and Tax Planning" },
    // { name: "Banking & Finance", description: "Financial Markets, Banking Operations, and Investment Management" },
    // { name: "Marketing", description: "Marketing Principles, Consumer Behavior, and Digital Marketing" },
  ];

  const features = [
    "Industry-aligned curriculum with practical focus",
    "Training in accounting software (Tally, SAP)",
    "Guest lectures from industry professionals",
    "Internship opportunities with leading firms",
    "Preparation for CA, CS, CMA, and other professional courses",
    "Entrepreneurship development programs",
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
            <div className="h-16 w-16 bg-secondary/10 rounded-lg flex items-center justify-center">
              <Briefcase className="h-8 w-8 text-secondary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-secondary">Bachelor of Commerce (B.Com.)</h1>
              <p className="text-muted-foreground">Build your foundation in business and commerce</p>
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
                    The Bachelor of Commerce program is designed to provide students with comprehensive knowledge of business, accounting, finance, and economics. Our curriculum combines theoretical concepts with practical applications to prepare students for the dynamic business world.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Students gain expertise in financial management, business operations, and entrepreneurship. The program prepares graduates for diverse career opportunities in accounting, banking, finance, marketing, and management, as well as for professional courses like CA, CS, and CMA.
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
                        <div className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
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
              <Card className="bg-secondary text-secondary-foreground">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-6 w-6" />
                    <h3 className="font-bold text-lg">Duration</h3>
                  </div>
                  <p className="text-2xl font-bold">3 Years</p>
                  <p className="text-sm text-secondary-foreground/80">Full-time Program</p>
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
                    <li>• Chartered Accountant</li>
                    <li>• Financial Analyst</li>
                    <li>• Banking Professional</li>
                    <li>• Business Consultant</li>
                    <li>• Tax Consultant</li>
                    <li>• Investment Banker</li>
                    <li>• Marketing Manager</li>
                    <li>• Entrepreneur</li>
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

export default CoursesCommerce;
