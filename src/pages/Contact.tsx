import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  // Validation state
  const [errors, setErrors] = useState<any>({});

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validate form fields
  const validateForm = () => {
    let tempErrors: any = {};

    if (!form.name.trim()) tempErrors.name = "Name is required";
    if (!form.email.trim()) tempErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      tempErrors.email = "Invalid email format";

    if (!form.phone.trim()) tempErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(form.phone))
      tempErrors.phone = "Phone must be 10 digits";

    if (!form.subject.trim()) tempErrors.subject = "Subject is required";

    if (!form.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "Arunodaya Degree College\nHyderabad, Telangana\nIndia - 500001",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "040-29559949, 7799977023, 9951178206, 9949139275, 7799977025",
    },
    {
      icon: Mail,
      title: "Email",
      content: "sriarunodayacolleges@gmail.com",
    },
    {
      icon: Clock,
      title: "Office Hours",
      content: "Monday - Friday: 9:00 AM - 5:00 PM\nSaturday: 9:00 AM - 1:00 PM",
    },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbw4ODReGfk0KRQnfyQGPYDuA_Ks9UIqwPrFCK-4dmkFbwr-69qZc9TBQ0aJTr7wrXP_/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      alert("✅ Message sent successfully!");

      // Reset form
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Failed to send message.");
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get in touch with us for any inquiries or visit our campus
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 text-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">{info.title}</h3>
                  <p className="text-sm text-muted-foreground whitespace-pre-line">{info.content}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 border-indigo-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
          {/* NAME */}
          <div>
              <label className="font-medium">Full Name</label>
            <Input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            {/* EMAIL */}
            <div>
              <label className="font-medium">Email</label>
              <Input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            {/* PHONE */}
            <div>
              <label className="font-medium">Phone Number</label>
              <Input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="9876543210"
              />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
            </div>

            {/* SUBJECT */}
            <div>
              <label className="font-medium">Subject</label>
              <Input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is this about?"
              />
              {errors.subject && (
                <p className="text-red-500 text-sm">{errors.subject}</p>
              )}
            </div>

            {/* MESSAGE */}
            <div>
              <label className="font-medium">Message</label>
              <Textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="min-h-[150px]"
              />
              {errors.message && (
                <p className="text-red-500 text-sm">{errors.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" size="lg">
              Send Message
            </Button>
          </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="h-full bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 border-indigo-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Our Location</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <iframe
                  title="Hyderabad Degree College Location"
                  src="https://www.google.com/maps?q=17.3699226,78.5200556&z=17&output=embed"
                  className="w-full h-[500px] rounded-b-lg border-0"
                  loading="lazy"
                ></iframe>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Visit Us CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
            <CardContent className="pt-6 text-center">
              <h3 className="text-3xl font-bold mb-4">Visit Our Campus</h3>
              <p className="text-lg mb-6 text-primary-foreground/90 max-w-2xl mx-auto">
                We welcome you to visit our campus and experience our facilities firsthand. Schedule a campus tour to see what makes Arunodaya special.
              </p>
              <Button variant="secondary" size="lg" className="font-semibold">
                Schedule a Campus Tour
              </Button>
            </CardContent>
          </Card>
        </motion.div> */}
      </div>
    </div>
  );
};

export default Contact;
