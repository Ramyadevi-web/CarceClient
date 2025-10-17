import { Facebook, Linkedin, Twitter,Instagram ,Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1E3A8A] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 lg:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Organization Info */}
          <div className="space-y-4">
            <h3 className="text-xl lg:text-2xl font-bold" data-testid="footer-org-name">CARcE</h3>
            <p className="text-sm text-white/90 leading-relaxed">
              Council for Academic Research and Coastal Empowerment
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              A youth-driven initiative dedicated to empowering coastal communities through research, education and grassroots engagement.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="mailto:in.com"
                className="flex items-center space-x-3 text-sm text-white/90 hover:text-white transition-colors hover-elevate rounded-md p-2 -ml-2"
                data-testid="link-email"
              >
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>marshall.carce@gmail.com</span>
              </a>
              <div className="flex items-center space-x-3 text-sm text-white/90">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span data-testid="text-phone">+91-6369448490</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Follow Us</h4>
            <div className="flex space-x-4">
              {/* <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors hover-elevate"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a> t51
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors hover-elevate"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a> */}
              <a
                href="https://www.instagram.com/c.a.r.c.e_india_?igsh=bXd4Ymw0a2h2b29j&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors hover-elevate"
                data-testid="link-facebook"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-4 pt-8 border-t border-white/20 text-center">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} Council for Academic Research and Coastal Empowerment (CARcE). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
