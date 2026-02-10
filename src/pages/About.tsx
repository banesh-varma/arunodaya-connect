import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Award } from "lucide-react";
import mission from "@/assets/mission.png";
import vision from "@/assets/vision.png";


const About = () => {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for academic excellence and continuous improvement in all aspects of education.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We maintain the highest standards of honesty, ethics, and transparency in everything we do.",
    },
    {
      icon: Award,
      title: "Innovation",
      description: "We encourage creative thinking and innovative approaches to learning and problem-solving.",
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-[url(`${logo}`)]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">About Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the rich heritage and commitment to excellence that defines Arunodaya Degree College
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-2 border-primary/20 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  
                  {/* LEFT – Content */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Target className="h-6 w-6 text-primary" />
                      </div>
                      <h2 className="text-2xl font-bold text-primary">
                        Our Mission
                      </h2>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      To provide quality higher education that empowers students with
                      knowledge, skills, and values necessary for personal growth and
                      professional success. We are committed to fostering an inclusive
                      learning environment that encourages critical thinking, creativity,
                      and social responsibility.
                    </p>
                  </div>

                  {/* RIGHT – Image */}
                  <div className="flex justify-center">
                    <img
                      src= {mission}
                      alt="Our Mission"
                      className="max-h-56 object-contain rounded-lg"
                    />
                  </div>

                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-2 border-secondary/20 hover:border-secondary transition-colors">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-6 items-center">

                  {/* LEFT – Content */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                        <Eye className="h-6 w-6 text-secondary" />
                      </div>
                      <h2 className="text-2xl font-bold text-secondary">
                        Our Vision
                      </h2>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      To be a leading institution of higher education in India, recognized
                      for academic excellence, innovative teaching methodologies, and
                      holistic student development. We aspire to create graduates who are
                      not only academically competent but also socially conscious and
                      ethically responsible citizens.
                    </p>
                  </div>

                  {/* RIGHT – Image */}
                  <div className="flex justify-center">
                    <img
                      src={vision}
                      alt="Our Vision"
                      className="max-h-56 object-contain rounded-lg"
                    />
                  </div>

                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card className="border-2">
            <CardContent className="pt-6">
              <h2 className="text-3xl font-bold text-primary mb-6">Our History</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Arunodaya Degree College was established with the vision of providing accessible and quality higher education to students in Hyderabad and surrounding regions. Since our inception, we have been committed to academic excellence and holistic student development.
                </p>
                <p>
                  Over the years, we have grown from a modest institution to a respected center of learning, offering diverse undergraduate programs in Arts, Science, and Commerce. Our college has consistently maintained high academic standards while adapting to the changing needs of students and industry.
                </p>
                <p>
                  Today, Arunodaya Degree College stands as a testament to dedication, perseverance, and a commitment to educational excellence. We continue to evolve, incorporating modern teaching methodologies and technologies while maintaining our core values of integrity, innovation, and inclusivity.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="pt-6 text-center">
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Accreditations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="bg-muted">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-primary mb-4 text-center">Accreditations & Affiliations</h2>
              <p className="text-center text-muted-foreground max-w-3xl mx-auto">
                Arunodaya Degree College is affiliated with Osmania University and recognized by the University Grants Commission (UGC). Our programs are designed to meet national educational standards and provide students with degrees that are recognized across India and internationally.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
