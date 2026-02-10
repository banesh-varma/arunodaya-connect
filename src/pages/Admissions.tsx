import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Calendar, CheckCircle, Download, AlertCircle } from "lucide-react";
import computerlab from "@/assets/computerlab.jpg"
import sciencelab from "@/assets/general-science.png"
import library from "@/assets/library.jpg"
import bgadmission from "@/assets/bgadmission.png"


const features = [
  { title: "Experienced Faculty", desc: "Qualified and dedicated teaching staff" },
  { title: "Modern Infrastructure", desc: "Labs, library, and smart classrooms" },
  { title: "Career Guidance", desc: "Placement & higher education support" },
  { title: "Holistic Growth", desc: "Sports, NCC, NSS & cultural activities" },
];

const Admissions = () => {
  const eligibility = [
    {
      program: "B.A. (Bachelor of Arts)",
      criteria: "10+2 or equivalent from any recognized board",
    },
    {
      program: "B.Sc. (Bachelor of Science)",
      criteria: "10+2 with Science stream (PCM/PCB) from recognized board",
    },
    {
      program: "B.Com. (Bachelor of Commerce)",
      criteria: "10+2 or equivalent from any recognized board",
    },
  ];

  const timeline = [
    { step: "Application Release", date: "March 2025", status: "upcoming" },
    { step: "Last Date to Apply", date: "May 31, 2025", status: "upcoming" },
    { step: "Merit List Announcement", date: "June 15, 2025", status: "upcoming" },
    { step: "Admission & Fee Payment", date: "June 20-30, 2025", status: "upcoming" },
    { step: "Classes Begin", date: "July 2025", status: "upcoming" },
  ];

  const documents = [
    "10th Mark Sheet",
    "12th Mark Sheet",
    "Transfer Certificate",
    "Migration Certificate (if applicable)",
    "Caste Certificate (if applicable)",
    "Income Certificate (for fee concession)",
    "Aadhar Card",
    "Passport Size Photographs (4 copies)",
  ];

  return (
    <div className="min-h-screen py-12">
        <div className="w-full h-[260px] bg-cover bg-center mb-8 flex justify-center items-center"
          style={{ backgroundImage: `url(${bgadmission})` }}
        >
          <h1 className="text-5xl text-white font-bold text-center" >Arunodaya Degree College</h1>
        </div>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Admissions 2026-27</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join Arunodaya Degree College and embark on your journey to academic excellence
          </p>
        </motion.div>

        {/* Important Notice */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="border-2 border-accent bg-accent/5">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <AlertCircle className="h-6 w-6 text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg text-accent mb-2">Admissions Open!</h3>
                  <p className="text-muted-foreground">
                    Applications for the academic year 2025-26 are now open. Apply before May 31, 2025 to secure your seat.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div> */}
        <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  className="relative mb-16 rounded-2xl overflow-hidden shadow-xl"
>
  <img
    src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/201905/BC-Science-May27-1_770.jpeg"
    alt="College Campus"
    className="w-full h-[420px] object-cover"
  />
  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
    <div className="text-center text-white px-6">
      <h2 className="text-3xl md:text-4xl font-bold mb-3">
        Shaping Futures, Building Careers
      </h2>
      <p className="max-w-2xl mx-auto text-lg opacity-90">
        Discover quality education, experienced faculty, and a vibrant campus life
      </p>
    </div>
  </div>
</motion.div>
<motion.div className="mb-16">
  <Card>
    <CardHeader>
      <CardTitle>Facilities</CardTitle>
    </CardHeader>
    <CardContent className="grid md:grid-cols-3 gap-6 text-center">
      <div>
        <img src={computerlab} alt="" />
        <h4 className="font-semibold">Computer Labs</h4>
        <p className="text-sm text-muted-foreground">
          Well-equipped labs with internet access.
        </p>
      </div>
      <div>
        <img src={sciencelab} alt="" />
        <h4 className="font-semibold">Science Labs</h4>
        <p className="text-sm text-muted-foreground">
          Fully functional labs for practical learning.
        </p>
      </div>
      <div>
        <img src={library} alt="" />
        <h4 className="font-semibold">Library</h4>
        <p className="text-sm text-muted-foreground">
          Rich collection of books, journals, and digital resources.
        </p>
      </div>
    </CardContent>
  </Card>
</motion.div>

<motion.section
      className="py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Section Heading */}
      <motion.h2
        className="text-3xl font-bold text-center text-brand-maroon mb-10"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Why Choose Arunodaya?
      </motion.h2>

      {/* Feature Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -6 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <h4 className="font-semibold text-lg mb-2">
                  {f.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {f.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>




        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Eligibility Criteria */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  Eligibility Criteria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eligibility.map((item, index) => (
                    <motion.div
                      key={item.program}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="border-l-4 border-primary pl-4 py-2"
                    >
                      <h4 className="font-semibold text-foreground mb-1">{item.program}</h4>
                      <p className="text-sm text-muted-foreground">{item.criteria}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          {/* <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="secondary" className="w-full justify-start" size="lg">
                  <FileText className="mr-2 h-5 w-5" />
                  Apply Online
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" size="lg">
                  <Download className="mr-2 h-5 w-5" />
                  Download Prospectus
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" size="lg">
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Visit
                </Button>
              </CardContent>
            </Card>
          </motion.div> */}
        </div>

        {/* Admission Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-primary" />
                Admission Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4"
                  >
                    <div className="flex-shrink-0 w-32 text-right">
                      <span className="text-sm font-semibold text-primary">{item.date}</span>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{item.step}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Required Documents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                Required Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {documents.map((doc, index) => (
                  <motion.div
                    key={doc}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                    <span className="text-muted-foreground">{doc}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact for Admission */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="bg-muted">
            <CardContent className="pt-6 text-center">
              <h3 className="text-2xl font-bold text-primary mb-4">Need Help with Admissions?</h3>
              <p className="text-muted-foreground mb-6">
                Our admissions team is here to assist you. Contact us for any queries regarding the admission process.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg">
                  Contact Admissions Office
                </Button>
                <Button size="lg" variant="outline">
                  View FAQ
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div> */}
      </div>
    </div>
  );
};

export default Admissions;
