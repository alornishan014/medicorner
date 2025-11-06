import Link from 'next/link';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const categories = [
  { name: 'General Health', href: '/posts?category=general' },
  { name: 'Cardiology', href: '/posts?category=cardiology' },
  { name: 'Neurology', href: '/posts?category=neurology' },
  { name: 'Pediatrics', href: '/posts?category=pediatrics' },
  { name: 'Men\'s Health', href: '/posts?category=men-health' },
  { name: 'Women\'s Health', href: '/posts?category=women-health' },
  { name: 'Mental Health', href: '/posts?category=mental-health' },
  { name: 'Nutrition', href: '/posts?category=nutrition' },
];

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'All Posts', href: '/posts' },
  { name: 'Contact', href: '/contact' },
  { name: 'Admin Login', href: '/admin/login' },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Disclaimer', href: '/disclaimer' },
];

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-red-500" />
              <span className="text-xl font-bold">Medi Care</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Your trusted source for medical information, disease treatments, and health advice from qualified medical professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Medical Categories</h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={category.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact & Legal</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Kolkata, West Bengal, India</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href="https://t.me/drmaksudaruhi" className="hover:text-foreground transition-colors">
                  Telegram: @drmaksudaruhi
                </a>
              </div>
            </div>
            <div className="space-y-2 pt-4 border-t">
              {legalLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2025 Medi Care. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>Disclaimer:</strong> This content is for informational purposes only. Always consult a qualified healthcare provider.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}