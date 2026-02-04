import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, Award } from "lucide-react";

const Faculty = () => {
  const departments = [
    {
      name: "Arts & Humanities",
      faculty: [
        { name: "Dr. Rajesh Kumar", designation: "Professor & HOD", qualification: "Ph.D. in English Literature" },
        { name: "Dr. Priya Sharma", designation: "Associate Professor", qualification: "Ph.D. in History" },
        { name: "Prof. Anand Reddy", designation: "Assistant Professor", qualification: "M.A. in Political Science" },
      ],
    },
    {
      name: "Science",
      faculty: [
        { name: "Dr. Suresh Varma", designation: "Professor & HOD", qualification: "Ph.D. in Physics" },
        { name: "Dr. Lakshmi Devi", designation: "Associate Professor", qualification: "Ph.D. in Chemistry" },
        { name: "Prof. Ramesh Babu", designation: "Assistant Professor", qualification: "M.Sc. in Mathematics" },
      ],
    },
    {
      name: "Commerce",
      faculty: [
        { name: "Dr. Madhav Rao", designation: "Professor & HOD", qualification: "Ph.D. in Commerce, CA" },
        { name: "Prof. Sunita Reddy", designation: "Associate Professor", qualification: "M.Com., MBA" },
        { name: "Prof. Vijay Kumar", designation: "Assistant Professor", qualification: "M.Com., CS" },
      ],
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Faculty</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet our dedicated team of experienced educators committed to your academic success
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="text-center bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-sm">Qualified Faculty Members</p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="text-center bg-secondary text-secondary-foreground">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold mb-2">25+</div>
                <p className="text-sm">Ph.D. Holders</p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="text-center bg-success text-success-foreground">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold mb-2">100+</div>
                <p className="text-sm">Years of Combined Experience</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Faculty by Department */}
        <div className="space-y-12">
          {departments.map((dept, deptIndex) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: deptIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">
                Department of {dept.name}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dept.faculty.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary">
                      <CardHeader>
                        <div className="h-24 w-24 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-primary-foreground text-2xl font-bold">
                          {member.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <h3 className="text-xl font-bold text-center">{member.name}</h3>
                        <p className="text-sm text-muted-foreground text-center">{member.designation}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-muted-foreground">{member.qualification}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                            <p className="text-xs text-muted-foreground">
                              {member.name.toLowerCase().replace(/\s+/g, ".")}@arunodaya.edu.in
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join Our Team */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
            <CardContent className="pt-6 text-center">
              <h3 className="text-3xl font-bold mb-4">Join Our Faculty</h3>
              <p className="text-lg mb-6 text-primary-foreground/90 max-w-2xl mx-auto">
                We are always looking for passionate educators to join our team. If you have the expertise and dedication to inspire students, we'd love to hear from you.
              </p>
              <a href="mailto:careers@arunodaya.edu.in" className="inline-block">
                <button className="bg-background text-primary hover:bg-background/90 transition-colors px-8 py-3 rounded-lg font-semibold">
                  Apply Now
                </button>
              </a>
            </CardContent>
          </Card>
        </motion.div> */}
      </div>
    </div>
  );
};

export default Faculty;
