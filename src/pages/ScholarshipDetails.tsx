
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, ExternalLink, Calendar, DollarSign, FileText, Clock, GraduationCap, Award, Users } from 'lucide-react';
import Logo from '@/components/Logo';
import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';
import { scholarships } from '@/data/scholarships';

const ScholarshipDetails = () => {
  const { scholarshipId } = useParams();
  const navigate = useNavigate();
  
  const scholarship = scholarships.find(s => s.id === scholarshipId);

  if (!scholarship) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Scholarship Not Found</h1>
          <Button onClick={() => navigate('/scholarships')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Scholarships
          </Button>
        </div>
      </div>
    );
  }

  const getAmountColor = (amount: string) => {
    if (amount.includes('Full funding') || amount.includes('$') || amount.includes('€')) {
      return 'bg-green-100 text-green-800 border-green-300';
    }
    const rupeeAmount = parseInt(amount.replace(/[₹,\-]/g, '').split('/')[0].replace(/[^0-9]/g, ''));
    if (rupeeAmount >= 100000) return 'bg-green-100 text-green-800 border-green-300';
    if (rupeeAmount >= 50000) return 'bg-blue-100 text-blue-800 border-blue-300';
    return 'bg-yellow-100 text-yellow-800 border-yellow-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Logo />
            <DesktopNavigation />
            <MobileNavigation />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="outline" className="mb-6" asChild>
          <Link to="/scholarships">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Scholarships
          </Link>
        </Button>

        {/* Scholarship Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{scholarship.title}</h1>
                  <p className="text-xl text-blue-600 font-semibold">{scholarship.provider}</p>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{scholarship.description}</p>
            </div>
            <div className="flex flex-col gap-2 ml-6">
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                {scholarship.level}
              </Badge>
              <Badge variant="outline">{scholarship.category}</Badge>
              <Badge 
                variant={scholarship.type === 'Merit-based' ? 'default' : scholarship.type === 'Need-based' ? 'secondary' : 'outline'}
                className="text-xs"
              >
                {scholarship.type}
              </Badge>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className={`p-4 rounded-lg border-2 ${getAmountColor(scholarship.amount)}`}>
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-5 w-5" />
                <span className="font-semibold">Amount</span>
              </div>
              <div className="text-lg font-bold">{scholarship.amount}</div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-blue-700 mb-1">
                <Clock className="h-5 w-5" />
                <span className="font-semibold">Duration</span>
              </div>
              <div className="text-lg font-bold text-blue-800">{scholarship.duration}</div>
            </div>
            <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-red-700 mb-1">
                <Calendar className="h-5 w-5" />
                <span className="font-semibold">Deadline</span>
              </div>
              <div className="text-lg font-bold text-red-800">{scholarship.deadline}</div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-purple-700 mb-1">
                <Users className="h-5 w-5" />
                <span className="font-semibold">Frequency</span>
              </div>
              <div className="text-lg font-bold text-purple-800">{scholarship.applicationFrequency}</div>
            </div>
          </div>

          {/* Apply Button */}
          <Button size="lg" className="w-full md:w-auto" asChild>
            <a href={scholarship.link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-5 w-5 mr-2" />
              Apply Now
            </a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Eligibility Criteria */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-indigo-600" />
                  Eligibility Criteria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{scholarship.eligibility}</p>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-green-600" />
                  Benefits & Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{scholarship.benefits}</p>
              </CardContent>
            </Card>

            {/* Required Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-6 w-6 text-blue-600" />
                  Required Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {scholarship.documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <FileText className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-700">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Application Process */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-6 w-6 text-purple-600" />
                  Application Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-semibold text-sm">1</div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Prepare Documents</h4>
                      <p className="text-gray-600 text-sm">Gather all required documents and ensure they are complete and up-to-date.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-semibold text-sm">2</div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Online Application</h4>
                      <p className="text-gray-600 text-sm">Fill out the online application form with accurate information.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-semibold text-sm">3</div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Submit & Track</h4>
                      <p className="text-gray-600 text-sm">Submit your application before the deadline and track its status.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-700 mb-1">Level</p>
                  <Badge variant="secondary">{scholarship.level}</Badge>
                </div>
                <Separator />
                <div>
                  <p className="font-semibold text-gray-700 mb-1">Category</p>
                  <Badge variant="outline">{scholarship.category}</Badge>
                </div>
                <Separator />
                <div>
                  <p className="font-semibold text-gray-700 mb-1">Type</p>
                  <Badge 
                    variant={scholarship.type === 'Merit-based' ? 'default' : 'secondary'}
                  >
                    {scholarship.type}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Important Dates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-red-600" />
                  Important Dates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="font-semibold text-red-700 mb-1">Application Deadline</p>
                  <p className="text-red-800 text-lg font-bold">{scholarship.deadline}</p>
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {scholarship.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag.replace('_', ' ')}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" asChild>
                  <a href={scholarship.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Apply Now
                  </a>
                </Button>
                <Button variant="outline" className="w-full">
                  Save for Later
                </Button>
                <Button variant="outline" className="w-full">
                  Share Scholarship
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Description */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>About This Scholarship</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none text-gray-700">
              <p className="mb-4">
                The <strong>{scholarship.title}</strong> offered by {scholarship.provider} is an excellent opportunity 
                for students pursuing {scholarship.level} education. This {scholarship.type.toLowerCase()} scholarship 
                provides {scholarship.amount} to deserving candidates.
              </p>
              <p className="mb-4">
                This scholarship is particularly beneficial for students in the {scholarship.category.toLowerCase()} category. 
                The application process is {scholarship.applicationFrequency.toLowerCase()}, giving students regular 
                opportunities to apply for financial assistance.
              </p>
              <p>
                To maximize your chances of selection, ensure you meet all eligibility criteria, prepare your documents 
                well in advance, and submit your application before the deadline of <strong>{scholarship.deadline}</strong>. 
                Remember that competition for scholarships can be intense, so present your achievements and financial 
                need clearly in your application.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ScholarshipDetails;
