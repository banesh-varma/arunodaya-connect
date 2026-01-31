import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/college-logo.jpeg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* College Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Logo" className="h-12 w-12 object-contain bg-background rounded-full p-1" />
              <div>
                <h3 className="font-bold text-lg">Arunodaya Degree College</h3>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Empowering students with quality education and holistic development since establishment.
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-sm hover:text-accent transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="text-sm hover:text-accent transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="text-sm hover:text-accent transition-colors">
                  Faculty
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-bold text-lg mb-4">Programs</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/courses/arts" className="text-sm hover:text-accent transition-colors">
                  Bachelor of Arts
                </Link>
              </li>
              <li>
                <Link to="/courses/science" className="text-sm hover:text-accent transition-colors">
                  Bachelor of Science
                </Link>
              </li>
              <li>
                <Link to="/courses/commerce" className="text-sm hover:text-accent transition-colors">
                  Bachelor of Commerce
                </Link>
              </li>
              <li>
                <Link to="/courses/bba" className="text-sm hover:text-accent transition-colors">
                  Bachelor of Business Administration
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Dilsukhnagar, Hyderabad, Telangana, India
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm">040-29559949, 7799977023, 9951178206, 9949139275, 7799977025</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm">sriarunodayacolleges@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center">
          <p className="text-sm text-primary-foreground/80">
            &copy; {new Date().getFullYear()} Arunodaya Degree College. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
