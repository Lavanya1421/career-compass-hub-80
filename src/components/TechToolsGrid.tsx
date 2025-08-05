
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExternalLink, Search, Star, Crown } from 'lucide-react';
import { techTools, getAllCategories, getToolsByCategory } from '@/data/techTools';

const TechToolsGrid: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const categories = getAllCategories();

  const filteredTools = techTools.filter(tool =>
    tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const ToolCard = ({ tool }: { tool: typeof techTools[0] }) => (
    <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500 relative group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">{tool.icon}</div>
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                {tool.name}
                {tool.isPremium && <Crown className="h-4 w-4 text-yellow-500" />}
              </CardTitle>
              <Badge variant="outline" className="text-xs mt-1">
                {tool.category}
              </Badge>
            </div>
          </div>
        </div>
        <CardDescription className="text-sm text-gray-600 mt-2">
          {tool.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-1 mb-4">
          {tool.tags.slice(0, 3).map((tag, idx) => (
            <Badge key={idx} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <Button 
          asChild 
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          size="sm"
        >
          <a href={tool.link} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4 mr-2" />
            Explore Tool
          </a>
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          🚀 Tech & AI Hub
        </h2>
        <p className="text-gray-600 text-lg mb-6">
          Discover 30+ powerful tools and platforms to enhance your knowledge and skills
        </p>
        
        {/* Search */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search tools..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Tools Grid */}
      {searchTerm ? (
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Search Results ({filteredTools.length})
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      ) : (
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
            <TabsTrigger value="all">All Tools</TabsTrigger>
            {categories.slice(0, 5).map(category => (
              <TabsTrigger key={category} value={category} className="text-xs">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="space-y-8">
            {categories.map(category => {
              const categoryTools = getToolsByCategory(category);
              return (
                <section key={category}>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                    <Star className="h-6 w-6 text-blue-600" />
                    {category} ({categoryTools.length})
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryTools.map(tool => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                </section>
              );
            })}
          </TabsContent>

          {categories.map(category => (
            <TabsContent key={category} value={category}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getToolsByCategory(category).map(tool => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
};

export default TechToolsGrid;
