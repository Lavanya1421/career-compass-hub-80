
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, ExternalLink, Star, Calendar, Clock, Filter, Sparkles, Cpu, Code, Palette, Zap, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { techTools, type TechTool } from '@/data/techTools';

const TechBlog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');

  const filteredTools = techTools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.helpDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesTag = selectedTag === 'all' || tool.tags.includes(selectedTag);
    return matchesSearch && matchesCategory && matchesTag;
  });

  const categories = Array.from(new Set(techTools.map(tool => tool.category)));
  const allTags = Array.from(new Set(techTools.flatMap(tool => tool.tags)));
  const popularTags = ['AI', 'Coding', 'Design', 'Creative', 'Development', 'Free', 'Learning'];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & ML': return <Cpu className="h-4 w-4" />;
      case 'Development': return <Code className="h-4 w-4" />;
      case 'Design': return <Palette className="h-4 w-4" />;
      case 'Learning': return <Sparkles className="h-4 w-4" />;
      case 'Productivity': return <Zap className="h-4 w-4" />;
      case 'Cloud': return <Sparkles className="h-4 w-4" />;
      case 'Data & Analytics': return <Cpu className="h-4 w-4" />;
      case 'AI Resources': return <Cpu className="h-4 w-4" />;
      default: return <Sparkles className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-purple-100">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Tech & AI Hub
          </h1>
          <p className="text-gray-600 text-lg">Discover 50+ AI tools and technology resources for learning and career growth</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder="Search AI tools, resources, and platforms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-3 rounded-lg border-2 border-purple-200 focus:border-purple-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
            >
              <Filter className="h-4 w-4 mr-2" />
              All Categories ({techTools.length})
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {getCategoryIcon(category)}
                <span className="ml-2">{category} ({techTools.filter(t => t.category === category).length})</span>
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedTag === 'all' ? 'default' : 'outline'}
              className="cursor-pointer px-3 py-1"
              onClick={() => setSelectedTag('all')}
            >
              All Tags
            </Badge>
            {popularTags.map(tag => (
              <Badge
                key={tag}
                variant={selectedTag === tag ? 'default' : 'outline'}
                className="cursor-pointer px-3 py-1"
                onClick={() => setSelectedTag(tag)}
              >
                {tag} ({techTools.filter(t => t.tags.includes(tag)).length})
              </Badge>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-purple-600">{techTools.length}+</div>
            <div className="text-sm text-gray-600">Total Tools</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-green-600">{techTools.filter(t => !t.isPremium).length}</div>
            <div className="text-sm text-gray-600">Free Tools</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-blue-600">{categories.length}</div>
            <div className="text-sm text-gray-600">Categories</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-orange-600">{techTools.filter(t => t.category === 'AI & ML' || t.category === 'AI Resources').length}</div>
            <div className="text-sm text-gray-600">AI Tools</div>
          </Card>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <Card key={tool.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(tool.category)}
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                      {tool.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    {tool.isPremium ? (
                      <Badge variant="destructive" className="text-xs">
                        <DollarSign className="h-3 w-3 mr-1" />
                        Paid
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                        Free
                      </Badge>
                    )}
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-purple-600 transition-colors">
                  {tool.name}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm">
                    <p className="font-medium text-gray-700 mb-1">Use Case:</p>
                    <p className="text-gray-600">{tool.useCase}</p>
                  </div>

                  {tool.skillRequired && (
                    <div className="text-sm">
                      <p className="font-medium text-gray-700 mb-1">Skills Required:</p>
                      <p className="text-gray-600">{tool.skillRequired}</p>
                    </div>
                  )}

                  <div className="text-sm">
                    <p className="font-medium text-gray-700 mb-1">How it helps learners:</p>
                    <p className="text-gray-600">{tool.helpDescription}</p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {tool.tags.slice(0, 4).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {tool.tags.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{tool.tags.length - 4} more
                      </Badge>
                    )}
                  </div>

                  <Button className="w-full mt-4" asChild>
                    <a href={tool.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Explore {tool.name}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tools found matching your criteria.</p>
            <Button 
              onClick={() => {setSearchTerm(''); setSelectedCategory('all'); setSelectedTag('all');}} 
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Featured Section */}
        <Card className="bg-gradient-to-r from-purple-500 to-blue-500 text-white mt-8">
          <CardHeader>
            <CardTitle className="text-2xl">Stay Ahead of the Curve</CardTitle>
            <CardDescription className="text-purple-100">
              Get weekly insights on the latest AI tools and technology trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input 
                placeholder="Enter your email" 
                className="bg-white/20 border-white/30 placeholder-white/70 text-white"
              />
              <Button variant="secondary">
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link to="/">← Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TechBlog;
