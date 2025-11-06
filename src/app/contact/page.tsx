import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Mail, 
  MessageCircle, 
  Phone, 
  Clock,
  Heart,
  Send,
  ExternalLink
} from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Get in touch with Medi Care for medical inquiries, collaborations, or feedback
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Contact Information */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Contact Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Get in Touch
              </CardTitle>
              <CardDescription>
                We're here to help with your medical information needs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Telegram Contact */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Connect on Telegram</h3>
                    <p className="text-muted-foreground mb-4">
                      Get instant responses to your medical queries through our Telegram channel
                    </p>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        <MessageCircle className="h-3 w-3 mr-1" />
                        Fast Response
                      </Badge>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        <Clock className="h-3 w-3 mr-1" />
                        Available 24/7
                      </Badge>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                      <Send className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <a 
                    href="https://t.me/drmaksudaruhi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    <span>Message on Telegram</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Location Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-sm text-muted-foreground">
                      Kolkata, West Bengal<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Mail className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-sm text-muted-foreground">
                      Contact us through Telegram<br />
                      for fastest response
                    </p>
                  </div>
                </div>
              </div>

              {/* Response Time Information */}
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold mb-3">Response Times</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Telegram Messages</span>
                    <Badge variant="outline">Within 1-2 hours</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">General Inquiries</span>
                    <Badge variant="outline">Within 24 hours</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Medical Consultations</span>
                    <Badge variant="outline">As per availability</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* About Medi Care */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                About Medi Care
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Medi Care is your trusted source for comprehensive medical information and health advice. 
                  Our platform features articles written by qualified medical professionals covering various 
                  health topics, from general wellness to specialized medical conditions.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We are committed to providing accurate, up-to-date medical information that helps our 
                  readers make informed health decisions. Our content covers a wide range of topics including 
                  cardiology, neurology, pediatrics, mental health, nutrition, and more.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you're looking for information about specific medical conditions, treatment options, 
                  or general health tips, Medi Care is here to provide reliable medical knowledge in an 
                  easy-to-understand format.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Links */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link href="/" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">Home</div>
                  <div className="text-sm text-muted-foreground">Browse latest medical articles</div>
                </Link>
                <Link href="/posts" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">All Posts</div>
                  <div className="text-sm text-muted-foreground">Explore our complete article collection</div>
                </Link>
                <Link href="/admin/login" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">Admin Portal</div>
                  <div className="text-sm text-muted-foreground">For medical professionals</div>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Popular Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Popular Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  General Health
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Cardiology
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Neurology
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Pediatrics
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Mental Health
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Nutrition
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Men's Health
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Women's Health
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Medical Disclaimer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The information provided on Medi Care is for educational purposes only and should not 
                be considered as medical advice. Always consult with qualified healthcare professionals 
                for medical diagnosis and treatment.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}