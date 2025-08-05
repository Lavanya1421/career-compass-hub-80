
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Calendar, Clock, Users, BookOpen, Search, Filter, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const examData = [
  {
    id: 1,
    name: "JEE Main",
    fullName: "Joint Entrance Examination Main",
    category: "Engineering",
    level: "Undergraduate",
    conductedBy: "National Testing Agency (NTA)",
    frequency: "Twice a year",
    applicationStart: "2024-08-01",
    applicationEnd: "2024-09-15",
    examDate: "2024-01-24 to 2024-02-01",
    resultDate: "2024-02-15",
    eligibility: {
      age: "No age limit",
      qualification: "12th pass with Physics, Chemistry, Mathematics",
      percentage: "75% in 12th (General), 65% (SC/ST)"
    },
    syllabus: {
      physics: ["Mechanics", "Thermodynamics", "Optics", "Modern Physics"],
      chemistry: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"],
      mathematics: ["Algebra", "Coordinate Geometry", "Calculus", "Statistics"]
    },
    examPattern: {
      duration: "3 hours",
      questions: "90 questions",
      subjects: "Physics, Chemistry, Mathematics",
      type: "Multiple Choice Questions",
      marking: "+4 for correct, -1 for wrong"
    },
    fees: "₹650 (General), ₹325 (SC/ST)",
    centers: "Pan India",
    description: "National level entrance exam for engineering admissions"
  },
  {
    id: 2,
    name: "NEET",
    fullName: "National Eligibility cum Entrance Test",
    category: "Medical",
    level: "Undergraduate",
    conductedBy: "National Testing Agency (NTA)",
    frequency: "Once a year",
    applicationStart: "2024-02-15",
    applicationEnd: "2024-03-15",
    examDate: "2024-05-05",
    resultDate: "2024-06-04",
    eligibility: {
      age: "17-25 years (General), 17-30 years (SC/ST/OBC)",
      qualification: "12th pass with Physics, Chemistry, Biology",
      percentage: "50% in 12th (General), 40% (SC/ST/OBC)"
    },
    syllabus: {
      physics: ["Mechanics", "Thermodynamics", "Optics", "Modern Physics"],
      chemistry: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"],
      biology: ["Botany", "Zoology", "Human Physiology", "Genetics"]
    },
    examPattern: {
      duration: "3 hours 20 minutes",
      questions: "200 questions",
      subjects: "Physics, Chemistry, Biology",
      type: "Multiple Choice Questions",
      marking: "+4 for correct, -1 for wrong"
    },
    fees: "₹1600 (General), ₹800 (SC/ST/OBC)",
    centers: "Pan India",
    description: "National level entrance exam for medical admissions"
  },
  {
    id: 3,
    name: "CAT",
    fullName: "Common Admission Test",
    category: "Management",
    level: "Postgraduate",
    conductedBy: "IIMs (Indian Institutes of Management)",
    frequency: "Once a year",
    applicationStart: "2024-07-15",
    applicationEnd: "2024-09-15",
    examDate: "2024-11-26",
    resultDate: "2024-12-15",
    eligibility: {
      age: "No age limit",
      qualification: "Bachelor's degree in any discipline",
      percentage: "50% (General), 45% (SC/ST)"
    },
    syllabus: {
      varc: ["Reading Comprehension", "Verbal Ability", "English Usage"],
      dilr: ["Data Interpretation", "Logical Reasoning", "Analytical Reasoning"],
      qa: ["Arithmetic", "Algebra", "Geometry", "Number System"]
    },
    examPattern: {
      duration: "2 hours",
      questions: "66 questions",
      subjects: "VARC, DILR, QA",
      type: "Multiple Choice + Non-MCQ",
      marking: "+3 for correct MCQ, -1 for wrong MCQ"
    },
    fees: "₹2300 (General), ₹1150 (SC/ST)",
    centers: "Major cities across India",
    description: "Premier entrance exam for MBA admissions in IIMs"
  }
];

