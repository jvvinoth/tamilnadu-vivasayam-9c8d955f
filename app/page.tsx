"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { siteContent } from "@/lib/siteContent";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌾</span>
              <span className="font-bold text-lg sm:text-xl">{siteContent.business.name}</span>
            </div>
            <nav className="hidden md:flex gap-6">
              <a href="#products" className="text-sm font-medium hover:underline">Products</a>
              <a href="#categories" className="text-sm font-medium hover:underline">Categories</a>
              <a href="#testimonials" className="text-sm font-medium hover:underline">Reviews</a>
              <a href="#contact" className="text-sm font-medium hover:underline">Contact</a>
            </nav>
            <a href={`tel:${siteContent.business.phone}`}>
              <Button size="sm" className="hidden sm:flex">
                Call: {siteContent.business.phone}
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-green-50 to-white py-12 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">
                {siteContent.business.tagline}
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {siteContent.hero.headline}
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground">
                {siteContent.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-base" asChild>
                  <a href="#products">{siteContent.hero.cta}</a>
                </Button>
                <Button size="lg" variant="outline" className="text-base" asChild>
                  <a href="#contact">{siteContent.hero.ctaSecondary}</a>
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                {siteContent.trustBadges.map((badge) => (
                  <div key={badge.id} className="flex items-center gap-2">
                    <span className="text-xl">{badge.icon}</span>
                    <div>
                      <p className="text-sm font-semibold">{badge.title}</p>
                      <p className="text-xs text-muted-foreground">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.image}
                alt="Premium Tamil Nadu Rice"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Promotions Banner */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-white text-green-700">
                {siteContent.promotions.badge}
              </Badge>
              <div>
                <p className="font-bold text-base sm:text-lg">{siteContent.promotions.title}</p>
                <p className="text-sm text-green-50">{siteContent.promotions.description}</p>
              </div>
            </div>
            <Button variant="secondary" className="bg-white text-green-700 hover:bg-green-50" asChild>
              <a href="#contact">{siteContent.promotions.cta}</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Premium quality rice and agricultural products from Tamil Nadu&apos;s finest farms
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 right-3 bg-green-600">
                      {product.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                  <CardDescription className="text-sm mb-3">
                    {product.description}
                  </CardDescription>
                  <p className="text-2xl font-bold text-green-600">{product.price}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button className="w-full" asChild>
                    <a href="#contact">Order Now</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Product Categories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our wide range of agricultural products for all your farming needs
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteContent.categories.map((category) => (
              <Card key={category.id} className="group hover:shadow-xl transition-all cursor-pointer border-2 hover:border-green-600">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-5xl">{category.icon}</span>
                    <Badge variant="outline">{category.productCount}</Badge>
                  </div>
                  <CardTitle className="text-xl">{category.name}</CardTitle>
                  <CardDescription className="text-base">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="relative h-32 rounded-md overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600" asChild>
                    <a href="#contact">Explore Category</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by farmers and businesses across Tamil Nadu
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-base">{testimonial.name}</CardTitle>
                      <CardDescription className="text-xs">
                        {testimonial.role}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">&quot;{testimonial.text}&quot;</p>
                  <p className="text-xs text-green-600 font-semibold mt-3">
                    📍 {testimonial.location}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {siteContent.newsletter.title}
            </h2>
            <p className="text-lg text-green-50 mb-8">
              {siteContent.newsletter.description}
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-4">
              <Input
                type="email"
                placeholder={siteContent.newsletter.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white text-black flex-1"
                required
              />
              <Button type="submit" size="lg" variant="secondary" className="bg-white text-green-700 hover:bg-green-50">
                {siteContent.newsletter.cta}
              </Button>
            </form>
            <p className="text-sm text-green-50">
              {siteContent.newsletter.incentive}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                {siteContent.contact.title}
              </h2>
              <p className="text-lg text-muted-foreground">
                {siteContent.contact.description}
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📞</span>
                      <div>
                        <p className="font-semibold">Phone</p>
                        <a href={`tel:${siteContent.contact.info.phone}`} className="text-green-600 hover:underline">
                          {siteContent.contact.info.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">✉️</span>
                      <div>
                        <p className="font-semibold">Email</p>
                        <a href={`mailto:${siteContent.contact.info.email}`} className="text-green-600 hover:underline">
                          {siteContent.contact.info.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📍</span>
                      <div>
                        <p className="font-semibold">Locations</p>
                        <p className="text-muted-foreground">{siteContent.contact.info.locations}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🕒</span>
                      <div>
                        <p className="font-semibold">Business Hours</p>
                        <p className="text-muted-foreground">{siteContent.contact.info.hours}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form 
                    action={`mailto:${siteContent.contact.info.email}`}
                    method="post"
                    encType="text/plain"
                    className="space-y-4"
                  >
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        {siteContent.contact.formFields.name}
                      </label>
                      <Input id="name" name="name" required />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        {siteContent.contact.formFields.email}
                      </label>
                      <Input id="email" name="email" type="email" required />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        {siteContent.contact.formFields.phone}
                      </label>
                      <Input id="phone" name="phone" type="tel" required />
                    </div>
                    <div>
                      <label htmlFor="location" className="block text-sm font-medium mb-2">
                        {siteContent.contact.formFields.location}
                      </label>
                      <Input id="location" name="location" placeholder="e.g., Chennai, Thanjavur" />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        {siteContent.contact.formFields.message}
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      {siteContent.contact.formFields.submit}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🌾</span>
                <span className="font-bold text-xl text-white">{siteContent.business.name}</span>
              </div>
              <p className="text-sm mb-4">{siteContent.footer.about}</p>
              <p className="text-xs text-green-400 font-semibold">{siteContent.footer.tagline}</p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {siteContent.footer.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-sm hover:text-green-400 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-bold text-white mb-4">Categories</h3>
              <ul className="space-y-2">
                {siteContent.footer.categories.map((category, index) => (
                  <li key={index}>
                    <a href={category.href} className="text-sm hover:text-green-400 transition-colors">
                      {category.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-white mb-4">Contact Us</h3>
              <div className="space-y-3 text-sm">
                <p>
                  <span className="font-semibold text-white">Phone:</span><br />
                  <a href={`tel:${siteContent.business.phone}`} className="hover:text-green-400">
                    {siteContent.business.phone}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-white">Email:</span><br />
                  <a href={`mailto:${siteContent.business.email}`} className="hover:text-green-400 break-all">
                    {siteContent.business.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-white">We Serve:</span><br />
                  {siteContent.footer.locations.join(", ")}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm">{siteContent.footer.copyright}</p>
              <div className="flex gap-4">
                <a href="#" className="text-sm hover:text-green-400">Privacy Policy</a>
                <a href="#" className="text-sm hover:text-green-400">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
