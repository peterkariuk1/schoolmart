import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">Company Info</h3>
            <div className="space-y-3">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">About Us</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Careers</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Blog</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Contact Us</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Press</a>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">Customer Service</h3>
            <div className="space-y-3">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Help Center</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Order Tracking</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Returns & Exchanges</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">FAQs</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Shipping Info</a>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">Shop Categories</h3>
            <div className="space-y-3">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Books</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Stationery</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Office Supplies</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Gift Sets</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-smooth">Art Materials</a>
            </div>
          </div>

          {/* Newsletter & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Stay Connected</h3>
              <p className="text-muted-foreground mb-4">Get the latest updates on new products and exclusive offers.</p>
              
              <div className="flex space-x-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1"
                />
                <Button variant="hero" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@stationerybooks.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>123 Commerce St, City, State 12345</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-primary-foreground">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-primary-foreground">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-primary-foreground">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-primary hover:text-primary-foreground">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2025 Stationery & Books. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">Terms of Service</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer