import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, FlaskConical, Briefcase, ArrowRight } from "lucide-react";

const Courses = () => {
  const programs = [
    {
      icon: BookOpen,
      title: "Bachelor of Arts (B.A.)",
      description: "Comprehensive humanities program with diverse specializations",
      path: "/courses/arts",
      color: "primary",
      subjects: ["English", "History", "Political Science", "Sociology", "Economics"],
    },
    {
      icon: FlaskConical,
      title: "Bachelor of Science (B.Sc.)",
      description: "Scientific education with practical laboratory experience",
      path: "/courses/science",
      color: "success",
      subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science", "Botany"],
    },
    {
      icon: Briefcase,
      title: "Bachelor of Commerce (B.Com.)",
      description: "Business-focused program preparing students for corporate careers",
      path: "/courses/commerce",
      color: "secondary",
      subjects: ["Accounting", "Finance", "Business Management", "Taxation", "Marketing"],
    },
    {
      icon: Briefcase,
      title: "Bachelor of Business Administration (B.B.A.)",
      description: "Professional business degree focusing on management, marketing and entrepreneurship",
      path: "/courses/bba",
      color: "accent",
      subjects: ["Business Administration", "Finance", "Human Resource", "Entrepreneurship"],
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Courses</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose from our diverse range of undergraduate programs designed to shape your future
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary">
                <CardHeader>
                  <div className={`h-16 w-16 bg-${program.color}/10 rounded-lg flex items-center justify-center mb-4`}>
                    <program.icon className={`h-8 w-8 text-${program.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{program.title}</CardTitle>
                  <CardDescription className="text-base">{program.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-primary">Key Subjects:</h4>
                    <ul className="space-y-2">
                      {program.subjects.map((subject) => (
                        <li key={subject} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link to={program.path}>
                    <Button className="w-full group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="bg-muted">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-primary mb-4 text-center">Why Study at Arunodaya?</h2>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">15+</div>
                  <p className="text-muted-foreground">Specialized Courses</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-secondary mb-2">50+</div>
                  <p className="text-muted-foreground">Expert Faculty</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-success mb-2">95%</div>
                  <p className="text-muted-foreground">Student Satisfaction</p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-lg font-semibold text-primary mb-2">Admissions & Enquiries</p>
                <p className="text-muted-foreground mb-1">Email: <a href="mailto:sriarunodayacollege@gmail.com" className="text-primary underline">sriarunodayacollege@gmail.com</a></p>
                <p className="text-muted-foreground mb-3">DOST Code: <span className="font-semibold">11061</span></p>
                <div className="flex justify-center">
                  <Link to="/contact">
                    <Button variant="secondary">Contact Admissions</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Courses;
