
import React, { useEffect } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselApi } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Search, Bot, FileText, Building, Compass, Briefcase } from 'lucide-react';

const JobCarousel = () => {
  const [api, setApi] = React.useState<CarouselApi>();

  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000); // Auto-scroll every 4 seconds

    return () => clearInterval(interval);
  }, [api]);

  const carouselItems = [
    {
      id: 1,
      title: "Career Explorer",
      description: "Discover your perfect career path with AI-powered guidance",
      icon: Compass,
      link: "/careers",
      gradient: "from-blue-500 to-purple-600",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Tech & AI Hub",
      description: "Explore cutting-edge technology careers and AI opportunities",
      icon: Bot,
      link: "/tech-blog",
      gradient: "from-green-500 to-teal-600",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Resume Builder",
      description: "Create professional resumes that get you hired",
      icon: FileText,
      link: "/resume-builder",
      gradient: "from-orange-500 to-red-600",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Government Jobs",
      description: "Find prestigious government positions and exam preparation",
      icon: Building,
      link: "/jobs",
      gradient: "from-indigo-500 to-blue-600",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&h=300&fit=crop"
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Explore Career Opportunities
        </h2>
        <p className="text-gray-600 text-lg">Your journey to the perfect career starts here</p>
      </div>
      
      <Carousel 
        className="w-full" 
        opts={{ align: "start", loop: true }}
        setApi={setApi}
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {carouselItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <CarouselItem key={item.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  <div className="relative">
                    <div className={`h-40 bg-gradient-to-br ${item.gradient} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/20"></div>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover mix-blend-overlay"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <IconComponent className="h-12 w-12 text-white" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{item.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{item.description}</p>
                    <Button asChild className="w-full group-hover:scale-105 transition-transform">
                      <Link to={item.link}>
                        Explore Now
                        <Search className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );
};

export default JobCarousel;