const Exams = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [expandedExam, setExpandedExam] = useState<number | null>(null);

  const filteredExams = examData.filter(exam => {
    const matchesSearch = exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || exam.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || exam.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const categories = [...new Set(examData.map(exam => exam.category))];
  const levels = [...new Set(examData.map(exam => exam.level))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Competitive Exams
          </h1>
          <p className="text-gray-600 text-lg">Complete information about entrance exams and competitive tests</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder="Search exams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48 py-3 rounded-lg border-2 border-blue-200">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedLevel} onValueChange={setSelectedLevel}>
            <SelectTrigger className="w-full md:w-48 py-3 rounded-lg border-2 border-blue-200">
              <BookOpen className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              {levels.map(level => (
                <SelectItem key={level} value={level}>{level}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Exam Cards */}
        <div className="space-y-6">
          {filteredExams.map((exam) => (
            <Card 
              key={exam.id} 
              className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        {exam.category}
                      </Badge>
                      <Badge variant="outline">{exam.level}</Badge>
                    </div>
                    <CardTitle className="text-2xl text-blue-700">{exam.name}</CardTitle>
                    <CardDescription className="text-gray-600 mt-1">
                      {exam.fullName} • {exam.description}
                    </CardDescription>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setExpandedExam(expandedExam === exam.id ? null : exam.id)}
                  >
                    {expandedExam === exam.id ? 'Hide Details' : 'View Details'}
                  </Button>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <div>
                      <div className="text-sm font-medium">Exam Date</div>
                      <div className="text-xs">{exam.examDate}</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <div>
                      <div className="text-sm font-medium">Application</div>
                      <div className="text-xs">{exam.applicationStart} to {exam.applicationEnd}</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <div>
                      <div className="text-sm font-medium">Conducted By</div>
                      <div className="text-xs">{exam.conductedBy}</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="h-4 w-4 mr-2" />
                    <div>
                      <div className="text-sm font-medium">Frequency</div>
                      <div className="text-xs">{exam.frequency}</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">Fee: {exam.fees}</Badge>
                  <Badge variant="outline">Centers: {exam.centers}</Badge>
                </div>

                {expandedExam === exam.id && (
                  <div className="space-y-6 pt-6 border-t border-gray-100">
                    {/* Eligibility */}
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Eligibility Criteria</h4>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Age Limit:</span>
                          <p className="text-gray-600">{exam.eligibility.age}</p>
                        </div>
                        <div>
                          <span className="font-medium">Qualification:</span>
                          <p className="text-gray-600">{exam.eligibility.qualification}</p>
                        </div>
                        <div>
                          <span className="font-medium">Minimum %:</span>
                          <p className="text-gray-600">{exam.eligibility.percentage}</p>
                        </div>
                      </div>
                    </div>

                    {/* Exam Pattern */}
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Exam Pattern</h4>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                          <div><span className="font-medium">Duration:</span> {exam.examPattern.duration}</div>
                          <div><span className="font-medium">Questions:</span> {exam.examPattern.questions}</div>
                          <div><span className="font-medium">Type:</span> {exam.examPattern.type}</div>
                        </div>
                        <div className="space-y-2">
                          <div><span className="font-medium">Subjects:</span> {exam.examPattern.subjects}</div>
                          <div><span className="font-medium">Marking:</span> {exam.examPattern.marking}</div>
                        </div>
                      </div>
                    </div>

                    {/* Syllabus */}
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Syllabus</h4>
                      <Accordion type="single" collapsible className="w-full">
                        {Object.entries(exam.syllabus).map(([subject, topics], index) => (
                          <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-left capitalize">
                              {subject} ({(topics as string[]).length} topics)
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="grid md:grid-cols-2 gap-2">
                                {(topics as string[]).map((topic, topicIndex) => (
                                  <div key={topicIndex} className="flex items-center text-sm text-gray-600">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                                    {topic}
                                  </div>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4">
                      <Button>
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Official Website
                      </Button>
                      <Button variant="outline">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Download Syllabus
                      </Button>
                      <Button variant="outline">
                        Save for Later
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredExams.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No exams found matching your criteria.</p>
            <Button 
              onClick={() => {setSearchTerm(''); setSelectedCategory('all'); setSelectedLevel('all');}} 
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}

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

export default Exams;
