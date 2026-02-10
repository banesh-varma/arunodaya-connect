import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Award, Users, Building2, GraduationCap, Trophy } from "lucide-react";
import logo from "@/assets/college-logo.jpeg";
import img8 from "@/assets/img8.jpg";
import img1 from "@/assets/img1.jpg";
import img2 from "@/assets/img2.jpg";
import img3 from "@/assets/img3.jpg";
import img4 from "@/assets/img4.jpg";
import img5 from "@/assets/img5.jpg";
import img6 from "@/assets/img6.jpg";
import img7 from "@/assets/img7.jpg";
import bg from "@/assets/bg.jpg";
import industry_recognition from "@/assets/industry_recognition.jpg";
import quality_education from "@/assets/quality_education.jpg";
import experience from "@/assets/experience.jpg";
import f4 from "@/assets/f4.jpg";

const Home = () => {
  const stats = [
    { icon: Users, label: "Students", value: "1500+" },
    { icon: BookOpen, label: "Courses", value: "10+" },
    { icon: Award, label: "Faculty Members", value: "15+" },
    { icon: Trophy, label: "Years of Excellence", value: "20+" },
  ];

  const features = [
    {
      icon: GraduationCap,
      title: "Quality Education",
      img : quality_education,
      description: "Comprehensive curriculum aligned with modern industry standards",
    },
    {
      icon: Users,
      title: "Experienced Faculty",
      img : experience,
      description: "Learn from qualified professors with years of teaching experience",
    },
    {
      icon: Building2,
      img : f4,
      title: "Modern Infrastructure",
      description: "State-of-the-art facilities including labs, libraries, and sports complex",
    },
    {
      icon: Award,
      title: "Industry Recognition",
      img : industry_recognition,
      description: "Accredited programs with excellent placement records",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-success rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Welcome to <span className="text-accent">Arunodaya</span> Degree College
              </h1>
              <p className="text-xl mb-8 text-primary-foreground/90">
                Empowering minds, shaping futures. Join us in our journey of academic excellence and holistic development.
              </p>
              <div className="flex flex-wrap gap-4">
                {/* <Link to="/admissions">
                  <Button size="lg" variant="secondary" className="font-semibold">
                    Apply Now
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                    Learn More
                  </Button>
                </Link> */}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-accent rounded-full blur-2xl opacity-30 animate-pulse" />
                <img
                  src={logo}
                  alt="Arunodaya Degree College"
                  className="relative z-10 w-64 h-64 md:w-80 md:h-80 object-contain bg-background rounded-full p-8 shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Choose Us?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover what makes Arunodaya Degree College the perfect choice for your higher education
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={feature.img}
                      alt={feature.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                  </div>

                  {/* Content */}
                  <CardHeader className="relative">
                    <div className="absolute -top-8 left-6 h-14 w-14 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg">
                      <feature.icon className="h-7 w-7" />
                    </div>

                    <CardTitle className="mt-6 text-xl">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card> 

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Students Life Section */}
<section className="py-20 bg-background">
  <div className="container mx-auto px-4 text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
      Student Life at Arunodaya
    </h2>
    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
      A glimpse into our vibrant student community, activities, and campus life
    </p>
  </div>

  <div className="container mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {[
      img8,
      img4,
      img1,
      img7,
      img6,
      img5,
      img2,
      img3,
    ].map((img, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="overflow-hidden rounded-xl shadow-lg group"
      >
        <img
          src={img}
          alt="Student Life"
          className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </motion.div>
    ))}
  </div>
</section>


      <section
        className="py-20 relative bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: `url(${bg})`,
        }}
        >
        {/* Overlay to improve text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center text-white"
              >
                <h3 className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </h3>
                <p className="text-lg text-white/90">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>  
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted mb-5">
        <div className="container mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            What Our Students Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from students who built their career with us
          </p>
        </div>

        <div className="overflow-hidden px-4">
          <motion.div
            className="flex gap-8 will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            {(() => {
              const items = [
                {
                  name: "Rahul",
                  review:
                    "The college environment and faculty helped me build strong technical skills.",
                },
                {
                  name: "Swathi",
                  review:
                    "Great campus, amazing learning experience, and excellent placement support!",
                },
                {
                  name: "Arjun",
                  review: "Best college for Computer Science students!",
                },
                {
                  name: "Rahul",
                  review:
                    "The college environment and faculty helped me build strong technical skills.",
                },
                {
                  name: "Swathii",
                  review:
                    "Great campus, amazing learning experience, and excellent placement support!",
                },
                {
                  name: "Arjunn",
                  review: "Best college for Computer Science students!",
                },
              ];
              return items.concat(items).map((t, i) => (
                <Card
                  key={i}
                  className="min-w-[280px] bg-gradient-to-tr from-blue-200/10 to-red-200/30 flex-shrink-0 p-6 shadow-lg  rounded-xl border"
                >
                  <CardTitle className="text-2xl text-center mb-2">{t.name}</CardTitle>
                  <CardDescription className="text-base">{t.review}</CardDescription>
                </Card>
              ));
            })()}
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Campus Photo Gallery
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore our vibrant campus life, modern classrooms, labs, and events
          </p>
        </div>

        <div className="container mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=60",
            "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=60",
            "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=60",
            "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=800&q=60",
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=60",
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=60",
          ].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="overflow-hidden rounded-xl shadow-lg group"
            >
              <img
                src={img}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </section>


      {/* Recruiters Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Top Recruiters
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Leading companies visiting our campus for placements
          </p>
        </div>

        
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-12 items-center"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          >
            {[1, 2, 3, 4, 5, 6,7,8].map((logo) => (
              <div
                key={logo}
                className="h-20 w-40 bg-white shadow-md rounded-xl flex items-center justify-center"
              >
                <img
                  src={`https://via.placeholder.com/150?text=Company+${logo}`}
                  className="h-12 object-contain"
                  alt={logo.toString()}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary to-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Join thousands of students who have achieved their dreams at Arunodaya Degree College
            </p>
            <Link to="/admissions">
              <Button size="lg" variant="secondary" className="font-semibold text-lg px-8">
                Apply for Admission
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
