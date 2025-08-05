import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Download, Plus, Trash2, Eye, Palette, User, GraduationCap, Briefcase, Award, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  year: string;
  cgpa: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string;
  link: string;
  duration: string;
}

interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  location: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
}

const templates = [
  { 
    id: 1, 
    name: "ATS-Friendly", 
    color: "bg-gray-100", 
    description: "Optimized for applicant tracking systems",
    preview: "Simple, clean layout with clear sections and minimal formatting"
  },
  { 
    id: 2, 
    name: "Modern", 
    color: "bg-blue-100", 
    description: "Contemporary design with visual appeal",
    preview: "Stylish layout with color accents and modern typography"
  },
  { 
    id: 3, 
    name: "Minimal", 
    color: "bg-green-100", 
    description: "Simple and elegant layout",
    preview: "Clean, minimalist design focusing on content"
  },
  { 
    id: 4, 
    name: "Creative", 
    color: "bg-purple-100", 
    description: "Perfect for creative professionals",
    preview: "Unique layout with creative elements and visual hierarchy"
  },
  { 
    id: 5, 
    name: "Executive", 
    color: "bg-orange-100", 
    description: "Professional design for senior roles",
    preview: "Sophisticated layout suitable for executive positions"
  }
];

const ResumeBuilder = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: '', email: '', phone: '', location: '', linkedin: '', github: '', portfolio: '', summary: ''
  });
  const [education, setEducation] = useState<Education[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');

  const addEducation = () => {
    setEducation([...education, {
      id: Date.now().toString(),
      institution: '', degree: '', field: '', year: '', cgpa: ''
    }]);
  };

  const addProject = () => {
    setProjects([...projects, {
      id: Date.now().toString(),
      title: '', description: '', technologies: '', link: '', duration: ''
    }]);
  };

  const addExperience = () => {
    setExperience([...experience, {
      id: Date.now().toString(),
      company: '', position: '', duration: '', description: '', location: ''
    }]);
  };

  const addAchievement = () => {
    setAchievements([...achievements, {
      id: Date.now().toString(),
      title: '', description: '', date: ''
    }]);
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const getTemplateStyle = (templateId: number) => {
    const styles = {
      1: 'bg-white border text-gray-800', // ATS-Friendly
      2: 'bg-white border-l-4 border-l-blue-500 text-gray-800', // Modern
      3: 'bg-gray-50 border text-gray-700', // Minimal
      4: 'bg-gradient-to-br from-purple-50 to-pink-50 border text-gray-800', // Creative
      5: 'bg-white border-2 border-gray-300 text-gray-900' // Executive
    };
    return styles[templateId as keyof typeof styles] || styles[1];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Professional Resume Builder
          </h1>
          <p className="text-gray-600 text-lg">Create a standout resume with our advanced builder and multiple design templates</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Template Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Choose Your Template
                </CardTitle>
                <CardDescription>Select a template that matches your industry and style preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedTemplate === template.id 
                          ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' 
                          : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                      }`}
                      onClick={() => setSelectedTemplate(template.id)}
                    >
                      <div className={`h-20 rounded mb-3 ${template.color} flex items-center justify-center text-xs text-gray-600`}>
                        Preview
                      </div>
                      <h3 className="font-semibold text-lg">{template.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                      <p className="text-xs text-gray-500">{template.preview}</p>
                      {selectedTemplate === template.id && (
                        <Badge className="mt-2 bg-blue-100 text-blue-700">Selected</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Form Tabs */}
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="personal" className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Personal
                </TabsTrigger>
                <TabsTrigger value="education" className="flex items-center gap-1">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </TabsTrigger>
                <TabsTrigger value="experience" className="flex items-center gap-1">
                  <Briefcase className="h-4 w-4" />
                  Experience
                </TabsTrigger>
                <TabsTrigger value="skills" className="flex items-center gap-1">
                  <Settings className="h-4 w-4" />
                  Skills
                </TabsTrigger>
                <TabsTrigger value="achievements" className="flex items-center gap-1">
                  <Award className="h-4 w-4" />
                  Achievements
                </TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Your basic contact information and professional summary</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Full Name *"
                        value={personalInfo.name}
                        onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
                      />
                      <Input
                        placeholder="Email Address *"
                        type="email"
                        value={personalInfo.email}
                        onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                      />
                      <Input
                        placeholder="Phone Number *"
                        value={personalInfo.phone}
                        onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                      />
                      <Input
                        placeholder="Location (City, State)"
                        value={personalInfo.location}
                        onChange={(e) => setPersonalInfo({...personalInfo, location: e.target.value})}
                      />
                      <Input
                        placeholder="LinkedIn Profile URL"
                        value={personalInfo.linkedin}
                        onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
                      />
                      <Input
                        placeholder="GitHub Profile URL"
                        value={personalInfo.github}
                        onChange={(e) => setPersonalInfo({...personalInfo, github: e.target.value})}
                      />
                    </div>
                    <Input
                      placeholder="Portfolio Website URL"
                      value={personalInfo.portfolio}
                      onChange={(e) => setPersonalInfo({...personalInfo, portfolio: e.target.value})}
                    />
                    <Textarea
                      placeholder="Professional Summary (2-3 sentences about your experience and goals)"
                      value={personalInfo.summary}
                      onChange={(e) => setPersonalInfo({...personalInfo, summary: e.target.value})}
                      rows={4}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="education" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Education</CardTitle>
                      <CardDescription>Add your academic qualifications</CardDescription>
                      <Button onClick={addEducation}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Education
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {education.map((edu, index) => (
                      <div key={edu.id} className="p-4 border rounded-lg space-y-3">
                        <div className="grid md:grid-cols-2 gap-3">
                          <Input
                            placeholder="Institution"
                            value={edu.institution}
                            onChange={(e) => {
                              const updated = [...education];
                              updated[index].institution = e.target.value;
                              setEducation(updated);
                            }}
                          />
                          <Input
                            placeholder="Degree"
                            value={edu.degree}
                            onChange={(e) => {
                              const updated = [...education];
                              updated[index].degree = e.target.value;
                              setEducation(updated);
                            }}
                          />
                          <Input
                            placeholder="Field of Study"
                            value={edu.field}
                            onChange={(e) => {
                              const updated = [...education];
                              updated[index].field = e.target.value;
                              setEducation(updated);
                            }}
                          />
                          <Input
                            placeholder="Year"
                            value={edu.year}
                            onChange={(e) => {
                              const updated = [...education];
                              updated[index].year = e.target.value;
                              setEducation(updated);
                            }}
                          />
                        </div>
                        <Input
                          placeholder="CGPA/Percentage"
                          value={edu.cgpa}
                          onChange={(e) => {
                            const updated = [...education];
                            updated[index].cgpa = e.target.value;
                            setEducation(updated);
                          }}
                        />
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setEducation(education.filter(e => e.id !== edu.id))}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="experience" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Experience</CardTitle>
                      <CardDescription>Add your work experience and projects</CardDescription>
                      <div className="space-x-2">
                        <Button onClick={addExperience} variant="outline">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Experience
                        </Button>
                        <Button onClick={addProject}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Project
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Experience Section */}
                    {experience.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-3">Work Experience</h3>
                        {experience.map((exp, index) => (
                          <div key={exp.id} className="p-4 border rounded-lg space-y-3 mb-4">
                            <div className="grid md:grid-cols-2 gap-3">
                              <Input
                                placeholder="Company"
                                value={exp.company}
                                onChange={(e) => {
                                  const updated = [...experience];
                                  updated[index].company = e.target.value;
                                  setExperience(updated);
                                }}
                              />
                              <Input
                                placeholder="Position"
                                value={exp.position}
                                onChange={(e) => {
                                  const updated = [...experience];
                                  updated[index].position = e.target.value;
                                  setExperience(updated);
                                }}
                              />
                            </div>
                            <Input
                              placeholder="Location"
                              value={exp.location}
                              onChange={(e) => {
                                const updated = [...experience];
                                updated[index].location = e.target.value;
                                setExperience(updated);
                              }}
                            />
                            <Input
                              placeholder="Duration (e.g., Jan 2023 - Present)"
                              value={exp.duration}
                              onChange={(e) => {
                                const updated = [...experience];
                                updated[index].duration = e.target.value;
                                setExperience(updated);
                              }}
                            />
                            <Textarea
                              placeholder="Job description and achievements"
                              value={exp.description}
                              onChange={(e) => {
                                const updated = [...experience];
                                updated[index].description = e.target.value;
                                setExperience(updated);
                              }}
                            />
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setExperience(experience.filter(e => e.id !== exp.id))}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Projects Section */}
                    {projects.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-3">Projects</h3>
                        {projects.map((project, index) => (
                          <div key={project.id} className="p-4 border rounded-lg space-y-3 mb-4">
                            <Input
                              placeholder="Project Title"
                              value={project.title}
                              onChange={(e) => {
                                const updated = [...projects];
                                updated[index].title = e.target.value;
                                setProjects(updated);
                              }}
                            />
                            <Textarea
                              placeholder="Project description"
                              value={project.description}
                              onChange={(e) => {
                                const updated = [...projects];
                                updated[index].description = e.target.value;
                                setProjects(updated);
                              }}
                            />
                            <div className="grid md:grid-cols-2 gap-3">
                              <Input
                                placeholder="Technologies used"
                                value={project.technologies}
                                onChange={(e) => {
                                  const updated = [...projects];
                                  updated[index].technologies = e.target.value;
                                  setProjects(updated);
                                }}
                              />
                              <Input
                                placeholder="Project link (optional)"
                                value={project.link}
                                onChange={(e) => {
                                  const updated = [...projects];
                                  updated[index].link = e.target.value;
                                  setProjects(updated);
                                }}
                              />
                            </div>
                             <Input
                              placeholder="Duration (e.g., Jan 2023 - Present)"
                              value={project.duration}
                              onChange={(e) => {
                                const updated = [...projects];
                                updated[index].duration = e.target.value;
                                setProjects(updated);
                              }}
                            />
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setProjects(projects.filter(p => p.id !== project.id))}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="skills" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                    <CardDescription>Add your technical and soft skills</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter a skill"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                      />
                      <Button onClick={addSkill}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="px-3 py-1">
                          {skill}
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-2 text-red-500 hover:text-red-700"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

               <TabsContent value="achievements" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Achievements</CardTitle>
                      <CardDescription>Showcase your awards, certifications, and accomplishments</CardDescription>
                      <Button onClick={addAchievement}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Achievement
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {achievements.map((achievement, index) => (
                      <div key={achievement.id} className="p-4 border rounded-lg space-y-3">
                        <Input
                          placeholder="Achievement Title"
                          value={achievement.title}
                          onChange={(e) => {
                            const updated = [...achievements];
                            updated[index].title = e.target.value;
                            setAchievements(updated);
                          }}
                        />
                        <Textarea
                          placeholder="Achievement Description"
                          value={achievement.description}
                          onChange={(e) => {
                            const updated = [...achievements];
                            updated[index].description = e.target.value;
                            setAchievements(updated);
                          }}
                        />
                        <Input
                          placeholder="Date (e.g., Jan 2023)"
                          value={achievement.date}
                          onChange={(e) => {
                            const updated = [...achievements];
                            updated[index].date = e.target.value;
                            setAchievements(updated);
                          }}
                        />
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setAchievements(achievements.filter(a => a.id !== achievement.id))}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Live Preview Section */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Live Preview
                </CardTitle>
                <CardDescription>Real-time preview of your resume</CardDescription>
              </CardHeader>
              <CardContent>
                <div className={`${getTemplateStyle(selectedTemplate)} rounded-lg p-6 text-sm min-h-[600px] max-h-[600px] overflow-y-auto`}>
                  {/* Preview Content */}
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="text-center border-b pb-4">
                      <h1 className="text-xl font-bold">
                        {personalInfo.name || 'Your Name'}
                      </h1>
                      <div className="text-sm space-y-1 mt-2">
                        {personalInfo.email && <div>{personalInfo.email}</div>}
                        {personalInfo.phone && <div>{personalInfo.phone}</div>}
                        {personalInfo.location && <div>{personalInfo.location}</div>}
                        {personalInfo.linkedin && <div className="text-blue-600">LinkedIn Profile</div>}
                        {personalInfo.github && <div className="text-blue-600">GitHub Profile</div>}
                      </div>
                    </div>

                    {/* Summary */}
                    {personalInfo.summary && (
                      <div>
                        <h2 className="font-semibold text-base border-b mb-2">Professional Summary</h2>
                        <p className="text-xs leading-relaxed">{personalInfo.summary}</p>
                      </div>
                    )}

                    {/* Education */}
                    {education.length > 0 && (
                      <div>
                        <h2 className="font-semibold text-base border-b mb-2">Education</h2>
                        {education.map((edu) => (
                          <div key={edu.id} className="mb-3">
                            <div className="font-medium text-sm">{edu.institution || 'Institution Name'}</div>
                            <div className="text-xs">{edu.degree} {edu.field}</div>
                            <div className="text-xs text-gray-500">{edu.year} • CGPA: {edu.cgpa}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Experience */}
                    {experience.length > 0 && (
                      <div>
                        <h2 className="font-semibold text-base border-b mb-2">Experience</h2>
                        {experience.map((exp) => (
                          <div key={exp.id} className="mb-3">
                            <div className="font-medium text-sm">{exp.position || 'Position'}</div>
                            <div className="text-xs">{exp.company} • {exp.location}</div>
                            <div className="text-xs text-gray-500 mb-1">{exp.duration}</div>
                            <div className="text-xs">{exp.description}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Projects */}
                    {projects.length > 0 && (
                      <div>
                        <h2 className="font-semibold text-base border-b mb-2">Projects</h2>
                        {projects.map((project) => (
                          <div key={project.id} className="mb-3">
                            <div className="font-medium text-sm">{project.title || 'Project Title'}</div>
                            <div className="text-xs text-gray-500 mb-1">{project.duration}</div>
                            <div className="text-xs mb-1">{project.description}</div>
                            <div className="text-xs text-blue-600">{project.technologies}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Skills */}
                    {skills.length > 0 && (
                      <div>
                        <h2 className="font-semibold text-base border-b mb-2">Skills</h2>
                        <div className="text-xs">{skills.join(', ')}</div>
                      </div>
                    )}

                    {/* Achievements */}
                    {achievements.length > 0 && (
                      <div>
                        <h2 className="font-semibold text-base border-b mb-2">Achievements</h2>
                        {achievements.map((achievement) => (
                          <div key={achievement.id} className="mb-2">
                            <div className="font-medium text-sm">{achievement.title}</div>
                            <div className="text-xs text-gray-500">{achievement.date}</div>
                            <div className="text-xs">{achievement.description}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <Button className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline" className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  <div className="text-xs text-gray-500 text-center mt-2">
                    Template: {templates.find(t => t.id === selectedTemplate)?.name}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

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

export default ResumeBuilder;
